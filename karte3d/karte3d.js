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
 *       markers   [{id, x, y, category, h?}]  h = Bodenhoehe in m (sonst aus window.GEBIETE); Tiefe nur, wenn window.WZ.uw(id) true ist
 *       opts      {
 *         iconUrl(cat)  -> URL oder null (null = farbiger Punkt)
 *         color(cat)    -> '#rrggbb' fuer farbige Punkte
 *         onPick(id)    -> beim Antippen eines Punkts
 *         onLeave(view) -> beim Herauszoomen unter leaveZoom (zurueck zur flachen Karte)
 *         ownIconsOnly  -> true: nur icons/money-spot.webp und flamingo.webp als Bild, sonst farbige Punkte
 *         tileUrl(z,x,y)-> URL einer Kachel, Standard 'tiles/z/x/y.jpg' (relativ zur Seite)
 *         leaveZoom     -> Standard 5.5
 *         tilt          -> Neigung nach dem Oeffnen in Grad, Standard 65 (beim Hineinzoomen bis 75)
 *         lang          -> 'de' (Standard) oder 'en' fuer den Hinweistext
 *       }
 *   Karte3D.setView({x, y, zoom, rot, tilt}, sofort)
 *   Karte3D.getView()        -> {x, y, zoom, rot, tilt}
 *   Karte3D.setMarkers(markers)
 *   Karte3D.setHighlight(ids)  -> pinker Ring um diese Punkte (leer = keiner), auch opts.highlight
 *   Karte3D.close()
 *   Ereignis am Container: 'karte3d-leave' (detail = view), wie onLeave.
 */
import * as THREE from './three.module.min.js';
import { OrbitControls } from './OrbitControls.js';

const BASIS = new URL('./', import.meta.url).href;
const DATEN = BASIS + 'daten/';
const VEX = 1.5;               // Gelaende-Hoehen leicht uebertrieben
const LAND = 0.6;
const DUNST = 0xc8dbe4;          // Horizont / Nebel
const HIMMEL_OBEN = 0x5f9fd0;    // Himmel oben
const HINWEIS = 'Nachgebaute Ansicht, keine echten Spieldaten · Karte: <a href="https://gtadb.org" target="_blank" rel="noopener">gtadb.org</a> (CC BY 4.0)';
const HINWEIS_EN = 'Rebuilt view, no real game data · Map: <a href="https://gtadb.org" target="_blank" rel="noopener">gtadb.org</a> (CC BY 4.0)';

