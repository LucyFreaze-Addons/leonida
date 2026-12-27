/* Werkzeuge für die Karte und Anzeige (Wünsche Cheffe 12.12.):
   📍 Was ist in der Nähe (Umkreis), 🎲 Zufallsziel, 📝 eigene Notiz-Pins, 🧭 Mini-Routenplaner,
   ☀️ Display wach halten, ▤ Kompaktmodus, 🏆 Trophäen-Rückverweise, ⬆️ Lage (oben/unten/Wasser) aus den Fundort-Texten.
   Läuft nach dem Hauptskript in index.html und nutzt dessen Funktionen (map, byId, found, isFound …).
   Alles bleibt nur auf diesem Gerät (localStorage), nichts geht an einen Server. */
(function(){
'use strict';
const RADIEN = [100, 250, 500, 1000, 2000];
const W = window.WZ = {
  mode: null,                                   // 'near' | 'note' | 'start' (wartet auf Tippen in die Karte)
  pt: LS.get('wzPt', null),                     // gewählter Standort {x, y}
  r: LS.get('wzR', 500),
  all: LS.get('wzAll', false),                  // alle Kategorien statt nur „Was zeigen?“
  sheet: null,                                  // 'menu' | 'near' | 'route' | 'notes'
  back: null,                                   // Popup → zurück zu dieser Liste
  rand: null,
  notes: LS.get('notes', []),
  route: LS.get('route', []),
  wake: null
};
const saveNotes = () => LS.set('notes', W.notes);
const saveRoute = () => { LS.set('route', W.route); LS.set('routeT', Date.now()); };
/* Gelöschte Notizen mit Zeitpunkt merken, damit der WLAN-Abgleich sie auch am anderen Gerät löscht */
function delNote(n){ const g = LS.get('notesGone', {}); g[n.id] = Date.now(); LS.set('notesGone', g); W.notes = W.notes.filter(x => x !== n); W.route = W.route.filter(x => x !== 'wz-note:' + n.id); saveNotes(); saveRoute(); }
const fmtM = d => d >= 1000 ? (d / 1000).toLocaleString(LOC, {maximumFractionDigits: 1}) + ' km' : Math.round(d / 10) * 10 + ' m';
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const noteOf = id => W.notes.find(n => 'wz-note:' + n.id === id);
function posOf(id){ if (String(id).startsWith('wz-note:')) { const n = noteOf(id); return n ? {x: n.x, y: n.y} : null; } const m = byId[id]; return m && !m._hide ? {x: m.x, y: m.y} : null; }
function nameOf(id){ if (String(id).startsWith('wz-note:')) { const n = noteOf(id); return n ? '📝 ' + n.txt.split('\n')[0].slice(0, 60) : '?'; } const m = byId[id]; return m ? (m._de || m.title) : '?'; }
function doneOf(id){ if (String(id).startsWith('wz-note:')) { const n = noteOf(id); return !n || !!n.done; } return isFound(id); }

/* ---------- Oberfläche (wird hier gebaut, damit index.html klein bleibt) ---------- */
const css = document.createElement('style');
css.textContent = `
#ztools{top:210px;font-size:21px}#ztools.on{color:#ffd23f;border-color:#ffd23f}
#wzSheet{position:absolute;left:10px;right:10px;bottom:10px;z-index:6;background:#1f1830f5;border:1px solid var(--line);border-radius:14px;padding:12px;display:none;max-height:45%;overflow:auto}
#wzSheet h3{margin:0 0 8px;font-size:16px;padding-right:28px}
#wzSheet .x{position:absolute;right:8px;top:6px;font-size:20px;color:var(--dim)}
#wzSheet .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#wzSheet .g2 button,.wzb{padding:10px;border-radius:10px;background:var(--bg3);text-align:left}
.wzb.on{background:var(--pink);color:#fff;font-weight:700}
#wzSheet .chipr{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
#wzSheet .chipr button{padding:6px 10px;border-radius:16px;background:var(--bg3);font-size:13px}
#wzSheet .chipr button.on{background:var(--pink);color:#fff;font-weight:700}
.wzl.zeit{background:#7b5cff26;color:#c9b8ff;font-weight:600}
.wzl.geb{background:#3fd6e01a;color:#9be9ef}
#wzSheet .crumb{display:flex;gap:4px;flex-wrap:wrap;align-items:center;font-size:13px;margin:4px 0}#wzSheet .crumb button{padding:4px 8px;border-radius:12px;background:var(--bg3)}#wzSheet .crumb b{padding:4px 8px}
#wzSheet .gl button{display:flex;justify-content:space-between;width:100%;padding:10px;margin:4px 0;border-radius:10px;background:var(--bg3);text-align:left}#wzSheet .gl small{color:var(--dim)}
.wzr{display:flex;align-items:center;gap:8px;padding:7px 2px;border-bottom:1px solid var(--bg3)}
.wzr .n{flex:1;min-width:0;text-align:left}.wzr .n b{font-weight:600}.wzr .n small{display:block;color:var(--dim);font-size:12px}
.wzr .n img{width:16px;height:16px;vertical-align:-3px}
.wzr button.k{flex:none;width:36px;height:34px;border-radius:9px;background:var(--bg3)}
.wzr button.k.on{background:var(--green);color:#06210f}
.wzr.done{opacity:.5}
.wzr .nr{flex:none;width:24px;height:24px;border-radius:12px;background:var(--pink);color:#fff;font-weight:700;font-size:12px;display:flex;align-items:center;justify-content:center}
#wzHint{position:absolute;left:10px;right:64px;top:58px;z-index:6;background:#3a1f10f2;border:1px solid var(--orange);border-radius:12px;padding:8px 10px;font-size:14px;display:none}
#wzHint .row{display:flex;gap:6px;margin-top:6px}#wzHint button{padding:7px 10px;border-radius:9px;background:var(--bg3)}
#wzHint button.ok{background:var(--pink);color:#fff;font-weight:700}
#wzCross{position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;z-index:5;pointer-events:none;display:none;border:2px solid #fff;border-radius:50%;box-shadow:0 0 0 2px #000a}
#wzCross::before,#wzCross::after{content:'';position:absolute;background:#fff;box-shadow:0 0 2px #000}
#wzCross::before{left:15px;top:-10px;width:2px;height:52px}#wzCross::after{top:15px;left:-10px;height:2px;width:52px}
.wzl{display:inline-block;margin-top:4px;font-size:12px;padding:2px 7px;border-radius:10px;background:#20324a;color:#cfe6ff}
.wzl.down{background:#3b2a1a;color:#ffd9b0}.wzl.roof{background:#2a2346;color:#d9ccff}.wzl.in{background:#2b3140;color:#cfe0ff}
#zfilt{top:260px;font-size:19px}#zfilt.on{color:#ffd23f;border-color:#ffd23f;background:#3a2c10}
#zroute{top:310px;font-size:19px;display:none}#zroute.on{border-color:var(--pink);background:#3a1030}#zroute.off::after{content:'';position:absolute;left:5px;right:5px;top:50%;height:3px;margin-top:-1px;border-radius:2px;background:#ff4d6d;box-shadow:0 0 0 1px #000a;transform:rotate(-45deg)}
#wzSheet .gl button.amp{background-repeat:no-repeat}
#wzSheet details summary{cursor:pointer;padding:8px 0;font-weight:600}.wzl.water{background:#123a44;color:#b9f3ff}
.wznote{background:var(--bg2);border:1px solid var(--line);border-left:4px solid #ffd23f;border-radius:12px;padding:10px;margin-bottom:8px}
.wznote.done{opacity:.55}.wznote .tx{white-space:pre-wrap;word-wrap:break-word}
.wznote .links button{margin-top:6px}
#wzTxt{width:100%;min-height:90px;margin-top:8px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--text);padding:8px;font:inherit}
/* Kompaktmodus: Listen zeigen nur Name und Haken, Tippen auf den Namen klappt Details auf */
body.kompakt .item{padding:5px 7px;margin-bottom:3px;gap:7px;border-radius:9px}
body.kompakt .item .chk{width:26px;height:26px;font-size:14px;border-radius:7px}
body.kompakt .item .txt .t{font-size:14px}
body.kompakt .item:not(.auf) :is(.pics,.desc,.fund,.tip,.mdesc,.fcred,.src,.alt,.troph-orig,.wzl){display:none}
body.kompakt .item:not(.auf) .txt>.s~.s{display:none}
body.kompakt .item:not(.auf) :is(.act .cam,.act .web){display:none}
body.kompakt .item .ownb{padding:2px 6px;font-size:12px}
/* Kompakt: Sprung-Links (📍 Karte, 📜 Anleitung, 🔢/🚗 Extras, 🏆 Trophäe, Kategorie) und Haken bleiben sichtbar,
   nur Fotos/Foto-Links erst beim Aufklappen (Wunsch Cheffe 14.12.) */
body.kompakt .item:not(.auf) .links:not(:has([data-jp],.pchkw,[data-jm],[data-jx],[data-trj],[data-cat],[data-xt],.mk,.ownb)){display:none}
body.kompakt .item:not(.auf) .links>:not([data-jp],.pchkw,[data-jm],[data-jx],[data-trj],[data-cat],[data-xt],.mk,.ownb){display:none}
body.kompakt .item .act button{padding:3px;font-size:15px}
body.kompakt .card{padding:10px;margin-bottom:8px}
body.kompakt .sum{padding:8px;margin-bottom:8px}
body.kompakt .item .txt .t{cursor:pointer}`;
document.head.appendChild(css);
const vMap = $('#vMap');
vMap.insertAdjacentHTML('beforeend', `<button class="mbtn" id="ztools" aria-label="${T('Werkzeuge','Tools')}">🧭</button><button class="mbtn" id="zfilt" aria-label="${T('Filter','Filter')}">🎛️</button><button class="mbtn" id="zroute" aria-label="${T('Route ein- oder ausblenden','Show or hide route')}" title="${T('Route ein- oder ausblenden','Show or hide route')}">🛣️</button><div id="wzSheet"></div><div id="wzHint"></div><div id="wzCross"></div>`);
const sheet = $('#wzSheet'), hint = $('#wzHint');
$('#ztools').onclick = () => W.sheet ? closeSheet() : openMenu();
$('#zfilt').onclick = () => W.sheet === 'filter' ? closeSheet() : openFilter();
/* 🛣️ Route ein-/ausblenden (Wunsch Cheffe 27.12.): W.f.hide = Linie und Nummern weg, die Stopps bleiben gespeichert */
W.hatRoute = () => W.route.some(id => posOf(id) && !doneOf(id));
W.routeAn = () => !W.f.hide && W.hatRoute();
W.nurRoute = () => W.f.only && W.routeAn();
W.setRoute = an => { W.f.hide = !an; saveF(); if (!an && W.sheet === 'route') closeSheet(); else if (W.sheet === 'filter') openFilter(); else drawMarkers(); };
W.katAn = () => { if (!W.nurRoute()) return; W.f.only = false; saveF(); toast(T('🛣️ „Nur Route zeigen“ ist jetzt aus, damit du deine Auswahl siehst', '🛣️ "Show route only" is now off so you can see your selection')); };
$('#zroute').onclick = () => { const an = !W.routeAn(); W.setRoute(an); toast(an ? T('🛣️ Route eingeblendet', '🛣️ Route shown') : T('🛣️ Route ausgeblendet, deine Stopps bleiben gespeichert', '🛣️ Route hidden, your stops stay saved')); };

function closeSheet(){ W.sheet = null; sheet.style.display = 'none'; $('#ztools').classList.remove('on'); drawMarkers(); }
function openSheet(kind, html){
  W.sheet = kind; sheet.innerHTML = `<button class="x">✕</button>` + html; sheet.style.display = 'block'; $('#ztools').classList.add('on');
  $('#popup').style.display = 'none'; map.sel = null;
  sheet.querySelector('.x').onclick = closeSheet;
  drawMarkers();
}
function center(){ if (M3D.open && window.Karte3D) { const v = window.Karte3D.getView(); return {x: v.x, y: v.y}; } return {x: map.cx, y: map.cy}; }
function goTo(p, z){ if (M3D.open && window.Karte3D) window.Karte3D.setView({x: p.x, y: p.y}); else { map.cx = p.x; map.cy = p.y; if (z) map.z = Math.max(map.z, z); renderMap(); } }

/* ---------- Tippen in die Karte abwarten ---------- */
function waitTap(mode){
  W.mode = mode; closeSheet();
  const txt = {near: T('📍 Tippe auf deine Position in der Karte.', '📍 Tap your position on the map.'),
               note: T('📝 Tippe dorthin, wo die Notiz hin soll.', '📝 Tap where the note should go.'),
               start: T('🏁 Tippe auf den Startpunkt der Route.', '🏁 Tap the starting point of the route.')}[mode];
  hint.innerHTML = `${txt}<div class="small" style="color:var(--dim)">${T('Oder die Karte verschieben und das Fadenkreuz nehmen.', 'Or move the map and use the crosshair.')}</div><div class="row"><button class="ok" id="wzMid">⊕ ${T('Fadenkreuz nehmen', 'Use crosshair')}</button><button id="wzNo">${T('Abbrechen', 'Cancel')}</button></div>`;
  hint.style.display = 'block'; $('#wzCross').style.display = 'block';
  $('#wzMid').onclick = () => tapDone(center());
  $('#wzNo').onclick = () => { stopWait(); };
}
function stopWait(){ W.mode = null; hint.style.display = 'none'; $('#wzCross').style.display = 'none'; }
function tapDone(p){
  const mode = W.mode; stopWait();
  if (mode === 'near') { W.pt = p; LS.set('wzPt', p); openNear(); }
  else if (mode === 'start') { W.pt = p; LS.set('wzPt', p); openRoute(); }
  else if (mode === 'note') editNote(null, p);
}
/* aus tapAt() in index.html: true = erledigt, sonst normal weiter */
W.tap = function(px, py){
  const s = k(), p = {x: map.cx + (px - map.W / 2) / s, y: map.cy - (py - map.H / 2) / s};
  if (W.mode) { tapDone(p); return true; }
  for (const n of W.notes) { const [x, y] = toScreen(n.x, n.y); if (Math.hypot(x - px, y - py) < 20) { openNote('wz-note:' + n.id); return true; } }
  // Gebietsname angetippt? Nur wenn kein Fundort direkt darunter liegt
  if (W._lab && W._lab.length && !(map._vis || []).some(([m, x, y]) => Math.hypot(x - px, y - py) < 13)) {
    const L = W._lab.find(b => px >= b[0] && px <= b[2] && py >= b[1] && py <= b[3]);
    if (L) { W.ar = {lv: L[4], name: L[5]}; LS.set('wzAr', W.ar); openArea(); return true; }
  }
  return false;
};

/* ---------- Werkzeug-Menü ---------- */
function openMenu(){
  const nOpen = W.notes.filter(n => !n.done).length, nr = W.route.filter(id => !doneOf(id)).length;
  openSheet('menu', `<h3>🧭 ${T('Werkzeuge', 'Tools')}</h3><div class="g2">
    <button id="wmNear">📍 ${T('Was ist in der Nähe?', 'What is nearby?')}</button>
    <button id="wmArea">🗺️ ${T('Gebiet wählen', 'Choose an area')}</button>
    <button id="wmRand">🎲 ${T('Zufallsziel', 'Random target')}</button>
    <button id="wmNote">📝 ${T('Notiz-Pin setzen', 'Place a note pin')}</button>
    <button id="wmNotes">📒 ${T('Meine Notizen', 'My notes')} (${nOpen})</button>
    <button id="wmRoute">🧭 ${T('Route', 'Route')} (${nr} ${T('Stopps', 'stops')})</button>
    <button id="wmWake" class="${W.wakeOn() ? 'on wzb' : ''}">☀️ ${T('Display an lassen', 'Keep screen on')}: ${W.wakeOn() ? T('an', 'on') : T('aus', 'off')}</button>
  </div><div class="small" style="margin-top:8px;color:var(--dim)">${T('Gesucht wird in den Kategorien von „Was zeigen?“. Nur Offenes wird gezeigt. Notizen und Route bleiben auf diesem Gerät.', 'Searches the categories from "What to show?". Only open things are shown. Notes and route stay on this device.')}</div>`);
  $('#wmNear').onclick = () => W.pt ? openNear() : waitTap('near');
  $('#wmRand').onclick = () => randomPick(false);
  $('#wmArea').onclick = () => openArea();
  $('#wmNote').onclick = () => waitTap('note');
  $('#wmNotes').onclick = () => { closeSheet(); ex.tab = 'notiz'; LS.set('exTab', 'notiz'); show('vExtra'); };
  $('#wmRoute').onclick = openRoute;
  $('#wmWake').onclick = () => W.setWake(!W.wakeOn()).then(openMenu);
}

/* ---------- 📍 In der Nähe ---------- */
function pool(){
  const seen = new Set(), out = [];
  const cats = W.all ? Object.keys(byCat) : [...mapCats];
  for (const c of cats) for (const m of (byCat[c] || []).concat(altByCat[c] || [])) {
    const key = m._dupOf || m.id; if (seen.has(key) || isFound(m.id)) continue; seen.add(key); out.push(m);
  }
  return out;
}
function nearList(){ return W.pt ? pool().map(m => [m, dist(m, W.pt)]).filter(a => a[1] <= W.r).sort((a, b) => a[1] - b[1]) : []; }
function rowHtml(m, d, nr){
  const inR = W.route.includes(m.id), L = lageOf(m.id);
  return `<div class="wzr${isFound(m.id) ? ' done' : ''}" data-wid="${esc(m.id)}">${nr ? `<span class="nr">${nr}</span>` : ''}<button class="n" data-wgo="${esc(m.id)}"><b>${catIcon(m.category, '')} ${esc(m._de || m.title)}</b><small>${esc(catInfo(m.category)[1])}${d != null ? ' · ' + fmtM(d) : ''}${L ? ' · ' + L.ic + ' ' + esc(L.w) : ''}</small></button><button class="k${isFound(m.id) ? ' on' : ''}" data-wf="${esc(m.id)}" title="${T('Gefunden', 'Found')}">✓</button>${nr ? `<button class="k" data-wrm="${esc(m.id)}" title="${T('Aus der Route', 'Remove from route')}">✕</button>` : `<button class="k${inR ? ' on' : ''}" data-wr="${esc(m.id)}" title="${T('Zur Route', 'Add to route')}">${inR ? '🧭' : '➕'}</button>`}</div>`;
}
function openNear(){
  const l = nearList(), byC = {};
  for (const a of l) (byC[a[0].category] = byC[a[0].category] || []).push(a);
  let h = `<h3>📍 ${T('In der Nähe: noch offen', 'Nearby: still open')} (${l.length})</h3>
    <div class="chipr">${RADIEN.map(r => `<button data-wrad="${r}"${r === W.r ? ' class="on"' : ''}>${fmtM(r)}</button>`).join('')}</div>
    <label class="tog" style="font-size:13px"><input type="checkbox" id="wzAll"${W.all ? ' checked' : ''}>${T('Alle Kategorien (nicht nur „Was zeigen?“)', 'All categories (not only "What to show?")')}</label>
    <div class="g2" style="margin:8px 0"><button id="wnRand">🎲 ${T('Zufällig von hier', 'Random from here')}</button><button id="wnAll">➕ ${T('Alle in die Route', 'All into the route')}</button><button id="wnPos">📍 ${T('Position ändern', 'Change position')}</button><button id="wnRoute">🧭 ${T('Route zeigen', 'Show route')}</button></div>`;
  if (!l.length) h += `<div class="empty">${T('Hier ist im Umkreis nichts mehr offen 🎉 Größeren Umkreis wählen oder „Alle Kategorien“.', 'Nothing open within this radius 🎉 Choose a bigger radius or "All categories".')}</div>`;
  const order = Object.keys(byC).sort((a, b) => byC[a][0][1] - byC[b][0][1]);
  for (const c of order) {
    h += `<div class="set">${catIcon(c, '')} ${esc(catInfo(c)[1])}<span>${byC[c].length}</span></div>`;
    for (const [m, d] of byC[c].slice(0, 60)) h += rowHtml(m, d);
  }
  openSheet('near', h);
  sheet.querySelectorAll('[data-wrad]').forEach(b => b.onclick = () => { W.r = +b.dataset.wrad; LS.set('wzR', W.r); openNear(); });
  $('#wzAll').onchange = e => { W.all = e.target.checked; LS.set('wzAll', W.all); openNear(); };
  $('#wnRand').onclick = () => randomPick(true);
  $('#wnAll').onclick = () => { let n = 0; for (const [m] of l.slice(0, 40)) if (!W.route.includes(m.id)) { W.route.push(m.id); n++; } saveRoute(); toast(T(`🧭 ${n} Stopps in die Route`, `🧭 ${n} stops added to the route`)); openNear(); };
  $('#wnPos').onclick = () => waitTap('near');
  $('#wnRoute').onclick = openRoute;
  // Karte so zoomen, dass der Kreis passt
  if (!M3D.open && W.pt) { const want = Math.log2(Math.min(map.W * 0.45, map.H * 0.21) / W.r * 128); map.z = Math.min(5.8, Math.max(2.5, want)); map.cx = W.pt.x; map.cy = W.pt.y - map.H * 0.225 / k(); renderMap(); }
}
sheet.addEventListener('click', e => {
  const go = e.target.closest('[data-wgo]'); if (go) { const id = go.dataset.wgo; W.back = W.sheet; if (String(id).startsWith('wz-note:')) { openNote(id); return; } sheet.style.display = 'none'; W.sheet = null; map.hl = id; const m = byId[id]; goTo(m, 5); openPopup(id); return; }
  const f = e.target.closest('[data-wf]'); if (f) { const id = f.dataset.wf; if (String(id).startsWith('wz-note:')) { const n = noteOf(id); if (n) { n.done = !n.done; n.e = Date.now(); saveNotes(); } } else setFound(id, !isFound(id)); refresh(); return; }
  const r = e.target.closest('[data-wr]'); if (r) { const id = r.dataset.wr, i = W.route.indexOf(id); if (i >= 0) W.route.splice(i, 1); else W.route.push(id); saveRoute(); refresh(); return; }
  const rm = e.target.closest('[data-wrm]'); if (rm) { W.route = W.route.filter(x => x !== rm.dataset.wrm); saveRoute(); refresh(); return; }
});
function refresh(){ const st = sheet.scrollTop; if (W.sheet === 'near') openNear(); else if (W.sheet === 'route') openRoute(true); else if (W.sheet === 'area') openArea(true); sheet.scrollTop = st; drawMarkers(); }

/* ---------- 🎲 Zufallsziel ---------- */
function randomPick(near){
  const l = near === 'area' ? areaList() : near && W.pt ? nearList().map(a => a[0]) : pool();
  if (!l.length) { toast(T('Nichts Offenes gefunden 🎉', 'Nothing open found 🎉')); return; }
  let m = l[Math.floor(Math.random() * l.length)];
  if (l.length > 1 && m.id === W.rand) m = l[(l.indexOf(m) + 1) % l.length];
  W.rand = m.id; W.randNear = near; W.back = null; closeSheet();
  map.hl = m.id; goTo(m, 5.2); openPopup(m.id);
  const g = geb(m.id); toast(`🎲 ${catInfo(m.category)[1]}${g ? ' · ' + dn(g.n || g.l || g.c) : ''}${W.pt ? ' · ' + fmtM(dist(m, W.pt)) : ''}`);
}

/* ---------- Popup-Zusätze (aus openPopup) ---------- */
W.popup = function(id, p){
  if (W.sheet) { W.back = W.sheet; sheet.style.display = 'none'; W.sheet = null; $('#ztools').classList.remove('on'); }
  const L = lageOf(id);
  if (L) { const sm = p.querySelector('.small'); if (sm) sm.insertAdjacentHTML('afterend', `<div class="wzl ${L.k}">${L.ic} ${esc(L.lab)}</div>`); }
  const G = geb(id); if (G) G.uw = uw(id);
  if (G) { const sm = p.querySelector('.small'); if (sm) sm.insertAdjacentHTML('afterend', gebLine(G)); }
  if (ZEIT[id]) { const sm = p.querySelector('.small'); if (sm) sm.insertAdjacentHTML('afterend', zeitHtml(id)); }
  const inR = W.route.includes(id);
  let h = `<button id="wpR"${inR ? ' class="ok"' : ''}>${inR ? '🧭 ✓ ' + T('In der Route', 'In route') : '➕ ' + T('Zur Route', 'Add to route')}</button>`;
  if (W.rand === id) h += `<button id="wpRand">🎲 ${T('Noch eins', 'Another one')}</button>`;
  if (G && (G.n || G.l || G.c)) h += `<button id="wpGeb">🗺️ ${esc(dn(G.n || G.l || G.c))}</button>`;
  if (W.back) h += `<button id="wpBack">↩ ${T('Zur Liste', 'Back to list')}</button>`;
  p.insertAdjacentHTML('beforeend', `<div class="row">${h}</div>`);
  $('#wpR').onclick = () => { const i = W.route.indexOf(id); if (i >= 0) W.route.splice(i, 1); else W.route.push(id); saveRoute(); openPopup(id); };
  const gb = $('#wpGeb'); if (gb) gb.onclick = () => { closePopupWZ(); W.ar = G.n ? {lv: 'n', name: G.n} : G.l ? {lv: 'l', name: G.l} : {lv: 'c', name: G.c}; LS.set('wzAr', W.ar); openArea(); };
  const rb = $('#wpRand'); if (rb) rb.onclick = () => randomPick(W.randNear);
  const bb = $('#wpBack'); if (bb) bb.onclick = () => { const b = W.back; W.back = null; $('#popup').style.display = 'none'; map.sel = null; b === 'route' ? openRoute() : b === 'area' ? openArea(true) : b === 'notes' ? (ex.tab = 'notiz', show('vExtra')) : openNear(); };
};

/* ---------- 🧭 Mini-Routenplaner: nächster Nachbar + 2-opt ---------- */
function ordered(){
  const ids = W.route.filter(id => posOf(id)); if (ids.length < 2) return ids;
  const P = ids.map(posOf);
  let cur = W.pt || P[0]; const left = ids.map((_, i) => i), ord = [];
  while (left.length) { let bi = 0, bd = Infinity; left.forEach((i, j) => { const d = dist(cur, P[i]); if (d < bd) { bd = d; bi = j; } }); const i = left.splice(bi, 1)[0]; ord.push(i); cur = P[i]; }
  // 2-opt für einen offenen Weg (Start fest, Ende frei)
  const S = W.pt, pt = i => i < 0 ? S : P[ord[i]], dd = (a, b) => (a && b) ? dist(a, b) : 0;
  for (let run = 0, better = true; better && run < 40; run++) {
    better = false;
    for (let i = S ? 0 : 1; i < ord.length - 1; i++) for (let j = i + 1; j < ord.length; j++) {
      const a = pt(i - 1), b = pt(i), c = pt(j), d = j + 1 < ord.length ? pt(j + 1) : null;
      if (dd(a, c) + dd(b, d) + 1e-6 < dd(a, b) + dd(c, d)) { ord.splice(i, j - i + 1, ...ord.slice(i, j + 1).reverse()); better = true; }
    }
  }
  return ord.map(i => ids[i]);
}
function openRoute(keep){
  W.route = W.route.filter(id => posOf(id)); saveRoute();
  if (W.f.hide) { W.f.hide = false; saveF(); }   // wer die Route öffnet, will sie sehen
  const ord = ordered(), open = ord.filter(id => !doneOf(id));
  let total = 0, prev = W.pt, legs = {};
  for (const id of open) { const p = posOf(id); if (prev) { legs[id] = dist(prev, p); total += legs[id]; } prev = p; }
  W.ord = open;
  let h = `<h3>🧭 ${T('Route', 'Route')}: ${open.length} ${T('Stopps', 'stops')}${total ? ' · ' + T('ca. ', 'approx. ') + fmtM(total) + T(' Luftlinie', ' as the crow flies') : ''}</h3>
    <div class="g2" style="margin-bottom:8px"><button id="wrStart">🏁 ${W.pt ? T('Start ändern', 'Change start') : T('Start setzen', 'Set start')}</button><button id="wrFit">🗺️ ${T('Ganze Route zeigen', 'Show whole route')}</button><button id="wrClean">🧹 ${T('Erledigte raus', 'Remove done')} (${ord.length - open.length})</button><button id="wrClear">🗑 ${T('Route leeren', 'Clear route')}</button></div>`;
  if (!ord.length) h += `<div class="empty">${T('Noch keine Stopps. Bei jedem Punkt auf der Karte gibt es „➕ Zur Route“, und in „Was ist in der Nähe?“ die ➕-Knöpfe.', 'No stops yet. Every map spot has "➕ Add to route", and "What is nearby?" has ➕ buttons.')}</div>`;
  open.forEach((id, i) => { if (String(id).startsWith('wz-note:')) { const n = noteOf(id); h += `<div class="wzr" data-wid="${esc(id)}"><span class="nr">${i + 1}</span><button class="n" data-wgo="${esc(id)}"><b>${esc(nameOf(id))}</b><small>${T('Eigene Notiz', 'Own note')}${legs[id] ? ' · ' + fmtM(legs[id]) : ''}</small></button><button class="k" data-wf="${esc(id)}">✓</button><button class="k" data-wrm="${esc(id)}">✕</button></div>`; } else h += rowHtml(byId[id], legs[id], i + 1); });
  if (open.length) {
    const pm = W.planMap || {};
    h += `<div class="g2" style="margin-top:8px"><button id="wrOnly" class="${W.f.only ? 'wzb on' : ''}">👁️ ${T('Nur Route zeigen', 'Show route only')}: ${W.f.only ? T('an', 'on') : T('aus', 'off')}</button>${open.some(id => pm[id]) ? `<button id="wrPlan">⭐ ${T('Reihenfolge in meine Liste', 'Use this order in my list')}</button>` : ''}</div>`;
    const weg = wegList(open);
    h += `<details id="wrWeg"${W.wegAuf ? ' open' : ''}><summary>🧺 ${T('Auf dem Weg noch sammelbar', 'Still collectible along the way')} (${weg.length})</summary>${weg.length ? weg.map(m => rowHtml(m, null)).join('') : `<div class="empty">${T('Nichts Offenes direkt am Weg.', 'Nothing open right along the way.')}</div>`}<div class="small" style="color:var(--dim)">${T('Offene Sammelsachen höchstens 150 m neben der Linie, der Reihe nach. ➕ nimmt sie in die Route.', 'Open collectibles at most 150 m from the line, in order. ➕ adds them to the route.')}</div></details>`;
    W.weg = W.wegAuf ? weg.map(m => m.id) : [];
  }
  if (open.length) h += `<div class="small" style="margin-top:8px;color:var(--dim)">${T('Die Reihenfolge rechnet die App selbst: immer zum nächsten Stopp, danach Umwege glätten. Abgehakte Stopps fallen aus der Linie.', 'The app works out the order itself: always the nearest stop next, then smooths detours. Checked stops drop out of the line.')}</div>`;
  openSheet('route', h);
  $('#wrStart').onclick = () => waitTap('start');
  $('#wrFit').onclick = fitRoute;
  $('#wrClean').onclick = () => { W.route = W.route.filter(id => !doneOf(id)); saveRoute(); openRoute(); };
  $('#wrClear').onclick = () => ask(T('Alle Stopps aus der Route nehmen?', 'Remove all stops from the route?'), () => { W.route = []; W.planMap = {}; LS.set('wzPlanMap', {}); saveRoute(); openRoute(); });
  const wo = $('#wrOnly'); if (wo) wo.onclick = () => { W.f.only = !W.f.only; W.f.hide = false; saveF(); openRoute(true); };
  const wp = $('#wrPlan'); if (wp) wp.onclick = () => { const pm = W.planMap || {}, ks = [...new Set(W.ord.map(id => pm[id]).filter(Boolean))]; if (window.PLAN && ks.length) { PLAN.order(ks); toast(T('⭐ Deine Liste hat jetzt die Reihenfolge der Route', '⭐ Your list now follows the route order')); } };
  const ww = $('#wrWeg'); if (ww) ww.ontoggle = () => { if (W.wegAuf !== ww.open) { W.wegAuf = ww.open; openRoute(true); } };
  if (!keep) fitRoute();
}
function fitRoute(){
  const P = (W.ord || []).map(posOf).filter(Boolean).concat(W.pt ? [W.pt] : []); if (!P.length) return;
  if (M3D.open) leave3D();
  const xs = P.map(p => p.x), ys = P.map(p => p.y), w = Math.max(200, Math.max(...xs) - Math.min(...xs)), hh = Math.max(200, Math.max(...ys) - Math.min(...ys));
  map.z = Math.min(5.8, Math.max(2, Math.log2(Math.min(map.W / (w * 1.25), map.H * 0.46 / (hh * 1.1)) * 128)));
  map.cx = (Math.max(...xs) + Math.min(...xs)) / 2; map.cy = (Math.max(...ys) + Math.min(...ys)) / 2 - map.H * 0.225 / k();
  renderMap();
}

/* ---------- Zeichnen (am Ende von drawMarkers) ---------- */
W.draw = function(){
  if (!map.W || curView !== 'vMap') return;
  const r = map.z < 3.5 ? 3.5 : map.z < 5 ? 5.5 : 8;
  const zr = $('#zroute'), hat = W.hatRoute(), an = W.routeAn(); zr.style.display = hat ? 'block' : 'none'; zr.classList.toggle('on', an); zr.classList.toggle('off', !an);
  drawAreas();
  // Umkreis
  if (W.pt && W.sheet === 'near') {
    const [x, y] = toScreen(W.pt.x, W.pt.y), rr = W.r * k();
    ctx.beginPath(); ctx.arc(x, y, rr, 0, 7); ctx.fillStyle = '#3fd6e022'; ctx.fill(); ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.strokeStyle = '#3fd6e0'; ctx.stroke(); ctx.setLineDash([]);
  }
  // Route
  if (an) {
    const ids = W.sheet === 'route' && W.ord ? W.ord : ordered().filter(id => !doneOf(id));
    const P = ids.map(posOf).filter(Boolean), pts = (W.pt ? [W.pt] : []).concat(P).map(p => toScreen(p.x, p.y));
    if (pts.length > 1) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.lineWidth = 4; ctx.strokeStyle = '#000a'; ctx.stroke(); ctx.lineWidth = 2.5; ctx.strokeStyle = '#ff4fa3'; ctx.setLineDash([9, 6]); ctx.stroke(); ctx.setLineDash([]); }
    P.forEach((p, i) => { const [x, y] = toScreen(p.x, p.y); ctx.beginPath(); ctx.arc(x, y - r - 11, 9, 0, 7); ctx.fillStyle = '#ff4fa3'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), x, y - r - 7); ctx.textAlign = 'start'; });
  }
  // Standort
  if (W.pt && (W.sheet === 'near' || W.sheet === 'route' || an)) { const [x, y] = toScreen(W.pt.x, W.pt.y); ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fillStyle = '#2f7cff'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke(); }
  // Notiz-Pins
  for (const n of W.notes) {
    const [x, y] = toScreen(n.x, n.y); if (x < -30 || y < -30 || x > map.W + 30 || y > map.H + 30) continue;
    ctx.globalAlpha = n.done ? 0.45 : 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y - 14); ctx.lineTo(x + 7, y - 14); ctx.closePath(); ctx.fillStyle = '#ffd23f'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y - 18, 11, 0, 7); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#000b'; ctx.stroke();
    ctx.font = '13px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#000'; ctx.fillText('📝', x, y - 13); ctx.textAlign = 'start';
    if (map.z >= 5) { ctx.font = 'bold 12px sans-serif'; const t = n.txt.split('\n')[0].slice(0, 28); ctx.lineWidth = 3; ctx.strokeStyle = '#000c'; ctx.strokeText(t, x + 14, y - 14); ctx.fillStyle = '#ffe680'; ctx.fillText(t, x + 14, y - 14); }
    ctx.globalAlpha = 1;
  }
};
/* 3D: Notizen als gelbe Punkte mitgeben */
W.m3d = () => W.notes.filter(n => !n.done || !hideFound).map(n => ({id: 'wz-note:' + n.id, x: n.x, y: n.y, category: 'wz-note'}));
W.pick = id => { if (String(id).startsWith('wz-note:')) { openNote(id); return true; } return false; };

