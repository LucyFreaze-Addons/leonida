/* 🔳 Haken und Liste direkt im QR-Code (Wunsch Cheffe 17.12.): kein Vermittler, kein Server, nur scannen.
   Schlüssel stehen als 4-Byte-Prüfwert drin (beide Geräte kennen dieselben Namen), Unbekanntes als Text. Jeder Code wirkt für sich allein.
   Aufbau: Prüfsumme 4 · Version 1 · Nr. 1 · Anzahl 1 · Zeit 4 (s) · Liste · Protokoll der Liste · Haken · Weggenommene · Text (JSON). */
(() => {
/* ---------- QR-Code Version 1–25, Fehlerstufe L, Adresse als Bytes + Ziffern ---------- */
const EC = [0,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26], NB = [0,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12];
const raw = v => { let r = (16 * v + 128) * v + 64; if (v > 1) { const a = (v / 7 | 0) + 2; r -= (25 * a - 10) * a - 55; if (v > 6) r -= 36; } return r; };
const datCw = v => (raw(v) >> 3) - EC[v] * NB[v];
const segBits = (v, b, z) => 4 + (v < 10 ? 8 : 16) + 8 * b + 4 + (v < 10 ? 10 : 12) + (z / 3 | 0) * 10 + [0, 4, 7][z % 3];
function matrix(head, zif, maxV){
  const kopf = new TextEncoder().encode(head); let V = 1; while (V <= maxV && segBits(V, kopf.length, zif.length) > datCw(V) * 8) V++;
  if (V > maxV) throw new Error('QR: zu lang');
  const N = 4 * V + 17, cap = datCw(V) * 8, bits = [], put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push(v >> i & 1); };
  put(4, 4); put(kopf.length, V < 10 ? 8 : 16); kopf.forEach(b => put(b, 8)); put(1, 4); put(zif.length, V < 10 ? 10 : 12);
  for (let i = 0; i < zif.length; i += 3) { const t = zif.substr(i, 3); put(+t, t.length * 3 + 1); }
  put(0, Math.min(4, cap - bits.length)); while (bits.length % 8) bits.push(0);
  const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let p = 236; cw.length < cap / 8; p ^= 236 ^ 17) cw.push(p);
  const mul = (a, b) => { let r = 0; for (let i = 7; i >= 0; i--) { r = r << 1 ^ (r >> 7) * 0x11D; r ^= (b >> i & 1) * a; } return r; };
  const E = EC[V]; let gen = [1]; for (let i = 0, root = 1; i < E; i++, root = mul(root, 2)) { const g = gen.concat(0); for (let j = 0; j < gen.length; j++) g[j + 1] ^= mul(gen[j], root); gen = g; }
  const ecc = d => { const r = d.concat(Array(E).fill(0)); for (let i = 0; i < d.length; i++) { const f = r[i]; if (f) for (let j = 0; j <= E; j++) r[i + j] ^= mul(gen[j], f); } return r.slice(d.length); };
  const ges = raw(V) >> 3, nb = NB[V], kurz = nb - ges % nb, len = (ges / nb | 0) - E, D = [], all = [];
  for (let i = 0, p = 0; i < nb; i++) { const n = len + (i < kurz ? 0 : 1); D.push(cw.slice(p, p + n)); p += n; }
  for (let i = 0; i <= len; i++) for (const d of D) if (i < d.length) all.push(d[i]);
  const C = D.map(ecc); for (let i = 0; i < E; i++) for (const c of C) all.push(c[i]);
  const m = Array.from({length: N}, () => Array(N).fill(0)), fix = Array.from({length: N}, () => Array(N).fill(false)), set = (x, y, v) => { if (x >= 0 && y >= 0 && x < N && y < N) { m[y][x] = v ? 1 : 0; fix[y][x] = true; } };
  for (let i = 0; i < N; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [N - 4, 3], [3, N - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4); }
  if (V > 1) { const a = (V / 7 | 0) + 2, st = Math.ceil((N - 13) / (a * 2 - 2)) * 2, P = [6]; for (let p = N - 7; P.length < a; p -= st) P.splice(1, 0, p);
    P.forEach((x, i) => P.forEach((y, j) => { if (!i && !j || !i && j === a - 1 || i === a - 1 && !j) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); })); }
  if (V > 6) { let r = V; for (let i = 0; i < 12; i++) r = r << 1 ^ (r >> 11) * 0x1F25; const b = V << 12 | r; for (let i = 0; i < 18; i++) { const c = N - 11 + i % 3, d = i / 3 | 0; set(c, d, b >> i & 1); set(d, c, b >> i & 1); } }
  const format = k => { let r = 8 | k; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; const f = ((8 | k) << 10 | r) ^ 0x5412, b = i => f >> i & 1;
    for (let i = 0; i < 6; i++) set(8, i, b(i)); set(8, 7, b(6)); set(8, 8, b(7)); set(7, 8, b(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, b(i));
    for (let i = 0; i < 8; i++) set(N - 1 - i, 8, b(i)); for (let i = 8; i < 15; i++) set(8, N - 15 + i, b(i)); set(8, N - 8, 1); };
  format(0); let n = 0;
  for (let r = N - 1; r >= 1; r -= 2) { if (r === 6) r = 5; for (let v = 0; v < N; v++) for (let j = 0; j < 2; j++) { const x = r - j, y = (r + 1 & 2) === 0 ? N - 1 - v : v; if (!fix[y][x] && n < all.length * 8) { m[y][x] = all[n >> 3] >> 7 - (n & 7) & 1; n++; } } }
  const M = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => ((x / 3 | 0) + (y / 2 | 0)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
  const flip = k => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!fix[y][x] && M[k](x, y) === 0) m[y][x] ^= 1; };
  const cost = () => { let p = 0, dark = 0; for (const g of [a => m[a].join(''), a => m.map(r => r[a]).join('')]) for (let a = 0; a < N; a++) { const s = g(a); for (const r of s.match(/0{5,}|1{5,}/g) || []) p += r.length - 2; for (const t of ['10111010000', '00001011101']) for (let i = s.indexOf(t); i >= 0; i = s.indexOf(t, i + 1)) p += 40; }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { dark += m[y][x]; if (x && y && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) p += 3; } return p + Math.floor(Math.abs(dark * 20 - N * N * 10) / (N * N)) * 10; };
  let best = 0, low = Infinity; for (let k = 0; k < 8; k++) { format(k); flip(k); const c = cost(); flip(k); if (c < low) { low = c; best = k; } } format(best); flip(best);
  return m;
}
function svg(m){ const N = m.length; let d = ''; m.forEach((r, y) => { for (let x = 0; x < N; x++) if (r[x]) { let w = 1; while (r[x + w]) w++; d += `M${x + 4} ${y + 4}h${w}v1h-${w}z`; x += w; } }); return `<svg viewBox="0 0 ${N + 8} ${N + 8}" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`; }