let IDX = null, GROB = null, IDX_SET = null, LANDE = [];
async function ladeIndex() {
  if (IDX) return;
  const [i, g] = await Promise.all([
    fetch(DATEN + 'index.json').then(r => r.json()),
    fetch(DATEN + 'grob.bin').then(r => r.arrayBuffer()),
  ]);
  IDX = i; GROB = new Int16Array(g);
  IDX_SET = new Set(i.stuecke.map(([a, b]) => a + '_' + b));
  LANDE = await fetch(DATEN + 'landeplaetze.json').then(r => r.ok ? r.json() : []).catch(() => []);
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
let KASTEN = null;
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
/* einfache Teile zu einer Form zusammenfuegen (ohne Index, mit Farbe je Teil) */
function zusammen(teile) {
  const pos = [], nor = [], col = [], f = new THREE.Color();
  for (const [g0, hex] of teile) {
    const g = g0.index ? g0.toNonIndexed() : g0;
    f.set(hex);                                   // sRGB -> linear
    const P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i++) {
      pos.push(P.getX(i), P.getY(i), P.getZ(i)); nor.push(N.getX(i), N.getY(i), N.getZ(i)); col.push(f.r, f.g, f.b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}
/* unregelmaessige Kugel mit weicher Schattierung (Ikosaeder, Normalen vom Mittelpunkt aus) */
function klumpen(r, cx, cy, cz, sy = 1, saat = 1) {
  const g = new THREE.IcosahedronGeometry(1, 0), P = g.attributes.position, N = g.attributes.normal;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const h = Math.sin(x * 12.9898 * saat + y * 78.233 + z * 37.719) * 43758.5453;
    const j = 1 + ((h - Math.floor(h)) - 0.5) * 0.28;            // gleiche Ecke -> gleicher Versatz
    P.setXYZ(i, cx + x * r * j, cy + y * r * j * sy, cz + z * r * j);
    N.setXYZ(i, x, y * 0.8 + 0.25, z);
  }
  g.normalizeNormals();
  return g;
}
/* Baumarten, Fuss auf y = 0, Hoehe ~1: 0 Laubbaum, 1 Kiefer, 2 Palme, 3 Busch */
let BAEUME = null;
function baumFormen() {
  if (BAEUME) return BAEUME;
  const stamm = (r0, r1, h, s = 4) => new THREE.CylinderGeometry(r0, r1, h, s, 1, true).translate(0, h / 2, 0);
  // Laubbaum: kurzer brauner Stamm, Krone aus drei sich ueberlappenden Klumpen
  const laub = zusammen([
    [stamm(0.04, 0.06, 0.42), '#6b4a2e'],
    [klumpen(0.32, 0, 0.6, 0, 0.9, 1), '#4a8636'],
    [klumpen(0.25, 0.17, 0.72, 0.09, 0.9, 2), '#5a963e'],
    [klumpen(0.23, -0.15, 0.78, -0.1, 0.85, 3), '#52903a'],
  ]);
  // Kiefer: drei gestufte Kegel
  const kegel = (r, h, y) => new THREE.ConeGeometry(r, h, 6, 1, true).translate(0, y + h / 2, 0);
  const kiefer = zusammen([[stamm(0.035, 0.05, 0.22, 3), '#5b3f28'],
    [kegel(0.3, 0.38, 0.16), '#2c6034'], [kegel(0.23, 0.34, 0.4), '#33693a'], [kegel(0.15, 0.3, 0.64), '#3a7440']]);
  // Palme: schlanker, gebogener Stamm aus 4 Stuecken, oben 7 haengende Wedel
  const teile = [], biege = (t) => 0.16 * t * t;          // seitliche Biegung nach Hoehe
  const H = 0.86, NS = 4;
  for (let k = 0; k < NS; k++) {
    const t0 = k / NS, t1 = (k + 1) / NS, r0 = 0.04 - t0 * 0.018, r1 = 0.04 - t1 * 0.018;
    const st = new THREE.CylinderGeometry(r1, r0, H / NS, 4, 1, true);
    const neig = Math.atan2(biege(t1) - biege(t0), H / NS);
    st.rotateZ(-neig).translate(biege((t0 + t1) / 2), H * (t0 + t1) / 2, 0);
    teile.push([st, k % 2 ? '#9a8460' : '#8c7754']);
  }
  const kopf = new THREE.Vector3(biege(1), H, 0);
  teile.push([klumpen(0.045, kopf.x, kopf.y - 0.02, 0, 1, 4), '#5a4630']);
  for (let k = 0; k < 7; k++) {
    const w = new THREE.PlaneGeometry(1, 1, 4, 1), P = w.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const t = P.getX(i) + 0.5, seite = P.getY(i);            // t 0..1 entlang des Wedels
      const breite = 0.075 * Math.sin(Math.PI * Math.min(1, t * 1.15)) + 0.008;
      const L = 0.5 + (k % 3) * 0.05;
      P.setXYZ(i, t * L, 0.13 * Math.sin(t * 2.2) - 0.42 * t * t * t, seite * breite * 2);
    }
    w.computeVertexNormals();
    w.rotateY(k * 2 * Math.PI / 7 + (k % 2) * 0.2).translate(kopf.x, kopf.y, kopf.z);
    teile.push([w, k % 2 ? '#5f9a3c' : '#4c8834']);
  }
  const palme = zusammen(teile);
  // Busch: niedrig und breit (Sumpf)
  const busch = zusammen([[klumpen(0.5, 0, 0.35, 0, 0.65, 5), '#4f7a34'], [klumpen(0.36, 0.3, 0.3, 0.15, 0.6, 6), '#5c8738']]);
  // einfache Formen fuer die Ferne (gleiche Groesse und Farbe, viel weniger Dreiecke)
  const laubF = zusammen([[stamm(0.05, 0.06, 0.42, 3), '#6b4a2e'], [klumpen(0.36, 0, 0.66, 0, 0.9, 1), '#4e8a38']]);
  const kieferF = zusammen([[new THREE.ConeGeometry(0.3, 0.85, 5, 1, true).translate(0, 0.575, 0), '#306637']]);
  const palmeF = zusammen([[stamm(0.03, 0.04, 0.86, 3).rotateZ(-0.08).translate(0.03, 0, 0), '#9a8460'],
    [new THREE.ConeGeometry(0.3, 0.18, 6, 1, true).rotateX(Math.PI).translate(0.08, 0.8, 0), '#4f8a34']]);
  const buschF = zusammen([[klumpen(0.5, 0, 0.35, 0, 0.65, 5), '#527d35']]);
  BAEUME = [laub, kiefer, palme, busch];
  BAEUME.fern = [laubF, kieferF, palmeF, buschF];
  return BAEUME;
}
/* gemeinsame Baum-Materialien mit leichtem Wiegen im Wind (nur im Vertex-Shader, kostet kaum etwas) */
const WIND = { value: 0 };
let BAUM_MATS = null;
function baumMaterialien() {
  if (BAUM_MATS) return BAUM_MATS;
  const staerke = [0.035, 0.025, 0.06, 0.015];
  return (BAUM_MATS = staerke.map((st, art) => {
    const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: art === 2 ? THREE.DoubleSide : THREE.FrontSide });
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uZeit = WIND;
      sh.vertexShader = 'uniform float uZeit;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec2 ip = vec2(instanceMatrix[3][0], instanceMatrix[3][2]);
          float wb = sin(uZeit * 1.4 + ip.x * 0.045 + ip.y * 0.031) + 0.4 * sin(uZeit * 2.3 + ip.x * 0.11);
          float hy = max(transformed.y, 0.0);
          transformed.x += wb * ${st.toFixed(3)} * hy * hy;
          transformed.z += wb * ${(st * 0.5).toFixed(3)} * hy * hy;
        #endif`);
    };
    m.customProgramCacheKey = () => 'baum-wind-' + art;
    return m;
  }));
}
/* Hubschrauber-Landeplatz: eigenes Zeichen (Kreis mit grossem H) */
let HELI_GEO = null, HELI_TEX = null;
function heliForm() {
  if (HELI_GEO) return HELI_GEO;
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  const g = cv.getContext('2d');
  g.fillStyle = '#3b4148'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
  g.lineWidth = 12; g.strokeStyle = '#f2c230'; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.stroke();
  g.fillStyle = '#ffffff';
  g.fillRect(78, 62, 26, 132); g.fillRect(152, 62, 26, 132); g.fillRect(100, 114, 56, 26);
  HELI_TEX = new THREE.CanvasTexture(cv);
  HELI_TEX.colorSpace = THREE.SRGBColorSpace;
  HELI_TEX.anisotropy = 4;
  return (HELI_GEO = new THREE.CircleGeometry(1, 32).rotateX(-Math.PI / 2));
}
const geteilt = (geo) => geo === KASTEN || geo === HELI_GEO || (BAEUME && (BAEUME.includes(geo) || BAEUME.fern.includes(geo)));
const geteiltMat = (m) => !!(BAUM_MATS && BAUM_MATS.includes(m)) || m === GEB_MAT || m === RING_MAT || m === BAHN_MAT;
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
  const o = Object.assign({ leaveZoom: 5.5, tilt: 65, tileUrl: (z, x, y) => `tiles/${z}/${x}/${y}.jpg`,
    iconUrl: () => null, color: () => '#888888', onPick: null, onLeave: null, ownIconsOnly: false, lang: 'de' }, opts);
  const en = String(o.lang).toLowerCase().startsWith('en');
  const a = A = { container, o, en, chunks: new Map(), laeuft: 0, aus: false, manuell: false };

  // DOM
  const wrap = document.createElement('div');
  wrap.className = 'karte3d';
  wrap.style.cssText = 'position:absolute;inset:0;overflow:hidden;touch-action:none;background:#' + DUNST.toString(16);
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none';
  const hinweis = document.createElement('div');
  hinweis.innerHTML = en ? HINWEIS_EN : HINWEIS;
  hinweis.style.cssText = 'position:absolute;left:0;right:0;bottom:0;padding:4px 8px calc(env(safe-area-inset-bottom) + 4px);font:11px/1.3 system-ui,sans-serif;color:#fff;text-align:center;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.55));pointer-events:none;text-shadow:0 1px 2px rgba(0,0,0,.6)';
  hinweis.querySelector('a').style.cssText = 'color:#ffd27a;pointer-events:auto';
  const laden = document.createElement('div');
  laden.textContent = en ? 'Loading 3D …' : '3D wird geladen …';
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
  scene.background = new THREE.Color(DUNST);
  scene.fog = new THREE.Fog(DUNST, 4000, 9000);
  const camera = a.camera = new THREE.PerspectiveCamera(50, 1, 2, 40000);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c4bc, 0.78));
  const sonne = new THREE.DirectionalLight(0xfff3e0, 0.62);
  sonne.position.set(-0.5, 1, -0.45).multiplyScalar(1000);     // aus Nordwesten wie die Kartenschattierung
  scene.add(sonne);

  // Himmel: Kuppel mit Verlauf (Dunst am Horizont, Blau oben), folgt der Kamera
  a.himmel = himmelKuppel();
  scene.add(a.himmel);

  // Wasser: ruhig und glatt, leichter Glanz
  const wasser = new THREE.Mesh(new THREE.PlaneGeometry(90000, 90000),
    new THREE.MeshPhongMaterial({ color: 0x3aa8c8, transparent: true, opacity: 0.3, shininess: 70, specular: 0x6f8c99, depthWrite: false }));
  wasser.rotation.x = -Math.PI / 2;
  wasser.position.set((IDX.minX + IDX.minX + IDX.nx * IDX.chunk) / 2, 0.05, -(IDX.maxY + IDX.maxY - IDX.ny * IDX.chunk) / 2);
  wasser.renderOrder = 2;
  scene.add(wasser);

  // Hubschrauber-Landeplaetze (fest zur Landschaft, unabhaengig vom Punktfilter)
  landeplaetze(a);

  // Hintergrund-Landschaft (grob, Zoom-3-Bild), damit nie etwas leer ist
  hintergrund(a);

  // Gruppen
  a.welt = new THREE.Group(); scene.add(a.welt);
  a.punkte = new THREE.Group(); scene.add(a.punkte);
  a.tiefe = new THREE.Group(); scene.add(a.tiefe);

  // Steuerung
  const controls = a.controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.1;
  controls.screenSpacePanning = false;
  controls.zoomToCursor = true;
  controls.maxPolarAngle = THREE.MathUtils.degToRad(80);
  controls.touches = { ONE: -1, TWO: -1 };
  controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
  controls.addEventListener('change', () => klemme(a));
  touchSteuerung(a);
  tippen(a);

  a.ro = new ResizeObserver(() => groesse(a));
  a.ro.observe(container);
  groesse(a);

  if (o.highlight) a.hlIds = [].concat(o.highlight);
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