/* ---------- 📝 Notizen ---------- */
function editNote(id, p){
  const n = id ? noteOf(id) : null;
  ask(`<b>📝 ${n ? T('Notiz ändern', 'Edit note') : T('Neue Notiz', 'New note')}</b><textarea id="wzTxt" maxlength="500" placeholder="${T('z. B. Tattoo-Studio mit dem Drachen-Motiv, Truhe auf dem Dach …', 'e.g. tattoo parlor with the dragon design, chest on the roof …')}">${n ? esc(n.txt) : ''}</textarea>`, () => {
    const t = ($('#wzTxt').value || '').trim(); if (!t) { toast(T('Leere Notiz nicht gespeichert', 'Empty note not saved')); return; }
    if (n) { n.txt = t; n.e = Date.now(); } else W.notes.push({id: Date.now().toString(36), x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10, txt: t, t: Date.now()});
    saveNotes(); toast(T('📝 Notiz gespeichert', '📝 Note saved')); drawMarkers(); if (curView === 'vExtra') renderExtra();
  }, null, T('Speichern', 'Save'));
  setTimeout(() => { const ta = $('#wzTxt'); if (ta) ta.focus(); }, 50);
}
function openNote(id){
  const n = noteOf(id); if (!n) return;
  if (curView !== 'vMap') { show('vMap'); }
  const p = $('#popup'); map.sel = null;
  if (W.sheet) { W.back = W.back || W.sheet; sheet.style.display = 'none'; W.sheet = null; }
  p.innerHTML = `<button class="x">✕</button><div class="t">📝 ${T('Meine Notiz', 'My note')}</div><div class="small">${new Date(n.t).toLocaleString(LOC, {day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'})}${W.pt ? ' · ' + fmtM(dist(n, W.pt)) : ''}</div>
    <div class="fund" style="white-space:pre-wrap">${esc(n.txt)}</div>
    <div class="row"><button id="wnD"${n.done ? '' : ' class="ok"'}>${n.done ? T('↺ Wieder offen', '↺ Open again') : T('✓ Erledigt', '✓ Done')}</button><button id="wnE">✏️ ${T('Ändern', 'Edit')}</button><button id="wnX">🗑 ${T('Löschen', 'Delete')}</button></div>
    <div class="row"><button id="wnR">${W.route.includes(id) ? '🧭 ✓ ' + T('In der Route', 'In route') : '➕ ' + T('Zur Route', 'Add to route')}</button><button id="wnL">📒 ${T('Alle Notizen', 'All notes')}</button>${W.back ? `<button id="wnB">↩ ${T('Zur Liste', 'Back to list')}</button>` : ''}</div>`;
  p.style.display = 'block';
  p.querySelector('.x').onclick = () => { p.style.display = 'none'; };
  $('#wnD').onclick = () => { n.done = !n.done; n.e = Date.now(); saveNotes(); openNote(id); drawMarkers(); };
  $('#wnE').onclick = () => editNote(id);
  $('#wnX').onclick = () => ask(T('Diese Notiz löschen?', 'Delete this note?'), () => { delNote(n); p.style.display = 'none'; drawMarkers(); toast(T('Notiz gelöscht', 'Note deleted')); });
  $('#wnR').onclick = () => { const i = W.route.indexOf(id); if (i >= 0) W.route.splice(i, 1); else W.route.push(id); saveRoute(); openNote(id); drawMarkers(); };
  $('#wnL').onclick = () => { p.style.display = 'none'; ex.tab = 'notiz'; LS.set('exTab', 'notiz'); show('vExtra'); };
  const bb = $('#wnB'); if (bb) bb.onclick = () => { const b = W.back; W.back = null; p.style.display = 'none'; b === 'route' ? openRoute() : b === 'area' ? openArea(true) : openNear(); };
  goTo(n); drawMarkers();
}
function notesTab(){
  const open = W.notes.filter(n => !n.done), done = W.notes.filter(n => n.done);
  let h = `<div class="sum"><div class="big">📝 ${open.length} ${T('offen', 'open')}${done.length ? ` · ${done.length} ${T('erledigt', 'done')}` : ''}</div><div class="c">${T('Eigene Merker auf der Karte, z. B. „hier gibt es das Tattoo“. Neue setzt du auf der Karte mit 🧭 → „Notiz-Pin setzen“.', 'Your own markers on the map, e.g. "this is where the tattoo is". Place new ones on the map with 🧭 → "Place a note pin".')}</div></div>
    <button class="btn main" data-wnn="1">📝 ${T('Neue Notiz auf der Karte setzen', 'Place a new note on the map')}</button>`;
  if (!W.notes.length) h += `<div class="empty">${T('Noch keine Notizen.', 'No notes yet.')}</div>`;
  for (const n of open.concat(done).sort((a, b) => (a.done - b.done) || b.t - a.t)) {
    const id = 'wz-note:' + n.id;
    h += `<div class="wznote${n.done ? ' done' : ''}"><div class="tx">${esc(n.txt)}</div><div class="small" style="color:var(--dim);margin-top:4px">${new Date(n.t).toLocaleDateString(LOC)}${n.done ? ' · ✓ ' + T('erledigt', 'done') : ''}</div>
      <div class="links"><button data-wnmap="${id}">🗺️ ${T('Auf der Karte', 'On the map')}</button><button data-wnd="${id}">${n.done ? '↺ ' + T('Wieder offen', 'Open again') : '✓ ' + T('Erledigt', 'Done')}</button><button data-wne="${id}">✏️ ${T('Ändern', 'Edit')}</button><button data-wnr="${id}">${W.route.includes(id) ? '🧭 ✓' : '➕ ' + T('Route', 'Route')}</button><button data-wnx="${id}">🗑</button></div></div>`;
  }
  h += `<div class="card" style="margin-top:12px"><h2>💾 ${T('Notizen mitnehmen', 'Take notes along')}</h2><p class="small">${T('Notizen sind nur auf diesem Gerät. Zum Mitnehmen kopieren und am anderen Gerät hier einfügen.', 'Notes are only on this device. To move them, copy and paste them here on the other device.')}</p>
    <button class="btn" data-wnexp="1">📋 ${T('Notizen kopieren', 'Copy notes')}</button><textarea id="wzImp" placeholder="${T('Kopierte Notizen hier einfügen …', 'Paste copied notes here …')}"></textarea><button class="btn" data-wnimp="1">${T('Einlesen', 'Import')}</button></div>`;
  return h;
}
$('#vExtra').addEventListener('click', e => {
  const b = e.target.closest('[data-wnn],[data-wnmap],[data-wnd],[data-wne],[data-wnr],[data-wnx],[data-wnexp],[data-wnimp]'); if (!b) return;
  const d = b.dataset, id = d.wnmap || d.wnd || d.wne || d.wnr || d.wnx, n = id && noteOf(id);
  if (d.wnn) { show('vMap'); waitTap('note'); return; }
  if (d.wnmap) { W.back = null; show('vMap'); openNote(id); return; }
  if (d.wnd && n) { n.done = !n.done; n.e = Date.now(); saveNotes(); renderExtra(); return; }
  if (d.wne && n) { editNote(id); return; }
  if (d.wnr) { const i = W.route.indexOf(id); if (i >= 0) W.route.splice(i, 1); else W.route.push(id); saveRoute(); renderExtra(); return; }
  if (d.wnx && n) { ask(T('Diese Notiz löschen?', 'Delete this note?'), () => { delNote(n); renderExtra(); }); return; }
  if (d.wnexp) { const t = 'LEONIDA-NOTIZEN1:' + JSON.stringify(W.notes); if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast(T('In die Zwischenablage kopiert', 'Copied to clipboard')), () => { $('#wzImp').value = t; }); else $('#wzImp').value = t; return; }
  if (d.wnimp) {
    const t = ($('#wzImp').value || '').trim(); let l = null;
    try { if (t.startsWith('LEONIDA-NOTIZEN1:')) l = JSON.parse(t.slice(17)); } catch (err) {}
    if (!Array.isArray(l)) { toast(T('Das sind keine kopierten Notizen', 'These are not copied notes')); return; }
    let c = 0; for (const x of l) if (x && x.id && typeof x.txt === 'string' && isFinite(x.x) && isFinite(x.y) && !W.notes.some(o => o.id === x.id)) { W.notes.push({id: String(x.id).slice(0, 20), x: +x.x, y: +x.y, txt: x.txt.slice(0, 500), t: +x.t || Date.now(), done: !!x.done}); c++; }
    saveNotes(); toast(T(`✓ ${c} Notizen dazu`, `✓ ${c} notes added`)); renderExtra();
  }
});

