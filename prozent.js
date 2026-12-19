/* 📊 Was bringt wie viel für die 100 %? (Wunsch Cheffe 19.12.)
   Anteile der 35 Punkte: stealthygaming.com (nennt GTABase als Quelle), games.gg und jessirocks.tv stimmen überein.
   fragster.de nennt andere Gruppenwerte (45/45/10). Anzahlen: powerpyx.com. Stand 19.12.2026.
   Werte für ein einzelnes Stück nennt keine Seite: Sie sind ausgerechnet (Anteil geteilt durch nötige Anzahl). */
window.PROZ = (() => {
  /* [Zähler in Extras → Fortschritt, Anteil in %, nötige Anzahl, Stück für „je“] */
  const G = [
    [() => T('Story und Aufgaben', 'Story and tasks'), [['story', 50], ['opt', 6, 100], ['fp-gangops', 3, 39], ['fp-bank', 2, 22], ['fp-payday', 2, 7], ['fp-smash', 2, 34], ['fp-stickup', 2, 50], ['fp-tresor', 2, 8], ['fp-h-drogen', 2, 100000, 10000], ['fp-h-schmuck', 2, 100000, 10000], ['fp-h-scheine', 2, 250000, 10000], ['fp-h-autos', 2, 200000, 10000]]],
    [() => T('Erkunden und Aktivitäten', 'Exploration and activities'), [['fp-kenton', 1, 5], ['fp-kartensets', 1, 15], ['fp-waink', 1, 100], ['fp-unterwasser', 1, 33], ['fp-lesen', 1, 30], ['fp-medi', 1, 15], ['fp-flamingo', 1, 100], ['fp-playlist', 1, 2], ['fp-stile', 1, 70], ['fp-rennen', 1, 30], ['fp-rennch', 1, 10], ['fp-schiess', 1, 42], ['fp-videospiele', 1, 4], ['fp-billard', 1, 5], ['fp-minigolf', 1, 2], ['fp-basketball', 1, 90], ['fp-drohne', 1, 42], ['fp-stunts', 1, 300], ['fp-herausf', 1, 70], ['fp-bret', 1, 15]]],
    [() => T('Entdeckungen', 'Discovery'), [['fp-fzscan', 1, 200], ['fp-waffen', 1, 50], ['fp-tiere', 1, 100]]]
  ];
  const L = Object.fromEntries(G.flatMap(g => g[1]).map(z => [z[0], z]));
  const num = n => n.toLocaleString(LOC, {maximumFractionDigits: n < 0.01 ? 3 : 2}), je = id => num(L[id][1] / L[id][2] * (L[id][3] || 1));
  const STORY = num(0.4) + '–' + num(0.5);   /* 50 % auf 91 bis 118 gezählte Story-Missionen, je nach Quelle */
  const name = id => { if (id === 'story') return T('Story abschließen', 'Finish the story'); if (id === 'opt') return T('Optionale Aufgaben', 'Optional tasks');
    for (const k of ((window.EXTRAS || {}).fortschritt || {karten: []}).karten) for (const z of k[4]) if (z[0] === id) return z[1]; return id; };
  /* Kartenpunkte: Kategorie → Zähler, Zusatz */
  const C = {'illegal-operations': ['fp-gangops'], 'banks': ['fp-bank'], 'payday-loans': ['fp-payday'], 'smash-and-grabs': ['fp-smash'], 'underwater-discoveries': ['fp-unterwasser'], 'basketball': ['fp-basketball'],
    'waink-curiosities': ['fp-waink'], 'waink-landmarks': ['fp-waink'], 'waink-sculptures': ['fp-waink'], 'magazines': ['fp-lesen', 1], 'comics': ['fp-lesen', 1], 'meditations': ['fp-medi'], 'races': ['fp-rennen'], 'drone-races': ['fp-drohne'],
    'mini-golf': ['fp-minigolf'], 'stunt-jumps': ['fp-stunts'], 'under-the-bridge': ['fp-stunts'], 'knife-flights': ['fp-stunts'], 'base-jumps': ['fp-stunts'], 'vehicle-requests': ['opt'], 'kitty-litter-labs': ['opt'],
    'collectible-cards': ['fp-kartensets', 2], 'playlists': ['fp-playlist', 2], 'shooting-ranges': ['fp-schiess', 3], 'arcades': ['fp-videospiele', 4], 'treasures': ['fp-kenton', 2]};
  const jeTxt = k => [T('je Stück', 'each'), T('je Titel, jeder zählt einmal', 'per title, each counts once'), T('je vollständigem Set', 'per complete set'), T('je Goldmedaille', 'per gold medal'), T('je Spiel, jedes zählt einmal', 'per game, each counts once'), T('je Gegner', 'per opponent')][k || 0];
  const b = (t, id) => `<button class="prz" data-proz="${id || 1}">📊 ${t}</button>`, von = () => T('von den 100 %', 'of the 100%');
  const stueck = (id, k) => '≈ ' + je(id) + ' % ' + jeTxt(k) + ' · ' + esc(name(id));
  /* Missionen, die zusätzlich bei einem eigenen Zähler mitzählen */
  const X = {"Yasmani's Payday Loan Jobs": ['fp-payday'], "Yasmani's Bank Jobs": ['fp-bank'], 'Search the Dive Sites': ['fp-kenton', 2], "Bret's Hunting Decks": ['fp-bret'], 'Video Games': ['fp-videospiele', 4], 'Poster Secret (Vault Radio)': ['fp-playlist', 2], 'Meditate with Lucia': ['fp-medi']};
  function ms(m){
    const x = X[m.name] || X[mBase(m.name)], zu = x ? stueck(x[0], x[1]) : '', egg = m.type === 'egg' || /^Vice City Portal/.test(m.name);
    if (m.type === 'main') return b('≈ ' + STORY + ' % ' + von(), 'story');
    if (m.type === 'part') return b(T('zählt in der Story mit (zusammen 50 %)', 'counted within the story (50% in total)'), 'story');
    if (egg) return zu ? b(zu, x[0]) : b(T('kein eigener Anteil an den 100 %', 'no share of its own in the 100%'));
    return b('≈ ' + je('opt') + ' % ' + von() + (zu ? ' + ' + zu : ''), 'opt');
  }
  function ort(m){
    if (m.category === 'hidden-items' && /flamingo/i.test(m.title)) return b(stueck('fp-flamingo'), 'fp-flamingo');
    if (m.category === 'pool' && /^Opponent/.test(m.title)) return b(stueck('fp-billard', 5), 'fp-billard');
    if (/^Robbery Opportunity/.test(m.title)) return '';
    const c = C[m.category]; return c && (c[0] !== 'fp-lesen' || keinStil(m)) ? b(stueck(c[0], c[1]), c[0]) : '';
  }
  const portal = m => /^Vice City Portal/.test(m.name), opt = () => MISSIONS.filter(m => ['sf', 'opt', 'timed', 'car'].includes(m.type) && !portal(m));
  /* Einzelne Sachen je Punkt: {n: Name, d: erledigt, g: gleiche zählen nur einmal, id: Kartenpunkt, ms: Mission}. Haken sind dieselben wie in Liste, Karte und Kapiteln. */
  const heft = t => t.replace(/^Book: /, '').replace(/ \(.*/, '').replace(/ Magazine$/, '').replace(/ #\d+$/, '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const cat = (c, f, g) => [].concat(c).flatMap(k => byCat[k] || []).filter(m => !m._dupOf && !m._hide && (!f || f(m))).map(m => ({n: m._de || m.title, o: m.locality || REGIONS[m.region] || '', d: isFound(m.id), id: m.id, g: g ? g(m) : m.id}));
  const keinStil = m => !/^(Styling Mag|Tattoo|Waink Tattoo|Mermaid Tattoo|Pout|Magazine)/.test(m.title);
  const I = {
    'opt': () => [...opt().map(m => ({n: m.de || m.name, o: MTYPE[m.type][0], d: !!found[m.key], ms: m.name, key: m.key, g: m.key})), ...cat('meditations'), ...cat('kitty-litter-labs')],
    'fp-gangops': () => cat('illegal-operations', m => !/^Robbery Opportunity/.test(m.title)),
    'fp-bank': () => cat('banks'), 'fp-payday': () => cat('payday-loans'), 'fp-smash': () => cat('smash-and-grabs'),
    'fp-waink': () => cat(['waink-landmarks', 'waink-curiosities', 'waink-sculptures']), 'fp-unterwasser': () => cat('underwater-discoveries'),
    'fp-lesen': () => cat(['magazines', 'comics'], keinStil, m => heft(m.title)),
    'fp-medi': () => cat('meditations'), 'fp-flamingo': () => cat('hidden-items', m => /flamingo/i.test(m.title)),
    'fp-rennen': () => cat('races'), 'fp-drohne': () => cat('drone-races'), 'fp-videospiele': () => cat('arcades', null, m => m.title),
    'fp-billard': () => cat('pool', m => /^Opponent/.test(m.title)), 'fp-minigolf': () => cat('mini-golf'), 'fp-basketball': () => cat('basketball'),
    'fp-stunts': () => cat(['stunt-jumps', 'under-the-bridge', 'knife-flights', 'base-jumps'])
  };
  /* Punkte ohne Einzelliste: wo man sie in der App findet */
  const ZU = {'fp-kartensets': ['cat', 'collectible-cards'], 'fp-kenton': ['cat', 'treasures'], 'fp-playlist': ['cat', 'playlists'], 'fp-schiess': ['cat', 'shooting-ranges'], 'fp-waffen': ['xt', 'waffen'], 'fp-fzscan': ['xt', 'gfz'], 'fp-tresor': ['xt', 'raub'], 'fp-stickup': ['xt', 'raub']};
  const sets = () => { const o = {}; for (const m of byCat['playlists'] || []) { const k = m.title.replace(/ \d+$/, ''); (o[k] = o[k] || []).push(isFound(m.id)); } return Object.values(o).filter(a => a.every(Boolean)).length; };
  function zahl(id){ if (id === 'fp-playlist') return sets(); const n = new Set(I[id]().filter(x => x.d).map(x => x.g)).size; return id === 'opt' || id === 'fp-medi' ? Math.max(n, id === 'fp-medi' ? trAuto('medi') : n) : n; }
  /* Zähler in Extras → Fortschritt, die bisher nur von Hand gingen, füllen sich jetzt aus den Haken */
  for (const id of [...Object.keys(I), 'fp-playlist']) { const z = ((window.EXTRAS || {}).trophaeenZiele || {})[id]; if (z && !z[2]) z[2] = 'pz:' + id; }
  function stand(z){
    if (z[0] === 'story') { const a = MISSIONS.filter(m => m.type === 'main'); return [a.filter(m => found[m.key]).length, a.length]; }
    if (z[0] === 'opt') return [zahl('opt'), z[2]];
    const p = trValue(z[0]); return [p ? p.v : 0, z[2]];
  }
  const alle = () => G.flatMap(g => g[1]), quote = z => { const [v, n] = stand(z); return Math.min(1, v / n); };
  const summe = () => Math.floor(alle().reduce((a, z) => a + quote(z) * z[1], 0) * 10 + 1e-6) / 10;
  const auf = new Set(), mehr = new Set(); let filt = LS.get('prozF', '');
  function inhalt(z){
    const id = z[0]; let h = '';
    if (id === 'story') return `<div class="s">${T('Die Story-Missionen stehen im Reiter „Kapitel“ und sind hier nur als ein Punkt zusammengefasst.', 'The story missions are in the "Chapters" tab and are summed up here as one item.')}</div><div class="links"><button data-gokap="1">📜 ${T('Zum Reiter „Kapitel“','Go to the "Chapters" tab')}</button></div>`;
    if (I[id]) {
      const l = I[id]().sort((a, b) => a.n.localeCompare(b.n, LOC, {numeric: true})), w = l.filter(x => !filt || (filt === 'ok') === x.d), max = mehr.has(id) ? 1e9 : 40;
      h += w.slice(0, max).map(x => `<div class="przi${x.d ? ' ok' : ''}"><button class="pchk${x.d ? ' on' : ''}" ${x.id ? `data-pzi="${esc(x.id)}"` : `data-pzm="${esc(x.key)}"`} title="${T('Erledigt', 'Done')}">${x.d ? '✓' : '○'}</button><div><span>${esc(x.n)}</span>${x.o ? `<small>${esc(x.o)}</small>` : ''}</div><button class="przg" ${x.id ? `data-jp="${esc(x.id)}">📍` : `data-pzj="${esc(x.ms)}">📜`}</button></div>`).join('');
      if (w.length > max) h += `<button class="btn" data-pzmehr="${id}" style="margin-top:8px">${T('Alle zeigen', 'Show all')} (${w.length})</button>`;
      if (!w.length) h += `<div class="empty">${filt === 'ok' ? T('Hier ist noch nichts abgehakt.', 'Nothing ticked here yet.') : T('Nichts offen 🎉', 'Nothing left 🎉')}</div>`;
    }
    const q = ZU[id]; if (q) h += `<div class="links">${q[0] === 'cat' ? `<button data-cat="${q[1]}">${catIcon(q[1], '')} ${esc(catInfo(q[1])[1])}</button>` : `<button data-xt="${q[1]}">${esc((exTabs().find(t => t[0] === q[1]) || [0, q[1]])[1])}</button>`}</div>`;
    if (id !== 'opt') h += progHtml(id);
    return h;
  }
  function seite(){
    const a = alle(), p = summe(), fertig = a.filter(z => quote(z) >= 1).length;
    let h = `<div class="sum"><div class="big">≈ ${num(p)} %</div><div class="c">${fertig} / ${a.length} ${T('Punkte fertig', 'items done')} · ${T('nach deinen Haken und Zählern', 'by your ticks and counters')}</div><div class="pbar" style="margin-top:8px"><i style="width:${p}%"></i></div></div>
      <div class="chips">${[['', T('Alle', 'All')], ['no', T('Noch offen', 'Still open')], ['ok', T('Erledigt', 'Done')]].map(f => `<button class="chip${filt === f[0] ? ' on' : ''}" data-pzf="${f[0]}">${f[1]}</button>`).join('')}</div>
      <div class="s">${T('Tippe einen Punkt an, dann siehst du alles einzeln. Was du in der App schon abgehakt hast, ist hier auch erledigt, und umgekehrt. Im Spiel gibt es diese Seite erst, wenn alle Kapitel fertig sind.', 'Tap an item to see everything one by one. What you already ticked in the app is done here too, and the other way round. In the game this page only appears once all chapters are finished.')}</div>`;
    for (const [t, zs] of G) {
      const w = zs.filter(z => { const q = quote(z); return !filt || (filt === 'ok' ? q > 0 : q < 1); });
      if (!w.length) continue;
      h += `<div class="set">${t()}<span>${zs.reduce((x, z) => x + z[1], 0)} %</span></div>`;
      for (const z of w) { const [v, n] = stand(z), q = quote(z), o = auf.has(z[0]);
        h += `<div class="przb${q >= 1 ? ' ok' : ''}" id="pz-${z[0]}"><button class="przr" data-pza="${z[0]}"><div><b>${o ? '▾' : '▸'} ${q >= 1 ? '✓ ' : ''}${esc(name(z[0]))}</b><small>${fmtN(Math.min(v, n))} / ${fmtN(n)} · ${z[0] === 'story' ? '≈ ' + STORY + ' % ' + T('je Mission', 'per mission') : '≈ ' + je(z[0]) + ' % ' + (z[3] ? T('je 10.000 $', 'per $10,000') : T('je Stück', 'each'))}</small><div class="pbar"><i style="width:${Math.floor(q * 100)}%"></i></div></div><span>${num(Math.floor(q * z[1] * 100 + 1e-6) / 100)} / ${z[1]} %</span></button>${o ? `<div class="przd">${inhalt(z)}</div>` : ''}</div>`; }
    }
    return h + `<details class="tip" style="margin-top:12px"><summary>ℹ️ ${T('Woher kommen die Zahlen?', 'Where do the numbers come from?')}</summary>
      <div class="s" style="margin-top:8px">${T('Im Spiel gibt es 35 Punkte, zusammen 100 %. Rechts steht der Anteil vom ganzen Punkt, klein darunter, was ein Stück ausgerechnet bringt. Wer die nötige Anzahl hat, bekommt für weitere nichts mehr dazu. Easter Eggs haben keinen eigenen Punkt in der Liste.', 'The game has 35 items that add up to 100%. On the right is the share of the whole item, in small print what a single piece is worth by calculation. Once you have the required number, more pieces add nothing. Easter eggs have no item of their own in the list.')}</div>
      <div class="small" style="margin-top:8px">${T('Die Anteile stammen von Fan-Seiten (stealthygaming.com nach GTABase, games.gg, jessirocks.tv), nicht von Rockstar. Eine Seite (fragster.de) nennt eine andere Aufteilung. Ob das Spiel jedes Stück sofort gutschreibt oder erst den fertigen Punkt, ist nicht belegt. Der Stand im Spiel kann deshalb abweichen. Er ist erst nach der Story zu sehen: Fortschritt → Statistik → 100-%-Abschluss.', 'The shares come from fan sites (stealthygaming.com citing GTABase, games.gg, jessirocks.tv), not from Rockstar. One site (fragster.de) gives a different split. Whether the game credits every piece right away or only the finished item is not documented, so the number in the game may differ. It only shows after the story: Progress → Stats → 100% Completion.')}</div></details>`;
  }
  const karte = () => `<button class="btn" data-proz="1" style="width:100%;margin-bottom:10px">📊 ${T('Was bringt wie viel für die 100 %?', 'What is worth how much for the 100%?')} ≈ ${num(summe())} %</button>`;
  const neu = () => { const s = $('#vExtra').scrollTop; renderExtra(); $('#vExtra').scrollTop = s; };
  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('[data-proz],[data-pza],[data-pzf],[data-pzi],[data-pzm],[data-pzj],[data-pzmehr]'); if (!t) return;
    e.stopPropagation(); e.preventDefault(); const d = t.dataset;
    if ('proz' in d) { const id = L[d.proz] ? d.proz : ''; closePopup(); ex.tab = 'proz'; LS.set('exTab', 'proz'); if (id) { filt = ''; auf.add(id); } show('vExtra'); renderExtra(); const z = id && document.getElementById('pz-' + id); if (z) z.scrollIntoView({block: 'start'}); else $('#vExtra').scrollTop = 0; }
    else if ('pza' in d) { auf.has(d.pza) ? auf.delete(d.pza) : auf.add(d.pza); neu(); }
    else if ('pzf' in d) { filt = d.pzf; LS.set('prozF', filt); neu(); }
    else if ('pzi' in d) { setFound(d.pzi, !isFound(d.pzi)); drawMarkers(); neu(); }
    else if ('pzm' in d) { const v = !found[d.pzm]; msTick(d.pzm, v); neu(); if (v && window.FOLGE) FOLGE.frage(d.pzm, neu); }
    else if ('pzmehr' in d) { mehr.add(d.pzmehr); neu(); }
    else gotoMission(d.pzj);
  }, true);
  const st = document.createElement('style');
  st.textContent = '.prz{display:inline-block;margin:5px 0 2px;background:#142c2a;color:#a7f0dc;border:1px solid #2c6f64;border-radius:12px;padding:4px 9px;font-size:12px;text-align:left}.przr{display:flex;gap:10px;align-items:center;padding:7px 0;border-bottom:1px solid #ffffff14}.przr>div{flex:1;min-width:0}.przr small{display:block;color:#b9aecb;font-size:11.5px;margin:2px 0 4px}.przr>span{font-weight:700;color:#a7f0dc;white-space:nowrap}.przr.ok b{color:#7ee2a0}.przb{border:1px solid #ffffff1c;border-radius:12px;margin:7px 0;background:#1d1633}.przb.ok{border-color:#2f7a55}.przb .przr{width:100%;background:none;border:0;color:inherit;text-align:left;padding:10px 12px;font:inherit}.przb.ok .przr b{color:#7ee2a0}.przd{padding:2px 12px 12px}.przi{display:flex;gap:9px;align-items:center;padding:6px 0;border-bottom:1px solid #ffffff12}.przi>div{flex:1;min-width:0}.przi small{display:block;color:#b9aecb;font-size:11.5px}.przi.ok span{color:#7ee2a0}.przi .pchk{min-width:38px;padding:7px 8px;border-radius:10px;background:#2a2340;color:#cbbfe8;border:1px solid #4a3d70}.przi .pchk.on{background:#1f5133;color:#bff5cf;border-color:#2f7a4c}.przg{background:#1c2740;border:1px solid #35507c;border-radius:10px;padding:6px 9px;color:#cfe6ff}';
  document.head.appendChild(st);
  return {ms, ort, karte, seite, zahl, stand, summe, G};
})();