/* Gelaendehoehe in Szenen-Einheiten (geladenes Stueck, sonst grobes Gitter), Wasser = 0 */
function gelaendeY(a, x, z) {
  const wx = x, wy = -z;
  const i = Math.floor((wx - IDX.minX) / IDX.chunk), j = Math.floor((IDX.maxY - wy) / IDX.chunk);
  const c = a.chunks.get(i + '_' + j);
  const m = c && c.hoehe ? c.hoehe(wx - (IDX.minX + i * IDX.chunk), (IDX.maxY - j * IDX.chunk) - wy) : grobHoehe(wx, wy);
  return Math.max(0, m) * VEX;
}

function klemme(a) {
  const t = a.controls.target, cam = a.camera.position;
  // Drehpunkt liegt auf dem Gelaende (sonst kreist die Kamera um einen Punkt im Berg)
  const ty = gelaendeY(a, t.x, t.z);
  cam.y += ty - t.y; t.y = ty;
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
  a.controls.target.set(v.x, gelaendeY(a, v.x, -v.y), -v.y);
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

/* ------------------------------------------------------------------ Himmel */
function himmelKuppel() {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
    uniforms: { oben: { value: new THREE.Color(HIMMEL_OBEN) }, unten: { value: new THREE.Color(DUNST) } },
    vertexShader: 'varying vec3 vR; void main(){ vR = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    // Farben direkt als sRGB ausgeben, damit der Horizont genau die Nebelfarbe trifft
    fragmentShader: 'uniform vec3 oben; uniform vec3 unten; varying vec3 vR; vec3 s(vec3 c){ return pow(c, vec3(1.0/2.2)); }\n' +
      'void main(){ float h = normalize(vR).y; gl_FragColor = vec4(mix(s(unten), s(oben), smoothstep(0.0, 0.2, h)), 1.0); }',
  });
  const k = new THREE.Mesh(new THREE.SphereGeometry(20000, 24, 12), m);
  k.renderOrder = -10; k.frustumCulled = false;
  return k;
}