/* ---------- Extras-Reiter (aus renderExtra) ---------- */
W.extra = tab => tab === 'notiz' ? notesTab() : tab === 'tattoo' && window.WZ_TATTOO ? window.WZ_TATTOO() : '';

/* ---------- 🖋️ Tattoos (tattoos.js) ---------- */
const TCAT = {s: [T('Studio-Motive', 'Signature designs'), '🎨'], n: [T('Standard-Motive', 'Standard designs'), '🖋️'], e: [T('Electric Fang (nur Ultimate Edition)', 'Electric Fang (Ultimate Edition only)'), '⚡'], z: [T('Magazin-Tattoos (WAiNK-Scan)', 'Magazine tattoos (WAiNK scan)'), '📰'], m: [T('Andenken (Mementos)', 'Mementos'), '💝'], p: [T('Spezial', 'Special'), '✨'], a: [T('Auszeichnung (Award)', 'Award'), '🏅'], c: [T('Partner-Tattoo', 'Partner tattoo'), '🤝']};
const TZONE = {ra: T('rechter Arm', 'right arm'), la: T('linker Arm', 'left arm'), b: T('Rücken', 'back'), t: T('Oberkörper', 'torso'), rl: T('rechtes Bein', 'right leg'), ll: T('linkes Bein', 'left leg'), h: T('Kopf und Hals', 'head & neck'), bll: T('linkes Bein hinten', 'back left leg'), brl: T('rechtes Bein hinten', 'back right leg'), fl: T('Beine vorne', 'front legs'), bl: T('Beine hinten', 'back legs'), ha: T('Hand', 'hand')};
const TWHO = {J: 'Jason', L: 'Lucia', B: 'Jason + Lucia', '?': T('Figur nicht angegeben', 'character not stated')};
window.WZ_TATTOO = function(){
  const D = window.TATTOOS; if (!D) return '';
  const tw = ex.tw || (ex.tw = LS.get('tatW', 'J')), tc = ex.tc || 'alle', tst = ex.tst || '', q = (ex.q || '').toLowerCase().trim();
  const isD = r => !!found['x:tat-' + r[0]];
  const mine = D.list.filter(r => r[1] === tw || r[1] === 'B' || r[1] === '?');
  const stName = r => r[5].map(p => p === '*' ? T('alle normalen Studios', 'all regular parlours') : p === '+' ? T('jedes Studio', 'any parlour') : p === '?' ? '?' : p).join(', ');
  let h = `<div class="sum"><div class="big">🖋️ ${mine.filter(isD).length} / ${mine.length}</div><div class="c">${T('Tattoos von', 'tattoos of')} ${TWHO[tw]} · ${T('nur Jason', 'Jason only')} ${D.list.filter(r => r[1] === 'J').length} · ${T('nur Lucia', 'Lucia only')} ${D.list.filter(r => r[1] === 'L').length} · ${T('für beide oder unklar', 'both or unclear')} ${D.list.filter(r => r[1] === 'B' || r[1] === '?').length} · ${T('zusammen', 'total')} ${D.list.length}</div></div>`;
  h += `<div class="chips"><button class="chip${tw === 'J' ? ' on' : ''}" data-tw="J">👨 Jason</button><button class="chip${tw === 'L' ? ' on' : ''}" data-tw="L">👩 Lucia</button></div>`;
  h += `<div class="chips"><button class="chip${tc === 'alle' ? ' on' : ''}" data-tc="alle">${T('Alle', 'All')}</button>${Object.keys(TCAT).filter(c => mine.some(r => r[2] === c)).map(c => `<button class="chip${tc === c ? ' on' : ''}" data-tc="${c}">${TCAT[c][1]} ${esc(TCAT[c][0])} (${mine.filter(r => r[2] === c).length})</button>`).join('')}</div>`;
  h += `<details class="help"><summary>🏪 ${T('Die 11 Tattoo-Studios', 'The 11 tattoo parlours')}${tst ? ' · ' + esc(tst) : ''}</summary><div class="links" style="margin:6px 0"><button data-tst=""${tst ? '' : ' class="on"'}>${T('Alle Studios', 'All parlours')}</button>${D.studios.map(p => `<button data-tst="${esc(p[0])}">${tst === p[0] ? '✓ ' : ''}${esc(p[0])}</button>`).join('')}</div>${D.studios.map(p => `<div class="s" style="margin:4px 0">🖋️ <b>${esc(p[0])}</b> · ${esc(p[2])} · ${esc(p[3])}${p[1] && byId[p[1]] ? ` <button class="ownb" data-jp="${p[1]}">🗺️ ${T('Karte', 'Map')}</button>` : ''}</div>`).join('')}<div class="c">${T('Electric Fang gibt es nur mit der Ultimate Edition. Jedes normale Studio hat eigene Motive (Stil steht dahinter) plus die Standard-Motive.', 'Electric Fang is Ultimate Edition only. Each regular parlour has its own designs (style listed) plus the standard designs.')}</div></details>`;
  h += `<input class="search" id="xq" type="search" placeholder="${T('🔍 Tattoo suchen (z. B. Rose, Rücken, Tarot)', '🔍 Search tattoo (e.g. rose, back, tarot)')}" value="${esc(ex.q || '')}">`;
  const l = mine.filter(r => (tc === 'alle' || r[2] === tc) && (!tst || r[5].includes(tst) || (r[2] === 'n' && r[5].includes('*') && tst !== 'Electric Fang Tattoo') || r[5].includes('+')) && (!q || [r[3], TZONE[r[4]], stName(r), lxText(r[8]), TCAT[r[2]][0]].join(' ').toLowerCase().includes(q)));
  if (!l.length) h += `<div class="empty">${T('Kein Tattoo gefunden.', 'No tattoo found.')}</div>`;
  const shown = l.slice(0, 400);
  let last = '';
  for (const r of shown) {
    const g = TCAT[r[2]][1] + ' ' + TCAT[r[2]][0];
    if (g !== last) { last = g; h += `<div class="set">${esc(g)}<span>${l.filter(x => x[2] === r[2]).filter(isD).length} / ${l.filter(x => x[2] === r[2]).length}</span></div>`; }
    const info = r[2] === 'z' ? `<div class="fund">📰 ${T('Tattoo-Magazin mit der WAiNK-App scannen. Fundort', 'Scan the tattoo magazine with the WAiNK app. Location')}: ${esc(lxText(r[8]))}</div>`
      : r[2] === 'c' ? `<div class="fund">🤝 ${T('Beziehung auf Stufe 4 „Hot Together“ bringen, dann die Einladung des Partners in ein Studio annehmen und mit dem Tätowierer reden. Kostenlos, als Zwischensequenz, nicht verpassbar.', 'Reach relationship level 4 "Hot Together", accept your partner’s invitation to a parlour and talk to the tattoo artist. Free, as a cutscene, not missable.')}</div>`
      : ['m', 'p', 'a'].includes(r[2]) ? `<div class="s">🔒 ${T('Wie man es freischaltet, steht in keiner Quelle.', 'No source says how to unlock it.')}</div>` : '';
    h += `<div class="item${isD(r) ? ' found' : ''}" data-xid="tat-${r[0]}"><button class="chk">✓</button><div class="txt"><div class="t">${esc(r[3])}${r[7] ? ` <span class="sdb">${T('nur hier', 'exclusive')}</span>` : ''}</div><div class="s">${esc(TZONE[r[4]] || '')} · ${esc(stName(r))}${r[6] ? ' · ' + esc(r[6]) : ''}${r[1] === '?' || r[1] === 'B' ? ' · ' + TWHO[r[1]] : ''}</div>${info}</div></div>`;
  }
  if (l.length > shown.length) h += `<div class="c">${T(`… und ${l.length - shown.length} weitere. Bitte Art oder Studio wählen oder suchen.`, `… and ${l.length - shown.length} more. Please pick a type or parlour, or search.`)}</div>`;
  h += `<div class="c" style="margin-top:8px">${T('Haken = Tattoo gekauft oder freigeschaltet. Namen wie im Spiel. Jasons Preise sind die Rabattpreise aus dem Studio-Menü (ohne Rabatt etwa 10 % mehr). Eine offizielle Gesamtzahl gibt es nicht, die Listen der Fanseiten weichen voneinander ab.', 'Checkmark = tattoo bought or unlocked. Names as in the game. Jason’s prices are the sale prices from the parlour menu (about 10% more without the sale). There is no official total; fan site lists differ.')} ${T('Quellen', 'Sources')}: ${D.src.map(u => `<a href="#" data-src="${esc(u)}">${esc(u.replace(/^https:\/\/(www\.)?/, '').split('/')[0])}</a>`).filter((x, i, a) => a.indexOf(x) === i).join(', ')}.</div>`;
  return h;
};
$('#vExtra').addEventListener('click', e => {
  const b = e.target.closest('[data-tw],[data-tc],[data-tst]'); if (!b) return;
  if (b.dataset.tw) { ex.tw = b.dataset.tw; LS.set('tatW', ex.tw); }
  if (b.dataset.tc) ex.tc = b.dataset.tc;
  if (b.dataset.tst !== undefined) ex.tst = b.dataset.tst;
  renderExtra();
});

