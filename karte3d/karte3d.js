/* Karte3D – nachgebaute 3D-Ansicht der Leonida-Karte.
 *
 * Alles ist nur aus den Farben der flachen Karte abgeleitet (gtadb.org, CC BY 4.0).
 * Keine echten Spieldaten.
 *
 * Einbinden:   import('./karte3d/karte3d.js').then(m => …)   oder   <script type="module" src="karte3d/karte3d.js">
 *              danach steht auch window.Karte3D bereit.
 *
 *   Karte3D.open(container, {x, y, zoom, rot}, markers, opts)  -> Promise
 *       x, y      Weltkoordinaten der Mitte (wie in der App, y nach oben)
 *       zoom      Zoomstufe der flachen Karte (z. B. 6.2)
 *       rot       Drehung in Bogenmass (0 = Norden oben), optional
 *       markers   [{id, x, y, category}]  (weitere Felder werden ignoriert)
 *       opts      {
 *         iconUrl(cat)  -> URL oder null (null = farbiger Punkt)
 *         color(cat)    -> '#rrggbb' fuer farbige Punkte
 *         onPick(id)    -> beim Antippen eines Punkts
 *         onLeave(view) -> beim Herauszoomen unter leaveZoom (zurueck zur flachen Karte)
 *         ownIconsOnly  -> true: nur icons/money-spot.webp als Bild, sonst farbige Punkte
 *         tileUrl(z,x,y)-> URL einer Kachel, Standard 'tiles/z/x/y.jpg' (relativ zur Seite)
 *         leaveZoom     -> Standard 5.5
 *         tilt          -> Neigung nach dem Oeffnen in Grad, Standard 50
 *       }
 *   Karte3D.setView({x, y, zoom, rot, tilt}, sofort)
 *   Karte3D.getView()        -> {x, y, zoom, rot, tilt}
 *   Karte3D.setMarkers(markers)
 *   Karte3D.close()
 *   Ereignis am Container: 'karte3d-leave' (detail = view), wie onLeave.
 */
import * as THREE from './three.module.min.js';
import { OrbitControls } from './OrbitControls.js';

const BASIS = new URL('./', import.meta.url).href;
const DATEN = BASIS + 'daten/';
const VEX = 1.5;               // Gelaende-Hoehen leicht uebertrieben
const LAND = 0.6;
const HIMMEL = 0x9fc3d3;
const HINWEIS = 'Nachgebaute Ansicht, keine echten Spieldaten · Karte: <a href="https://gtadb.org" target="_blank" rel="noopener">gtadb.org</a> (CC BY 4.0)';

let IDX = null, GROB = null, IDX_SET = null;
async function ladeIndex() {
  if (IDX) return;
  const [i, g] = await Promise.all([
    fetch(DATEN + 'index.json').then(r => r.json()),
    fetch(DATEN + 'grob.bin').then(r => r.arrayBuffer()),
  ]);
  IDX = i; GROB = new Int16Array(g);
  IDX_SET = new Set(i.stuecke.map(([a, b]) => a + '_' + b));
}

function grobHoehe(wx, wy) {     // Meter, bilinear aus dem groben Gitter
  const g = IDX.grob;
  const fx = (wx - IDX.minX) / g.step, fy = (IDX.maxY - wy) / g.step;
  const x0 = Math.max(0, Math.min(g.w - 2, Math.floor(fx))), y0 = Math.max(0, Math.min(g.h - 2, Math.floor(fy)));
  const tx = Math.max(0, Math.min(1, fx - x0)), ty = Math.max(0, Math.min(1, fy - y0));
  const v = (i, j) => GROB[j * g.w + i] / 10;
  return (v(x0, y0) * (1 - tx) + v(x0 + 1, y0) * tx) * (1 - ty) + (v(x0, y0 + 1) * (1 - tx) + v(x0 + 1, y0 + 1) * tx) * ty;
}

function bildLaden(url) {
  return new Promise(res => { const im = new Image(); im.decoding = 'async'; im.onload = () => res(im); im.onerror = () => res(null); im.src = url; });
}

