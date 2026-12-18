/* ⭐ Als Nächstes (Wunsch Cheffe 17.12.): Missionen, Easter Eggs, Verpassbares, Fundorte und Extras sammeln und der Reihe nach abarbeiten.
   Schlüssel: ms:Kapitel|Name · mx:Nicht-verpassen · m:Kartenpunkt · x:Reiter|Eintrag.
   Gespeichert: plan = Reihenfolge, planLog = {Schlüssel: +Zeit dazu / -Zeit weg}, planT = letzte Änderung (für den WLAN-Abgleich). */
(() => {
/* Aufwand 1 schnell · 2 mittel · 3 aufwendig · 4 sehr aufwendig, dahinter was man braucht (Einteilung Wanda 17.12., fehlende von Leona geschätzt):
   n nachts · b Boot · t Tauchausrüstung · m Metalldetektor · a allein · k Kampf · s vorher speichern · u nur 12–13 Uhr */
const AUF = {'Mushroom Trip':'1','Los Santos Boat':'1','Ghostbusters Car':'1','GTA Theme Keyboard':'1','Exploding Whale':'1s','Vercetti Estate':'1','Secret Armory under the RV':'1','Super Mario Block':'1','Scarface Motel':'1u','Helicopter Prank':'1a','Blood Trail behind Hamlet Pawn':'1k','Killer Clown Elevator':'1n','Tommy Vercetti Gnome':'1','Ratman Suit':'1','Talking Parrot':'1ks','Dolores the Snake':'1',
  'Cool Dog':'2b','Terminator':'2','Teddy Bear Warehouse':'2','Ninja Turtles':'2n','Gentrifier Wrestling':'2k','Selkie Hole':'2t','Kraken Sculpture':'2bt','Haunted Car':'2na','Sahara Delivery':'2','Fast & Furious Penumbra':'2','Martha and Lyle':'2',"Vanessa's Growler":'2','Chase and the Furry':'2n','Silent Hill Hotel':'2','Hit Kingpin Bowling':'2','Collect Chemicals for Kyle':'2',"Peewees' Billboards":'2',"Retest Freddie's Defenses":'2','Video Games':'2',
  'Crab Lab':'3b','Ghost Ship':'3nbtm','Manhunt':'3bks','Demon of Capri':'3k','Mill Station Radar Base Lab':'3s','Prison Tunnel':'3a','Ghost Cat of Grayson':'3n','1010 Murals':'3','Defeat Satan':'3n','Dexter':'3','Real Easter Egg on the Tower':'3','Capri Cops':'3','The Final Flush':'3','Poster Secret':'3','Small Secrets':'3',
  'Skunk Apeology 101':'4n','Search for Tree Effigies':'4n','Help Kirk Find Mr. Mangrove':'4n',"President Russo's Bunkers":'4','Project Rumba':'4','Serial Killer of Port Gellhorn':'4','Burg Underwater Stations':'4bt','Tallaloko Ritual Room':'4t','Throwback Vehicles':'4','Vice City Portal':'4n','UFO Abduction':'4na'};
const AT = () => [0, T('Schnell','Quick'), T('Mittel','Medium'), T('Aufwendig','Long'), T('Sehr aufwendig','Very long')];
const BR = () => ({n: '🌙 ' + T('nachts','at night'), b: '🚤 ' + T('Boot','Boat'), t: '🤿 ' + T('Tauchausrüstung','Scuba gear'), m: '🔎 ' + T('Metalldetektor','Metal detector'), a: '👤 ' + T('nur allein','alone only'), k: '🥊 ' + T('Kampf','Fight'), s: '💾 ' + T('vorher speichern','save first'), u: '🕛 ' + T('nur 12–13 Uhr','12:00–13:00 only')});
/* Missionen ohne Einteilung (Wunsch Cheffe 18.12.): von Leona geschätzt nach Art und Zahl der Schritte, darum mit „≈“ */
function aufM(m){
  if (!m || isEgg(m)) return '';
  const S = window.MISSION_STEPS || {}, b = mBase(m.name), x = S[m.name] || S[b], n = x && x.s ? x.s.length : 0;
  if (m.type === 'timed' || m.type === 'car') return '1';
  if (m.type === 'main' || m.type === 'part') return n >= 9 ? '3' : '2';
  return n >= 12 ? '4' : n >= 7 ? '3' : n >= 3 ? '2' : '1';
}
const aufCode = (n, m) => AUF[mBase(n)] || (m ? aufM(m) : '');
const MIN = [0, 15, 30, 60, 120];
const auf = (n, m) => { const a0 = AUF[mBase(n)], a = a0 || (m ? aufM(m) : ''); if (!a) return '';
  if (!a0) return `<span class="a${a[0]}" title="${T('Von Leona geschätzt', 'Estimated by Leona')}">⏱️ ≈ ${AT()[a[0]]}</span>`; const B = BR(); return `<span class="a${a[0]}">⏱️ ${AT()[a[0]]}</span>` + [...a.slice(1)].map(c => `<span>${B[c]}</span>`).join(''); };
const XT = ['autos', 'codes', 'garagen', 'raub', 'stats', 'waffen', 'kleid'], MAX = 300;
const get = () => LS.get('plan', []).filter(k => typeof k === 'string');
function put(l, k, on){
  const t = Date.now(), g = LS.get('planLog', {});
  if (k) for (const x of [].concat(k)) g[x] = on ? t : -t;
  LS.set('plan', l); LS.set('planLog', g); LS.set('planT', t);
}
const mid = id => byId[id] && byId[id]._dupOf || id;
const exItem = (tab, id) => { const E = window.EXTRAS || {}; return tab === 'kleid' ? (window.KLEID ? KLEID.suche(['']).find(x => x.id === id) : null) : tab === 'waffen' ? (E.waffen || []).find(w => w[0] === id) : (E[tab] || []).find(x => x.id === id); };
/* Alles, was die Liste über einen Eintrag wissen muss. null = gibt es in dieser App-Version nicht (bleibt gespeichert). */
function info(k){
  if (k.startsWith('ms:')) {
    const m = MISSIONS.find(x => x.key === k); if (!m) return null;
    const b = mBase(m.name), D = EN && window.MISSION_DESC_EN || window.MISSION_DESC || {}, egg = isEgg(m);
    const miss = mWann(m).includes('class="mw nur"');
    return {i: egg ? '🥚' : '📜', t: m.de || m.name, wo: dash(m.giver) ? lxText(m.giver) : '', wer: dash(m.who) ? lxText(m.who) : '', d: D[m.name] || D[b] || '',
      kap: m.ch === 9 ? T('jederzeit','anytime') : m.ch ? T('Kapitel ','Chapter ') + m.ch : T('Prolog','Prologue'), miss, auf: auf(m.name, m), done: !!found[k], mehr: linksHtml(m) + (window.IDEEN ? IDEEN.msBug(m.name) : '') + (dash(m.note) ? `<div class="s" style="margin-top:3px">${esc(m.note)}</div>` : '') + stepsHtml(m),
      go: `<button data-jm="${esc(b)}">📜 ${T('Zur Mission','To the mission')}</button>`, tick(v){ msTick(k, v); }};
  }
  if (k.startsWith('mx:')) {
    const x = MISS.find(y => y.id === k.slice(3)); if (!x) return null;
    return {i: '⚠️', t: x.t, d: x.w, kap: x.ch ? T('Kapitel ','Chapter ') + x.ch : T('Prolog','Prologue'), miss: true, done: missDone(x), mehr: x.until ? `<div class="until">⏰ ${esc(x.until)}</div>` : '', go: x.m && byId[x.m[0]] ? `<button data-jp="${esc(x.m[0])}">🗺️ ${T('Karte','Map')}</button>` : '',
      tick(v){ if (v) found[k] = Date.now(); else delete found[k]; for (const id of x.m || []) { if (v) found[id] = found[id] || Date.now(); else delete found[id]; } LS.set('found', found); }};
  }
  if (k.startsWith('m:')) {
    const m = byId[k.slice(2)]; if (!m) return null;
    return {i: '📍', t: m._de || m.title, wo: [REGIONS[m.region] || m.region, m.locality].filter(Boolean).join(' · '), kap: catInfo(m.category)[1], done: isFound(m.id), mehr: fundHtml(m.id) + picsHtml(m.id), go: `<button data-jp="${esc(m.id)}">🗺️ ${T('Karte','Map')}</button>`, tick(v){ setFound(m.id, v); }};
  }
  if (k.startsWith('x:')) {
    const [tab, id] = k.slice(2).split('|'), x = exItem(tab, id); if (!x) return null;
    const w = tab === 'waffen', tb = (exTabs().find(t => t[0] === tab) || [0, tab])[1], am = autoM(id);
    const r = {i: '🔑', t: w ? x[1] : tab === 'codes' ? x.code + ' · ' + x.t : x.t, wo: w ? '' : x.ort || '', wer: !w && x.wer || '', d: (w ? x[5] : x.w || x.wie || x.hinweis) || '', kap: tb, miss: tab === 'kleid' && !!x.v || tab === 'stats' && x.v === 'x', mehr: '', go: `<button data-jx="${esc(tab)}|${esc(id)}">🔑 ${T('Zum Eintrag','To the entry')}</button>`};
    if (tab === 'kleid') { r.done = KLEID.done(x); r.tick = v => { if (KLEID.done(x) !== v) KLEID.toggle(id); }; }
    else if (w) { r.done = wDone(x); r.tick = v => { if (x[6].length) setFound(x[6][0], v); else { if (v) found['x:' + id] = Date.now(); else delete found['x:' + id]; LS.set('found', found); } }; }
    else { r.done = !!found['x:' + id] || !!(am && isFound(am)); r.tick = v => { if (v) found['x:' + id] = Date.now(); else delete found['x:' + id]; LS.set('found', found); if (am) setFound(am, v); }; }
    return r;
  }
  return null;
}
const rows = () => get().map(k => [k, info(k)]).filter(x => x[1]);
/* Kartenpunkt eines Eintrags: Mission = ihr Startpunkt (erster Ort), sonst der erste Ort aus den Schritten */
function pos(k){
  if (k.startsWith('m:')) return byId[k.slice(2)] ? mid(k.slice(2)) : null;
  if (k.startsWith('ms:')) { const m = MISSIONS.find(x => x.key === k); if (!m) return null; const b = mBase(m.name), P = ((window.MISSION_PLACES || {})[b] || []).map(x => x[0]).filter(id => byId[id]); return P[0] ? mid(P[0]) : msIds(m)[0] || null; }
  if (k.startsWith('mx:')) { const x = MISS.find(y => y.id === k.slice(3)); return x && x.m && byId[x.m[0]] ? mid(x.m[0]) : null; }
  if (k.startsWith('x:')) { const [tab, id] = k.slice(2).split('|'), x = exItem(tab, id); if (!x) return null; if (tab === 'waffen') return x[6] && x[6][0] && byId[x[6][0]] ? x[6][0] : null; return autoM(id); }
  return null;
}
function toggle(k){
  const l = get(), i = l.indexOf(k);
  if (i >= 0) { l.splice(i, 1); put(l, k, false); toast(T('Von deiner Liste genommen','Removed from your list')); }
  else if (l.length >= MAX) { toast(T('Deine Liste ist voll. Nimm erst Erledigtes heraus.','Your list is full. Remove completed entries first.')); return; }
  else { l.push(k); put(l, k, true); toast(T('⭐ Gemerkt. Du findest es unter „Kapitel“ bei „Als Nächstes“.','⭐ Saved. You can find it under "Chapters" in "Up next".')); }
  deko();
}
/* Knopf 📌 an jeden Eintrag, der auf die Liste kann */
function keyOf(it){
  const d = it.dataset;
  if (d.ms) return d.ms; if (d.mx) return 'mx:' + d.mx; if (d.id) return 'm:' + mid(d.id);
  if (d.xid && XT.includes(ex.tab) && exItem(ex.tab, d.xid)) return 'x:' + ex.tab + '|' + d.xid;
  return '';
}
const label = on => on ? T('Von meiner Liste nehmen','Remove from my list') : T('Auf meine Liste','Add to my list');
function deko(){
  const l = new Set(get()), c = document.querySelector('#vKap [data-mode="plan"]');
  if (c && c.textContent !== PLAN.tab()) c.textContent = PLAN.tab();
  const el = document.getElementById(curView);
  if (el && /^v(Kap|List|Extra)$/.test(curView)) for (const it of el.querySelectorAll('.item')) {
    let b = it.querySelector(':scope > .plb');
    if (!b) { const k = keyOf(it); if (!k) continue; b = document.createElement('button'); b.className = 'plb'; b.dataset.plk = k; b.textContent = '☆'; it.classList.add('hpl'); it.prepend(b); }
    const on = l.has(b.dataset.plk); if (b.classList.contains('on') !== on || !b.title) { b.classList.toggle('on', on); b.textContent = on ? '★' : '☆'; b.title = label(on); b.setAttribute('aria-label', b.title); b.setAttribute('aria-pressed', on); }
  }
  const p = document.getElementById('popup');
  if (map.sel && p.style.display === 'block' && byId[map.sel]) {
    let b = p.querySelector('[data-plk]'); const k = 'm:' + mid(map.sel);
    if (!b && p.querySelector('#pf')) { const r = document.createElement('div'); r.className = 'row'; r.innerHTML = `<button data-plk="${esc(k)}"></button>`; p.append(r); b = r.firstChild; }
    if (b) { const on = l.has(k), t = on ? '★ ' + T('Auf meiner Liste','On my list') : '☆ ' + T('Auf meine Liste','Add to my list'); if (b.textContent !== t) { b.textContent = t; b.classList.toggle('ok', on); } }
  }
}
function html(){
  const all = rows(), off = LS.get('planOff', true), l = all.filter(x => !(off && x[1].done)), n = all.filter(x => x[1].done).length;
  if (!all.length) return `<div class="links" style="margin:8px 0"><button data-plzeit>⏱️ ${T('Ich habe Zeit','I have time')}</button></div><div class="empty" style="text-align:left">⭐ ${T('Deine Liste ist noch leer. Tippe bei einer Mission, einem Easter Egg, einem Fundort oder in den Extras auf den Stern ☆. Hier arbeitest du alles der Reihe nach ab.','Your list is still empty. Tap the star ☆ on a mission, an Easter egg, a spot or in the extras. Here you work through everything in order.')}</div>`;
  let h = `<div class="sum"><div class="big">${n} / ${all.length} ${T('erledigt','done')}</div><div class="bar"><i style="width:${n / all.length * 100}%"></i></div>
    <label class="tog"><input type="checkbox" data-ploff${off ? ' checked' : ''}>${T('Erledigte ausblenden','Hide completed')}</label>
    <div class="links"><button data-plzeit>⏱️ ${T('Ich habe Zeit','I have time')}</button>${all.some(x => !x[1].done && pos(x[0])) ? `<button data-plroute>🧭 ${T('Route planen','Plan a route')}</button>` : ''}${all.some(x => x[1].miss && !x[1].done) ? `<button data-plmiss>⚠️ ${T('Verpassbares nach oben','Missable to the top')}</button>` : ''}${n ? `<button data-plclean>🧹 ${T('Erledigte herausnehmen','Remove completed')}</button>` : ''}<button data-plclear>🗑️ ${T('Liste leeren','Clear list')}</button></div></div>`;
  if (!l.length) h += `<div class="empty">${T('Alles erledigt 🎉','All done 🎉')}</div>`;
  const first = l.findIndex(x => !x[1].done);
  l.forEach(([k, x], i) => {
    h += `<div class="item plan${x.done ? ' found' : ''}${x.miss && !x.done ? ' pmiss' : ''}" data-pk="${esc(k)}"><button class="chk" data-pltick aria-label="${T('Erledigt','Done')}">✓</button><div class="txt">${i === first ? `<div class="plnext">▶ ${T('Jetzt dran','Do this now')}</div>` : ''}<div class="t">${x.i} ${esc(x.t)}</div>
      <div class="s">${[x.wo && '📍 ' + esc(x.wo), x.wer && '👤 ' + esc(x.wer)].filter(Boolean).join(' · ')}</div>${x.d ? `<div class="mdesc">${esc(x.d)}</div>` : ''}
      <div class="pltags">${x.miss ? `<span class="w">⚠️ ${T('verpassbar','missable')}</span>` : ''}${x.auf || ''}<span>${esc(x.kap)}</span></div>${x.mehr}<div class="links">${x.go}</div></div>
      <div class="act"><button data-plmv="-1" title="${T('Nach oben','Move up')}" aria-label="${T('Nach oben','Move up')}"${i ? '' : ' disabled'}>▲</button><button data-plmv="1" title="${T('Nach unten','Move down')}" aria-label="${T('Nach unten','Move down')}"${i < l.length - 1 ? '' : ' disabled'}>▼</button><button data-plrm title="${label(true)}" aria-label="${label(true)}">✕</button></div></div>`;
  });
  return h;
}
/* Verschieben zählt in der sichtbaren Reihenfolge: ausgeblendete und unbekannte Einträge werden übersprungen */
function move(k, d){
  const off = LS.get('planOff', true), vis = rows().filter(x => !(off && x[1].done)).map(x => x[0]), j = vis[vis.indexOf(k) + d]; if (!j) return;
  const l = get(); l.splice(l.indexOf(k), 1); l.splice(l.indexOf(j) + (d > 0 ? 1 : 0), 0, k); put(l);
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset, it = b.closest('[data-pk]'), k = it && it.dataset.pk;
  if (d.plk) toggle(d.plk);
  else if (k && 'pltick' in d) { const x = info(k); if (!x) return; x.tick(!x.done); if (!x.done && kap.steps === k) { kap.steps = ''; LS.set('kapSteps', ''); } if (!x.done && !k.startsWith('ms:')) toast(T('✓ Erledigt','✓ Done')); updateHeader(); renderKap(); }
  else if (k && d.plmv) { move(k, +d.plmv); renderKap(); const n = document.querySelector(`#vKap [data-pk="${CSS.escape(k)}"]`); if (n) n.scrollIntoView({block: 'nearest'}); }
  else if (k && 'plrm' in d) { put(get().filter(x => x !== k), k, false); renderKap(); toast(T('Von deiner Liste genommen','Removed from your list')); }
  else if ('plzeit' in d) { if (window.IDEEN) IDEEN.zeit(); }
  else if ('plroute' in d) { if (window.WZ && WZ.planRoute) WZ.planRoute(rows().filter(x => !x[1].done).map(x => [x[0], pos(x[0])]).filter(x => x[1])); }
  else if ('plmiss' in d) { const w = rows().filter(x => x[1].miss && !x[1].done).map(x => x[0]); put(w.concat(get().filter(x => !w.includes(x)))); renderKap(); }
  else if ('plclean' in d) { const weg = rows().filter(x => x[1].done).map(x => x[0]); put(get().filter(x => !weg.includes(x)), weg, false); renderKap(); }
  else if ('plclear' in d) ask(T('Wirklich alles von deiner Liste nehmen? Deine Haken bleiben.','Really remove everything from your list? Your checkmarks stay.'), () => { const g = get(); put([], g, false); renderKap(); });
  else return;
  e.preventDefault(); e.stopPropagation();
}, true);
document.addEventListener('change', e => { if ('ploff' in e.target.dataset) { LS.set('planOff', e.target.checked); renderKap(); } });
let w = 0; const los = () => { if (!w) w = requestAnimationFrame(() => { w = 0; deko(); }); };
for (const id of ['vKap', 'vList', 'vExtra', 'popup']) { const el = document.getElementById(id); if (el) new MutationObserver(los).observe(el, {childList: true, subtree: true}); }
window.addEventListener('storage', e => { if (e.key === 'ls_plan') { if (curView === 'vKap' && kap.mode === 'plan') renderKap(); else deko(); } });
document.head.insertAdjacentHTML('beforeend', `<style>
.item.hpl{position:relative;min-height:84px}.plb{position:absolute;left:9px;top:47px;width:32px;height:28px;border-radius:9px;background:var(--bg3);font-size:19px;line-height:1;color:var(--dim);border:1px solid var(--line);padding:0}
.plb.on{color:#ffd24a;border-color:#ffd24a;background:#3a2c10}.item.sub>.plb{left:9px;top:38px;width:26px;height:26px;font-size:17px}.item.sub.hpl{min-height:72px}
body.kompakt .item.hpl:not(.auf){min-height:0}body.kompakt .item:not(.auf)>.plb{display:none}body.kompakt .item.auf>.plb{left:7px;top:36px;width:26px;height:26px;font-size:17px}
.plnext{color:var(--pink);font-size:12px;font-weight:700}.pltags{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}.pltags span{font-size:12px;border:1px solid var(--line);border-radius:7px;padding:1px 7px}.pltags .w{color:#fff;background:#b3203f;border-color:#ff6b8b;font-weight:700}.item.pmiss{border:2px solid #ff3b5c}.pltags .a1{color:#4ade80;border-color:#4ade80}.pltags .a2{color:#3fd6e0;border-color:#3fd6e0}.pltags .a3{color:#ffb74d;border-color:#ffb74d}.pltags .a4{color:#ff7ac0;border-color:#ff7ac0}
.item.plan .act button:disabled{opacity:.25}</style>`);
window.PLAN = {
  AUF, html, get, pos, aufCode, aufM, MIN, info,
  /* Reihenfolge aus der Route übernehmen: nur diese Einträge tauschen ihre Plätze, alle anderen bleiben stehen */
  order(ks){ const l = get(), idx = ks.map(k => l.indexOf(k)).filter(i => i >= 0).sort((a, b) => a - b); ks = ks.filter(k => l.includes(k)); idx.forEach((i, j) => { l[i] = ks[j]; }); put(l); if (curView === 'vKap') renderKap(); }, auf: (n, m) => { const a = auf(n, m); return a ? `<div class="pltags">${a}</div>` : ''; }, tab: () => T('⭐ Als Nächstes','⭐ Up next') + (n => n ? ' · ' + n : '')(rows().filter(x => !x[1].done).length),
  neu: ks => ks.filter(k => !get().includes(k)),
  add(ks){ const l = get(), n = ks.filter(k => !l.includes(k)).slice(0, MAX - l.length); if (n.length) put(l.concat(n), n, true); },
  syncOut: () => ({l: get(), g: LS.get('planLog', {}), t: LS.get('planT', 0)}),
  /* Je Eintrag gilt, was zuletzt gemacht wurde (dazu oder weg). Die Reihenfolge kommt vom Gerät mit der neueren Änderung. */
  syncIn(d, off){
    const now = Date.now(), at = v => Math.min(now, Math.max(1, Math.abs(+v || 1) + (off || 0))), g = LS.get('planLog', {}), a = get(), b = (Array.isArray(d.l) ? d.l : []).filter(k => typeof k === 'string'), tb = at(d.t), ta = LS.get('planT', 0);
    for (const k in d.g || {}) { const t = at(d.g[k]); if (t > Math.abs(g[k] || 0)) g[k] = +d.g[k] < 0 ? -t : t; }
    const neuer = d.t && tb > ta, l = [...new Set(neuer ? b.concat(a) : a.concat(b))].filter(k => !(g[k] < 0)).slice(0, MAX);
    LS.set('plan', l); LS.set('planLog', g); LS.set('planT', neuer ? tb : ta);
  }
};
})();