/* ---------- 🏆 Trophäen-Rückverweise ---------- */
let TRL = null;
function trl(){
  if (TRL) return TRL; TRL = {cat: {}, ms: {}, tab: {}};
  const TR = (window.EXTRAS || {}).trophaeen; if (!TR) return TRL;
  for (const g of TR.gruppen) for (const t of g[1]) { const l = t[6] || {};
    for (const c of l.cat || []) (TRL.cat[c] = TRL.cat[c] || []).push(t);
    for (const m of l.ms || []) (TRL.ms[m] = TRL.ms[m] || []).push(t);
    if (l.tab) (TRL.tab[l.tab] = TRL.tab[l.tab] || []).push(t); }
  return TRL;
}
const ST = {P: '🏆', G: '🥇', S: '🥈', B: '🥉'};
const trBtns = l => l && l.length ? `<div class="links">${l.map(t => `<button data-trj="${esc(t[0])}">${ST[t[3]] || '🏆'} ${T('Trophäe', 'Trophy')}: ${esc(t[1])}${found['x:tr-' + t[0]] ? ' ✓' : ''}</button>`).join('')}</div>` : '';
W.trCat = cat => trBtns(trl().cat[cat]);
W.trMs = name => trBtns(trl().ms[mBase(name)]);
W.trTab = tab => trBtns(trl().tab[tab]);
document.addEventListener('click', e => { const b = e.target.closest('[data-trj]'); if (!b) return; e.stopPropagation(); gotoExtra('troph', 'tr-' + b.dataset.trj); }, true);