/* ------------------------------------------------------------------ geteilte Formen */
let KASTEN = null, BAUM = null, WELLEN = null;
function kastenGeo() {
  if (KASTEN) return KASTEN;
  const g = new THREE.BoxGeometry(1, 1, 1);
  g.translate(0, 0.5, 0);
  g.deleteAttribute('uv');
  const n = g.attributes.normal, c = [];
  for (let i = 0; i < n.count; i++) {
    const ny = n.getY(i), nx = n.getX(i);
    const v = ny > 0.5 ? 1.06 : (ny < -0.5 ? 0.5 : (nx !== 0 ? 0.8 : 0.9));
    c.push(v, v, v);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return (KASTEN = g);
}
function baumGeo() {             // schlanker Kegel mit 6 Seiten, Fuss auf y = 0
  if (BAUM) return BAUM;
  const g = new THREE.ConeGeometry(0.5, 1, 6, 1, false);
  g.translate(0, 0.5, 0);
  g.deleteAttribute('uv');
  return (BAUM = g);
}
function wellenTextur() {
  if (WELLEN) return WELLEN;
  const n = 128, cv = document.createElement('canvas'); cv.width = cv.height = n;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(n, n), h = new Float32Array(n * n);
  for (let k = 0; k < 14; k++) {
    const fx = (1 + (k * 7) % 5) * 2 * Math.PI / n, fy = (1 + (k * 3) % 4) * 2 * Math.PI / n, ph = k * 1.7;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) h[y * n + x] += Math.sin(x * fx * (k % 2 ? 1 : -1) + y * fy + ph) / (1 + k * 0.3);
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = h[y * n + (x + 1) % n] - h[y * n + (x + n - 1) % n], dy = h[((y + 1) % n) * n + x] - h[((y + n - 1) % n) * n + x];
    const i = (y * n + x) * 4;
    img.data[i] = 128 + dx * 40; img.data[i + 1] = 128 + dy * 40; img.data[i + 2] = 255; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return (WELLEN = t);
}
let GITTER_INDEX = null;
function gitterIndex(n) {        // Dreiecke fuer ein n x n Punktgitter
  if (GITTER_INDEX) return GITTER_INDEX;
  const idx = [];
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
    const a = j * n + i, b = a + 1, c = a + n, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  return (GITTER_INDEX = new THREE.Uint16BufferAttribute(idx, 1));
}

/* ------------------------------------------------------------------ Ansicht */
let A = null;   // aktive Ansicht

function distFuerZoom(z, hoehePx, fov) {
  const k = 256 * Math.pow(2, z) / 32768;
  return (hoehePx / k) / 2 / Math.tan(THREE.MathUtils.degToRad(fov) / 2);
}
function zoomFuerDist(d, hoehePx, fov) {
  const sicht = 2 * d * Math.tan(THREE.MathUtils.degToRad(fov) / 2);
  return Math.log2(32768 * hoehePx / (256 * sicht));
}

async function open(container, view = {}, markers = [], opts = {}) {
  if (A) close();
  await ladeIndex();
  const o = Object.assign({ leaveZoom: 5.5, tilt: 50, tileUrl: (z, x, y) => `tiles/${z}/${x}/${y}.jpg`,
    iconUrl: () => null, color: () => '#888888', onPick: null, onLeave: null, ownIconsOnly: false }, opts);
  const a = A = { container, o, chunks: new Map(), laeuft: 0, aus: false };

  // DOM
  const wrap = document.createElement('div');
  wrap.className = 'karte3d';
  wrap.style.cssText = 'position:absolute;inset:0;overflow:hidden;touch-action:none;background:#' + HIMMEL.toString(16);
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none';
  const hinweis = document.createElement('div');
  hinweis.innerHTML = HINWEIS;
  hinweis.style.cssText = 'position:absolute;left:0;right:0;bottom:0;padding:4px 8px calc(env(safe-area-inset-bottom) + 4px);font:11px/1.3 system-ui,sans-serif;color:#fff;text-align:center;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.55));pointer-events:none;text-shadow:0 1px 2px rgba(0,0,0,.6)';
  hinweis.querySelector('a').style.cssText = 'color:#ffd27a;pointer-events:auto';
  const laden = document.createElement('div');
  laden.textContent = '3D wird geladen …';
  laden.style.cssText = 'position:absolute;left:50%;top:12px;transform:translateX(-50%);font:12px system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.45);padding:4px 10px;border-radius:999px;pointer-events:none;transition:opacity .4s';
  wrap.append(canvas, hinweis, laden);
  if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
  container.appendChild(wrap);
  a.wrap = wrap; a.canvas = canvas; a.laden = laden;

  // three.js
  const renderer = a.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = a.scene = new THREE.Scene();
  scene.background = new THREE.Color(HIMMEL);
  scene.fog = new THREE.Fog(HIMMEL, 4000, 9000);
  const camera = a.camera = new THREE.PerspectiveCamera(50, 1, 2, 30000);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c4bc, 0.78));
  const sonne = new THREE.DirectionalLight(0xfff3e0, 0.62);
  sonne.position.set(-0.5, 1, -0.45).multiplyScalar(1000);     // aus Nordwesten wie die Kartenschattierung
  scene.add(sonne);

  // Wasser
  const wellen = wellenTextur();
  wellen.repeat.set(650, 800);
  wellen.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const wasser = new THREE.Mesh(new THREE.PlaneGeometry(26000, 32000),
    new THREE.MeshPhongMaterial({ color: 0x2f9cc0, transparent: true, opacity: 0.38, shininess: 110, specular: 0xcfeeff,
      normalMap: wellen, normalScale: new THREE.Vector2(0.12, 0.12), depthWrite: false }));
  wasser.rotation.x = -Math.PI / 2;
  wasser.position.set((IDX.minX + IDX.minX + IDX.nx * IDX.chunk) / 2, 0.05, -(IDX.maxY + IDX.maxY - IDX.ny * IDX.chunk) / 2);
  wasser.renderOrder = 2;
  scene.add(wasser);
  a.wellen = wellen;

  // Hintergrund-Landschaft (grob, Zoom-3-Bild), damit nie etwas leer ist
  hintergrund(a);

  // Gruppen
  a.welt = new THREE.Group(); scene.add(a.welt);
  a.punkte = new THREE.Group(); scene.add(a.punkte);

  // Steuerung
  const controls = a.controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.1;
  controls.screenSpacePanning = false;
  controls.zoomToCursor = true;
  controls.maxPolarAngle = 1.35;
  controls.touches = { ONE: -1, TWO: -1 };
  controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
  controls.addEventListener('change', () => klemme(a));
  touchSteuerung(a);
  tippen(a);

  a.ro = new ResizeObserver(() => groesse(a));
  a.ro.observe(container);
  groesse(a);

  setMarkers(markers);
  setView(Object.assign({ tilt: 0 }, view), true);
  // erst die sichtbaren Stuecke laden (von oben sieht 3D dann genau wie die flache Karte aus),
  // danach fliessend kippen
  const uhr = new THREE.Clock();
  a.letzteLade = -1;
  a.halt = true;
  renderer.setAnimationLoop(() => schritt(a, Math.min(uhr.getDelta(), 0.05), uhr.elapsedTime));
  await new Promise(res => {
    const t0 = performance.now();
    const pruefe = () => {
      if (A !== a) return res();
      const fertig = a.chunks.size > 0 && a.laeuft === 0 && [...a.chunks.values()].every(c => c.mat && c.mat.map);
      if (fertig || performance.now() - t0 > 4000) return res();
      setTimeout(pruefe, 100);
    };
    pruefe();
  });
  if (A !== a) return api;
  a.halt = false;
  const ziel = Object.assign({}, getView(), { tilt: o.tilt });
  a.flug = { t: 0, dauer: 1.2, von: getView(), nach: ziel };
  return api;
}