/* ---------- Daten packen ---------- */
const h32 = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h = Math.imul(h ^ h >>> 15, 2246822507); return (h ^ h >>> 13) >>> 0; };
let tab = null;
function namen(){
  if (tab) return tab; tab = new Map(); const E = window.EXTRAS || {}, add = k => { const h = h32(k); if (!h || tab.has(h) && tab.get(h) !== k) tab.set(h, null); else tab.set(h, k); };
  for (const m of markers) { add(m.id); add('m:' + m.id); if (canOwn(m)) add('own:' + m.id); }
  for (const m of MISSIONS) add(m.key); for (const x of MISS) add('mx:' + x.id);
  for (const t in E) if (Array.isArray(E[t])) for (const x of E[t]) { const id = x && (x.id || Array.isArray(x) && x[0]); if (typeof id === 'string') { add('x:' + id); add('x:' + t + '|' + id); add('own:x:' + id); } }
  if (window.KLEID) for (const x of KLEID.suche([''])) { add('x:' + x.id); add('x:kleid|' + x.id); }
  return tab;
}
const kurz = k => { const h = h32(k); return namen().get(h) === k ? h : 0; };
const ZL = [0, 3, 5, 8, 10, 13, 15, 17];
const zuZif = u => { let s = ''; for (let i = 0; i < u.length; i += 7) { const t = u.slice(i, i + 7); let n = 0n; for (const b of t) n = n << 8n | BigInt(b); s += String(n).padStart(ZL[t.length], '0'); } return s; };
function vonZif(s){ const o = []; for (let i = 0; i < s.length; i += 17) { const t = s.substr(i, 17), l = ZL.indexOf(t.length); if (l < 1) throw 0; let n = BigInt(t); const b = []; for (let j = 0; j < l; j++) { b.unshift(Number(n & 255n)); n >>= 8n; } if (n) throw 0; o.push(...b); } return new Uint8Array(o); }
const summe = u => { let h = 2166136261; for (const b of u) h = Math.imul(h ^ b, 16777619); return h >>> 0; };
const u4 = n => [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255], vi = n => { const o = []; n = Math.max(0, Math.round(n)); while (n > 127) { o.push(n % 128 | 128); n = Math.floor(n / 128); } o.push(n); return o; };
function bytes(c, T0, nr, von){
  const o = [2, nr, von, ...u4(T0)], x = {...c.x}, t = {};
  o.push(...vi(c.l.length)); if (c.l.length) o.push(...vi(T0 - c.lt)); for (const k of c.l) { const h = kurz(k); o.push(...u4(h)); if (!h) (x.l = x.l || []).push(k); }
  for (const n of ['p', 'f', 'g']) { const r = c[n].filter(([k]) => kurz(k)); let v = T0; o.push(...vi(r.length)); for (const [k, z, w] of r) { o.push(...u4(kurz(k)), ...vi((v - z) * (n === 'p' ? 2 : 1) + (w ? 1 : 0))); v = z; } for (const [k, z, w] of c[n]) if (!kurz(k)) (t[n] = t[n] || []).push(w ? [k, z, 1] : [k, z]); }
  const j = Object.keys(x).length || Object.keys(t).length ? new TextEncoder().encode(JSON.stringify({...x, t})) : []; o.push(...vi(j.length), ...j);
  return new Uint8Array([...u4(summe(o)), ...o]);
}
function teile(maxV){
  freshen(); const T0 = Math.floor(Date.now() / 1000), sec = v => Math.min(T0, Math.max(1, Math.floor(Math.abs(+v || 1) / 1000))), alt = o => Object.entries(o).map(([k, v]) => [k, sec(v), v < 0 ? 1 : 0]).sort((a, b) => b[1] - a[1]);
  const p = window.PLAN ? PLAN.syncOut() : {l: [], g: {}, t: 0}, A = [];
  for (const k of p.l) A.push(c => { c.l.push(k); c.lt = sec(p.t); return () => c.l.pop(); });
  const rein = n => e => A.push(c => { c[n].push(e); return () => c[n].pop(); });
  alt(p.g).forEach(rein('p'));
  for (const [n, o] of [['tp', trProg], ['mv', msMove], ['mt', Object.fromEntries(Object.entries(LS.get('msMoveT', {})).map(([k, t]) => [k, sec(t)]))]]) for (const k in o) A.push(c => { (c.x[n] = c.x[n] || {})[k] = o[k]; return () => { delete c.x[n][k]; if (!Object.keys(c.x[n]).length) delete c.x[n]; }; });
  alt(found).forEach(([k, t]) => rein('f')([k, t])); alt(gone).forEach(([k, t]) => rein('g')([k, t]));
  const neu = () => ({l: [], lt: 0, p: [], f: [], g: [], x: {}}), L = [neu()], kopf = adr().length, passt = c => segBits(maxV, kopf, Math.ceil(bytes(c, T0, 0, 0).length / 7) * 17) <= datCw(maxV) * 8; let leer = true;
  for (const a of A) { let c = L[L.length - 1]; const weg = a(c); if (!leer && !passt(c)) { weg(); L.push(c = neu()); a(c); } leer = false; }
  return L.map((c, i) => zuZif(bytes(c, T0, i + 1, L.length)));
}
const adr = () => { const l = /^https?:/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname) ? new URL('./', location.href.split(/[?#]/)[0]).href : 'https://lucyfreaze-addons.github.io/leonida/'; return l + '#q='; };
function lies(s){
  const u = vonZif(s); let p = 4; const g4 = () => { p += 4; return (u[p - 4] << 24 | u[p - 3] << 16 | u[p - 2] << 8 | u[p - 1]) >>> 0; }, gv = () => { let n = 0, f = 1, b; do { if (p >= u.length) throw 0; b = u[p++]; n += (b & 127) * f; f *= 128; } while (b & 128); return n; };
  if (u.length < 12 || summe(u.slice(4)) !== (u[0] << 24 | u[1] << 16 | u[2] << 8 | u[3]) >>> 0) throw 0;
  if (u[p++] !== 2) throw 1; const nr = u[p++], von = u[p++], T0 = g4(), T = namen(), d = {now: Date.now(), f: {}, g: {}}, pl = {l: [], g: {}, t: 0}; let fremd = 0;
  const nl = gv(); if (nl) pl.t = (T0 - gv()) * 1000; for (let i = 0; i < nl; i++) { const h = g4(); pl.l.push(h ? T.get(h) || (fremd++, null) : 0); }
  const R = {}; for (const n of ['p', 'f', 'g']) { let v = T0; R[n] = []; for (let i = gv(); i > 0; i--) { const k = T.get(g4()); let x = gv(), w = 0; if (n === 'p') { w = x % 2; x = (x - w) / 2; } v -= x; if (k) R[n].push([k, v, w]); else if (n === 'f') fremd++; } }
  const jl = gv(), j = jl ? JSON.parse(new TextDecoder().decode(u.slice(p, p + jl))) : {}, lt = j.l || [];
  for (const n of ['p', 'f', 'g']) for (const [k, z, w] of R[n].concat(j.t && j.t[n] || [])) if (typeof k === 'string') (n === 'p' ? pl.g : d[n])[k] = (w ? -1 : 1) * z * 1000;
  pl.l = pl.l.map(k => k === 0 ? lt.shift() : k).filter(Boolean); if (j.tp) d.tp = j.tp; if (j.mv) d.mv = j.mv; if (j.mt) d.mt = Object.fromEntries(Object.entries(j.mt).map(([k, t]) => [k, +t * 1000])); if (pl.l.length || Object.keys(pl.g).length) d.pl = pl;
  return {d, nr, von, fremd};
}

/* ---------- Anzeigen ---------- */
function zeigen(fein){
  const B = wlBox('', ''); B.box.querySelector('h2').textContent = '🔳 ' + T('Per QR-Code aufs Handy','To your phone by QR code');
  const L = teile(fein ? 11 : 20); let i = 0; const k = document.createElement('div'); B.box.querySelector('.wls').before(k);
  const mal = () => { const n = L.length;
    k.innerHTML = `<p><b>1.</b> ${T('Code mit der Kamera am Handy scannen und den Link öffnen.','Scan the code with your phone’s camera and open the link.')}<br><b>2.</b> ${T('Am Handy „Übernehmen“ tippen.','Tap "Apply" on your phone.')}${n > 1 ? '<br><b>3.</b> ' + T('Dann hier den nächsten Code zeigen und wieder scannen.','Then show the next code here and scan again.') : ''}</p>
      <div class="wlq" style="width:min(86vw,62vh,${fein ? 400 : 560}px)">${svg(matrix(adr(), L[i], 25))}</div>
      ${n > 1 ? `<div style="display:flex;gap:10px;justify-content:center;align-items:center;margin:8px 0"><button class="btn" data-q="-1" style="width:auto"${i ? '' : ' disabled'}>◀</button><b>${T('Code','Code')} ${i + 1} / ${n}</b><button class="btn main" data-q="1" style="width:auto"${i < n - 1 ? '' : ' disabled'}>${T('Nächster Code','Next code')} ▶</button></div><p class="small">${T('Im ersten Code stecken deine Liste und die neuesten Haken. Hast du erst vor Kurzem übertragen, reicht er meistens.','The first code holds your list and your latest checkmarks. If you transferred recently, it is usually enough.')}</p>` : ''}
      <p class="small">${T('Alles steckt im Bild selbst, es läuft über keinen Server. Übertragen werden Haken, weggenommene Haken, Trophäen-Zähler, verschobene Missionen und die Liste „Als Nächstes“. Vom Handy zum PC nimmst du den Fortschritt-Link.','Everything is in the picture itself, no server is involved. It transfers checkmarks, removed checkmarks, trophy counters, moved missions and the list "Up next". From phone to PC, use the progress link.')}</p>
      ${fein ? '' : `<button class="btn" data-fein>🔍 ${T('Kamera erkennt den Code nicht? Gröbere Codes zeigen','Camera does not read the code? Show simpler codes')}</button>`}`;
    k.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { i = Math.max(0, Math.min(n - 1, i + +b.dataset.q)); mal(); });
    const f = k.querySelector('[data-fein]'); if (f) f.onclick = () => { B.close(); zeigen(true); };
  };
  mal();
}
function nehmen(){
  if (!location.hash.startsWith('#q=')) return; const s = location.hash.slice(3); history.replaceState(null, '', location.pathname + location.search); freshen(true);
  let r; try { r = lies(s); } catch (e) { toast(e === 1 ? T('Dieser Code kommt von einer neueren Version. Bitte Leonida hier neu laden.','This code comes from a newer version. Please reload Leonida here.') : T('Der Code ist unvollständig angekommen. Bitte noch einmal scannen.','The code arrived incomplete. Please scan it again.')); return; }
  const n = Object.keys(r.d.f).length, m = r.d.pl ? r.d.pl.l.length : 0;
  ask(`${T('Haken und Liste vom anderen Gerät übernehmen?','Apply checkmarks and list from the other device?')}${r.von > 1 ? `<br><b>${T('Code','Code')} ${r.nr} / ${r.von}</b>` : ''}<br>✓ <b>${n}</b> ${T('Haken im Code','checkmarks in the code')}${m ? `<br>⭐ <b>${m}</b> ${T('Einträge für „Als Nächstes“','entries for "Up next"')}` : ''}<br>${T('Es gilt immer die letzte Änderung.','The latest change always counts.')}${Object.keys(found).length ? '' : '<br>⚠️ ' + T('Hier sind noch keine Haken. Wenn das nicht stimmt, ist es der falsche Browser.','There are no checkmarks here yet. If that is wrong, this is the wrong browser.')}`, () => {
    const z = applySync(r.d), B = wlBox('', ''); B.box.querySelector('h2').textContent = '✅ ' + T('Übernommen','Applied');
    B.say(`<b>${z.add}</b> ${T('neu','new')}, <b>${z.del}</b> ${T('weggenommen','removed')}${z.mv ? `, 📅 <b>${z.mv}</b> ${T('verschoben','moved')}` : ''}${m ? `<br>⭐ ${T('Die Liste „Als Nächstes“ ist aktualisiert.','The list "Up next" is updated.')}` : ''}${r.nr < r.von ? `<br><br>👉 ${T('Jetzt am anderen Gerät den nächsten Code zeigen und scannen.','Now show the next code on the other device and scan it.')}` : ''}${r.fremd ? `<br><br>⚠️ <b>${r.fremd}</b> ${T('Einträge kennt diese Version noch nicht. Bitte Leonida hier neu laden und noch einmal scannen.','entries are unknown to this version. Please reload Leonida here and scan again.')}` : ''}`);
  }, null, T('Übernehmen','Apply'));
}
document.addEventListener('click', e => { if (e.target.closest('[data-qrweg]')) { if (!Object.keys(found).length && !(window.PLAN && PLAN.get().length)) toast(T('Noch nichts abgehakt','Nothing checked yet')); else zeigen(false); } });
window.addEventListener('hashchange', nehmen);
window.QRWEG = {nehmen, teile, lies, matrix, svg, zeigen};
})();