/* ---------- ⬆️ Lage aus den eigenen Fundort-Texten ---------- */
const LAGE_CAT = {'underwater-discoveries': ['water', '🌊', T('Unter Wasser', 'Underwater')], 'shipwrecks': ['water', '🌊', T('Unter Wasser (Wrack)', 'Underwater (wreck)')], 'base-jumps': ['up', '⬆️', T('Hoch oben (Absprung)', 'High up (jump point)')]};
const RX = [
  ['water', '🌊', /\b(unter Wasser|Unterwasser|Meeresgrund|Seegrund|auf dem Grund|Wrack)/i],
  ['roof', '🏠', /\b(Dachterrasse|Flachdach|Dächern|Dach)\b/],
  ['up', '⬆️', /\b(Steinvordach|Vordach|Obergeschoss|oberste[nmr]? (?:Stock|Etage|Deck)|\d+\. (?:Stock|Etage|OG)|Balkon|Wasserturm|Leuchtturm|Turm|Kran|Empore|Hochsitz|Mast)/],
  ['down', '⬇️', /\b(Keller|Untergeschoss|unterirdisch\w*|Bunker|Höhlentunnel|Höhle|Kanalisation(?!s-Tür)|Abwasserkanal|Tunnel)/],
  ['in', '🏢', /\b(im Gebäude|im Inneren|drinnen|Innenraum|Treppenhaus|im Haus|in der Wohnung|im Laden|in der Halle|in der Lagerhalle|im Flur|im Zimmer)/]
];
/* Englische Beschreibungen der Fan-Daten, nur eindeutige Wörter */
const RX_EN = [['roof', '🏠', /\b(rooftop|on (?:the|a) roof)\b/i], ['down', '⬇️', /\b(basement|sewers?|underground|cave)\b/i]];
const LAB = {roof: T('Auf dem Dach', 'On the roof'), up: T('Oben', 'High up'), down: T('Unten', 'Below ground'), water: T('Im Wasser', 'In water'), in: T('Im Gebäude', 'Inside a building')};
const lageCache = {};
/* 🕐 Bedingungen (Uhrzeit, Wetter, Kapitel, Figur, verpassbar) – nur mit Quelle. id: [DE, EN, Quelle] */
const ZEIT = {
"st-lucia-lighthouse-ghosts": [
"🕐 Nur nachts: Leuchtturm-Geister nach 22 Uhr, Tauchgang gegen 1:30 Uhr, Geisterschiff nur kurz etwa 1:30–3 Uhr (nicht bei Sonnenuntergang) · 🌫️ Nebel kommt von selbst · 🎒 Tauchausrüstung, Metalldetektor, Fernglas · 📖 jedes Kapitel (Boot am Steg erst ab Kapitel 3)",
"🕐 Night only: lighthouse ghosts after 10 pm, dive around 1:30 am, ghost ship only briefly about 1:30–3 am (not at sunset) · 🌫️ fog comes by itself · 🎒 scuba gear, metal detector, binoculars · 📖 any chapter (boat at the jetty only from chapter 3)",
"PC Games + conquestcapped.com"
],
"ghost-ship-lighthouse": [
"🕐 Nur nachts: Leuchtturm-Geister nach 22 Uhr, Tauchgang gegen 1:30 Uhr, Geisterschiff nur kurz etwa 1:30–3 Uhr (nicht bei Sonnenuntergang) · 🌫️ Nebel kommt von selbst · 🎒 Tauchausrüstung, Metalldetektor, Fernglas · 📖 jedes Kapitel (Boot am Steg erst ab Kapitel 3)",
"🕐 Night only: lighthouse ghosts after 10 pm, dive around 1:30 am, ghost ship only briefly about 1:30–3 am (not at sunset) · 🌫️ fog comes by itself · 🎒 scuba gear, metal detector, binoculars · 📖 any chapter (boat at the jetty only from chapter 3)",
"PC Games + conquestcapped.com"
],
"the-ghost-ship": [
"🕐 Nur nachts: Leuchtturm-Geister nach 22 Uhr, Tauchgang gegen 1:30 Uhr, Geisterschiff nur kurz etwa 1:30–3 Uhr (nicht bei Sonnenuntergang) · 🌫️ Nebel kommt von selbst · 🎒 Tauchausrüstung, Metalldetektor, Fernglas · 📖 jedes Kapitel (Boot am Steg erst ab Kapitel 3)",
"🕐 Night only: lighthouse ghosts after 10 pm, dive around 1:30 am, ghost ship only briefly about 1:30–3 am (not at sunset) · 🌫️ fog comes by itself · 🎒 scuba gear, metal detector, binoculars · 📖 any chapter (boat at the jetty only from chapter 3)",
"PC Games + conquestcapped.com"
],
"cursed-knife": [
"🕐 Nur nachts: Leuchtturm-Geister nach 22 Uhr, Tauchgang gegen 1:30 Uhr, Geisterschiff nur kurz etwa 1:30–3 Uhr (nicht bei Sonnenuntergang) · 🌫️ Nebel kommt von selbst · 🎒 Tauchausrüstung, Metalldetektor, Fernglas · 📖 jedes Kapitel (Boot am Steg erst ab Kapitel 3)",
"🕐 Night only: lighthouse ghosts after 10 pm, dive around 1:30 am, ghost ship only briefly about 1:30–3 am (not at sunset) · 🌫️ fog comes by itself · 🎒 scuba gear, metal detector, binoculars · 📖 any chapter (boat at the jetty only from chapter 3)",
"PC Games + conquestcapped.com"
],
"vice-city-portal-step-1": [
"🕐 Portal nur von 19 bis 6 Uhr offen · ⚠️ Tod, Verhaftung, Schnellreise, Reparatur oder Figurwechsel beim Umspannwerk-Lauf setzen die Kette zurück",
"🕐 Portal only open 7 pm to 6 am · ⚠️ death, arrest, fast travel, repairing or switching character during the substation run resets the chain",
"conquestcapped.com"
],
"vice-city-portal-step-2": [
"🕐 Portal nur von 19 bis 6 Uhr offen · ⚠️ Tod, Verhaftung, Schnellreise, Reparatur oder Figurwechsel beim Umspannwerk-Lauf setzen die Kette zurück",
"🕐 Portal only open 7 pm to 6 am · ⚠️ death, arrest, fast travel, repairing or switching character during the substation run resets the chain",
"conquestcapped.com"
],
"vice-city-portal-step-3": [
"🕐 Portal nur von 19 bis 6 Uhr offen · ⚠️ Tod, Verhaftung, Schnellreise, Reparatur oder Figurwechsel beim Umspannwerk-Lauf setzen die Kette zurück",
"🕐 Portal only open 7 pm to 6 am · ⚠️ death, arrest, fast travel, repairing or switching character during the substation run resets the chain",
"conquestcapped.com"
],
"vice-city-portal-final-step": [
"🕐 Portal nur von 19 bis 6 Uhr offen · ⚠️ Tod, Verhaftung, Schnellreise, Reparatur oder Figurwechsel beim Umspannwerk-Lauf setzen die Kette zurück",
"🕐 Portal only open 7 pm to 6 am · ⚠️ death, arrest, fast travel, repairing or switching character during the substation run resets the chain",
"conquestcapped.com"
],
"skunk-ape-flyer": [
"🕐 Kirks Mission nur nachts · 📖 ab Kapitel 1 (laut conquestcapped erst ab der letzten Mission) · Flyer auch in Skeeter's Bar und im Rusty Anchor",
"🕐 Kirk's mission at night only · 📖 from chapter 1 (conquestcapped says from its last mission) · flyers also in Skeeter's Bar and the Rusty Anchor",
"powerpyx.com, videogameschronicle.com, conquestcapped.com"
],
"bigfoot": [
"🦶 Laut PowerPyx frisst Bigfoot auf der Straße südlich von Hamlet an einem Reh und flieht dann in den Sumpf zu einer Figur mit grünem Nebel. Ob dieser Kartenpunkt genau diese Stelle ist, ist nicht belegt",
"🦶 According to PowerPyx Bigfoot feeds on a deer on the road south of Hamlet, then flees into the swamp to a figure with green mist. Not confirmed that this map spot is exactly that place",
"powerpyx.com"
],
"easter-egg-satan": [
"🕐 Garagenlicht ab ca. 22 Uhr, sicher zwischen 0 und 4 Uhr · 📖 ab Kapitel 2 nach „Kaffeepause“ · 👤 nur Jason oder Lucia, allein, freundlich mit den zwei Rockern in der roten Garage reden",
"🕐 Garage light from about 10 pm, reliably between midnight and 4 am · 📖 chapter 2 after “Coffee Break” · 👤 Jason or Lucia only, alone, talk friendly to the two bikers in the red garage",
"conquestcapped.com"
],
"mushroom-trip": [
"👤 Die Figur, die die Belohnung bekommen soll, muss die Kiste öffnen · 📖 ab Kapitel 1",
"👤 The character who should get the reward must open the chest · 📖 from chapter 1",
"conquestcapped.com"
],
"hyde-island-kidnap-challenge": [
"👤 Nur allein unterwegs · Anfahrt mit dem Boot den Moreau River hinunter",
"👤 Only when roaming alone · approach by boat down the Moreau River",
"conquestcapped.com"
],
"scarface": [
"🕐 Nur zwischen 12 und 13 Uhr · danach ins Zimmer zurück, um die Beute zu holen",
"🕐 Only between noon and 1 pm · afterwards go back into the room for the loot",
"conquestcapped.com"
],
"easter-egg-haunted-marbelle-hotel": [
"🌫️ Der Nebel verschwindet, wenn du den Tresor öffnest, weit wegfährst oder die Figur wechselst",
"🌫️ The fog lifts when you open the safe, travel far away or switch character",
"conquestcapped.com"
],
"super-mario-block": [
"👤 Mütze je nach Figur: J für Jason, L für Lucia",
"👤 Cap depends on the character: J for Jason, L for Lucia",
"conquestcapped.com"
],
"teenage-mutant-ninja-turtles-reference": [
"🕐 Nachts",
"🕐 At night",
"conquestcapped.com"
],
"ghost-foggy-road": [
"🕐 Nachts, auf beliebiger Straße · 🌫️ Nebel zieht auf",
"🕐 At night, on any road · 🌫️ fog rolls in",
"conquestcapped.com"
],
"invincible-stalker": [
"🕐 Nachts",
"🕐 At night",
"conquestcapped.com"
],
"easter-egg-sex-doll-warehouse": [
"🕐 Nachts",
"🕐 At night",
"conquestcapped.com"
],
"man-underwater-kraken-sculpture": [
"🎒 Tauchausrüstung nötig (tiefes Wasser südöstlich von Gloriana Key)",
"🎒 Scuba gear needed (deep water south-east of Gloriana Key)",
"conquestcapped.com"
],
"michael-de-santa-s-boat": [
"⚠️ Vielleicht verpassbar: am besten in Kapitel 1 ansehen, die Quellen sind uneinig",
"⚠️ Maybe missable: best seen in chapter 1, the sources disagree",
"conquestcapped.com"
],
"four-horses-monument-globe": [
"🌩️ Bei Gewitter kann ein Blitz die goldene Kugel entzünden",
"🌩️ In a thunderstorm, lightning can set the golden globe on fire",
"conquestcapped.com"
],
"dog-on-a-jetski": [
"🚤 Mit dem Boot raus in die offene See der Gambit Bay, dann weg vom Boot und von den Inseln schwimmen",
"🚤 Take a boat out into the open sea of Gambit Bay, then swim away from the boat and the islands",
"conquestcapped.com"
],
"cool-dog-on-a-jet-ski": [
"🚤 Mit dem Boot raus in die offene See der Gambit Bay, dann weg vom Boot und von den Inseln schwimmen",
"🚤 Take a boat out into the open sea of Gambit Bay, then swim away from the boat and the islands",
"conquestcapped.com"
],
"capri-cops-kidnap-you": [
"📖 Erst nach der Kapitel-2-Mission „Coffee Break“ · 🚔 gesucht werden und sich der Streife ergeben",
"📖 Only after the chapter 2 mission \"Coffee Break\" · 🚔 get a wanted level and surrender to the patrol",
"conquestcapped.com"
],
"fox-furry-cornered-by-police": [
"🕐 Nachts · ⚠️ Verpassbar: vorbei, wenn die Polizei den Fuchs zuerst erschießt · 🚐 Furry-Transporter nötig",
"🕐 At night · ⚠️ Missable: over if the police shoot the fox first · 🚐 furry van needed",
"conquestcapped.com"
],
"the-ritual-of-sacrifice": [
"👤 Eine bewusstlose Person aufs Pentagramm werfen · 🔥 Den Dämon tötet nur ein Molotowcocktail oder Benzin",
"👤 Throw an unconscious person onto the pentagram · 🔥 only a Molotov or petrol kills the demon",
"conquestcapped.com"
],
"spaceship-house": [
"🕐 Nach 2 Uhr · Leiter an der Hausrückseite hoch und auf den Stuhl setzen",
"🕐 After 2 am · climb the ladder at the back of the house and sit on the chair",
"conquestcapped.com"
],
"ufo-event-suspicious-car": [
"🕐 Ab ca. 22 Uhr, am zuverlässigsten nach 2 Uhr · 👤 allein im Auto · 📖 jedes Kapitel · das verlassene Auto erscheint nicht immer",
"🕐 From about 10 pm, most reliable after 2 am · 👤 alone in the car · 📖 any chapter · the abandoned car does not always appear",
"conquestcapped.com"
],
"donnie-s-aviators": [
"⚠️ Verpassbar: nur in Kapitel 1, gibt es nur einmal",
"⚠️ Missable: only in chapter 1, only once",
"conquestcapped.com"
],
"yard-sale-arthur-morgan-hat": [
"🕐 Tagsüber · 📖 ab Kapitel 2 (vorher ist der Flohmarkt leer) · ⚠️ verpassbar · 35 $",
"🕐 Daytime · 📖 from chapter 2 (the yard sale is empty before) · ⚠️ missable · $35",
"conquestcapped.com"
],
"exotic-animals-front-hidden-stash": [
"⚔️ Erst die bewaffneten Männer erledigen · ⚠️ Das Geld ist weg, wenn du den Ort verlässt",
"⚔️ Take out the armed men first · ⚠️ the money is gone if you leave the area",
"conquestcapped.com"
],
"president-russo-s-pistol": [
"🔦 Taschenlampe mitnehmen: Die Bunker haben am Anfang keinen Strom",
"🔦 Bring a flashlight: the bunkers start without power",
"conquestcapped.com"
],
"brainwasher-1922": [
"🔦 Taschenlampe mitnehmen · 📖 Gehirnwäsche-Rätsel im versteckten Raum des zweiten Bunkers, erst nach dem Bunker des Präsidenten",
"🔦 Bring a flashlight · 📖 brainwash puzzle in the hidden room of the second bunker, only after the president's bunker",
"conquestcapped.com"
],
"the-sniper-of-la-perle-1": [
"📖 Kapitel 3: Flyer „Last Sniper of La Perle“ scannen, dann gibt es die geheime Playlist",
"📖 Chapter 3: scan the \"Last Sniper of La Perle\" flyer to unlock the secret playlist",
"conquestcapped.com"
],
"the-sniper-of-la-perle-2": [
"📖 Kapitel 3: Flyer „Last Sniper of La Perle“ scannen, dann gibt es die geheime Playlist",
"📖 Chapter 3: scan the \"Last Sniper of La Perle\" flyer to unlock the secret playlist",
"conquestcapped.com"
],
"the-sniper-of-la-perle-3": [
"📖 Kapitel 3: Flyer „Last Sniper of La Perle“ scannen, dann gibt es die geheime Playlist",
"📖 Chapter 3: scan the \"Last Sniper of La Perle\" flyer to unlock the secret playlist",
"conquestcapped.com"
],
"the-sniper-of-la-perle-4": [
"📖 Kapitel 3: Flyer „Last Sniper of La Perle“ scannen, dann gibt es die geheime Playlist",
"📖 Chapter 3: scan the \"Last Sniper of La Perle\" flyer to unlock the secret playlist",
"conquestcapped.com"
]
};
const zeitHtml = id => ZEIT[id] ? `<div class="wzl zeit">${esc(T(ZEIT[id][0], ZEIT[id][1]))} <small style="opacity:.75;font-weight:400">(${T('laut', 'per')} ${esc(ZEIT[id][2])})</small></div>` : '';
W.zeit = zeitHtml;
/* Texte, die mehrere Orte beschreiben (Anleitungen): keine Lage daraus raten */
const LAGE_AUS = new Set(['st-lucia-lighthouse-ghosts', 'ghost-ship-lighthouse', 'the-ghost-ship', 'cursed-knife', /* Gully: man steht oben auf der Straße */ 'voice-in-the-sewer', 'strange-voice-in-the-sewer', 'man-in-the-sewer', 'man-in-the-sewer-dna']);
function lageOf(id){
  if (id in lageCache) return lageCache[id];
  const m = byId[id]; let r = null;
  if (LAGE_AUS.has(id)) return lageCache[id] = null;
  if (m && LAGE_CAT[m.category]) { const c = LAGE_CAT[m.category]; r = {k: c[0], ic: c[1], w: c[2], lab: c[2]}; }
  else {
    const txt = [(window.CARD_TXT || {})[id], TIPS[id]].filter(Boolean).join(' ');
    for (const [kk, ic, rx] of RX) { const h = txt.match(rx); if (h) { const w = EN ? LAB[kk] : h[1]; r = {k: kk, ic, w, lab: EN ? LAB[kk] + T('', ' (per spot text)') : `${LAB[kk]}: ${h[1]} (laut Fundort-Text)`}; break; } }
    if (!r && m) { const t2 = [m.title, m.description].filter(Boolean).join(' '); for (const [kk, ic, rx] of RX_EN) if (rx.test(t2)) { r = {k: kk, ic, w: LAB[kk], lab: LAB[kk] + T(' (laut Beschreibung)', ' (per description)')}; break; } }
  }
  return lageCache[id] = r;
}
W.lageOf = lageOf;
W.lage = id => { const L = lageOf(id), G = geb(id); if (G) G.uw = uw(id); return zeitHtml(id) + (L ? `<div class="wzl ${L.k}">${L.ic} ${esc(L.lab)}</div>` : '') + (G ? gebLine(G) : ''); };