function groesse(a) {
  const w = a.container.clientWidth || 1, h = a.container.clientHeight || 1;
  a.renderer.setSize(w, h, false);
  a.camera.aspect = w / h;
  a.camera.updateProjectionMatrix();
  a.controls.minDistance = 60;
  a.controls.maxDistance = distFuerZoom(a.o.leaveZoom - 0.5, h, a.camera.fov);
}

function klemme(a) {
  const t = a.controls.target, cam = a.camera.position;
  cam.y -= t.y; t.y = 0;
  const x0 = IDX.minX + 200, x1 = IDX.minX + IDX.nx * IDX.chunk - 200;
  const z0 = -IDX.maxY + 200, z1 = -(IDX.maxY - IDX.ny * IDX.chunk) - 200;
  const nx = Math.max(x0, Math.min(x1, t.x)), nz = Math.max(z0, Math.min(z1, t.z));
  if (nx !== t.x || nz !== t.z) { cam.x += nx - t.x; cam.z += nz - t.z; t.x = nx; t.z = nz; }
}

const sph = new THREE.Spherical(), off = new THREE.Vector3();
function setView(v = {}, sofort = true) {
  const a = A; if (!a) return;
  const cur = getView();
  const n = Object.assign({}, cur, v);
  if (!sofort) { a.flug = { t: 0, dauer: 0.9, von: cur, nach: n }; return; }
  wendeAn(a, n);
}
function wendeAn(a, v) {
  const h = a.container.clientHeight || 600;
  a.controls.target.set(v.x, 0, -v.y);
  sph.set(distFuerZoom(v.zoom, h, a.camera.fov), Math.max(0.001, THREE.MathUtils.degToRad(v.tilt || 0)), v.rot || 0);
  off.setFromSpherical(sph);
  a.camera.position.copy(a.controls.target).add(off);
  a.camera.lookAt(a.controls.target);
  klemme(a);
}
function getView() {
  const a = A; if (!a) return null;
  off.subVectors(a.camera.position, a.controls.target); sph.setFromVector3(off);
  return { x: a.controls.target.x, y: -a.controls.target.z, zoom: zoomFuerDist(sph.radius, a.container.clientHeight || 600, a.camera.fov),
    rot: sph.theta, tilt: THREE.MathUtils.radToDeg(sph.phi) };
}