/* ------------------------------------------------------------------ Landeplaetze */
function landeplaetze(a) {
  const n = LANDE.length;
  if (!n) return;
  const m = new THREE.InstancedMesh(heliForm(), new THREE.MeshLambertMaterial({ map: HELI_TEX, transparent: true, alphaTest: 0.5,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), n);
  m.frustumCulled = false;
  m.renderOrder = 3;
  a.helis = m;
  for (let k = 0; k < n; k++) heliSetzen(a, k, null);
  a.scene.add(m);
}
const R_HELI = 11;
function heliSetzen(a, k, c) {      // c = geladenes Stueck (Hoehen) oder null = verstecken
  const d = new THREE.Object3D(), [x, y, dach, bx, by] = LANDE[k];
  if (!c) d.scale.setScalar(0);
  else {
    const x0 = IDX.minX + c.i * IDX.chunk, y0 = IDX.maxY - c.j * IDX.chunk;
    const nah = bx !== undefined && Math.hypot(bx - x, by - y) < 14;
    const px = nah ? (x + bx) / 2 : x, py = nah ? (y + by) / 2 : y;
    const basis = Math.max(LAND, c.hoehe(px - x0, y0 - py)) * VEX;
    d.position.set(px, basis + (dach > 0 ? dach + 0.3 : 0.5), -py);
    d.scale.setScalar(R_HELI);
  }
  d.updateMatrix();
  a.helis.setMatrixAt(k, d.matrix);
  a.helis.instanceMatrix.needsUpdate = true;
}
function helisImStueck(a, c, an) {
  if (!a.helis) return;
  const x0 = IDX.minX + c.i * IDX.chunk, y1 = IDX.maxY - c.j * IDX.chunk;
  LANDE.forEach(([x, y], k) => { if (x >= x0 && x < x0 + IDX.chunk && y <= y1 && y > y1 - IDX.chunk) heliSetzen(a, k, an ? c : null); });
}

/* ------------------------------------------------------------------ Hintergrund */
function grobMin(i, j) {          // kleinste Hoehe im Umkreis +-2 Punkte (Meter)
  const g = IDX.grob; let m = 1e9;
  for (let y = Math.max(0, j - 2); y <= Math.min(g.h - 1, j + 2); y++)
    for (let x = Math.max(0, i - 2); x <= Math.min(g.w - 1, i + 2); x++) m = Math.min(m, GROB[y * g.w + x] / 10);
  return m;
}
async function hintergrund(a) {
  // nur jeder 2. Punkt des groben Gitters (128 Einheiten), das reicht fuer die Ferne
  const g = IDX.grob, sp = 2, w = Math.floor((g.w - 1) / sp) + 1, h = Math.floor((g.h - 1) / sp) + 1, st = g.step * sp;
  const geo = new THREE.PlaneGeometry((w - 1) * st, (h - 1) * st, w - 1, h - 1);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++)
    { p.setY(j * w + i, Math.max(-12, grobMin(i * sp, j * sp)) * VEX - 4); }   // unter dem feinen Gelaende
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

/* Ringe aus einem int16-Strom lesen: L Ringe, je n Punkte zu je `k` Werten */
function leseRinge(S, o, k) {
  const L = S[o++], ringe = [];
  for (let r = 0; r < L; r++) {
    const n = S[o++], pts = [];
    for (let i = 0; i < n; i++, o += k) pts.push(S.subarray(o, o + k));
    ringe.push(pts);
  }
  return [ringe, o];
}
function dreiecke(ringe) {         // Ohr-Schneiden (three.js) mit Loechern
  const aussen = ringe[0].map(q => new THREE.Vector2(q[0], q[1]));
  const loecher = ringe.slice(1).map(r => r.map(q => new THREE.Vector2(q[0], q[1])));
  try { return THREE.ShapeUtils.triangulateShape(aussen, loecher); } catch (_) { return []; }
}
let GEB_MAT = null;
function gebaeudeMaterial() {
  return GEB_MAT || (GEB_MAT = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
}
function gebaeudeGeo(S, A, ng, x0, y0, hoehe) {
  const pos = [], col = [], f = new THREE.Color();
  let o = 0;
  for (let b = 0; b < ng; b++) {
    let ringe; [ringe, o] = leseRinge(S, o, 2);
    for (const r of ringe) for (const q of r) { q.lx = q[0] / 4; q.ly = q[1] / 4; }
    const au = ringe[0];
    let mx = 0, my = 0; for (const q of au) { mx += q.lx; my += q.ly; } mx /= au.length; my /= au.length;
    const unten = Math.max(LAND, hoehe(mx, my)) * VEX - 1.5, oben = unten + 1.5 + A[4 * b];
    f.setRGB(A[4 * b + 1] / 255, A[4 * b + 2] / 255, A[4 * b + 3] / 255, THREE.SRGBColorSpace).offsetHSL(0, -0.02, 0.16);
    const P = (lx, y, ly, k) => { pos.push(x0 + lx, y, -(y0 - ly)); col.push(f.r * k, f.g * k, f.b * k); };
    // Waende: unten Schatten, oben eine helle Dachkante (0,9 m)
    const kante = oben - 0.9;
    for (const r of ringe) for (let i = 0; i < r.length; i++) {
      const p = r[i], q = r[(i + 1) % r.length];
      P(p.lx, unten, p.ly, 0.5); P(q.lx, unten, q.ly, 0.5); P(q.lx, kante, q.ly, 0.78);
      P(p.lx, unten, p.ly, 0.5); P(q.lx, kante, q.ly, 0.78); P(p.lx, kante, p.ly, 0.78);
      P(p.lx, kante, p.ly, 1.12); P(q.lx, kante, q.ly, 1.12); P(q.lx, oben, q.ly, 1.12);
      P(p.lx, kante, p.ly, 1.12); P(q.lx, oben, q.ly, 1.12); P(p.lx, oben, p.ly, 1.12);
    }
    // Dach
    const alle = ringe.flat();
    for (const t of dreiecke(ringe)) for (const k of t) P(alle[k].lx, oben, alle[k].ly, 1.02);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
/* Bruecken der Schnellstrasse: sauberer Asphalt in einer Farbe, heller Randstein oben an den Seiten */
let BAHN_MAT = null;
function bahnMaterial() {
  return BAHN_MAT || (BAHN_MAT = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
}
const ASPHALT = new THREE.Color('#4a4d53'), WAND = new THREE.Color('#7a7d82'), KANTE = new THREE.Color('#d4d2cb');
function bahnGeo(S, nb, x0, y0, CH, hoehe) {
  const pos = [], col = [], tp = [], tuv = [];
  let o = 0;
  const P = (lx, y, ly, f) => { pos.push(x0 + lx, y, -(y0 - ly)); col.push(f.r, f.g, f.b); };
  const T = (lx, y, ly) => { tp.push(x0 + lx, y, -(y0 - ly)); tuv.push(lx / CH, 1 - ly / CH); };
  for (let b = 0; b < nb; b++) {
    let ringe; [ringe, o] = leseRinge(S, o, 3);
    for (const r of ringe) for (const q of r) {
      q.lx = q[0] / 4; q.ly = q[1] / 4;
      q.y = Math.max(LAND, hoehe(q.lx, q.ly)) * VEX + q[2] / 10;   // Fahrbahn-Oberkante
    }
    const alle = ringe.flat();
    for (const t of dreiecke(ringe)) for (const k of t) T(alle[k].lx, alle[k].y + 0.15, alle[k].ly);
    for (const r of ringe) for (let i = 0; i < r.length; i++) {      // Seiten 1,5 m, oben heller Randstein 0,45 m
      const p = r[i], q = r[(i + 1) % r.length];
      const pu = p.y - 1.5, qu = q.y - 1.5, pk = p.y - 0.3, qk = q.y - 0.3, po = p.y + 0.15, qo = q.y + 0.15;
      P(p.lx, pu, p.ly, WAND); P(q.lx, qu, q.ly, WAND); P(q.lx, qk, q.ly, WAND);
      P(p.lx, pu, p.ly, WAND); P(q.lx, qk, q.ly, WAND); P(p.lx, pk, p.ly, WAND);
      P(p.lx, pk, p.ly, KANTE); P(q.lx, qk, q.ly, KANTE); P(q.lx, qo, q.ly, KANTE);
      P(p.lx, pk, p.ly, KANTE); P(q.lx, qo, q.ly, KANTE); P(p.lx, po, p.ly, KANTE);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  const d = new THREE.BufferGeometry();
  d.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3));
  d.setAttribute('uv', new THREE.Float32BufferAttribute(tuv, 2));
  d.computeVertexNormals();
  return [d, g];
}

function baueStueck(a, c, buf) {
  const N = IDX.cv + 1, ST = IDX.step, CH = IDX.chunk;
  // Format K3D3: Kopf 6 x uint32, Hoehen, Gebaeude-Umrisse, Schnellstrassen-Flaechen, Baeume
  const kopf = new Uint32Array(buf.slice(4, 28));
  const [ng, nb, nt, lg, lb] = kopf;
  let o = 28;
  const hs = new Int16Array(buf.slice(o, o + N * N * 2)); o += N * N * 2;
  const gebS = new Int16Array(buf.slice(o, o + lg * 2)); o += lg * 2;
  const bahnS = new Int16Array(buf.slice(o, o + lb * 2)); o += lb * 2;
  const bau = new Uint16Array(buf.slice(o, o + nt * 4)); o += nt * 4;
  const gebA = new Uint8Array(buf.slice(o, o + ng * 4)); o += ng * 4;
  const bauS = new Uint8Array(buf.slice(o, o + nt)); o += nt;
  const bauT = new Uint8Array(buf.slice(o, o + nt));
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
  // Gebaeude: glatte Umrisse, flaches Dach, Waende unten etwas dunkler
  if (ng) {
    const g = gebaeudeGeo(gebS, gebA, ng, x0, y0, hoehe);
    c.gebaeude = new THREE.Mesh(g, gebaeudeMaterial());
    grp.add(c.gebaeude);
  }
  // erhoehte Schnellstrasse: glatte Flaeche mit Hoehe je Punkt (sanfte Rampen), Kartentextur oben
  if (nb) {
    const [oben, seiten] = bahnGeo(bahnS, nb, x0, y0, CH, hoehe);
    c.bahnMat = bodenMaterial(false, true);
    c.bahnMat.polygonOffset = true; c.bahnMat.polygonOffsetFactor = -1; c.bahnMat.polygonOffsetUnits = -2;
    grp.add(new THREE.Mesh(oben, c.bahnMat), new THREE.Mesh(seiten, bahnMaterial()));
  }
  // Baeume: je Art ein InstancedMesh (Laubbaum, Kiefer, Palme)
  c.baeume = [];
  if (nt) {
    const formen = baumFormen(), mats = baumMaterialien(), zahl = [0, 0, 0, 0];
    for (let k = 0; k < nt; k++) zahl[Math.min(3, bauT[k])]++;
    const SK = [[1, 1, 1], [0.62, 1.2, 0.62], [1.05, 1.3, 1.05], [1.5, 1, 1.5]];
    const meshes = zahl.map((n, art) => {
      if (!n) return null;
      const m = new THREE.InstancedMesh(formen[art], mats[art], n);
      m.count = 0;
      return m;
    });
    // gemischte Reihenfolge: weiter weg wird nur ein Teil gezeigt (m.count), der bleibt gleichmaessig verteilt
    const folge = Array.from({ length: nt }, (_, k) => k);
    for (let k = nt - 1; k > 0; k--) { const r = ((k * 2654435761 + c.i * 97 + c.j) >>> 0) % (k + 1); [folge[k], folge[r]] = [folge[r], folge[k]]; }
    for (const k of folge) {
      const art = Math.min(3, bauT[k]), m = meshes[art];
      const lx = bau[2 * k] / 2, ly = bau[2 * k + 1] / 2;
      const r1 = ((k * 2654435761) >>> 0) / 4294967296, r2 = ((k * 2246822519 + 7) >>> 0) / 4294967296;
      const s = bauS[k] * (0.75 + r2 * 0.55), sk = SK[art];
      dummy.position.set(x0 + lx, Math.max(0.2, hoehe(lx, ly)) * VEX - 0.3, -(y0 - ly));
      dummy.scale.set(s * sk[0] * (0.9 + r1 * 0.2), s * sk[1], s * sk[2] * (1.1 - r1 * 0.2));
      dummy.rotation.set(0, r1 * 6.283, 0);
      dummy.updateMatrix();
      m.setMatrixAt(m.count, dummy.matrix);
      const l = 0.78 + r1 * 0.42;                        // Helligkeit und Ton leicht verschieden
      farbe.setRGB(l * (0.9 + r2 * 0.22), l, l * (0.86 + (1 - r2) * 0.14));
      m.setColorAt(m.count, farbe);
      m.count++;
    }
    for (const [art, m] of meshes.entries()) if (m) {
      m.computeBoundingSphere(); m.userData.voll = m.count; c.baeume.push(m); grp.add(m);
      // Fern-Form teilt sich Lage und Farbe mit der nahen Form
      const f = new THREE.InstancedMesh(formen.fern[art], mats[art], 1);
      f.instanceMatrix = m.instanceMatrix; f.instanceColor = m.instanceColor; f.count = m.count;
      f.boundingSphere = m.boundingSphere; f.userData.voll = m.count; f.userData.fern = true; f.visible = false;
      c.baeume.push(f); grp.add(f);
    }
  }
  a.welt.add(grp);
  helisImStueck(a, c, true);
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
  if (c.bahnMat) { c.bahnMat.map = tex; c.bahnMat.needsUpdate = true; }
  if (alt) alt.dispose();
  c.stufe = stufe;
}

/* Gelaende-Material: Gruen der Karte kraeftiger und waermer machen */
/* farbig = true: mit Vertex-Farben (Seiten der erhoehten Schnellstrasse dunkler) */
function bodenMaterial(farbig, deck) {
  const m = new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: !!farbig, side: (farbig || deck) ? THREE.DoubleSide : THREE.FrontSide });
  m.onBeforeCompile = (sh) => {
    const vs = sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        vHoehe = (modelMatrix * vec4(transformed, 1.0)).y;`);
    sh.vertexShader = 'varying float vHoehe;\n' + vs;
    sh.fragmentShader = 'varying float vHoehe;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      {
        vec3 c = diffuseColor.rgb;
        // Asphalt: Kartenfarben grob in sRGB beurteilen
        vec3 s = pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
        float hell = (s.r + s.g + s.b) / 3.0, satt0 = max(s.r, max(s.g, s.b)) - min(s.r, min(s.g, s.b));
        // Schnellstrasse: hell und leicht warm (Sand ist dunkler und gelber, Strassen sind blaeulich)
        float bahn = smoothstep(0.735, 0.765, hell) * smoothstep(-0.012, 0.008, s.r - s.b) * (1.0 - smoothstep(0.13, 0.17, s.r - s.b));
        ${deck ? 'bahn = 1.0;' : ''}
        float rand = smoothstep(0.14, 0.2, s.r - s.b) * smoothstep(0.72, 0.76, hell) * smoothstep(0.0, 0.03, s.r - s.g);
        float weg = (1.0 - smoothstep(0.05, 0.08, satt0)) * smoothstep(0.77, 0.8, hell) * (1.0 - smoothstep(0.0, 0.03, s.r - s.b));
        float linie = smoothstep(0.84, 0.88, hell) * bahn;
        vec3 asphalt = mix(vec3(0.07, 0.075, 0.085), vec3(0.15, 0.155, 0.16), linie);
        c = mix(c, asphalt, bahn);
        c = mix(c, vec3(0.36, 0.36, 0.34), rand * (1.0 - bahn));          // hellerer Rand
        c = mix(c, vec3(0.2, 0.205, 0.215), weg * (1.0 - bahn));        // normale Strassen etwas dunkler
        float gruen = smoothstep(0.0, 0.035, c.g - c.b) * smoothstep(0.02, 0.06, c.g - c.r);
        vec3 satt = vec3(c.r * 0.78, c.g * 1.13, c.b * 0.62);
        c = mix(c, satt, gruen);
        // Wasser: Kartenfarbe durch einen weichen Verlauf nach der Tiefe ersetzen (keine Stufen)
        float wasser = smoothstep(0.1, 0.18, c.g - c.r) * smoothstep(0.02, 0.08, c.b - c.g) * smoothstep(0.6, -0.6, vHoehe);
        float tief = smoothstep(0.5, 14.0, -vHoehe / ${VEX.toFixed(2)});
        vec3 flachW = vec3(0.10, 0.50, 0.58), tiefW = vec3(0.012, 0.13, 0.26);
        vec3 w = mix(flachW, tiefW, tief);
        diffuseColor.rgb = mix(c, w, wasser * 0.88);
      }`);
  };
  m.customProgramCacheKey = () => 'boden-gruen-wasser-asphalt' + (farbig ? '-farbig' : '') + (deck ? '-deck' : '');
  return m;
}

function stueckWeg(a, key) {
  const c = a.chunks.get(key);
  a.chunks.delete(key);
  if (!c || !c.grp) return;
  helisImStueck(a, c, false);
  a.welt.remove(c.grp);
  c.grp.traverse(o => {
    if (o.geometry && !geteilt(o.geometry)) o.geometry.dispose();
    if (o.material && !geteiltMat(o.material)) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
  });
  c.mat = null;
}

function stueckeAktualisieren(a) {
  off.subVectors(a.camera.position, a.controls.target);
  const dist = off.length();
  const t = a.controls.target;
  // Blickpunkt etwas nach vorn schieben, wenn die Kamera geneigt ist
  const vor = new THREE.Vector3(-off.x, 0, -off.z), weit = dist * (0.25 + 0.75 * Math.hypot(off.x, off.z) / Math.max(dist, 1));
  const fx = t.x + (vor.lengthSq() ? vor.normalize().x * weit : 0), fz = t.z + (vor.lengthSq() ? vor.z * weit : 0);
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
    else if (c.baeume) { const e = Math.hypot(mx - t.x, -my - t.z), v = e < 900 + dist * 0.3 && dist < 2400;
      const nah = e < 550 + dist * 0.12;                       // nah: schoene Form, fern: einfache Form, nur jeder zweite
      for (const m of c.baeume) { m.visible = v && (nah !== !!m.userData.fern); m.count = Math.ceil(m.userData.voll * (nah ? 1 : 0.5)); } }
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
  const tiefen = [];
  const loader = new THREE.TextureLoader();
  for (const [kat, liste] of Object.entries(nachKat)) {
    let url = a.o.iconUrl(kat);
    const geld = kat === 'money-spots';
    if (a.o.ownIconsOnly && !/(money-spot|flamingo)\.webp/.test(url || '')) url = null;   // nur selbst gezeichnete Symbole
    const arr = [];
    for (const m of liste) {
      const yb = Math.max(0, grobHoehe(m.x, m.y)) * VEX, y = yb + (geld ? 55 : 38);
      arr.push(m.x, y, -m.y);
      stiele.push(m.x, yb, -m.y, m.x, y, -m.y);
      a.liste.push({ id: m.id, v: new THREE.Vector3(m.x, y, -m.y), yb, gross: geld });
      const h = bodenTiefe(m);
      if (h != null) tiefen.push({ x: m.x, z: -m.y, yb, h });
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
  tiefeSetzen(a, tiefen);
  if (a.hlIds && a.hlIds.length) setHighlight(a.hlIds);
}

/* ------------------------------------------------------------------ Fundorte unter Wasser: Tiefe zeigen
   Nur wenn window.WZ.uw(id) true ist. Bodenhoehe h (m) aus dem Marker oder aus window.GEBIETE (gtadb.org, CC BY 4.0). -300 = Messgrenze -> "300+ m". */
function bodenTiefe(m) {
  // negatives h heisst nur "hier ist Wasser" – zeichnen nur, wenn ein Text sagt, dass der Fund wirklich unter Wasser liegt
  const wz = window.WZ;
  if (!wz || typeof wz.uw !== 'function' || !wz.uw(m.id)) return null;
  let h = m.h;
  if (h == null) { const d = window.GEBIETE && window.GEBIETE.d && window.GEBIETE.d[m.id]; h = d ? d[3] : null; }
  h = Number(h);
  return h != null && isFinite(h) && h < -0.5 ? h : null;
}
function tiefeText(h, en) {
  const t = h <= -299.5 ? '300+' : String(h > -4 ? Math.max(1, Math.floor(-h)) : Math.round(-h));   // Schwimmen zeigt hoechstens 3 m
  return (h <= -4 ? '\u{1F93F} ' : '\u{1F3CA} ') + t + (en ? ' m deep' : ' m tief');   // unter 4 m: schwimmen, ab 4 m: tauchen
}
let TIEF_PUNKT = null;
function tiefeSchild(text) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d');
  const f = 'bold 26px system-ui,"Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
  g.font = f;
  const w = Math.ceil(g.measureText(text).width) + 28;
  cv.width = w; cv.height = 40;
  g.font = f;
  g.fillStyle = 'rgba(8,40,70,0.82)';
  g.beginPath(); g.roundRect(1, 1, w - 2, 38, 19); g.fill();
  g.lineWidth = 2; g.strokeStyle = '#9fe8ff'; g.stroke();
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, w / 2, 21);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return { t, seite: w / 40 };
}
function tiefeSetzen(a, liste) {
  const weg = new Set();
  for (const o of [...a.tiefe.children]) {
    a.tiefe.remove(o);
    if (!o.isSprite) o.geometry.dispose();
    if (o.material.map && o.material.map !== TIEF_PUNKT && !weg.has(o.material.map)) { weg.add(o.material.map); o.material.map.dispose(); }
    o.material.dispose();
  }
  a.schilder = [];
  if (!liste.length) return;
  // gestrichelter Strich von der Oberflaeche bis zum Grund
  const pos = [], pkt = [];
  for (const it of liste) {
    const yu = it.h * VEX;
    pos.push(it.x, it.yb, it.z, it.x, yu, it.z);
    pkt.push(it.x, yu, it.z);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  const l = new THREE.LineSegments(g, new THREE.LineDashedMaterial({ color: 0x9fe8ff, dashSize: 2.2, gapSize: 1.6,
    transparent: true, opacity: 0.9, depthTest: false, depthWrite: false, fog: false }));
  l.computeLineDistances();
  l.frustumCulled = false; l.renderOrder = 8;
  // kleiner Punkt am Grund
  if (!TIEF_PUNKT) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 32;
    const c = cv.getContext('2d');
    c.fillStyle = '#9fe8ff'; c.beginPath(); c.arc(16, 16, 10, 0, 7); c.fill();
    c.lineWidth = 4; c.strokeStyle = '#0b2a45'; c.stroke();
    TIEF_PUNKT = new THREE.CanvasTexture(cv); TIEF_PUNKT.colorSpace = THREE.SRGBColorSpace;
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute('position', new THREE.Float32BufferAttribute(pkt, 3));
  const p = new THREE.Points(pg, new THREE.PointsMaterial({ size: 11, sizeAttenuation: false, map: TIEF_PUNKT,
    transparent: true, alphaTest: 0.2, depthTest: false, depthWrite: false, fog: false }));
  p.frustumCulled = false; p.renderOrder = 8;
  a.tiefe.add(l, p);
  // Schildchen "17 m tief" neben dem Punkt am Grund (nur in der Naehe sichtbar, siehe schritt)
  const gleich = {};
  for (const it of liste) {
    const text = tiefeText(it.h, a.en);
    const s = gleich[text] || (gleich[text] = tiefeSchild(text));
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: s.t, transparent: true, depthTest: false, depthWrite: false,
      fog: false, sizeAttenuation: false }));
    sp.center.set(-0.12, 0.5);                       // rechts neben dem Punkt
    sp.position.set(it.x, it.h * VEX, it.z);
    sp.userData.seite = s.seite;
    sp.renderOrder = 8;
    a.tiefe.add(sp); a.schilder.push(sp);
  }
}