/* ---------- 🗺️ Gebiete: County › Ort › Viertel und Geländehöhe (Daten © GTADB.ORG und Mitwirkende, CC BY 4.0) ---------- */
const GB = window.GEBIETE, LVN = {c: 'County', l: T('Ort', 'Town'), n: T('Viertel', 'Neighborhood')};
W.ar = LS.get('wzAr', null);
W.gebNamen = () => LS.get('wzGebN', true) !== false;
function geb(id){
  if (!GB) return null; const m = byId[id]; const a = GB.d[id] || (m && m._dupOf && GB.d[m._dupOf]); if (!a) return null;
  const s = i => i >= 0 && GB.s[i] !== 'Unknown' ? GB.s[i] : null;
  const r = {n: s(a[0]), l: s(a[1]), c: s(a[2]) || '~', h: a[3]};
  if (!r.l && r.c !== '~') { const nl = nearL()[m ? (m._dupOf || id) : id]; if (nl) { r.l = nl; r.ln = true; } }
  return r;
}
/* gtadb hat bei manchen Fundorten am Ortsrand nur das County. Liegt ein solcher Punkt höchstens 300 m
   neben Fundorten eines Orts im selben County, zählt er als „bei <Ort>“ dazu. */
let NL = null;
function nearL(){
  if (NL) return NL; NL = {};
  const raw = id => { const a = GB.d[id]; if (!a) return null; const s = i => i >= 0 && GB.s[i] !== 'Unknown' ? GB.s[i] : null; return {l: s(a[1]), c: s(a[2])}; };
  const G = 300, grid = {}, key = (x, y) => Math.floor(x / G) + ',' + Math.floor(y / G);
  const ms = Object.values(byId).filter(m => !m._dupOf);
  for (const m of ms) { const r = raw(m.id); if (r && r.l) (grid[key(m.x, m.y)] = grid[key(m.x, m.y)] || []).push([m, r]); }
  for (const m of ms) { const r = raw(m.id); if (!r || r.l || !r.c) continue;
    let best = null, bd = G; const gx = Math.floor(m.x / G), gy = Math.floor(m.y / G);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) for (const [o, ro] of grid[(gx + dx) + ',' + (gy + dy)] || []) {
      if (ro.c !== r.c) continue; const d = Math.hypot(o.x - m.x, o.y - m.y); if (d < bd) { bd = d; best = ro.l; } }
    if (best) NL[m.id] = best; }
  return NL;
}
W.geb = geb;
/* '~' = kein County bei gtadb: offenes Meer, Riffe und kleine Inseln außerhalb der Countys */
const dn = nm => nm === '~' ? T('🌊 Meer und außerhalb', '🌊 Sea and outside') : nm;
const fmtH = h => (LANG === 'en' ? h.toFixed(1) : h.toFixed(1).replace('.', ',')) + ' m';
/* Liegt der Fund selbst unter Wasser? Nur wenn ein Text das sagt (eigene Fundort-Texte oder die Beschreibung),
   denn negative Geländehöhe heißt nur „hier ist Wasser“ – der Fund kann auf Brücke, Steg oder Boot liegen. */
const UWRX = /underwater|under water|\bdiv(e|ing)\b|sea ?floor|seabed|ocean floor|submerged|wreck|bottom of/i;
function uw(id){
  const L = lageOf(id); if (L && L.k === 'water') return true;
  const m = byId[id]; return !!(m && UWRX.test([m.title, m.description].filter(Boolean).join(' ')));
}
W.uw = id => { const G = geb(id); return !!(G && G.h != null && G.h <= -0.5 && uw(id)); };
function gebLine(G){
  const w = [G.n, G.l && G.ln ? T('bei ', 'near ') + G.l : G.l, G.c].filter(Boolean).map(dn);
  const h = G.h == null ? '' : (w.length ? ' · ' : '') + (G.h > -0.5 ? `⛰️ ${T('Gelände', 'Ground')} ${fmtH(Math.max(0, G.h))} ${T('ü. Meer', 'above sea')}` : !G.uw ? `🌊 ${T('Hier ist Wasser, Grund', 'Water here, bottom')} ${G.h <= -299.5 ? '300+ m' : fmtH(-G.h)} ${T('tief', 'deep')}` : G.h <= -299.5 ? T('🤿 Tauchen: Grund 300 m oder tiefer', '🤿 Diving: bottom 300 m or deeper') : G.h <= -4 ? `🤿 ${T('Tauchen: Grund', 'Diving: bottom')} ${fmtH(-G.h)} ${T('tief', 'deep')}` : `🏊 ${T('Flach: Grund', 'Shallow: bottom')} ${Math.max(1, Math.floor(-G.h))} m ${T('tief, Schwimmen oder Boot reicht', 'deep, swimming or a boat is enough')}`);
  return w.length || h ? `<div class="wzl geb" title="${T('Gebiet und Geländehöhe: GTADB.ORG und Mitwirkende, CC BY 4.0', 'Area and ground height: GTADB.ORG and contributors, CC BY 4.0')}">🗺️ ${esc(w.join(' · '))}${h}</div>` : '';
}
/* Gebiets-Verzeichnis: je Stufe Name → {ids, x, y (Mitte), box, Eltern} */
let AREAS = null;
function areas(){
  if (AREAS) return AREAS; AREAS = {c: {}, l: {}, n: {}};
  for (const id in byId) { const m = byId[id]; if (m._dupOf) continue; const G = geb(id); if (!G) continue;
    for (const lv of ['c', 'l', 'n']) { const nm = G[lv]; if (!nm) continue;
      const a = AREAS[lv][nm] = AREAS[lv][nm] || {ids: [], xs: [], ys: [], par: {}};
      a.ids.push(id); a.xs.push(m.x); a.ys.push(m.y);
      const pa = lv === 'n' ? G.l : lv === 'l' ? G.c : null; if (pa) a.par[pa] = (a.par[pa] || 0) + 1; } }
  const med = v => { const s = v.slice().sort((a, b) => a - b); return s[s.length >> 1]; };
  for (const lv in AREAS) for (const nm in AREAS[lv]) { const a = AREAS[lv][nm]; a.x = med(a.xs); a.y = med(a.ys);
    a.box = [Math.min(...a.xs), Math.min(...a.ys), Math.max(...a.xs), Math.max(...a.ys)];
    a.p = Object.keys(a.par).sort((x, y) => a.par[y] - a.par[x])[0] || null; }
  return AREAS;
}
const inArea = (id, ar) => { const G = geb(id); return !!(G && ar && G[ar.lv] === ar.name); };
function areaList(){ return W.ar ? pool().filter(m => inArea(m.id, W.ar)) : []; }
function kids(ar){ const A = areas(), lv = ar.lv === 'c' ? 'l' : ar.lv === 'l' ? 'n' : null; if (!lv) return [];
  return Object.keys(A[lv]).filter(nm => A[lv][nm].par[ar.name]).map(nm => [lv, nm]); }