/* ------------------------------------------------------------------ Hintergrund */
async function hintergrund(a) {
  // nur jeder 2. Punkt des groben Gitters (128 Einheiten), das reicht fuer die Ferne
  const g = IDX.grob, sp = 2, w = Math.floor((g.w - 1) / sp) + 1, h = Math.floor((g.h - 1) / sp) + 1, st = g.step * sp;
  const geo = new THREE.PlaneGeometry((w - 1) * st, (h - 1) * st, w - 1, h - 1);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++)
    { const hh = GROB[(j * sp) * g.w + i * sp] / 10; p.setY(j * w + i, (hh > 0 ? hh * 0.55 : Math.max(-12, hh)) * VEX - 3); }   // unter dem feinen Gelaende
  geo.translate(IDX.minX + (w - 1) * st / 2, 0, -(IDX.maxY - (h - 1) * st / 2));
  geo.computeVertexNormals();
  const z = 3, S = 32768 / 8;
  const bw = (w - 1) * st, bh = (h - 1) * st;
  const cv = document.createElement('canvas');
  cv.width = Math.round(bw / 16); cv.height = Math.round(bh / 16);
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#2e8cac'; ctx.fillRect(0, 0, cv.width, cv.height);
  const ox = IDX.minX + 16384, oy = 16384 - IDX.maxY, sk = cv.width / bw;
  const jobs = [];
  for (let tx = Math.floor(ox / S); tx <= Math.floor((ox + bw) / S); tx++)
    for (let ty = Math.floor(oy / S); ty <= Math.floor((oy + bh) / S); ty++)
      jobs.push(bildLaden(a.o.tileUrl(z, tx, ty)).then(im => { if (im) ctx.drawImage(im, (tx * S - ox) * sk, (ty * S - oy) * sk, S * sk + 0.5, S * sk + 0.5); }));
  await Promise.all(jobs);
  if (A !== a) return;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = bodenMaterial();
  mat.map = tex; mat.polygonOffset = true; mat.polygonOffsetFactor = 4; mat.polygonOffsetUnits = 8;
  const m = new THREE.Mesh(geo, mat);
  m.renderOrder = -1;
  a.scene.add(m);
  a.hinter = m;
}

/* ------------------------------------------------------------------ Stuecke */
function stueckMitte(i, j) { return [IDX.minX + (i + 0.5) * IDX.chunk, IDX.maxY - (j + 0.5) * IDX.chunk]; }

async function stueckLaden(a, i, j, stufe) {
  const key = i + '_' + j;
  const c = { i, j, stufe, laedt: true };
  a.chunks.set(key, c);
  a.laeuft++;
  try {
    const buf = await fetch(DATEN + `c_${i}_${j}.bin`).then(r => r.arrayBuffer());
    if (A !== a || a.chunks.get(key) !== c) return;
    baueStueck(a, c, buf);
    await texturSetzen(a, c, stufe);
  } catch (e) { console.warn('Karte3D: Stueck', key, e); }
  finally { a.laeuft--; c.laedt = false; }
}