/* ------------------------------------------------------------------ Markierung (wie der Ring der flachen Karte) */
let RING_TEX = null, RING_MAT = null, BODENRING_TEX = null;
function ringBild(boden) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  if (boden) { g.fillStyle = 'rgba(255,79,163,0.28)'; g.beginPath(); g.arc(64, 64, 50, 0, 7); g.fill(); }
  g.lineWidth = 11; g.strokeStyle = '#ff4fa3'; g.beginPath(); g.arc(64, 64, 47, 0, 7); g.stroke();
  g.lineWidth = 5; g.strokeStyle = '#ffffff'; g.beginPath(); g.arc(64, 64, 58.5, 0, 7); g.stroke();
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function setHighlight(ids = []) {
  const a = A; if (!a) return;
  a.hlIds = (Array.isArray(ids) ? ids : [ids]).filter(v => v != null && v !== '');
  if (a.ringe) { a.scene.remove(a.ringe); a.ringe.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== RING_MAT) o.material.dispose(); }); a.ringe = null; }
  if (!a.hlIds.length || !a.liste) return;
  const wahl = a.liste.filter(it => a.hlIds.includes(it.id));
  if (!wahl.length) return;
  RING_TEX = RING_TEX || ringBild(false);
  BODENRING_TEX = BODENRING_TEX || ringBild(true);
  const grp = a.ringe = new THREE.Group();
  // 1) Ring um das Symbol: immer gleich gross am Bildschirm, auch schraeg gut zu sehen
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(wahl.flatMap(it => [it.v.x, it.v.y, it.v.z]), 3));
  const pm = new THREE.PointsMaterial({ size: 64, sizeAttenuation: false, map: RING_TEX, transparent: true, depthTest: false, depthWrite: false });
  const pkt = new THREE.Points(g, pm); pkt.renderOrder = 12; pkt.frustumCulled = false;
  grp.add(pkt); a.ringPunkt = pkt;
  // 2) Ring am Boden: flach auf dem Gelaende, waechst mit dem Abstand
  RING_MAT = RING_MAT || new THREE.MeshBasicMaterial({ map: BODENRING_TEX, transparent: true, depthWrite: false, fog: false,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 });
  const rg = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  a.bodenRinge = wahl.map(it => {
    const m = new THREE.Mesh(rg, RING_MAT);
    m.position.set(it.v.x, it.yb + 0.6, it.v.z); m.renderOrder = 4;
    grp.add(m); return m;
  });
  a.scene.add(grp);
}

