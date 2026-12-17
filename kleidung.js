/* Extras → Kleidung: versteckte und einmalige Kleidung, die es im normalen Spiel gibt (Wunsch Cheffe 17.12.).
   v: 1 = verpassbar. u: 1 = nur eine Quelle oder Quellen uneinig. m: Kartenpunkt. f: 1 = Punkt ist das Kleidungsstück, Haken gilt für beide.
   mx: gleicher Haken wie bei „Nicht verpassen“. ms: Missionen. g: Gruppe (v = verpassbar, b = Belohnung, w = liegt herum). */
(() => {
const G = {
  get v(){ return T('⚠️ Verpassbar','⚠️ Missable'); },
  get b(){ return T('🎁 Belohnungen','🎁 Rewards'); },
  get w(){ return T('🔎 Versteckt in der Welt','🔎 Hidden in the world'); }
};
const beide = () => T('Jason und Lucia','Jason and Lucia'), unb = () => T('Figur nicht genannt','character not stated');
const L = () => [
 {id:'kl-sharleen', g:'v', v:1, f:1, wer:'Jason', m:'yard-sale-clothing-missable', t:T('Flohmarkt in Key Lento: T-Shirt, Turnschuhe und runde Brille','Key Lento yard sale: T-shirt, sneakers and round glasses'),
  w:T('Kapitel 1: Mrs. Sharleen verkauft in der Nähe von Jasons Haus ein T-Shirt „Gator Howling Moon“, flache Retro-Turnschuhe und eine getönte runde Brille. Nach Kapitel 1 ist der Flohmarkt weg.','Chapter 1: Mrs. Sharleen sells a "Gator Howling Moon" T-shirt, retro low-top sneakers and tinted round glasses near Jason’s house. After Chapter 1 the yard sale is gone.')},
 {id:'kl-yacht', g:'v', v:1, mx:'c1-glasses', wer:'Lucia', ms:['Day Release'], t:T('Lucias Sonnenbrille von der Jacht','Lucia’s sunglasses from the yacht'),
  w:T('Kapitel 1: Auf Mattias Jacht mit dem Paar auf dem mittleren Deck reden, am Geländer bei der Treppe. Unbedingt, bevor du die Jacht verlässt.','Chapter 1: On Mattia’s yacht, talk to the couple on the middle deck, at the railing by the stairs. Do it before you leave the yacht.')},
 {id:'kl-anker', g:'v', v:1, wer:'Jason', m:'the-rusty-anchor', ms:['Ring the Bell!'], t:T('T-Shirt und Kappe „Rusty Anchor“','"Rusty Anchor" T-shirt and cap'),
  w:T('Kapitel 1: Cals Einladung in die Bar annehmen und Cal danach nach Hause fahren. Erst dann gibt es beides in der Bar zu kaufen. Wer die Einladung auslässt, bekommt die Sachen nicht mehr.','Chapter 1: Accept Cal’s invitation to the bar and drive Cal home afterwards. Only then can you buy both at the bar. Skip the invitation and you can no longer get them.')},
 {id:'kl-pilot', g:'v', v:1, f:1, mx:'c1-donglasses', wer:'Jason', m:'donnie-s-aviators', ms:['Don Gone'], t:T('Donnies Pilotenbrille','Donnie’s aviators'),
  w:T('Kapitel 1: Liegt in Donnies Wohnwagen auf dem Regal im Bad. Mitnehmen, bevor du den Wohnwagen verlässt, und im Kleiderschrank ablegen.','Chapter 1: On the bathroom shelf in Donnie’s trailer. Take them before you leave the trailer and store them in the wardrobe.')},
 {id:'kl-hut', g:'v', v:1, u:1, f:1, wer:'Jason', m:'donnie-s-hat-pig-pen', ms:['Swamped'], t:T('Donnies Hut','Donnie’s hat'),
  w:T('Liegt im Schweinepferch am Lager der Kingfishers, dort spielt die Mission in Kapitel 1. Die Quellen nennen den Ort verschieden. Ob man später noch hinkommt, sagt keine, darum gleich mitnehmen.','In the pig pen at the Kingfishers camp, where the Chapter 1 mission takes place. Sources name the place differently. None says whether you can return later, so take it right away.')},
 {id:'kl-kette', g:'v', v:1, mx:'c1-necklace', wer:'Lucia', m:'the-siren-s-chest', ms:['Buy Lucia a Necklace'], t:T('Lucias Halskette (475 $)','Lucia’s necklace ($475)'),
  w:T('Kapitel 1: Nach „Feng Shui“ beim Juwelier The Siren’s Chest in Key Lento kaufen, bevor Jason Lucia am Gefängnis abholt.','Chapter 1: Buy it after "Feng Shui" at the jeweler The Siren’s Chest in Key Lento, before Jason picks Lucia up from prison.')},
 {id:'kl-andy', g:'v', v:1, wer:'Lucia', ms:['Home Sweet Home'], t:T('Andys Jacke','Andy’s jacket'),
  w:T('Ende von Kapitel 1: Auf der Flucht Andy anrufen und ungesehen von der Polizei zum Auto schleichen. Wer entdeckt wird oder nicht anruft, bekommt die Jacke nicht. Eine Quelle nennt sie „Don’t Trip“.','End of Chapter 1: While escaping, call Andy and sneak to the car without the police seeing you. If you are spotted or do not call, you will not get the jacket. One source calls it "Don’t Trip".')},
 {id:'kl-masken', g:'v', v:1, wer:beide(), ms:['Credit Check'], t:T('Masken: alte Leute oder Karikatur','Masks: old people or caricature'),
  w:T('Kapitel 3: Bei Andrea im Planungsraum wählst du ein Maskenpaar. Das andere Paar gibt es danach nicht mehr, also vorher speichern und in Ruhe aussuchen.','Chapter 3: You choose one pair of masks from Andrea in the planning room. The other pair is gone afterwards, so save first and take your time.')},
 {id:'kl-hase', g:'v', v:1, u:1, wer:'Lucia', m:'paranoid-prepper-s-bunker', t:T('Hasen-Pyjama','Bunny pajamas'),
  w:T('Mit Lucia in Freddies Bunker (Leonard County): nach dem ersten Einbruch auf Freddies Nachricht über die neue Sicherung warten und wieder einbrechen. Kommt die Hurrikanwarnung, im Bunker bleiben, bis die Zwischenszene startet. Der Kartenpunkt ist vermutlich der richtige Bunker.','With Lucia in Freddie’s bunker (Leonard County): after the first break-in, wait for Freddie’s message about the new defenses and break in again. When the hurricane warning comes, stay in the bunker until the cutscene starts. The map point is probably the right bunker.')},

 {id:'kl-hoelle', g:'b', wer:beide(), m:'easter-egg-satan', ms:['Defeat Satan'], t:T('Oberteil „Circles of Hell“','"Circles of Hell" top'),
  w:T('✅ Selbst getestet (14.12., mit Lucia): Satan in der Hölle besiegen, danach gehört dir das Oberteil. Start nachts an der Garage im Norden von Port Gellhorn.','✅ Tested ourselves (14 Dec, with Lucia): defeat Satan in hell and the top is yours. Starts at night at the garage in northern Port Gellhorn.')},
 {id:'kl-enigma', g:'b', wer:beide(), m:'peewees-belville', ms:["Peewees' Billboards"], t:T('Kappe und T-Shirt „Mr. Enigma x Peewees“','"Mr. Enigma x Peewees" cap and T-shirt'),
  w:T('✅ Selbst getestet (11.12.): Alle 4 Peewees-Werbetafeln mit WAiNK scannen, dann in der Filiale in Belville mit dem Management reden.','✅ Tested ourselves (11 Dec): scan all 4 Peewees billboards with WAiNK, then talk to the manager at the Belville restaurant.')},
 {id:'kl-vercetti', g:'b', wer:beide(), m:'vice-city-portal-final-step', ms:['Vice City Portal'], t:T('Tommy Vercettis Hawaiihemd','Tommy Vercetti’s Hawaiian shirt'),
  w:T('Belohnung für das Vice-City-Portal: Funkturm, 12 Umspannwerke in der richtigen Reihenfolge und zum Schluss nachts zum Reaktor 2. Danach hängt das Hemd im Kleiderschrank.','Reward for the Vice City portal: radio tower, 12 substations in the right order and finally Reactor 2 at night. Afterwards the shirt is in the wardrobe.')},
 {id:'kl-luchador', g:'b', f:1, wer:unb(), m:'gentrificator-mask', ms:['Gentrifier Wrestling'], t:T('Luchador-Maske','Luchador mask'),
  w:T('In Hamlet den Hinterhof-Kampf gegen The Gentrifier gewinnen. Die Maske kommt nicht von allein: Danach in seinen Wohnwagen gehen und sie vom Tisch nehmen.','Win the backyard match against The Gentrifier in Hamlet. You do not get the mask automatically: go into his trailer afterwards and take it from the table.')},
 {id:'kl-mario', g:'b', wer:beide(), m:'super-mario-block', ms:['Super Mario Block'], t:T('Kappen „J“ und „L“ (Super Mario)','"J" and "L" caps (Super Mario)'),
  w:T('In der Ruine der Lawton-Papierfabrik bei Moreau an der Bong ziehen, dann den schwebenden Block von unten anspringen oder zerschlagen. Das J ist für Jason, das L für Lucia.','At the ruins of the Lawton paper mill near Moreau, use the bong, then jump into the floating block from below or smash it. The J is for Jason, the L for Lucia.')},

 {id:'kl-cowboy', g:'w', f:1, mx:'c2-hat', wer:beide(), m:'yard-sale-arthur-morgan-hat', t:T('Cowboyhut von Arthur Morgan','Arthur Morgan’s cowboy hat'),
  w:T('Ab Kapitel 2, nur tagsüber: Flohmarkt an einem blauen Haus am Südrand von Port Gellhorn. Der Hut liegt auf einem Gitarrenkoffer auf dem Sofa. Preis je nach Quelle 5 oder 35 $.','From Chapter 2, daytime only: yard sale at a blue house on the southern edge of Port Gellhorn. The hat is on a guitar case on the sofa. Price $5 or $35 depending on the source.')},
 {id:'kl-schlange', g:'w', u:1, f:1, wer:unb(), m:'snakeskin-bucket-hat', t:T('Fischerhut aus Schlangenleder','Snakeskin bucket hat'),
  w:T('Eine Quelle nennt Watson Bay. Die genaue Stelle zeigt die Karte.','One source names Watson Bay. The map shows the exact spot.')},
 {id:'kl-tiger', g:'w', wer:unb(), t:T('Rotes Hawaiihemd mit Tigern','Red tiger Hawaiian shirt'),
  w:T('Auf Waxman Island steht an den Docks ein rotes Cabrio (Albany Cereza Manana). Das Hemd liegt im Kofferraum.','A red convertible (Albany Cereza Manana) is parked at the docks on Waxman Island. The shirt is in the trunk.')},
 {id:'kl-taucher', g:'w', wer:beide(), m:'scuba-gear-jetty', t:T('Tauchausrüstung','Scuba gear'),
  w:T('Kostenlos an mehreren Stellen, zum Beispiel am Steg in Key Lento. Alle Stellen findest du auf der Karte, wenn du nach „Scuba“ suchst.','Free at several spots, for example at the jetty in Key Lento. Search for "Scuba" to see all spots on the map.')},
 {id:'kl-halbmaske', g:'w', u:1, wer:unb(), t:T('Atemschutz-Halbmaske','Half respirator mask'),
  w:T('Capri, Vela Rota Drive: auf der Werkbank hinter dem bunt bemalten Haus.','Capri, Vela Rota Drive: on the workbench behind the colorfully painted house.')},
 {id:'kl-opmaske', g:'w', u:1, wer:unb(), t:T('OP-Maske','Surgical mask'),
  w:T('Capri: Eine Quelle nennt die Werkbank im Norden, eine andere eine Bootshalle auf der Werft im Nordosten.','Capri: one source names the workbench in the north, another a boathouse at the shipyard in the north-east.')},
 {id:'kl-overall', g:'w', u:1, wer:unb(), t:T('Overall „Scared Shit“','"Scared Shit" coveralls'),
  w:T('Lagerhaus im Süden von Crosstown, westlich der Panos Plaza: mit dem Aufzug zur Lagerebene, durch das rote Rolltor mit dem Aufkleber und den Becher austrinken. Achtung, danach wachst du in der Luft auf: Fallschirm öffnen!','Warehouse in southern Crosstown, west of Panos Plaza: take the elevator to the storage level, go through the red roller door with the sticker and drink the cup. Careful, you wake up in mid-air: open the parachute!')}
];
const miss = id => MISS.find(y => y.id === id);
const done = x => !!found['x:' + x.id] || !!(x.f && isFound(x.m)) || !!(x.mx && miss(x.mx) && missDone(miss(x.mx)));
function toggle(id){
  const x = L().find(y => y.id === id); if (!x) return;
  const v = !done(x), k = 'x:' + id, q = x.mx && miss(x.mx);
  if (v) found[k] = Date.now(); else delete found[k];
  if (q) { if (v) found['mx:' + q.id] = Date.now(); else delete found['mx:' + q.id]; }
  LS.set('found', found);
  if (x.f && isFound(x.m) !== v) setFound(x.m, v);
  updateHeader(); drawMarkers(); renderExtra();
}
window.KLEID = {
  done, toggle,
  tab: () => T('👕 Kleidung','👕 Clothes'),
  count: () => { const l = L(); return [l.filter(done).length, l.length]; },
  suche: w => L().filter(x => { const t = [x.t, x.w, 'kleidung outfit kostüm clothes'].join(' ').toLowerCase().replace(/[’']/g, ''); return w.every(z => t.includes(z)); }),
  html(sbox, none, hit){
    const all = L(), kf = ex.kf || 'alle';
    const l = all.filter(x => hit(x.t, x.w, x.wer) && (kf === 'alle' || (kf === 'v' ? x.v : !done(x))));
    let h = `<div class="sum"><div class="big">${all.filter(done).length} / ${all.length} ${T('gefunden','found')}</div><div class="c">${T('Besondere Kleidung, die du im normalen Spiel bekommen kannst. Normale Kleidung aus den Läden steht hier nicht.','Special clothes you can get in the normal game. Regular clothes from the shops are not listed here.')}</div></div>`;
    h += `<div class="tip">${T('Ratman-Anzug, Furry-Anzug und ähnliche Kostüme aus Videos gibt es laut mehreren Quellen nur mit einem veränderten Spielstand. Darum fehlen sie hier.','According to several sources, the Ratman suit, furry suit and similar costumes from videos only work with a modified save. That is why they are missing here.')}</div>`;
    h += sbox(T('Suchen (z. B. Maske, Hut, Lucia)','Search (e.g. mask, hat, Lucia)'));
    h += `<div class="chips">${[['alle',T('Alle','All')],['v',T('⚠️ Verpassbar','⚠️ Missable')],['offen',T('Fehlt mir noch','Still missing')]].map(c => `<button class="chip${kf === c[0] ? ' on' : ''}" data-klf="${c[0]}">${c[1]}</button>`).join('')}</div>`;
    for (const g of ['v','b','w']) {
      const n = l.filter(x => x.g === g); if (!n.length) continue;
      const ag = all.filter(x => x.g === g);
      h += `<div class="set">${G[g]}<span>${ag.filter(done).length} / ${ag.length}</span></div>`;
      for (const x of n) h += `<div class="item${done(x) ? ' found' : ''}" data-xid="${x.id}"><button class="chk" data-kl="${x.id}">✓</button><div class="txt"><div class="t">${esc(x.t)}${x.u ? `<span class="unsure">${T('nicht sicher','not confirmed')}</span>` : ''}</div><div class="s">👤 ${esc(x.wer)}</div><div class="fund">${esc(x.w)}</div>${missionBtns(x)}</div>${x.m && byId[x.m] ? `<div class="act"><button class="go" data-m="${x.m}">🗺️</button></div>` : ''}</div>`;
    }
    if (!l.length) h += none('Nichts gefunden.','Nothing found.');
    return h + `<div class="small">${T('Quellen','Sources')}: rankedboost.com (12.12.), leonidanotes.com (08.12.), u7buy.com (07.12.), theclick.gg (07.12.), skycoach.gg (13.12.), allgtaworld.com (19.11.), iggm.com (03.12.)</div>`;
  }
};
document.addEventListener('click', e => {
  const k = e.target.closest('[data-kl]'), f = e.target.closest('[data-klf]'); if (!k && !f) return;
  e.stopPropagation();
  if (f) { ex.kf = f.dataset.klf; renderExtra(); } else toggle(k.dataset.kl);
}, true);
})();