function crumb(ar){
  const A = areas(), out = []; let cur = ar;
  while (cur) { out.unshift(cur); const a = A[cur.lv][cur.name]; const up = cur.lv === 'n' ? 'l' : cur.lv === 'l' ? 'c' : null; cur = up && a && a.p ? {lv: up, name: a.p} : null; }
  return out;
}
function closePopupWZ(){ $('#popup').style.display = 'none'; map.sel = null; }
function openArea(keep){
  if (!GB) { toast(T('Gebietsdaten fehlen', 'Area data missing')); return; }
  if (W.ar && !areas()[W.ar.lv][W.ar.name]) W.ar = null;
  const A = areas(), P = pool(), openIn = ar => P.filter(m => inArea(m.id, ar)).length;
  let h = `<h3>🗺️ ${T('Gebiet wählen', 'Choose an area')}</h3><div class="crumb"><button data-ga="">🌴 Leonida</button>`;
  if (W.ar) for (const c of crumb(W.ar)) h += `› ${c.lv === W.ar.lv && c.name === W.ar.name ? `<b>${esc(dn(c.name))}</b>` : `<button data-ga="${c.lv}|${esc(c.name)}">${esc(dn(c.name))}</button>`}`;
  h += `</div><label class="tog" style="font-size:13px"><input type="checkbox" id="wzAll"${W.all ? ' checked' : ''}>${T('Alle Kategorien (nicht nur „Was zeigen?“)', 'All categories (not only "What to show?")')}</label>`;
  const ch = W.ar ? kids(W.ar) : Object.keys(A.c).map(nm => ['c', nm]);
  if (ch.length) {
    const rows = ch.map(([lv, nm]) => [lv, nm, openIn({lv, name: nm})]).sort((a, b) => (a[1] === '~') - (b[1] === '~') || b[2] - a[2]);
    h += `<div class="set">${W.ar ? (W.ar.lv === 'c' ? T('Orte darin', 'Towns in it') : T('Viertel darin', 'Neighborhoods in it')) : 'Countys'}<span>${T('offen', 'open')}</span></div><div class="gl">${rows.map(([lv, nm, n]) => { const s = areaStat(lv, nm); return `<button class="amp" data-ga="${lv}|${esc(nm)}"${s && s.t ? ` style="background-image:linear-gradient(90deg,${AMPC[ampK(s)]}33 ${Math.floor(s.p * 100)}%,transparent ${Math.floor(s.p * 100)}%)"` : ''}><span>${s && s.t ? ampI(s) + ' ' : ''}${esc(dn(nm))}</span><small>${s && s.t ? Math.floor(s.p * 100) + ' % · ' : ''}${n} ${T('offen', 'open')}</small></button>`; }).join('')}</div>
      <div class="small" style="color:var(--dim)">${ampHilfe()}</div>`;
  }
  if (W.ar) {
    const l = areaList(), byC = {};
    if (W.pt) l.sort((a, b) => dist(a, W.pt) - dist(b, W.pt));
    for (const m of l) (byC[m.category] = byC[m.category] || []).push(m);
    h += `<div class="g2" style="margin:8px 0"><button id="gaRand">🎲 ${T('Zufällig hier', 'Random here')}</button><button id="gaAll">➕ ${T('Alle in die Route', 'All into the route')}</button><button id="gaFit">🔍 ${T('Auf der Karte zeigen', 'Show on map')}</button><button id="gaRoute">🧭 ${T('Route zeigen', 'Show route')}</button></div>`;
    { const s = areaStat(W.ar.lv, W.ar.name); if (s && s.t) h += `<div class="wzl geb" style="font-size:14px">${ampI(s)} ${T('Sammelsachen hier', 'Collectibles here')}: <b>${s.d} / ${s.t}</b> · ${Math.floor(s.p * 100)} %${s.d < s.t && s.p >= 0.9 ? ' · ' + T('fast geschafft, nur noch', 'almost done, only') + ' ' + (s.t - s.d) + T('!', ' left!') : ''}</div>`; }
    h += `<div class="set">${W.ar.name === '~' ? '' : esc(LVN[W.ar.lv]) + ' '}${esc(dn(W.ar.name))}: ${T('noch offen', 'still open')}<span>${l.length}</span></div>`;
    if (!l.length) h += `<div class="empty">${T('Hier ist nichts mehr offen 🎉 Oder „Alle Kategorien“ anhaken.', 'Nothing open here 🎉 Or tick "All categories".')}</div>`;
    for (const c of Object.keys(byC).sort((a, b) => byC[b].length - byC[a].length)) {
      h += `<div class="set">${catIcon(c, '')} ${esc(catInfo(c)[1])}<span>${byC[c].length}</span></div>`;
      for (const m of byC[c].slice(0, 60)) h += rowHtml(m, W.pt ? dist(m, W.pt) : null);
    }
  }
  h += `<div class="small" style="margin-top:10px;color:var(--dim)">${T('Gebiete und Geländehöhe: GTADB.ORG und Mitwirkende, CC BY 4.0. Nicht jeder Fundort hat ein Viertel oder einen Ort. Punkte ohne Ort, die höchstens 300 m neben einem Ort liegen, zählen als „bei …“ dazu, alle anderen nur zum County. Fundorte ohne County (offenes Meer, Riffe, kleine Inseln) stehen unter „🌊 Meer und außerhalb“. Die Höhe ist die des Geländes, nicht die des Fundorts (z. B. auf einem Dach).', 'Areas and ground height: GTADB.ORG and contributors, CC BY 4.0. Not every spot has a neighborhood or town. Spots without a town within 300 m of one count as "near …", all others only for the county. Spots without a county (open sea, reefs, small islands) are under "🌊 Sea and outside". The height is the ground, not the spot itself (e.g. on a roof).')}</div>`;
  openSheet('area', h);
  sheet.querySelectorAll('[data-ga]').forEach(b => b.onclick = () => { const v = b.dataset.ga; W.ar = v ? {lv: v.split('|')[0], name: v.slice(2)} : null; LS.set('wzAr', W.ar); openArea(); });
  $('#wzAll').onchange = e => { W.all = e.target.checked; LS.set('wzAll', W.all); openArea(true); };
  if (W.ar) {
    $('#gaRand').onclick = () => randomPick('area');
    $('#gaAll').onclick = () => { let n = 0; for (const m of areaList().slice(0, 40)) if (!W.route.includes(m.id)) { W.route.push(m.id); n++; } saveRoute(); toast(T(`🧭 ${n} Stopps in die Route`, `🧭 ${n} stops added to the route`)); openArea(true); };
    $('#gaFit').onclick = () => fitArea();
    $('#gaRoute').onclick = () => openRoute();
  }
  if (!keep) fitArea();
}
function fitArea(){
  const a = W.ar && areas()[W.ar.lv][W.ar.name]; if (!a) { drawMarkers(); return; }
  if (M3D.open) leave3D();
  const [x0, y0, x1, y1] = a.box, w = Math.max(300, x1 - x0), hh = Math.max(300, y1 - y0);
  map.z = Math.min(5.8, Math.max(1.8, Math.log2(Math.min(map.W / (w * 1.2), map.H * 0.46 / (hh * 1.1)) * 128)));
  map.cx = (x0 + x1) / 2; map.cy = (y0 + y1) / 2 - map.H * 0.225 / k(); // Mitte der freien oberen Hälfte
  renderMap();
}
/* Umriss des gewählten Gebiets (Hülle um seine Fundorte) und Gebietsnamen */
const hullC = {};
function hull(ar){
  const key = ar.lv + '|' + ar.name; if (hullC[key]) return hullC[key];
  const a = areas()[ar.lv][ar.name]; if (!a) return hullC[key] = [];
  const P = a.xs.map((x, i) => [x, a.ys[i]]).sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const cr = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
  const lo = [], up = [];
  for (const p of P) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of P.slice().reverse()) { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return hullC[key] = lo.slice(0, -1).concat(up.slice(0, -1));
}
function drawAreas(){
  W._lab = [];
  if (!GB) return;
  if (W.ar && W.sheet === 'area' && W.ar.name !== '~') {
    const H = hull(W.ar).map(p => toScreen(p[0], p[1]));
    if (H.length > 2) { ctx.beginPath(); H.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = '#3fd6e01c'; ctx.fill(); ctx.lineWidth = 2; ctx.setLineDash([7, 5]); ctx.strokeStyle = '#3fd6e0'; ctx.stroke(); ctx.setLineDash([]); }
  }
  if (!W.gebNamen()) return;
  if (W.routeAn()) return; // Route sichtbar: Namen würden die Nummern verdecken
  const A = areas(), z = map.z;
  const lv = z < 3.2 ? ['c'] : z < 4.5 ? ['l'] : ['n', 'l'];
  const fs = z < 3.2 ? 13 : z < 4.5 ? 12 : 11;
  ctx.font = `bold ${fs}px sans-serif`; ctx.textAlign = 'center'; ctx.lineWidth = 3.5;
  for (const L of lv) for (const nm in A[L]) {
    const a = A[L][nm];
    if (L === 'l' && lv.length > 1 && Object.keys(A.n).some(n => A.n[n].par[nm])) continue; // Ort mit Vierteln: dann die Viertel zeigen
    if (a.ids.length < 4 || nm === '~') continue;
    const [x, y] = toScreen(a.x, a.y); if (x < -80 || y < -20 || x > map.W + 80 || y > map.H + 20) continue;
    const t = (L === 'c' ? nm.replace(' County', '') : nm).toUpperCase(), w = ctx.measureText(t).width;
    const box = [x - w / 2 - 4, y - fs - 2, x + w / 2 + 4, y + 4];
    if (W._lab.some(b => !(box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]))) continue; // nicht übereinander
    const sel = W.ar && W.ar.lv === L && W.ar.name === nm;
    ctx.globalAlpha = sel ? 1 : 0.82;
    ctx.strokeStyle = '#000c'; ctx.strokeText(t, x, y); ctx.fillStyle = sel ? '#3fd6e0' : L === 'n' ? '#f3e7c4' : '#ffffff'; ctx.fillText(t, x, y);
    if (W.f.amp) { const s = areaStat(L, nm); if (s && s.t) { ctx.beginPath(); ctx.arc(x - w / 2 - 8, y - fs / 2 + 1, 4.5, 0, 7); ctx.fillStyle = AMPC[ampK(s)]; ctx.fill(); ctx.lineWidth = 1.5; ctx.stroke(); ctx.lineWidth = 3.5; box[0] -= 12; } }
    ctx.globalAlpha = 1; W._lab.push(box.concat([L, nm]));
  }
  ctx.textAlign = 'start';
}

/* ---------- 🚦 Gebiets-Ampel (Wunsch Cheffe 18.12.): zählt nur Sammelsachen wie die Kopfzeile ---------- */
const AMP_GELB = 0.5, AMPC = {r: '#ff4d6d', g: '#ffd23f', o: '#4ade80'};
const ampK = s => s.d >= s.t ? 'o' : s.p >= AMP_GELB ? 'g' : 'r';
const ampI = s => ({r: '🔴', g: '🟡', o: '🟢'})[ampK(s)];
const ampHilfe = () => T('🚦 Ampel: 🔴 unter 50 % · 🟡 ab 50 % · 🟢 alles gesammelt. Gezählt werden nur Sammelsachen, wie oben in der Kopfzeile.', '🚦 Traffic light: 🔴 below 50 % · 🟡 from 50 % · 🟢 all collected. Only collectibles count, like the header.');
function areaStat(lv, nm){
  const a = (areas()[lv] || {})[nm]; if (!a) return null; let d = 0, t = 0;
  for (const id of a.ids) { const m = byId[id]; if (!m || catInfo(m.category)[0] !== 'c') continue; t++; if (isFound(id)) d++; }
  return {d, t, p: t ? d / t : 1};
}
W.areaStat = areaStat; W.areas = () => areas(); W.inArea = inArea; W.amp = s => s && s.t ? ampI(s) : '';

