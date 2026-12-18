/* Ideen vom 18.12. (Wunsch Cheffe): ⏱️ Feierabend-Paket, 🗺️ Trophäen-Roadmap, 🐞 Bekannte Fehler, 📜 Sammelverlauf.
   Dazu als Überraschung: ⏳ Wie lange noch bis 100 % (Schätzung) und 📅 Deine Woche (Haken je Tag, Serie).
   Läuft nach index.html, werkzeuge.js und bugs.js. Alles bleibt auf diesem Gerät. */
window.IDEEN = (() => {
'use strict';
const $i = id => document.getElementById(id);
const cur = () => LS.get('chapter', 1);
const kapT = n => n === 9 ? T('Jederzeit', 'Anytime') : n ? T('Kapitel ', 'Chapter ') + n : T('Prolog', 'Prologue');
const isColl = m => !!m && !m._dupOf && !m._hide && catInfo(m.category)[0] === 'c';
const fmtMin = n => n < 60 ? Math.round(n) + ' ' + T('Min.', 'min') : (Math.round(n / 30) / 2).toLocaleString(LOC) + ' ' + T('Std.', 'h');
const byKey = {}; for (const m of MISSIONS) byKey[m.key] = m;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const missable = m => mWann(m).includes('class="mw nur"');

/* ---------- 🐞 Bekannte Fehler ---------- */
const BUGS = window.BUGS || [], bugMs = {};
for (const b of BUGS) for (const n of b.ms || []) (bugMs[n] = bugMs[n] || []).push(b);
function bugHtml(b){
  const q = [b.fix ? '✅ ' + T('Behoben mit Update', 'Fixed with update') + ' ' + esc(b.fix) + (b.teil ? ' (' + T('nicht bei allen', 'not for everyone') + ')' : '') : '',
    b.q ? T('Quelle', 'Source') + ': ' + esc(b.q) + ' (' + esc(b.dt) + ')' : ''].filter(Boolean).join(' · ');
  return `<div class="bug${b.selbst ? ' selbst' : ''}${b.fix && !b.teil ? ' fix' : ''}"><b>${b.selbst ? '✅ ' + T('Selbst erlebt', 'Own experience') + ' (' + esc(b.selbst) + ')' : '🐞 ' + T('Bekannter Fehler', 'Known bug')}:</b> ${esc(b.d)}${b.a ? `<div>💡 ${esc(b.a)}</div>` : ''}${q ? `<div class="q">${q}</div>` : ''}</div>`;
}
function msBug(name){
  const l = bugMs[mBase(name)]; if (!l) return '';
  return `<details class="bugd"><summary>🐞 ${T('Bekannte Fehler', 'Known bugs')} (${l.length})</summary>${l.map(bugHtml).join('')}</details>`;
}
function bugs(){
  const mis = BUGS.filter(b => b.ms), cat = BUGS.filter(b => b.cat && !b.ms), all = BUGS.filter(b => !b.ms && !b.cat);
  let h = `<div class="card"><div class="s">${T('Fehler, die Spieler im Netz gemeldet haben, jeweils mit Quelle und Datum. Viele sind mit einem Update behoben, darum zuerst das Spiel aktualisieren. „Selbst erlebt“ = aus unserem eigenen Spiel. Vor riskanten Stellen immer von Hand speichern.', 'Bugs players reported online, each with source and date. Many are fixed by an update, so update the game first. "Own experience" = from our own game. Always save manually before risky parts.')}</div></div>`;
  h += `<div class="set">📜 ${T('Bei Missionen', 'In missions')}<span>${mis.length}</span></div>`;
  for (const b of mis) h += `<div class="card bugc"><div class="links">${b.ms.map(n => { const m = MISSIONS.find(x => mBase(x.name) === n); return `<button data-jm="${esc(n)}">📜 ${esc(m ? m.de || m.name : n)}</button>`; }).join('')}</div>${bugHtml(b)}</div>`;
  if (cat.length) { h += `<div class="set">🗺️ ${T('Auf der Karte', 'On the map')}<span>${cat.length}</span></div>`; for (const b of cat) h += `<div class="card bugc"><div class="links">${b.cat.map(c => `<button data-cat="${esc(c)}">${catIcon(c, '')} ${esc(catInfo(c)[1])}</button>`).join('')}</div>${bugHtml(b)}</div>`; }
  h += `<div class="set">🎮 ${T('Allgemein', 'General')}<span>${all.length}</span></div>`;
  for (const b of all) h += `<div class="card bugc">${bugHtml(b)}</div>`;
  return h + `<div class="small">${T('Stand: 18.12.2026. Patch-Angaben aus Nachrichtenseiten, Rockstars eigene Seite war nicht erreichbar.', 'As of 18 Dec 2026. Patch info from news sites, Rockstar\'s own page was not reachable.')}</div>`;
}

/* ---------- 🎁 Belohnungen aus den deutschen Texten („Belohnung: …“) ---------- */
const RW = [
  ['hp', '❤️', () => T('Gesundheit', 'Health'), /Gesundheit|Kraft\b|Health/],
  ['au', '💪', () => T('Ausdauer', 'Stamina'), /Ausdauer|Cardio|Stamina/],
  ['fo', '🎯', () => T('Fokus', 'Focus'), /Fokus|Focus/],
  ['wa', '🔫', () => T('Waffe', 'Weapon'), /Pistole|Gewehr|Schrotflinte|Messer|Raketenwerfer|Schläger|Spezialwaffe|Kalinga|Hellspawn|Little Friend|Comshot|Klose|Stahlrohr|Revolver|Granat|Crabshack|\bMG\b|Waffe/],
  ['fz', '🚗', () => T('Fahrzeug', 'Vehicle'), /\bAuto\b|Motorrad|Jetski|Panzer|\bBoot\b|SUV|Muscle-Car|Pick-up|Penumbra|Super400|Bobber|Fahrzeug|Rebel|Sultan|Hustler/],
  ['kl', '👕', () => T('Kleidung oder Tattoo', 'Clothing or tattoo'), /T-Shirt|Hemd|Kappe|Sonnenbrille|Brille|Oberteil|Outfit|Kleidung|\bHut\b|\bUhr\b|Schmuck|Tattoo/]
];
let RAW = null;
function rawNote(m){
  if (!RAW) { RAW = {}; for (const z of String(window.MISSIONS_RAW || '').split('\n')) { const p = z.split('|'); if (p.length >= 7) RAW[p[2]] = p.slice(6).join('|'); } }
  return RAW[m.name] || '';
}
const LC = {};
function lohnText(m){
  if (m.key in LC) return LC[m.key];
  const S = window.MISSION_STEPS || {}, b = mBase(m.name), x = S[m.name] || S[b] || {};
  const txt = [rawNote(m), x.t, x.i].filter(Boolean).join('. ');
  const l = txt.split(/(?<=[.!])\s+(?=[A-ZÄÖÜ✅⚠️])/).filter(s => /Belohnung[^.]{0,40}?(:|\d)/.test(s) && !/keine Belohnung/.test(s));
  return LC[m.key] = l.join(' ').replace(/\s+/g, ' ').trim();
}
function lohn(txt){
  const r = {}; if (!txt) return r;
  const t = txt.replace(/Belohnung[^:]*:?/, '');
  for (const [k, , , rx] of RW) if (rx.test(t)) r[k] = 1;
  let g = 0; for (const z of t.matchAll(/(\d{1,3}(?:\.\d{3})+|\d+)\s*\$/g)) g += +z[1].replace(/\./g, '');
  if (g) r.geld = g;
  return r;
}
function lohnOf(e){
  if (e.m) return lohn(lohnText(e.m));
  if (e.tab === 'autos' || e.tab === 'gfz') return {fz: 1};
  if (e.tab === 'waffen') return {wa: 1};
  if (e.tab === 'stats' && e.x) { const r = {}, s = e.x.stat || e.x.t || ''; for (const [k, , , rx] of RW.slice(0, 3)) if (rx.test(s)) r[k] = 1; return r; }
  if (e.cat === 'weapon-pickups' || e.cat === 'unique-weapons') return {wa: 1};
  if (e.cat === 'outfit-pickups') return {kl: 1};
  return {};
}
const lohnIcons = r => RW.filter(w => r[w[0]]).map(w => `<span class="lw">${w[1]} ${esc(w[2]())}</span>`).join('') + (r.geld ? `<span class="lw">💰 ${r.geld.toLocaleString(LOC)} $</span>` : '');

/* ---------- 📜 Sammelverlauf ---------- */
const XTABS = ['autos', 'codes', 'garagen', 'raub', 'stats', 'waffen'];
function exFind(id){
  const E = window.EXTRAS || {};
  for (const tab of XTABS) { const l = E[tab] || []; const x = tab === 'waffen' ? l.find(w => w[0] === id) : l.find(y => y.id === id); if (x) return [tab, x]; }
  return null;
}
function events(){
  const out = [], near = new Set(), keyT = [];
  for (const k in found) if (!byId[k] && +found[k] > 1e12) keyT.push(+found[k]);
  for (const t of keyT) for (let d = -3; d <= 3; d++) near.add(t + d);
  const TR = (window.EXTRAS || {}).trophaeen, trN = {};
  if (TR) for (const g of TR.gruppen) for (const t of g[1]) trN[t[0]] = t;
  for (const k in found) {
    const t = +found[k]; if (!(t > 1e12)) continue;
    if (k.startsWith('ms:')) { const m = byKey[k]; if (m) out.push({t, k, i: isEgg(m) ? '🥚' : '📜', n: m.de || m.name, sub: kapT(m.ch), m, go: `<button data-jm="${esc(mBase(m.name))}">📜</button>`}); }
    else if (k.startsWith('mx:')) { const x = MISS.find(y => y.id === k.slice(3)); if (x) out.push({t, k, i: '⚠️', n: x.t, sub: T('Nicht verpassen', 'Don\'t miss')}); }
    else if (k.startsWith('x:tr-')) { const x = trN[k.slice(5)]; if (x) out.push({t, k, i: '🏆', n: x[1], sub: T('Trophäe', 'Trophy')}); }
    else if (k.startsWith('x:')) { const f = exFind(k.slice(2)); if (f) out.push({t, k, i: '🔑', n: f[0] === 'waffen' ? f[1][1] : f[1].t, sub: (exTabs().find(x => x[0] === f[0]) || [0, f[0]])[1], tab: f[0], x: f[1]}); }
    else if (byId[k] && !near.has(t)) { const m = byId[k]; out.push({t, k, i: '📍', n: m._de || m.title, sub: catInfo(m.category)[1], cat: m.category, go: `<button data-jp="${esc(k)}">🗺️</button>`}); }
  }
  return out.sort((a, b) => b.t - a.t);
}
let alle = false;
const day = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d; };
const fmtT = t => new Date(t).toLocaleString(LOC, {day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'});
/* ⏳ Überraschung: grobe Restzeit bis 100 % aus Aufwand (Missionen) und 3 Minuten je Sammelsache */
function rest(){
  let min = 0, nm = 0, nc = 0;
  for (const m of MISSIONS) if (!found[m.key] && !(window.MISSION_SUB || {})[mBase(m.name)]) { const a = window.PLAN ? PLAN.aufCode(m.name, m) : '2'; min += PLAN.MIN[+(a || '2')[0]] || 30; nm++; }
  for (const id in byId) { const m = byId[id]; if (isColl(m) && !isFound(id)) { min += 3; nc++; } }
  return {min, nm, nc};
}
function verlauf(){
  const ev = events(), sum = {geld: 0};
  for (const e of ev) { const r = lohnOf(e); for (const k in r) sum[k] = (sum[k] || 0) + (k === 'geld' ? r[k] : 1); }
  let h = `<div class="card verl"><h3>🎁 ${T('Bisher bekommen', 'Received so far')}</h3><div class="lws">${RW.filter(w => sum[w[0]]).map(w => `<span class="lw big">${w[1]} ${sum[w[0]]}× ${esc(w[2]())}</span>`).join('')}${sum.geld ? `<span class="lw big">💰 ${sum.geld.toLocaleString(LOC)} $</span>` : ''}${!RW.some(w => sum[w[0]]) && !sum.geld ? `<span class="s">${T('Noch nichts mit Belohnung abgehakt.', 'Nothing with a reward checked yet.')}</span>` : ''}</div>
    <div class="small">${T('Gezählt aus „Belohnung: …“ in den Missionstexten und aus Extras, Waffen und Outfits. Geld nur, wo eine Summe steht.', 'Counted from "Reward: …" in the mission texts and from extras, weapons and outfits. Money only where an amount is given.')}</div></div>`;
  /* 📅 Überraschung: die letzten 7 Tage und die Serie */
  const heute = day(Date.now()), proTag = {};
  for (const e of ev) { const d = day(e.t); proTag[d] = (proTag[d] || 0) + 1; }
  const tage = [...Array(7)].map((_, i) => heute - (6 - i) * 864e5), mx = Math.max(1, ...tage.map(d => proTag[d] || 0));
  let serie = 0; for (let d = proTag[heute] ? heute : heute - 864e5; proTag[d]; d -= 864e5) serie++;
  h += `<div class="card verl"><h3>📅 ${T('Deine Woche', 'Your week')}</h3><div class="woche">${tage.map(d => `<div><i style="height:${Math.round((proTag[d] || 0) / mx * 100)}%"></i><b>${proTag[d] || ''}</b><span>${new Date(d).toLocaleDateString(LOC, {weekday: 'short'})}</span></div>`).join('')}</div>
    <div class="s">${serie > 1 ? '🔥 ' + T('Serie: ', 'Streak: ') + serie + T(' Tage am Stück', ' days in a row') : serie === 1 ? '🔥 ' + T('Heute oder gestern aktiv. Morgen geht die Serie weiter!', 'Active today or yesterday. Keep the streak going tomorrow!') : T('Diese Woche noch nichts abgehakt.', 'Nothing checked this week yet.')}</div></div>`;
  const R = rest();
  h += `<div class="card verl"><h3>⏳ ${T('Wie lange noch bis 100 %?', 'How long until 100 %?')}</h3><div class="big">≈ ${fmtMin(R.min)}</div><div class="s">${R.nm} ${T('Missionen und Easter Eggs offen', 'missions and Easter eggs open')} · ${R.nc} ${T('Sammelsachen offen', 'collectibles open')}</div><div class="small">${T('Grobe Schätzung von Leona: Missionen nach Aufwand (15 Minuten bis 2 Stunden), jede Sammelsache 3 Minuten. Fahrwege und Ladezeiten sind nicht drin.', 'Rough estimate by Leona: missions by effort (15 minutes to 2 hours), each collectible 3 minutes. Travel and loading times are not included.')}</div></div>`;
  h += `<div class="set">📜 ${T('Zuletzt erledigt', 'Recently done')}<span>${ev.length}</span></div>`;
  if (!ev.length) h += `<div class="empty">${T('Noch nichts abgehakt. Jeder Haken landet hier mit Datum und Uhrzeit.', 'Nothing checked yet. Every checkmark lands here with date and time.')}</div>`;
  for (const e of alle ? ev : ev.slice(0, 10)) {
    const r = lohnOf(e), lt = e.m && LANG === 'de' ? lohnText(e.m) : '';
    h += `<div class="vrow"><div class="vt">${fmtT(e.t)}</div><div class="vn"><b>${e.i} ${esc(e.n)}</b><small>${esc(e.sub)}</small>${lohnIcons(r) ? `<div class="lws">${lohnIcons(r)}</div>` : ''}${lt ? `<div class="small">${esc(lt)}</div>` : ''}</div>${e.go ? `<div class="links">${e.go}</div>` : ''}</div>`;
  }
  if (ev.length > 10) h += `<div class="links" style="margin:8px 0"><button data-valle>${alle ? T('Nur die letzten 10', 'Only the last 10') : '📜 ' + T('Alles zeigen', 'Show all') + ' (' + ev.length + ')'}</button></div>`;
  return h + `<div class="small">${T('Mitgehakte Kartenpunkte einer Mission stehen nicht extra da. Ältere Haken ohne Uhrzeit (z. B. aus sehr alten Links) fehlen.', 'Map spots ticked along with a mission are not listed separately. Older checkmarks without a time (e.g. from very old links) are missing.')}</div>`;
}

/* ---------- ⏱️ Feierabend-Paket: „Ich habe Zeit“ ---------- */
let skip = new Set(), fzMin = 60, fzLast = null;
function vorschlag(B){
  const c = cur(), inPlan = new Set(PLAN.get()), SUB = window.MISSION_SUB || {};
  const next = MISSIONS.find(m => m.ch === c && m.type === 'main' && !found[m.key]);
  const cand = MISSIONS.filter(m => !found[m.key] && !inPlan.has(m.key) && !skip.has(m.key) && !SUB[mBase(m.name)] && (mCh(m) <= c || mCh(m) === 9) && (m.type !== 'main' && m.type !== 'part' || m === next))
    .map(m => [m, missable(m) ? 0 : m.type === 'main' ? 2 : 1, PLAN.MIN[+(PLAN.aufCode(m.name, m) || '2')[0]] || 30])
    .filter(x => x[2] <= B).sort((a, b) => a[1] - b[1] || b[2] - a[2] || mCh(a[0]) - mCh(b[0]));
  const pick = cand[0] || null, mm = pick ? pick[2] : 0;
  let n = Math.floor((B - mm) / 4), p = pick ? byId[PLAN.pos(pick[0].key)] : null, area = null, pool = [];
  if (!p && window.WZ && WZ.pt) p = WZ.pt;
  if (p) { for (const id in byId) { const m = byId[id]; if (isColl(m) && !isFound(id) && !inPlan.has('m:' + id) && dist(m, p) <= 1500) pool.push(m); } }
  else if (window.WZ && WZ.areas) {
    const A = WZ.areas(), l = [];
    for (const lv of ['n', 'l']) for (const nm in A[lv]) { if (nm === '~' || skip.has(lv + nm)) continue; const s = WZ.areaStat(lv, nm); if (s && s.t >= 5 && s.d < s.t) l.push([lv, nm, s]); }
    l.sort((a, b) => b[2].p - a[2].p);
    if (l[0]) { area = l[0]; const a = A[area[0]][area[1]]; p = {x: a.x, y: a.y}; pool = a.ids.map(id => byId[id]).filter(m => isColl(m) && !isFound(m.id) && !inPlan.has('m:' + m.id)); }
  }
  /* der Reihe nach: immer zur nächsten offenen Sache */
  const items = []; let at = p;
  while (at && items.length < n && pool.length) { let bi = 0; pool.forEach((m, i) => { if (dist(m, at) < dist(pool[bi], at)) bi = i; }); at = pool.splice(bi, 1)[0]; items.push(at); }
  return {m: pick && pick[0], mm, items, area};
}
const W_AMP = s => window.WZ && WZ.amp ? WZ.amp(s) : '🟡';
function dlg(html, yesL, yes){
  ask(html, yes || (() => {}), null, yesL || T('Schließen', 'Close'));
  $i('dlgNo').style.display = yes ? '' : 'none';
}
document.addEventListener('click', e => { if (e.target.id === 'dlgYes' || e.target.id === 'dlgNo') setTimeout(() => { $i('dlgNo').style.display = ''; }, 0); }, true);
function zeit(){
  skip = new Set();
  dlg(`<b>⏱️ ${T('Wie viel Zeit hast du?', 'How much time do you have?')}</b><div class="fzc">${[15, 30, 60, 120].map(n => `<button data-fz="${n}">${fmtMin(n)}</button>`).join('')}</div><div class="small">${T('Leona sucht etwas aus deinem Kapitel und Sammelsachen in der Nähe. Die Zeiten sind Schätzungen.', 'Leona picks something from your chapter plus collectibles nearby. Times are estimates.')}</div>`);
}
function zeigen(){
  const v = fzLast = vorschlag(fzMin); let h = `<b>⏱️ ${T('Dein Plan für', 'Your plan for')} ${fmtMin(fzMin)}</b><div class="fzl">`;
  if (v.m) h += `<div>${isEgg(v.m) ? '🥚' : '📜'} <b>${esc(v.m.de || v.m.name)}</b> · ${esc(kapT(mCh(v.m)))} · ≈ ${fmtMin(v.mm)}${missable(v.m) ? ' · ⚠️ ' + T('verpassbar', 'missable') : ''}</div>`;
  if (v.area) h += `<div>${W_AMP(v.area[2])} ${v.area[2].p >= 0.5 ? T('Gebiet fast fertig', 'Area almost done') : T('Gebiet mit dem meisten Fortschritt', 'Area with the most progress')}: <b>${esc(v.area[1])}</b> (${Math.floor(v.area[2].p * 100)} %, ${T('noch', 'still')} ${v.area[2].t - v.area[2].d})</div>`;
  if (v.items.length) h += `<div>📍 ${v.items.length} ${T('Sammelsachen', 'collectibles')}${v.m && !v.area ? ' ' + T('in der Nähe', 'nearby') : ''}: ${v.items.slice(0, 6).map(m => esc(m._de || m.title)).join(', ')}${v.items.length > 6 ? ' …' : ''}</div>`;
  if (!v.m && !v.items.length) h += `<div>${T('Gerade passt nichts. Tipp: auf der Karte unter 🧭 deinen Standort setzen.', 'Nothing fits right now. Tip: set your position on the map under 🧭.')}</div>`;
  h += `</div><div class="fzc"><button data-fzneu>🔄 ${T('Anderer Vorschlag', 'Another suggestion')}</button><button data-fzback>⏱️ ${T('Andere Zeit', 'Other time')}</button></div><div class="small">${T('„In Als Nächstes“ legt alles auf deine Liste, dort kannst du auch die Route planen.', '"Into Up next" puts it all on your list, where you can also plan the route.')}</div>`;
  const keys = (v.m ? [v.m.key] : []).concat(v.items.map(m => 'm:' + m.id));
  dlg(h, keys.length ? '⭐ ' + T('In Als Nächstes', 'Into Up next') : '', keys.length ? () => { PLAN.add(keys); kap.mode = 'plan'; LS.set('kapMode', 'plan'); show('vKap'); renderKap(); toast(T('⭐ Steht jetzt in „Als Nächstes“', '⭐ Now in "Up next"')); } : null);
}
document.addEventListener('click', e => {
  const b = e.target.closest('#dlg [data-fz],#dlg [data-fzneu],#dlg [data-fzback]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if (b.dataset.fz) { fzMin = +b.dataset.fz; zeigen(); }
  else if ('fzneu' in b.dataset) { const v = fzLast; if (v && v.m) skip.add(v.m.key); if (v && v.area) skip.add(v.area[0] + v.area[1]); zeigen(); }
  else zeit();
}, true);

/* ---------- 🗺️ Trophäen-Roadmap: nur was man für offene Trophäen selbst tun muss ---------- */
function roadmap(){
  const TR = (window.EXTRAS || {}).trophaeen; if (!TR) return '';
  const done = id => !!found['x:tr-' + id], ST = {P: '🏆', G: '🥇', S: '🥈', B: '🥉'};
  const story = [], tun = [], ms = new Map();
  TR.gruppen.forEach((g, gi) => { for (const t of g[1]) { if (done(t[0]) || t[0] === 'platin') continue; if (gi === 1) { story.push(t); continue; } tun.push(t);
    for (const b of (t[6] || {}).ms || []) { const m = MISSIONS.find(x => mBase(x.name) === b); if (!m) continue; if (!ms.has(m.key)) ms.set(m.key, [m, []]); ms.get(m.key)[1].push(t); } } });
  const offen = [...ms.values()].filter(x => !found[x[0].key]);
  const chip = t => `<button data-trj="${esc(t[0])}">${ST[t[3]] || '🏆'} ${esc(t[1])}</button>`;
  const row = ([m, trs]) => `<div class="rdm${found[m.key] ? ' found' : ''}"><div><b>${isEgg(m) ? '🥚' : '📜'} ${esc(m.de || m.name)}</b> <small>${esc(kapT(mCh(m)))}${dash(m.who) ? ' · 👤 ' + esc(lxText(m.who)) : ''}</small></div>${PLAN.auf(m.name, m)}<div class="links"><button data-jm="${esc(mBase(m.name))}">📜 ${T('Zur Mission', 'To the mission')}</button><button data-plk="${esc(m.key)}">${PLAN.get().includes(m.key) ? '★' : '☆'} ${T('Liste', 'List')}</button>${trs.map(chip).join('')}</div></div>`;
  let h = `<div class="card"><div class="big">${tun.length} ${T('Trophäen brauchen noch eigene Schritte', 'trophies still need your own steps')}</div><div class="s">${T('Nur Missionen und Tätigkeiten, die du für eine Trophäe selbst angehen musst. Verpassbares steht oben, danach alles nach Kapitel.', 'Only missions and activities you have to do yourself for a trophy. Missable first, then everything by chapter.')}</div>${offen.length ? `<div class="links"><button data-roadadd>⭐ ${T('Alle Trophäen-Missionen in Als Nächstes', 'All trophy missions into Up next')} (${offen.length})</button></div>` : ''}</div>`;
  const miss = offen.filter(x => missable(x[0]));
  if (miss.length) { h += `<div class="set">⚠️ ${T('Zuerst: verpassbar', 'First: missable')}<span>${miss.length}</span></div>` + miss.map(row).join(''); }
  for (const n of [0, 1, 2, 3, 4, 5, 9]) {
    const l = offen.filter(x => !missable(x[0]) && mCh(x[0]) === n).sort((a, b) => a[0].i - b[0].i); if (!l.length) continue;
    h += `<div class="set">${esc(kapT(n))}${n === cur() ? ' · ' + T('JETZT', 'NOW') : ''}<span>${l.length}</span></div>` + l.map(row).join('');
  }
  const akt = tun.filter(t => { const L = t[6] || {}; return L.cat || L.tab || !L.ms; });
  if (akt.length) {
    h += `<div class="set">🎯 ${T('Tätigkeiten, jederzeit', 'Activities, anytime')}<span>${akt.length}</span></div>`;
    for (const t of akt) {
      const L = t[6] || {}; let d = 0, a = 0; for (const c of L.cat || []) { const [x, y] = countCat(c); d += x; a += y; }
      const p = typeof trValue === 'function' ? trValue(t[0]) : null, pct = p ? Math.floor(p.v / p.ziel * 100) : a ? Math.floor(d / a * 100) : -1;
      h += `<div class="rdm"><div><b>${ST[t[3]] || '🏆'} ${esc(t[1])}</b></div><div class="s">🎯 ${esc(t[4])}</div>${pct >= 0 ? `<div class="pbar"><i style="width:${pct}%"></i></div><div class="small">${p ? p.v.toLocaleString(LOC) + ' / ' + p.ziel.toLocaleString(LOC) + ' ' + esc(p.unit) : d + ' / ' + a}${' · ' + pct + ' %'}</div>` : ''}<div class="links">${chip(t)}${(L.cat || []).map(c => `<button data-cat="${esc(c)}">${catIcon(c, '')} ${esc(catInfo(c)[1])}</button>`).join('')}${L.tab ? `<button data-xt="${esc(L.tab)}">${esc((exTabs().find(x => x[0] === L.tab) || [0, L.tab])[1])}</button>` : ''}</div></div>`;
    }
  }
  if (story.length) h += `<div class="set">📖 ${T('Kommen von selbst mit der Story', 'Come by themselves with the story')}<span>${story.length}</span></div><div class="card"><div class="s">${story.map(t => esc(t[1])).join(' · ')}</div></div>`;
  if (!tun.length && !story.length) h += `<div class="empty">${T('Alle Trophäen geschafft 🏆', 'All trophies done 🏆')}</div>`;
  return h;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-troroad],[data-roadadd],[data-valle]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  if ('troroad' in b.dataset) { LS.set('troRoad', b.dataset.troroad); renderExtra(); }
  else if ('roadadd' in b.dataset) {
    const TR = window.EXTRAS.trophaeen, l = [];
    TR.gruppen.forEach((g, gi) => { if (gi < 2) return; for (const t of g[1]) if (!found['x:tr-' + t[0]]) for (const n of (t[6] || {}).ms || []) { const m = MISSIONS.find(x => mBase(x.name) === n); if (m && !found[m.key] && !l.includes(m)) l.push(m); } });
    l.sort((a, b) => missable(b) - missable(a) || (mCh(a) === 9 ? 99 : mCh(a)) - (mCh(b) === 9 ? 99 : mCh(b)) || a.i - b.i);
    PLAN.add(l.map(m => m.key)); toast(T('⭐ Trophäen-Missionen stehen in „Als Nächstes“', '⭐ Trophy missions are now in "Up next"')); renderExtra();
  }
  else { alle = !alle; renderKap(); }
}, true);
document.addEventListener('click', e => { const c = e.target.closest('#vKap [data-cat]'); if (c) { list.mode = 'items'; list.cat = c.dataset.cat; list.pin = null; list.region = ''; show('vList'); } });
document.addEventListener('click', e => { if (e.target.closest('#vExtra [data-plk]') && LS.get('troRoad', '') === 'road') setTimeout(() => renderExtra(), 0); });

document.head.insertAdjacentHTML('beforeend', `<style>
.bug{border-left:3px solid #ff9f43;background:#ff9f4314;border-radius:8px;padding:6px 8px;margin-top:6px;font-size:13px}.bug.selbst{border-color:#4ade80;background:#4ade8014}.bug.fix{opacity:.8}.bug .q{color:var(--dim);font-size:12px;margin-top:3px}
details.bugd{margin-top:5px}details.bugd>summary{cursor:pointer;color:#ffb74d;font-size:13px;font-weight:600}
.card.bugc .links{margin-bottom:2px}
.verl h3{margin:0 0 6px;font-size:16px}.lws{display:flex;flex-wrap:wrap;gap:5px;margin:4px 0}.lw{font-size:12px;border:1px solid var(--line);border-radius:8px;padding:1px 7px}.lw.big{font-size:14px;padding:3px 9px;background:var(--bg3)}
.woche{display:flex;gap:6px;align-items:flex-end;height:90px;margin:6px 0}.woche div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;font-size:11px;color:var(--dim)}.woche i{display:block;width:100%;min-height:3px;background:linear-gradient(#ff4fa3,#7b5cff);border-radius:5px 5px 2px 2px}.woche b{color:var(--text);font-size:11px}
.vrow{display:flex;gap:8px;align-items:flex-start;padding:8px 2px;border-bottom:1px solid var(--bg3)}.vrow .vt{flex:none;width:86px;font-size:12px;color:var(--dim)}.vrow .vn{flex:1;min-width:0}.vrow .vn small{display:block;color:var(--dim);font-size:12px}
.fzc{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.fzc button{padding:9px 13px;border-radius:10px;background:var(--bg3);font-weight:600}.fzl>div{margin:6px 0;text-align:left}
.rdm{background:var(--bg2,#241b36);border:1px solid var(--line);border-radius:12px;padding:9px 10px;margin:6px 0}.rdm.found{opacity:.5}.rdm small{color:var(--dim)}.rdm .pbar{height:7px;background:var(--bg3);border-radius:4px;overflow:hidden;margin-top:5px}.rdm .pbar i{display:block;height:100%;background:var(--pink)}
</style>`);
if (typeof curView !== 'undefined' && curView === 'vKap') renderKap();
return {msBug, bugs, verlauf, zeit, roadmap, lohnText};
})();