function baueStueck(a, c, buf) {
  const N = IDX.cv + 1, ST = IDX.step, CH = IDX.chunk;
  const kopf = new Uint32Array(buf.slice(4, 20));
  const [ng, nb, nt] = kopf;
  let o = 20;
  const hs = new Int16Array(buf.slice(o, o + N * N * 2)); o += N * N * 2;
  const geb = new Int16Array(buf.slice(o, o + ng * 8)); o += ng * 8;
  const bahn = new Uint16Array(buf.slice(o, o + nb * 8)); o += nb * 8;
  const bau = new Uint16Array(buf.slice(o, o + nt * 4)); o += nt * 4;
  const gebA = new Uint8Array(buf.slice(o, o + ng * 4)); o += ng * 4;
  const bahnH = new Uint8Array(buf.slice(o, o + nb)); o += nb;
  const bauS = new Uint8Array(buf.slice(o, o + nt));
  const x0 = IDX.minX + c.i * CH, y0 = IDX.maxY - c.j * CH;
  c.hs = hs;
  const hoehe = (lx, ly) => {   // lokale Einheiten -> Meter
    const fx = Math.max(0, Math.min(N - 1.001, lx / ST)), fy = Math.max(0, Math.min(N - 1.001, ly / ST));
    const ix = Math.floor(fx), iy = Math.floor(fy), tx = fx - ix, ty = fy - iy;
    const v = (x, y) => hs[y * N + x] / 10;
    return (v(ix, iy) * (1 - tx) + v(ix + 1, iy) * tx) * (1 - ty) + (v(ix, iy + 1) * (1 - tx) + v(ix + 1, iy + 1) * tx) * ty;
  };
  c.hoehe = hoehe;
  const grp = c.grp = new THREE.Group();

  // Gelaende
  const pos = new Float32Array(N * N * 3), uv = new Float32Array(N * N * 2);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i;
    pos[3 * k] = x0 + i * ST; pos[3 * k + 1] = hs[k] / 10 * VEX; pos[3 * k + 2] = -(y0 - j * ST);
    uv[2 * k] = i / (N - 1); uv[2 * k + 1] = 1 - j / (N - 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(gitterIndex(N));
  geo.computeVertexNormals();
  c.mat = bodenMaterial();
  c.boden = new THREE.Mesh(geo, c.mat);
  grp.add(c.boden);

  const dummy = new THREE.Object3D(), farbe = new THREE.Color();
  // Gebaeude
  if (ng) {
    const m = new THREE.InstancedMesh(kastenGeo(), new THREE.MeshLambertMaterial({ vertexColors: true }), ng);
    for (let k = 0; k < ng; k++) {
      const gx = geb[4 * k] * 2, gy = geb[4 * k + 1] * 2, gw = geb[4 * k + 2] * 2, gd = geb[4 * k + 3] * 2;
      const lx = gx + gw / 2, ly = gy + gd / 2;
      const basis = Math.max(LAND, hoehe(lx, ly)) * VEX;
      dummy.position.set(x0 + lx, basis - 1.5, -(y0 - ly));
      dummy.scale.set(gw, gebA[4 * k] + 1.5, gd);
      dummy.updateMatrix();
      m.setMatrixAt(k, dummy.matrix);
      farbe.setRGB(gebA[4 * k + 1] / 255, gebA[4 * k + 2] / 255, gebA[4 * k + 3] / 255, THREE.SRGBColorSpace).offsetHSL(0, -0.02, 0.16);
      m.setColorAt(k, farbe);
    }
    m.computeBoundingSphere();
    grp.add(m);
  }
  // erhoehte Schnellstrasse
  if (nb) {
    const m = new THREE.InstancedMesh(kastenGeo(), new THREE.MeshLambertMaterial({ color: 0xebe4c8, vertexColors: true }), nb);
    for (let k = 0; k < nb; k++) {
      const gx = bahn[4 * k] * 2, gy = bahn[4 * k + 1] * 2, gw = bahn[4 * k + 2] * 2, gd = bahn[4 * k + 3] * 2;
      const lx = gx + gw / 2, ly = gy + gd / 2;
      const e = bahnH[k] * 0.5, basis = Math.max(LAND, hoehe(lx, ly)) * VEX;
      dummy.position.set(x0 + lx, basis + e - 1.3, -(y0 - ly));
      dummy.scale.set(gw + 0.5, 1.3, gd + 0.5);
      dummy.updateMatrix();
      m.setMatrixAt(k, dummy.matrix);
    }
    m.computeBoundingSphere();
    grp.add(m);
  }
  // Baeume
  if (nt) {
    const m = new THREE.InstancedMesh(baumGeo(), new THREE.MeshLambertMaterial({ color: 0xffffff }), nt);
    for (let k = 0; k < nt; k++) {
      const lx = bau[2 * k] / 2, ly = bau[2 * k + 1] / 2, s = bauS[k];
      dummy.position.set(x0 + lx, Math.max(0.2, hoehe(lx, ly)) * VEX - 0.3, -(y0 - ly));
      dummy.scale.set(s * 0.55, s, s * 0.55);
      dummy.rotation.y = k;
      dummy.updateMatrix();
      m.setMatrixAt(k, dummy.matrix);
      const r = ((k * 2654435761) >>> 0) / 4294967296;
      farbe.setRGB(0.16 + r * 0.08, 0.36 + r * 0.12, 0.17 + r * 0.05, THREE.SRGBColorSpace);
      m.setColorAt(k, farbe);
    }
    m.computeBoundingSphere();
    c.baeume = m;
    grp.add(m);
  }
  a.welt.add(grp);
}

async function texturSetzen(a, c, stufe) {
  const CH = IDX.chunk, C = stufe >= 7 ? 1024 : 512, S = 32768 / Math.pow(2, stufe);
  const x0 = IDX.minX + c.i * CH + 16384, y0 = 16384 - (IDX.maxY - c.j * CH);
  const cv = document.createElement('canvas'); cv.width = cv.height = C;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#2e8cac'; ctx.fillRect(0, 0, C, C);
  const sk = C / CH, jobs = [];
  for (let tx = Math.floor(x0 / S); tx <= Math.floor((x0 + CH - 1) / S); tx++)
    for (let ty = Math.floor(y0 / S); ty <= Math.floor((y0 + CH - 1) / S); ty++)
      jobs.push(bildLaden(a.o.tileUrl(stufe, tx, ty)).then(im => { if (im) ctx.drawImage(im, (tx * S - x0) * sk, (ty * S - y0) * sk, S * sk, S * sk); }));
  await Promise.all(jobs);
  if (A !== a || !c.mat) return;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, a.renderer.capabilities.getMaxAnisotropy());
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const alt = c.mat.map;
  c.mat.map = tex; c.mat.needsUpdate = true;
  if (alt) alt.dispose();
  c.stufe = stufe;
}