/* ---------- 🎛️ Filter für die Karte (Wunsch Cheffe 18.12.): Ebene, Tageszeit, Figur, nur Route ---------- */
W.f = Object.assign({eb: '', zt: '', fig: '', only: false, allc: true, amp: true}, LS.get('wzF', {}));
function saveF(){ LS.set('wzF', W.f); const b = $('#zfilt'); if (b) b.classList.toggle('on', !!(W.f.eb || W.f.zt || W.f.fig || W.nurRoute())); }
const RX_NACHT = /nur nachts|nachts|bei Nacht|in der Nacht|nach 22 Uhr|ab 22 Uhr|zwischen 2[0-3] und [0-6] Uhr/i;
const RX_TAG = /tagsüber|nur am Tag|bei Tageslicht|zwischen 12 und 13 Uhr|12–13 Uhr|nur mittags/i;
let FIG = null, ZT = null;
/* Figur und Tageszeit kommen aus den Missionen (Feld „Figur“, Aufwand-Zeichen, deutsche Texte) und gehen auf deren Kartenpunkte über */
function figZeit(){
  if (FIG) return; FIG = {}; ZT = {};
  const RAW = {}; for (const z of String(window.MISSIONS_RAW || '').split('\n')) { const p = z.split('|'); if (p.length >= 7) RAW[p[2]] = p.slice(6).join('|'); }
  const AU = (window.PLAN && PLAN.AUF) || {}, ST = window.MISSION_STEPS || {}, DS = window.MISSION_DESC || {};
  for (const m of MISSIONS) {
    const w = m.who || '', j = /Jason/.test(w), l = /Lucia/.test(w), fig = j && l ? 'b' : j ? 'j' : l ? 'l' : '';
    const b = mBase(m.name), a = AU[b] || '', st = ST[m.name] || ST[b] || {};
    const txt = [RAW[m.name], DS[m.name] || DS[b], st.i, st.t, ...(st.s || [])].filter(Boolean).join(' ');
    const zt = a.includes('n') || RX_NACHT.test(txt) ? 'n' : a.includes('u') || RX_TAG.test(txt) ? 't' : '';
    if (!fig && !zt) continue;
    for (const id of msIds(m)) { if (fig) (FIG[id] = FIG[id] || new Set()).add(fig); if (zt && !ZT[id]) ZT[id] = zt; }
  }
  for (const id in ZEIT) if (RX_NACHT.test(ZEIT[id][0])) ZT[id] = 'n';
  for (const id in byId) { if (ZT[id]) continue; const t = [(window.CARD_TXT || {})[id], TIPS[id]].filter(Boolean).join(' '); if (RX_NACHT.test(t)) ZT[id] = 'n'; else if (RX_TAG.test(t)) ZT[id] = 't'; }
}
function passF(m){
  const f = W.f, id = m._dupOf || m.id;
  if (f.eb) { const L = lageOf(m.id) || (id !== m.id && lageOf(id)); if (!L || L.k !== f.eb) return false; }
  if (f.zt || f.fig) figZeit();
  if (f.zt && ZT[m.id] !== f.zt && ZT[id] !== f.zt) return false;
  if (f.fig) { const s = FIG[id] || FIG[m.id]; if (!s || !s.has(f.fig)) return false; }
  return true;
}
const vm0 = window.visibleMarkers;
window.visibleMarkers = function(){
  const f = W.f;
  if (W.nurRoute()) { const out = []; for (const id of new Set(W.route.concat(W.weg || []))) { const m = byId[id]; if (m && !m._hide) out.push(m); } return out; }
  if (!(f.eb || f.zt || f.fig)) return vm0();
  if (!f.allc) return vm0().filter(passF);
  const out = []; for (const c in byCat) for (const m of (byCat[c] || []).concat(altByCat[c] || [])) if ((!hideFound || !isFound(m.id) || m.id === map.hl) && passF(m)) out.push(m);
  return out;
};
function openFilter(){
  const f = W.f, chip = (k, v, lab) => `<button data-wfk="${k}" data-wfv="${v}"${f[k] === v ? ' class="on"' : ''}>${lab}</button>`;
  const n = visibleMarkers().length;
  openSheet('filter', `<h3>🎛️ ${T('Filter für die Karte', 'Map filters')}</h3>
    <div class="set">${T('Wo liegt es?', 'Where is it?')}</div><div class="chipr">${chip('eb', '', T('Egal', 'Any'))}${chip('eb', 'roof', '🏠 ' + T('Dach', 'Roof'))}${chip('eb', 'up', '⬆️ ' + T('Oben', 'High up'))}${chip('eb', 'in', '🏢 ' + T('Im Gebäude', 'Inside'))}${chip('eb', 'down', '⬇️ ' + T('Unter der Erde', 'Underground'))}${chip('eb', 'water', '🌊 ' + T('Unter Wasser', 'Underwater'))}</div>
    <div class="set">${T('Tageszeit', 'Time of day')}</div><div class="chipr">${chip('zt', '', T('Egal', 'Any'))}${chip('zt', 'n', '🌙 ' + T('Nur nachts', 'Night only'))}${chip('zt', 't', '☀️ ' + T('Nur am Tag', 'Day only'))}</div>
    <div class="set">${T('Wer muss hin?', 'Who has to go?')}</div><div class="chipr">${chip('fig', '', T('Alle', 'All'))}${chip('fig', 'j', '🧔 ' + T('Nur Jason', 'Jason only'))}${chip('fig', 'l', '👩 ' + T('Nur Lucia', 'Lucia only'))}${chip('fig', 'b', '👫 ' + T('Beide zusammen', 'Both together'))}</div>
    <label class="tog" style="font-size:13px"><input type="checkbox" id="wfAll"${f.allc ? ' checked' : ''}>${T('Alle Kategorien durchsuchen (nicht nur „Was zeigen?“)', 'Search all categories (not only "What to show?")')}</label>
    <label class="tog" style="font-size:13px"><input type="checkbox" id="wfOnly"${f.only ? ' checked' : ''}>👁️ ${T('Nur meine Route zeigen', 'Show my route only')}${W.route.length ? '' : ' (' + T('Route ist leer', 'route is empty') + ')'}</label>
    <label class="tog" style="font-size:13px"><input type="checkbox" id="wfAmp"${f.amp ? ' checked' : ''}>🚦 ${T('Ampel an den Gebietsnamen', 'Traffic light on area names')}</label>
    <div class="wzl geb" style="font-size:14px;margin-top:6px">${T('Auf der Karte', 'On the map')}: <b>${n}</b> ${T('Punkte', 'spots')}</div>
    ${f.eb || f.zt || f.fig ? `<div class="g2" style="margin-top:6px"><button id="wfReset">✕ ${T('Alle Filter aus', 'All filters off')}</button></div>` : ''}
    <div class="small" style="margin-top:8px;color:var(--dim)">${T('Ebene: aus den Fundort-Texten, nicht jeder Punkt hat eine. Tageszeit und Figur: aus den Missionen und Hinweisen, nur wo eine Quelle es sagt. „Beide zusammen“ = Jason und Lucia gemeinsam, z. B. für die Beziehung.', 'Level: from the spot texts, not every spot has one. Time and character: from missions and notes, only where a source says so. "Both together" = Jason and Lucia together, e.g. for the relationship.')}</div>`);
  sheet.querySelectorAll('[data-wfk]').forEach(b => b.onclick = () => { f[b.dataset.wfk] = b.dataset.wfv; saveF(); openFilter(); });
  $('#wfAll').onchange = e => { f.allc = e.target.checked; saveF(); openFilter(); };
  $('#wfOnly').onchange = e => { f.only = e.target.checked; if (f.only) f.hide = false; saveF(); openFilter(); };
  $('#wfAmp').onchange = e => { f.amp = e.target.checked; saveF(); openFilter(); };
  const r = $('#wfReset'); if (r) r.onclick = () => { f.eb = f.zt = f.fig = ''; saveF(); openFilter(); };
}
W.openFilter = openFilter;
saveF();

/* ---------- 🧺 Was liegt auf dem Weg? Offene Sammelsachen nah an der Routen-Linie ---------- */
function segD(p, a, b){ const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy; let t = l2 ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t)); return [Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy), t]; }
function wegList(open){
  const P = (W.pt ? [W.pt] : []).concat(open.map(posOf).filter(Boolean)); if (P.length < 2) return [];
  const inR = new Set(W.route), seen = new Set(), out = [];
  for (const c in byCat) { if (catInfo(c)[0] !== 'c') continue; for (const m of byCat[c]) {
    const key = m._dupOf || m.id; if (seen.has(key) || inR.has(m.id) || m._hide || isFound(m.id)) continue;
    let best = null; for (let i = 0; i < P.length - 1; i++) { const [d, t] = segD(m, P[i], P[i + 1]); if (d <= 150 && (!best || d < best[0])) best = [d, i + t]; }
    if (best) { seen.add(key); out.push([m, best[1]]); } } }
  return out.sort((a, b) => a[1] - b[1]).slice(0, 80).map(a => a[0]);
}
/* ---------- ⭐ Als Nächstes → Route (Wunsch Cheffe 18.12.). pairs = [[Listen-Schlüssel, Kartenpunkt]] ---------- */
W.planMap = LS.get('wzPlanMap', {});
W.planRoute = function(pairs){
  const ids = [], pm = {};
  for (const [k, id] of pairs) if (posOf(id) && !ids.includes(id)) { ids.push(id); pm[id] = k; }
  if (!ids.length) { toast(T('Auf deiner Liste ist nichts Offenes mit Kartenpunkt.', 'Nothing open on your list has a map spot.')); return; }
  const los = add => {
    W.route = add ? [...new Set(W.route.concat(ids))] : ids; W.planMap = Object.assign(add ? W.planMap : {}, pm); LS.set('wzPlanMap', W.planMap); saveRoute();
    W.f.only = true; W.f.hide = false; W.wegAuf = false; saveF(); show('vMap');
    setTimeout(() => { if (W.pt) { openRoute(); toast(T('🏁 Start ist dein letzter Standort. „Start ändern“ setzt einen neuen.', '🏁 Start is your last position. "Change start" sets a new one.')); } else waitTap('start'); }, 120);
  };
  const alt = W.route.filter(id => !doneOf(id) && !pm[id]);
  if (alt.length) ask(T('Andere Stopps schon in deiner Route:', 'Other stops already in your route:') + ' ' + alt.length + '. ' + T('Ersetzen oder dazunehmen?', 'Replace or add?'), () => los(false), () => los(true), T('Ersetzen', 'Replace'), T('Dazunehmen', 'Add'));
  else los(false);
};

/* ---------- 📶 WLAN-Abgleich und zweites Fenster: Notizen und Route ---------- */
W.reload = () => { W.notes = LS.get('notes', []); W.route = LS.get('route', []); };
W.syncOut = () => { W.reload(); return {n: W.notes, ng: LS.get('notesGone', {}), r: W.route, rt: LS.get('routeT', 0)}; };
W.syncIn = function(d, off){
  W.reload(); off = off || 0;
  const now = Date.now(), at = v => Math.min(now, Math.max(1, (+v || 1) + off)), gone = LS.get('notesGone', {}); let add = 0;
  for (const id in d.ng || {}) { const t = at(d.ng[id]); gone[id] = Math.max(gone[id] || 0, t); }
  const byN = {}; for (const n of W.notes) byN[n.id] = n;
  for (const x of Array.isArray(d.n) ? d.n : []) {
    if (!x || !x.id || typeof x.txt !== 'string' || !isFinite(x.x) || !isFinite(x.y)) continue;
    const id = String(x.id).slice(0, 20), tx = at(x.e || x.t);
    if ((gone[id] || 0) >= tx) continue;
    const y = {id, x: +x.x, y: +x.y, txt: x.txt.slice(0, 500), t: at(x.t), done: !!x.done}; if (x.e) y.e = tx;
    const o = byN[id];
    if (!o) { W.notes.push(y); add++; } else if (tx > (o.e || o.t)) Object.assign(o, y);
  }
  W.notes = W.notes.filter(n => !((gone[n.id] || 0) >= (n.e || n.t)));
  LS.set('notesGone', gone); LS.set('notes', W.notes);
  if (Array.isArray(d.r) && at(d.rt) > LS.get('routeT', 0)) { W.route = d.r.filter(x => typeof x === 'string').slice(0, 200); LS.set('route', W.route); LS.set('routeT', at(d.rt)); }
  W.route = W.route.filter(id => posOf(id)); LS.set('route', W.route);
  if (curView === 'vMap') drawMarkers(); if (curView === 'vExtra' && ex.tab === 'notiz') renderExtra();
  return add;
};
window.addEventListener('storage', e => { if (/^ls_(notes|route)$/.test(e.key || '')) { W.reload(); if (curView === 'vMap') drawMarkers(); } });

/* ---------- ☀️ Display wach halten (Screen Wake Lock) ---------- */
W.wakeOn = () => !!LS.get('wach', false);
async function grab(){
  if (!W.wakeOn() || document.hidden || W.wake) return true;
  try { W.wake = await navigator.wakeLock.request('screen'); W.wake.addEventListener('release', () => { W.wake = null; }); return true; } catch (e) { return false; }
}
W.setWake = async function(v){
  if (v && !('wakeLock' in navigator)) { toast(T('Display an lassen geht in diesem Browser leider nicht.', 'Keeping the screen on does not work in this browser.')); LS.set('wach', false); return false; }
  LS.set('wach', v);
  if (v) { const ok = await grab(); if (!ok) { LS.set('wach', false); toast(T('Display an lassen ging gerade nicht (z. B. Akku-Sparmodus).', 'Could not keep the screen on (e.g. battery saver).')); return false; } toast(T('☀️ Display bleibt an, solange die App offen ist', '☀️ Screen stays on while the app is open')); }
  else { if (W.wake) { try { await W.wake.release(); } catch (e) {} W.wake = null; } toast(T('Display geht wieder normal aus', 'Screen turns off normally again')); }
  return true;
};
/* Der Browser gibt die Sperre frei, sobald die App kurz im Hintergrund ist (Sicherheit): beim Zurückkommen neu holen,
   zur Not beim nächsten Tippen (manche Browser wollen dafür eine Berührung) */
document.addEventListener('visibilitychange', () => { if (!document.hidden) grab(); else W.notes = LS.get('notes', W.notes); });
window.addEventListener('focus', () => grab());
window.addEventListener('pageshow', () => grab());
document.addEventListener('pointerdown', () => { if (W.wakeOn() && !W.wake) grab(); }, true);
if (W.wakeOn()) grab();

/* ---------- ▤ Kompaktmodus ---------- */
W.kompakt = () => !!LS.get('kompakt', false);
document.body.classList.toggle('kompakt', W.kompakt());
document.addEventListener('click', e => { if (!document.body.classList.contains('kompakt')) return; const t = e.target.closest('.item .txt > .t'); if (!t || e.target.closest('button,a,input')) return; t.closest('.item').classList.toggle('auf'); });

/* ---------- Einstellungen (aus renderData) ---------- */
W.settingsCard = () => `<div class="card"><h2>⚙️ ${T('Anzeige', 'Display')}</h2>
  <label class="tog"><input type="checkbox" id="wzKomp"${W.kompakt() ? ' checked' : ''}>▤ ${T('Kompaktmodus: Listen nur mit Namen und Haken (Tippen auf den Namen zeigt Details)', 'Compact mode: lists only with names and checkmarks (tap a name for details)')}</label>
  <label class="tog" style="margin-top:6px"><input type="checkbox" id="wzWach"${W.wakeOn() ? ' checked' : ''}>☀️ ${T('Display an lassen, solange die App offen ist (braucht mehr Akku)', 'Keep the screen on while the app is open (uses more battery)')}</label>
  <label class="tog" style="margin-top:6px"><input type="checkbox" id="wzGebN"${W.gebNamen() ? ' checked' : ''}>🗺️ ${T('Gebietsnamen auf der Karte zeigen (antippen = Gebiet wählen, ausgeblendet solange eine Route da ist)', 'Show area names on the map (tap = choose area, hidden while a route is shown)')}</label>
  <p class="small" style="color:var(--dim)">${T('Auf der Karte gibt es außerdem 🧭 Werkzeuge: Was ist in der Nähe, Zufallsziel, Notiz-Pins und Route.', 'The map also has 🧭 tools: what is nearby, random target, note pins and route.')}</p></div>`;
W.bindSettings = () => {
  const kb = $('#wzKomp'); if (kb) kb.onchange = e => { LS.set('kompakt', e.target.checked); document.body.classList.toggle('kompakt', e.target.checked); };
  const gn = $('#wzGebN'); if (gn) gn.onchange = e => { LS.set('wzGebN', e.target.checked); };
  const wb = $('#wzWach'); if (wb) wb.onchange = e => W.setWake(e.target.checked).then(() => { wb.checked = W.wakeOn(); });
};
})();
