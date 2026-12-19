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
  const b = t => `<button class="prz" data-proz="1">📊 ${t}</button>`, von = () => T('von den 100 %', 'of the 100%');
  const stueck = (id, k) => '≈ ' + je(id) + ' % ' + jeTxt(k) + ' · ' + esc(name(id));
  /* Missionen, die zusätzlich bei einem eigenen Zähler mitzählen */
  const X = {"Yasmani's Payday Loan Jobs": ['fp-payday'], "Yasmani's Bank Jobs": ['fp-bank'], 'Search the Dive Sites': ['fp-kenton', 2], "Bret's Hunting Decks": ['fp-bret'], 'Video Games': ['fp-videospiele', 4], 'Poster Secret (Vault Radio)': ['fp-playlist', 2], 'Meditate with Lucia': ['fp-medi']};
  function ms(m){
    const x = X[m.name] || X[mBase(m.name)], zu = x ? stueck(x[0], x[1]) : '', egg = m.type === 'egg' || /^Vice City Portal/.test(m.name);
    if (m.type === 'main') return b('≈ ' + STORY + ' % ' + von());
    if (m.type === 'part') return b(T('zählt in der Story mit (zusammen 50 %)', 'counted within the story (50% in total)'));
    if (egg) return b(zu || T('kein eigener Anteil an den 100 %', 'no share of its own in the 100%'));
    return b('≈ ' + je('opt') + ' % ' + von() + (zu ? ' + ' + zu : ''));
  }
  function ort(m){
    if (m.category === 'hidden-items' && /flamingo/i.test(m.title)) return b(stueck('fp-flamingo'));
    if (m.category === 'pool' && /^Opponent/.test(m.title)) return b(stueck('fp-billard', 5));
    if (/^Robbery Opportunity/.test(m.title)) return '';
    const c = C[m.category]; return c ? b(stueck(c[0], c[1])) : '';
  }
  const ok = (a, t) => a.filter(m => t.includes(m.type) && !/^Vice City Portal/.test(m.name));
  function stand(z){   /* 0 bis 1, aus den Haken und Zählern der App */
    if (z[0] === 'story') { const a = MISSIONS.filter(m => m.type === 'main'); return [a.filter(m => found[m.key]).length, a.length]; }
    if (z[0] === 'opt') return [ok(MISSIONS, ['sf', 'opt', 'timed', 'car']).filter(m => found[m.key]).length + trAuto('medi') + trAuto('cat:kitty-litter-labs'), z[2]];
    const p = trValue(z[0]); return [p ? p.v : 0, z[2]];
  }
  function karte(){
    let sum = 0, h = '';
    for (const [t, zs] of G) {
      h += `<div class="set">${t()}<span>${zs.reduce((a, z) => a + z[1], 0)} %</span></div>`;
      for (const z of zs) { const [v, n] = stand(z), q = Math.min(1, v / n); sum += q * z[1];
        h += `<div class="przr${q >= 1 ? ' ok' : ''}"><div><b>${q >= 1 ? '✓ ' : ''}${esc(name(z[0]))}</b><small>${fmtN(Math.min(v, n))} / ${fmtN(n)} · ${z[0] === 'story' ? '≈ ' + STORY + ' % ' + T('je Mission', 'per mission') : '≈ ' + je(z[0]) + ' % ' + (z[3] ? T('je 10.000 $', 'per $10,000') : T('je Stück', 'each'))}</small><div class="pbar"><i style="width:${Math.floor(q * 100)}%"></i></div></div><span>${z[1]} %</span></div>`; }
    }
    const s = Math.floor(sum * 10) / 10;
    return `<details class="card lap" id="prozK"${LS.get('prozAuf', false) ? ' open' : ''}><summary><b>📊 ${T('Was bringt wie viel für die 100 %?', 'What is worth how much for the 100%?')}</b><div class="s">${T('Nach deinen Haken und Zählern hast du etwa', 'By your ticks and counters you have about')} <b>${num(s)} %</b></div></summary>
      <div class="s" style="margin-top:8px">${T('Im Spiel gibt es 35 Punkte, zusammen 100 %. Rechts steht der Anteil vom ganzen Punkt, klein darunter, was ein Stück ausgerechnet bringt. Wer die nötige Anzahl hat, bekommt für weitere nichts mehr dazu. Easter Eggs haben keinen eigenen Punkt in der Liste.', 'The game has 35 items that add up to 100%. On the right is the share of the whole item, in small print what a single piece is worth by calculation. Once you have the required number, more pieces add nothing. Easter eggs have no item of their own in the list.')}</div>${h}
      <div class="small" style="margin-top:8px">${T('Die Anteile stammen von Fan-Seiten (stealthygaming.com nach GTABase, games.gg, jessirocks.tv), nicht von Rockstar. Eine Seite (fragster.de) nennt eine andere Aufteilung. Ob das Spiel jedes Stück sofort gutschreibt oder erst den fertigen Punkt, ist nicht belegt. Der Stand im Spiel kann deshalb abweichen. Er ist erst nach der Story zu sehen: Fortschritt → Statistik → 100-%-Abschluss.', 'The shares come from fan sites (stealthygaming.com citing GTABase, games.gg, jessirocks.tv), not from Rockstar. One site (fragster.de) gives a different split. Whether the game credits every piece right away or only the finished item is not documented, so the number in the game may differ. It only shows after the story: Progress → Stats → 100% Completion.')}</div></details>`;
  }
  document.addEventListener('toggle', e => { if (e.target.id === 'prozK') LS.set('prozAuf', e.target.open); }, true);
  document.addEventListener('click', e => { if (!e.target.closest || !e.target.closest('[data-proz]')) return; e.stopPropagation(); e.preventDefault();
    LS.set('prozAuf', true); closePopup(); ex.tab = 'fort'; LS.set('exTab', 'fort'); ex.q = ''; show('vExtra'); $('#vExtra').scrollTop = 0; }, true);
  const st = document.createElement('style');
  st.textContent = '.prz{display:inline-block;margin:5px 0 2px;background:#142c2a;color:#a7f0dc;border:1px solid #2c6f64;border-radius:12px;padding:4px 9px;font-size:12px;text-align:left}.przr{display:flex;gap:10px;align-items:center;padding:7px 0;border-bottom:1px solid #ffffff14}.przr>div{flex:1;min-width:0}.przr small{display:block;color:#b9aecb;font-size:11.5px;margin:2px 0 4px}.przr>span{font-weight:700;color:#a7f0dc;white-space:nowrap}.przr.ok b{color:#7ee2a0}#prozK summary{cursor:pointer}';
  document.head.appendChild(st);
  return {ms, ort, karte, stand, G};
})();