/* Gelaende-Material: Gruen der Karte kraeftiger und waermer machen */
function bodenMaterial() {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff });
  m.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      {
        vec3 c = diffuseColor.rgb;
        float gruen = smoothstep(0.0, 0.035, c.g - c.b) * smoothstep(0.02, 0.06, c.g - c.r);
        vec3 satt = vec3(c.r * 0.78, c.g * 1.13, c.b * 0.62);
        diffuseColor.rgb = mix(c, satt, gruen);
      }`);
  };
  m.customProgramCacheKey = () => 'boden-gruen';
  return m;
}

function stueckWeg(a, key) {
  const c = a.chunks.get(key);
  a.chunks.delete(key);
  if (!c || !c.grp) return;
  a.welt.remove(c.grp);
  c.grp.traverse(o => {
    if (o.geometry && o.geometry !== KASTEN && o.geometry !== BAUM) o.geometry.dispose();
    if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
  });
  c.mat = null;
}

function stueckeAktualisieren(a) {
  off.subVectors(a.camera.position, a.controls.target);
  const dist = off.length();
  const t = a.controls.target;
  // Blickpunkt etwas nach vorn schieben, wenn die Kamera geneigt ist
  const vor = new THREE.Vector3(-off.x, 0, -off.z);
  const fx = t.x + (vor.lengthSq() ? vor.normalize().x * dist * 0.5 : 0), fz = t.z + (vor.lengthSq() ? vor.z * dist * 0.5 : 0);
  const radius = a.halt ? dist * 0.9 + 400 : Math.max(1300, Math.min(2800, dist * 1.2 + 500));
  const nahStufe = 900 + dist * 0.35;
  const wunsch = [];
  const i0 = Math.floor((fx - radius - IDX.minX) / IDX.chunk), i1 = Math.floor((fx + radius - IDX.minX) / IDX.chunk);
  const j0 = Math.floor((IDX.maxY + fz - radius) / IDX.chunk), j1 = Math.floor((IDX.maxY + fz + radius) / IDX.chunk);
  for (let j = Math.max(0, j0); j <= Math.min(IDX.ny - 1, j1); j++)
    for (let i = Math.max(0, i0); i <= Math.min(IDX.nx - 1, i1); i++) {
      if (!IDX_SET.has(i + '_' + j)) continue;
      const [mx, my] = stueckMitte(i, j);
      const d = Math.hypot(mx - fx, -my - fz);
      const dt = Math.hypot(mx - t.x, -my - t.z);
      if (d < radius) wunsch.push({ i, j, d: Math.min(d, dt), stufe: Math.min(d, dt) < nahStufe ? 7 : 6 });
    }
  wunsch.sort((p, q) => p.d - q.d);
  for (const w of wunsch) {
    const key = w.i + '_' + w.j, c = a.chunks.get(key);
    if (!c) { if (a.laeuft < 4) stueckLaden(a, w.i, w.j, w.stufe); }
    else if (!c.laedt && c.stufe !== w.stufe && !c.umstufen && a.laeuft < 4) {
      c.umstufen = true; a.laeuft++;
      texturSetzen(a, c, w.stufe).finally(() => { c.umstufen = false; a.laeuft--; });
    }
  }
  for (const [key, c] of a.chunks) {
    const [mx, my] = stueckMitte(c.i, c.j);
    const d = Math.hypot(mx - fx, -my - fz);
    if (d > radius + 1000 && !c.laedt) stueckWeg(a, key);
    else if (c.baeume) c.baeume.visible = Math.hypot(mx - t.x, -my - t.z) < 1500 + dist * 0.3 && dist < 2600;
  }
  a.laden.style.opacity = a.laeuft ? 1 : 0;
}

/* ------------------------------------------------------------------ Kartenpunkte */
const BILDER = {};
function punktBild(farbe) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 64;
  const g = cv.getContext('2d');
  g.fillStyle = farbe; g.beginPath(); g.arc(32, 32, 24, 0, 7); g.fill();
  g.lineWidth = 7; g.strokeStyle = '#fff'; g.stroke();
  return cv;
}
function setMarkers(markers = []) {
  const a = A; if (!a) return;
  for (const o of [...a.punkte.children]) { a.punkte.remove(o); o.geometry.dispose(); o.material.dispose(); }
  a.liste = [];
  const nachKat = {};
  for (const m of markers) if (m && isFinite(m.x) && isFinite(m.y)) (nachKat[m.category] = nachKat[m.category] || []).push(m);
  const stiele = [];
  const loader = new THREE.TextureLoader();
  for (const [kat, liste] of Object.entries(nachKat)) {
    let url = a.o.iconUrl(kat);
    const geld = kat === 'money-spots';
    if (a.o.ownIconsOnly && !geld) url = null;
    if (a.o.ownIconsOnly && geld && !/money-spot\.webp/.test(url || '')) url = null;
    const arr = [];
    for (const m of liste) {
      const yb = Math.max(0, grobHoehe(m.x, m.y)) * VEX, y = yb + (geld ? 55 : 38);
      arr.push(m.x, y, -m.y);
      stiele.push(m.x, yb, -m.y, m.x, y, -m.y);
      a.liste.push({ id: m.id, v: new THREE.Vector3(m.x, y, -m.y), gross: geld });
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    let map;
    if (url) { map = BILDER[url] || (BILDER[url] = loader.load(url)); }
    else { const f = a.o.color(kat) || '#888888'; map = BILDER['#' + f] || (BILDER['#' + f] = new THREE.CanvasTexture(punktBild(f))); }
    map.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.PointsMaterial({ size: 20, sizeAttenuation: false, map, transparent: true, alphaTest: 0.25, depthTest: false, depthWrite: false });
    mat.userData.gross = geld;
    mat.userData.bild = !!url;
    const p = new THREE.Points(g, mat);
    p.renderOrder = geld ? 11 : 10;
    p.frustumCulled = false;
    a.punkte.add(p);
  }
  if (stiele.length) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(stiele, 3));
    const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 }));
    l.frustumCulled = false;
    l.renderOrder = 9;
    a.punkte.add(l);
    a.stiele = l;
  }
}

/* ------------------------------------------------------------------ Bedienung */
function touchSteuerung(a) {
  const { canvas, camera, controls } = a;
  const rc = new THREE.Raycaster(), ebene = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ndc = new THREE.Vector2();
  const bodenBei = (x, y) => {
    const r = canvas.getBoundingClientRect();
    ndc.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    rc.setFromCamera(ndc, camera);
    const p = new THREE.Vector3();
    return rc.ray.intersectPlane(ebene, p) && p.distanceTo(controls.target) < 12000 ? p : null;
  };
  const schiebe = (dx, dz) => { controls.target.x += dx; controls.target.z += dz; camera.position.x += dx; camera.position.z += dz; };
  const kugel = (fn) => {
    off.subVectors(camera.position, controls.target); sph.setFromVector3(off);
    fn(sph);
    sph.radius = Math.max(controls.minDistance, Math.min(controls.maxDistance, sph.radius));
    sph.phi = Math.max(0.001, Math.min(controls.maxPolarAngle, sph.phi));
    off.setFromSpherical(sph); camera.position.copy(controls.target).add(off); camera.lookAt(controls.target);
  };
  const finger = new Map();
  let geste = null;
  const zwei = () => { const [p, q] = [...finger.values()]; return { mx: (p.x + q.x) / 2, my: (p.y + q.y) / 2, d: Math.hypot(q.x - p.x, q.y - p.y), w: Math.atan2(q.y - p.y, q.x - p.x), p, q }; };
  const neu = () => {
    if (finger.size === 1) { const f = [...finger.values()][0]; geste = { art: 1, anker: bodenBei(f.x, f.y) }; }
    else if (finger.size === 2) { const z = zwei(); geste = { art: 2, modus: null, start: z, letzt: z, p0: { ...z.p }, q0: { ...z.q } }; }
    else geste = null;
  };
  const down = (e) => {
    if (e.pointerType !== 'touch') return;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    finger.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (a.flug && !a.flug.fest) a.flug = null; neu();
  };
  const move = (e) => {
    if (e.pointerType !== 'touch' || !finger.has(e.pointerId)) return;
    finger.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (!geste) return;
    if (geste.art === 1) {
      const f = [...finger.values()][0], p = bodenBei(f.x, f.y);
      if (geste.anker && p) { schiebe(geste.anker.x - p.x, geste.anker.z - p.z); klemme(a); } else geste.anker = p;
      return;
    }
    const z = zwei(), L = geste.letzt;
    if (!geste.modus) {
      const dp = { x: z.p.x - geste.p0.x, y: z.p.y - geste.p0.y }, dq = { x: z.q.x - geste.q0.x, y: z.q.y - geste.q0.y };
      if (Math.max(Math.hypot(dp.x, dp.y), Math.hypot(dq.x, dq.y)) < 10) return;
      const gleich = dp.y * dq.y > 0 && Math.abs(dp.y) > 1.5 * Math.abs(dp.x) && Math.abs(dq.y) > 1.5 * Math.abs(dq.x);
      geste.modus = gleich && Math.abs(z.d - geste.start.d) < 25 ? 'neigen' : 'karte';
      geste.anker = bodenBei(z.mx, z.my);
    }
    if (geste.modus === 'neigen') kugel(s => { s.phi -= (z.my - L.my) * 0.005; });
    else {
      let dw = z.w - L.w;
      if (dw > Math.PI) dw -= 2 * Math.PI; else if (dw < -Math.PI) dw += 2 * Math.PI;
      kugel(s => { s.radius *= L.d / Math.max(z.d, 1); s.theta += dw; });
      const p = bodenBei(z.mx, z.my);
      if (geste.anker && p) schiebe(geste.anker.x - p.x, geste.anker.z - p.z); else geste.anker = p;
      klemme(a);
    }
    geste.letzt = z;
  };
  const up = (e) => { if (e.pointerType !== 'touch' || !finger.has(e.pointerId)) return; finger.delete(e.pointerId); neu(); };
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  // Mausrad / Ziehen bricht einen laufenden Flug ab
  canvas.addEventListener('wheel', () => { if (a.flug && !a.flug.fest) a.flug = null; }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch' && a.flug && !a.flug.fest) a.flug = null; });
}

function tippen(a) {
  let start = null;
  a.canvas.addEventListener('pointerdown', (e) => { start = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  a.canvas.addEventListener('pointerup', (e) => {
    if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8 || performance.now() - start.t > 500) return;
    if (!a.o.onPick || !a.liste) return;
    const r = a.canvas.getBoundingClientRect(), v = new THREE.Vector3();
    let best = null;
    for (const it of a.liste) {
      v.copy(it.v).project(a.camera);
      if (v.z > 1 || Math.abs(v.x) > 1.05 || Math.abs(v.y) > 1.05) continue;
      const d = Math.hypot(r.left + (v.x + 1) / 2 * r.width - e.clientX, r.top + (1 - v.y) / 2 * r.height - e.clientY);
      if (d < (it.gross ? 30 : 22) && (!best || d < best.d)) best = { it, d };
    }
    if (best) a.o.onPick(best.it.id);
  });
}

/* ------------------------------------------------------------------ Schleife */
function mische(v0, v1, s) {
  let dr = v1.rot - v0.rot;
  while (dr > Math.PI) dr -= 2 * Math.PI;
  while (dr < -Math.PI) dr += 2 * Math.PI;
  return { x: v0.x + (v1.x - v0.x) * s, y: v0.y + (v1.y - v0.y) * s, zoom: v0.zoom + (v1.zoom - v0.zoom) * s,
    rot: v0.rot + dr * s, tilt: v0.tilt + (v1.tilt - v0.tilt) * s };
}

function schritt(a, dt, t) {
  if (a.flug) {
    const f = a.flug;
    f.t = Math.min(1, f.t + dt / f.dauer);
    const s = f.t * f.t * (3 - 2 * f.t);
    wendeAn(a, mische(f.von, f.nach, s));
    if (f.t >= 1) { a.flug = null; if (f.danach) f.danach(); }
  } else {
    a.controls.update();
  }
  a.wellen.offset.set(t * 0.004, t * 0.0025);
  // Punktgroesse nach Zoom
  off.subVectors(a.camera.position, a.controls.target);
  const dist = off.length();
  const z = zoomFuerDist(dist, a.container.clientHeight || 600, a.camera.fov);
  const ps = Math.max(10, Math.min(24, 10 + (z - 5.5) * 7));
  for (const o of a.punkte.children) if (o.isPoints) o.material.size = o.material.userData.gross ? ps * 1.6 + 6 : ps;
  // zurueck zur flachen Karte
  if (!a.aus && !a.flug && !a.halt && z < a.o.leaveZoom) {
    a.aus = true;
    const v = getView();
    a.flug = { t: 0, dauer: 0.5, fest: true, von: v, nach: Object.assign({}, v, { tilt: 0, rot: 0 }), danach: () => {
      const end = getView();
      if (a.o.onLeave) a.o.onLeave(end);
      a.container.dispatchEvent(new CustomEvent('karte3d-leave', { detail: end }));
    } };
  }
  if (t - a.letzteLade > 0.25) { a.letzteLade = t; stueckeAktualisieren(a); }
  a.renderer.render(a.scene, a.camera);
}

function close() {
  const a = A; if (!a) return;
  A = null;
  a.renderer.setAnimationLoop(null);
  a.ro.disconnect();
  for (const key of [...a.chunks.keys()]) stueckWeg(a, key);
  a.scene.traverse(o => {
    if (o.geometry && o.geometry !== KASTEN && o.geometry !== BAUM) o.geometry.dispose();
    if (o.material) { if (o.material.map && o.material.map !== WELLEN && !Object.values(BILDER).includes(o.material.map)) o.material.map.dispose(); o.material.dispose(); }
  });
  a.controls.dispose();
  a.renderer.dispose();
  a.wrap.remove();
}

const api = { open, setView, getView, setMarkers, close, get offen() { return !!A; }, _intern: () => A };
window.Karte3D = api;
export default api;
export { open, setView, getView, setMarkers, close };
