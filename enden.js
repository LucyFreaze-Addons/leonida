/* Extras → Enden: alle bekannten Enden mit Voraussetzungen. Stand 19.12.2026, aus gamestar.de, gta.media, beebom.com.
   s: 1 = beide Guides nennen es, 2 = nur ein Guide. Haken laufen über found['x:ende-…'] wie bei den anderen Extras. */
window.ENDEN = (() => {
  const E = () => [
    {id: 'zwei', s: 1, t: T('⭐ Zwei Jahre später (bestes Ende)', '⭐ Two Years Later (best ending)'),
      b: T('Beziehung 4/4 „Hot Together“, Jason und Lucia beide „Professional“, mindestens 2 Mio. $ auf dem Familiensparkonto', 'Relationship 4/4 "Hot Together", Jason and Lucia both "Professional", at least $2 million in Family Savings'),
      w: T('Méndez erschießen → an der Brücke „Swim for It“ → am Ende aussteigen („Exit“)', 'Shoot Méndez → "Swim for It" at the bridge → get out at the end ("Exit")'),
      f: T('Jason stellt sich unbewaffnet und kommt nach etwa zwei Jahren frei. Die Familie ist wieder zusammen.', 'Jason gives himself up unarmed and is free after about two years. The family is together again.'),
      h: T('Ein Guide nennt nur Jasons Profil. Beide sauber halten ist die sichere Wahl.', 'One guide only mentions Jason’s profile. Keeping both clean is the safe choice.')},
    {id: 'haft', s: 1, t: T('Jason bleibt im Gefängnis', 'Jason stays in prison'),
      b: T('Sauberes Profil und gute Beziehung, aber weniger als 2 Mio. $ auf dem Familiensparkonto', 'Clean profile and good relationship, but less than $2 million in Family Savings'),
      w: T('Méndez erschießen → an der Brücke „Swim for It“', 'Shoot Méndez → "Swim for It" at the bridge'),
      f: T('Jason wird verhaftet und bleibt in Haft. Lucia ist mit Tomás frei.', 'Jason is arrested and stays locked up. Lucia is free with Tomás.')},
    {id: 'waffe', s: 1, t: T('Bewaffnet aus dem Wasser', 'Armed out of the water'),
      b: T('Sehr gewalttätiges Profil (ein Guide: Jason auf „Psycho“ oder „Irredeemable“)', 'Very violent profile (one guide: Jason on "Psycho" or "Irredeemable")'),
      w: T('Méndez erschießen → an der Brücke „Swim for It“', 'Shoot Méndez → "Swim for It" at the bridge'),
      f: T('Jason steigt bewaffnet aus, und die Polizei erschießt beide.', 'Jason gets out armed and the police shoot both.'),
      h: T('⚠️ „Irredeemable“ bleibt für immer und nimmt dir das beste Ende. Nur mit einem eigenen Spielstand ausprobieren.', '⚠️ "Irredeemable" is permanent and costs you the best ending. Only try this with a save of its own.')},
    {id: 'bruecke', s: 1, t: T('Letztes Gefecht auf der Brücke', 'Last stand on the bridge'),
      b: T('Keine, geht immer', 'None, always possible'),
      w: T('Méndez erschießen → an der Brücke „No Surrender“', 'Shoot Méndez → "No Surrender" at the bridge'),
      f: T('Beide sterben auf der Brücke. Mit 2 Mio. $ auf dem Familiensparkonto kommt eine Szene dazu, in der die Familie das Geld bekommt.', 'Both die on the bridge. With $2 million in Family Savings there is an extra scene in which the family gets the money.'),
      h: T('Ein Guide zählt das als drei Enden: an der ersten Polizeisperre sterben, erst dahinter sterben, oder mit der Geld-Szene.', 'One guide counts this as three endings: dying at the first police line, dying further on, or with the money scene.')},
    {id: 'sumpf', s: 1, t: T('Der Sumpf (Méndez verschonen)', 'The swamp (spare Méndez)'),
      b: T('Keine, geht immer', 'None, always possible'),
      w: T('Auf Méndez nicht schießen und ein paar Sekunden warten, bis „Take Deal“ erscheint', 'Don’t shoot Méndez and wait a few seconds until "Take Deal" appears'),
      f: T('Méndez hält sein Wort nicht und bringt beide im Sumpf um.', 'Méndez breaks his word and kills both in the swamp.')},
    {id: 'flucht', s: 2, t: T('Jason entkommt allein', 'Jason gets away alone'),
      b: T('Schlechte Beziehung oder Trennung', 'Bad relationship or a break-up'),
      w: T('Die Guides widersprechen sich: einmal Trennung am Anfang von „Schutzhaft“ und dann der Deal, einmal Trennung oben auf dem Hochhaus', 'The guides contradict each other: one says break up at the start of "Protective Custody" and then take the deal, the other says split up on top of the tower'),
      f: T('Jason kommt davon, Lucia nicht.', 'Jason gets away, Lucia does not.')},
    {id: 'dach', s: 2, t: T('Hochhaus: „Defend Jason“', 'Tower: "Defend Jason"'),
      b: T('Keine genannt', 'None given'),
      w: T('Auf dem Hochhaus „Defend Jason“ wählen', 'Choose "Defend Jason" on the tower'),
      f: T('Beide sterben. Mit 2 Mio. $ bekommt die Familie das Geld.', 'Both die. With $2 million the family gets the money.')},
    {id: 'liegen', s: 2, t: T('Hochhaus: „Stay Down“', 'Tower: "Stay Down"'),
      b: T('Laut einem Guide Beziehung 3/4 oder 4/4', 'According to one guide relationship 3/4 or 4/4'),
      w: T('Auf dem Hochhaus „Stay Down“ wählen', 'Choose "Stay Down" on the tower'),
      f: T('Jason stirbt, Lucia ergibt sich. Mit 2 Mio. $ zieht sie Tomás groß, ohne das Geld macht sie mit Verbrechen weiter.', 'Jason dies, Lucia surrenders. With $2 million she raises Tomás, without the money she goes back to crime.')},
    {id: 'tausch', s: 2, t: T('Jason zieht Tomás groß', 'Jason raises Tomás'),
      b: T('Laut einem Guide Beziehung 1/4 oder 2/4', 'According to one guide relationship 1/4 or 2/4'),
      w: T('Nicht genau bekannt', 'Not known exactly'),
      f: T('Lucia ergibt sich, Jason entkommt.', 'Lucia surrenders, Jason gets away.'),
      h: T('Der Guide hat dieses Ende selbst noch nie in einem Video gesehen.', 'The guide itself has never seen this ending in a video.')}
  ];
  const tab = () => ['enden', T('🎬 Enden', '🎬 Endings')];
  let offen = false;
  const li = a => `<ol style="margin:4px 0 0 20px;padding:0">${a.map(x => `<li style="margin:5px 0">${x}</li>`).join('')}</ol>`;
  function seite(){
    let h = `<div class="card"><h2>🔁 ${T('Nach der Story', 'After the story')}</h2>${li([
      T('Nach dem Abspann bist du wieder kurz vor der letzten Mission. Alles Offene kannst du weiterspielen, und die letzte Mission lässt sich wiederholen (GameStar, Beebom).', 'After the credits you are back just before the final mission. You can keep playing everything that is open, and the final mission can be replayed (GameStar, Beebom).'),
      T('Die Beziehung von Jason und Lucia ist dann fest. Beim Verbrecherprofil sind sich die Seiten nicht einig.', 'The relationship of Jason and Lucia is fixed by then. The sites disagree about the criminal profile.'),
      T('Neu im Menü: „Spielfortschritt“ mit der 100-%-Liste und „Cheats“. Manche Cheats haben noch eine eigene Bedingung.', 'New in the menu: "Progress" with the 100% list, and "Cheats". Some cheats still have a condition of their own.'),
      T('Einen neuen Durchgang mit altem Besitz („New Game Plus“) gibt es nicht.', 'There is no New Game Plus.')])}</div>
      <div class="card"><h2>💾 ${T('So siehst du möglichst alle Enden', 'How to see as many endings as possible')}</h2>${li([
      T('Abes 150.000 $ bezahlen, an seiner Tür aber „Postpone“ (verschieben) wählen.', 'Pay Abe’s $150,000, but choose "Postpone" at his door.'),
      T('Beziehung auf 4/4, beide Profile sauber, 2 Mio. $ aufs Familiensparkonto.', 'Relationship to 4/4, both profiles clean, $2 million into Family Savings.'),
      T('Von Hand in einen eigenen Platz speichern und diesen Platz behalten.', 'Save manually in a slot of its own and keep that slot.'),
      T('Zuerst das beste Ende spielen.', 'Play the best ending first.'),
      T('Dann die Mission wiederholen oder den Spielstand laden und die anderen Entscheidungen ausprobieren.', 'Then replay the mission or load the save and try the other choices.'),
      T('Für die Enden mit schlechter Beziehung, wenig Geld oder brutalem Profil brauchst du einen Spielstand, in dem das noch so ist.', 'For the endings with a bad relationship, little money or a brutal profile you need a save where that is still the case.')])}</div>`;
    if (!offen) return h + `<div class="card" style="text-align:center"><h2>🙈 ${T('Achtung, Spoiler!', 'Spoiler warning!')}</h2><p>${T('Hier steht, wie die Geschichte ausgeht.', 'This shows how the story ends.')}</p><button class="btn main" data-ende="1">${T('Enden trotzdem zeigen', 'Show the endings anyway')}</button></div>` + fuss();
    const l = E(), z = l.filter(x => found['x:ende-' + x.id]).length;
    h += `<button class="btn" data-ende="0" style="width:100%">🙈 ${T('Enden wieder verstecken', 'Hide the endings again')}</button><div class="s" style="margin-top:8px">${T('Hake ab, welche Enden du schon gesehen hast.', 'Tick the endings you have already seen.')} ${z} / ${l.length}</div>`;
    for (const s of [1, 2]) {
      h += `<div class="set">${s === 1 ? T('Darin sind sich die Guides einig', 'The guides agree on these') : T('Nur ein Guide oder widersprüchlich', 'Only one guide or contradictory')}<span></span></div>`;
      h += l.filter(x => x.s === s).map(x => `<div class="item${found['x:ende-' + x.id] ? ' found' : ''}" data-xid="ende-${x.id}"><button class="chk">✓</button><div class="txt"><div class="t">${esc(x.t)}${s === 2 ? `<span class="unsure">${T('nicht sicher', 'not confirmed')}</span>` : ''}</div><div class="s"><b>${T('Voraussetzung', 'Requirement')}:</b> ${esc(x.b)}</div><div class="s"><b>${T('Entscheidungen', 'Choices')}:</b> ${esc(x.w)}</div><div class="s"><b>${T('Was passiert', 'What happens')}:</b> ${esc(x.f)}</div>${x.h ? `<div class="tip">${esc(x.h)}</div>` : ''}</div></div>`).join('');
    }
    return h + fuss();
  }
  const fuss = () => `<div class="small" style="margin-top:10px">${T('Wie viele Enden es gibt, zählt jede Seite anders: gta.media nennt 8, Beebom 14. Die Knöpfe stehen hier auf Englisch, die deutschen Namen nennt noch keine Quelle. Nichts davon ist selbst getestet. Quellen: gamestar.de (26.11.), gta.media (01.12.), beebom.com (23.11.).', 'Every site counts the endings differently: gta.media lists 8, Beebom 14. None of this has been tested by us. Sources: gamestar.de (26 Nov), gta.media (1 Dec), beebom.com (23 Nov).')}</div>`;
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ende]'); if (!b) return; e.stopPropagation(); e.preventDefault(); offen = b.dataset.ende === '1'; const s = $('#vExtra').scrollTop; renderExtra(); $('#vExtra').scrollTop = s; }, true);
  return {tab, seite};
})();