/* ------------------------------------------------------------------ Bedienung */
function touchSteuerung(a) {
  const { canvas, camera, controls } = a;
  const rc = new THREE.Raycaster(), ebene = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ndc = new THREE.Vector2();
  const bodenBei = (x, y) => {
    const r = canvas.getBoundingClientRect();
    ndc.set((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    rc.setFromCamera(ndc, camera);
    ebene.constant = -controls.target.y;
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
    if (geste.modus === 'neigen') { a.manuell = true; kugel(s => { s.phi -= (z.my - L.my) * 0.005; }); }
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
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    if (e.button === 2) a.manuell = true;      // rechte Maustaste = selbst neigen/drehen
    if (a.flug && !a.flug.fest) a.flug = null;
  });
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
  WIND.value = t;
  const cam = a.camera.position, tg = a.controls.target;
  off.subVectors(cam, tg);
  const dist = off.length();
  const z = zoomFuerDist(dist, a.container.clientHeight || 600, a.camera.fov);
  // beim Hineinzoomen von selbst flacher blicken (65 -> 75 Grad), solange nicht selbst geneigt
  if (!a.flug && !a.halt && !a.aus && !a.manuell) {
    sph.setFromVector3(off);
    const ziel = THREE.MathUtils.degToRad(Math.max(65, Math.min(75, 65 + (z - 6.2) * 8)));
    if (Math.abs(ziel - sph.phi) > 0.002) {
      sph.phi += (ziel - sph.phi) * Math.min(1, dt * 2.5);
      off.setFromSpherical(sph); cam.copy(tg).add(off); a.camera.lookAt(tg);
    }
  }
  // Kamera nie im Berg
  const boden = gelaendeY(a, cam.x, cam.z) + 15;
  if (cam.y < boden) { cam.y = boden; a.camera.lookAt(tg); }
  // Himmel folgt der Kamera, Dunst nach Abstand
  a.himmel.position.copy(cam);
  a.scene.fog.near = dist * 0.9 + 700;
  a.scene.fog.far = a.scene.fog.near + 3600 + dist * 0.8;
  // Markierung pulsiert leicht
  if (a.ringe) {
    const puls = 1 + 0.14 * Math.sin(t * 5);
    a.ringPunkt.material.size = 64 * puls;
    for (const m of a.bodenRinge) m.scale.setScalar(Math.max(40, dist * 0.11) * puls);
  }
  // Tiefen-Schildchen: feste Groesse am Bildschirm, nur bei Fundorten in der Naehe
  if (a.schilder && a.schilder.length) {
    const hp = a.container.clientHeight || 600;
    const k = 2 * Math.tan(THREE.MathUtils.degToRad(a.camera.fov / 2)) / hp * 22;   // 22 px hoch
    const weit = Math.max(900, dist * 1.4);
    for (const sp of a.schilder) {
      sp.visible = z >= 6.3 && Math.hypot(sp.position.x - tg.x, sp.position.z - tg.z) < weit;
      if (sp.visible) sp.scale.set(k * sp.userData.seite, k, 1);
    }
  }
  // Punktgroesse nach Zoom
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
    if (o.geometry && !geteilt(o.geometry)) o.geometry.dispose();
    if (o.material && !geteiltMat(o.material)) { if (o.material.map && o.material.map !== HELI_TEX && o.material.map !== TIEF_PUNKT && !Object.values(BILDER).includes(o.material.map)) o.material.map.dispose(); o.material.dispose(); }
  });
  a.controls.dispose();
  a.renderer.dispose();
  a.wrap.remove();
}

const api = { open, setView, getView, setMarkers, setHighlight, close, get offen() { return !!A; }, _intern: () => A };
window.Karte3D = api;
export default api;
export { open, setView, getView, setMarkers, setHighlight, close };
