/* Die 12 Karten im Spielmenü „Fortschritt“ mit ihren Zählern.
   Quellen: gameta.gg (Fortschritt-Menü), outputlag.com (100-%-Liste), progressbar.gg (Stand 01.12.2026).
   Zähler: [id, Name, Ziel, Einheit, auto, Hinweis]. auto: 'cat:<Kategorie>' = Haken in der App-Liste,
   'sum:a+b' = Summe anderer Zähler, sonst wie bei den Trophäen (cards, waink, medi). Ohne auto: selbst eintragen. */
window.EXTRAS = window.EXTRAS || {};
window.EXTRAS.fortschritt = {
  info: 'So wie im Spiel unter Pause → Fortschritt. Tippe eine Karte an, dann siehst du ihre Zähler. Trag deinen Stand aus dem Spiel ein, manche Zähler füllen sich auch selbst aus deinen Haken in der App. „100 %“ zeigt, wie viel man für 100 % Spielabschluss braucht.',
  karten: [
    ['stats', '📈', 'Statistik', 'Allgemeine Werte, getrennt für Jason und Lucia. Ganz oben steht der 100-%-Abschluss, er ist bis zum Ende der Story gesperrt.', [
      ['fp-gesamt', 'Spielabschluss gesamt', 100, '%', '', 'Wird erst nach der Story freigeschaltet'],
      ['fp-story', 'Story-Abschluss', 100, '%', '', 'Die Story zählt etwa die Hälfte vom Gesamtabschluss'],
      ['fp-standout', 'Besondere Fahrzeuge gefunden', 280, 'Fahrzeuge', 'cat:standout-vehicles', 'Partner-Fortschritt'],
      ['fp-unikwaffen', 'Einzigartige Waffenvarianten', 130, 'Waffen', 'waffen', 'Partner-Fortschritt. Füllt sich aus Extras → Waffen'],
      ['fp-gym', 'Fitnessstudio-Mitgliedschaften', 8, 'Studios', '', 'Partner-Fortschritt']
    ]],
    ['fahrzeuge', '🚗', 'Fahrzeuge', 'Fahrzeuge mit der WAiNK-App scannen. Boote und Flugzeuge zählen mit, besondere Fahrzeuge nicht.', [
      ['fp-fzscan', 'Grundmodelle gescannt', 277, 'Fahrzeuge', '', '100 %: 200 von 277']
    ]],
    ['waffen', '🔫', 'Waffen', 'Alle normalen Waffen, die man kaufen oder finden kann.', [
      ['fp-waffen', 'Standardwaffen', 66, 'Waffen', 'waffenstd', '100 %: 50 von 66. Füllt sich aus Extras → Waffen → Normale']
    ]],
    ['tiere', '🐾', 'Tiere', '255 Tiere in 8 Gruppen. Man erforscht sie z. B. beim Jagen, Angeln oder Fotografieren.', [
      ['fp-tiere', 'Tiere erforscht (gesamt)', 255, 'Tiere', 'sum:fp-t-jagd+fp-t-voegel+fp-t-angeln+fp-t-katzen+fp-t-sonst+fp-t-saeuger+fp-t-wasser+fp-t-reptil', '100 %: 100 von 255. Füllt sich aus den Gruppen darunter'],
      ['fp-t-jagd', 'Jagd', 61, 'Tiere', '', ''],
      ['fp-t-voegel', 'Vögel', 60, 'Tiere', '', ''],
      ['fp-t-angeln', 'Angeln', 35, 'Fische', '', ''],
      ['fp-t-katzen', 'Katzen und Hunde', 34, 'Tiere', '', ''],
      ['fp-t-sonst', 'Sonstige', 23, 'Tiere', '', ''],
      ['fp-t-saeuger', 'Säugetiere', 18, 'Tiere', '', ''],
      ['fp-t-wasser', 'Wassertiere', 18, 'Tiere', '', ''],
      ['fp-t-reptil', 'Reptilien und Amphibien', 6, 'Tiere', '', '']
    ]],
    ['ausruestung', '🎒', 'Ausrüstung', 'Deine Geräte und Hilfsmittel, im Spiel 12 Stück. Ein Ziel gibt es hier nicht, manche Geräte zählen aber mit: der Slim Jim die geöffneten Fahrzeugtüren, der Trennschleifer die durchgeschnittenen Schlösser.', []],
    ['sammlungen', '🃏', 'Sammlungen', 'Sammelkarten, WAiNK-Orte, Kentons Schätze und alles zum Entdecken.', [
      ['fp-kartensets', 'Vollständige Sammelkarten-Sets', 18, 'Sets', 'cards', '100 %: 15 von 18. Füllt sich aus deinen Haken'],
      ['fp-waink', 'WAiNK-Orte gescannt', 100, 'Orte', 'waink', '100 %: 100. Füllt sich aus deinen Haken'],
      ['fp-kenton', 'Kentons Schatz-Sets', 7, 'Sets', '', '100 %: 5 von 7'],
      ['fp-unterwasser', 'Unterwasser-Funde', 33, 'Funde', 'cat:underwater-discoveries', '100 %: alle 33'],
      ['fp-lesen', 'Magazine, Bücher und Comics', 34, 'Stück', '', '100 %: 30 von 34'],
      ['fp-medi', 'Meditationsplätze', 18, 'Meditationen', 'medi', '100 %: 15 von 18'],
      ['fp-flamingo', 'Kokain-Flamingos', 125, 'Flamingos', '', '100 %: 100 von 125'],
      ['fp-playlist', 'Besondere Playlists', 2, 'Playlists', '', '100 %: 2 von 2'],
      ['fp-stile', 'Entdeckte Stile', 79, 'Stile', '', '100 %: 70 von 79']
    ]],
    ['aktivitaeten', '🏁', 'Aktivitäten', '64 Aktivitäten: Rennen, Schießstände, Drohnen, Sport, Spiele und Stunts.', [
      ['fp-rennen', 'Verschiedene Rennen gewonnen', 40, 'Rennen', '', '100 %: 30 von 40'],
      ['fp-rennch', 'Renn-Herausforderungen mit Gold', 13, 'Gold', '', '100 %: 10 von 13'],
      ['fp-schiess', 'Schießstand-Goldmedaillen', 42, 'Gold', '', '100 %: alle 42 (14 Schießstände)'],
      ['fp-drohne', 'Drohnen-Zeitfahren', 42, 'Läufe', '', '100 %: alle 42 (14 Top-Fun-Orte)'],
      ['fp-videospiele', 'Videospiele gespielt', 4, 'Spiele', '', '100 %: alle 4. Bekannt: Bang for Your Buck, Street Trash 3: Dezombifier, Tenebrae Lux, das vierte ist noch gesperrt'],
      ['fp-bfyb-a', 'Bang for Your Buck: A++ in jedem Level', 3, 'Level', '', 'Extra-Ziel im Spiel (eigener PS5-Screenshot)'],
      ['fp-bfyb-p', 'Bang for Your Buck: 1. Platz bei allen Automaten', 15, 'Automaten', '', 'Extra-Ziel im Spiel (eigener PS5-Screenshot)'],
      ['fp-bfyb-b', 'Bang for Your Buck: B in jedem Level, nur mit Gewehr', 3, 'Level', '', 'Extra-Ziel im Spiel (eigener PS5-Screenshot)'],
      ['fp-bfyb-h', 'Bang for Your Buck: ein Level schaffen und alle Hirschkühe erlegen', 1, 'Haken', '', 'Extra-Ziel im Spiel (eigener PS5-Screenshot)'],
      ['fp-st3', 'Street Trash 3: Dezombifier, Evakuierungen', 6, 'Haken', '', 'Sechs Haken: erfolgreich, mit „Auf gut Glück“, nach 666-Kill-Serie, nur mit Pistole und ohne neu zu ziehen, in Modus 666, in Modus 666 mit „Auf gut Glück“ (eigener PS5-Screenshot)'],
      ['fp-tl-seiten', 'Tenebrae Lux: Notizbuchseiten entdeckt', 11, 'Seiten', '', 'Extra-Ziel im Spiel (eigener PS5-Screenshot)'],
      ['fp-tl-raetsel', 'Tenebrae Lux: Rätsel gelöst', 12, 'Rätsel', '', 'Extra-Ziel im Spiel (eigener PS5-Screenshot)'],
      ['fp-tl-haken', 'Tenebrae Lux: Tür zum Jenseits, vierte Wand, „Das Ende“', 3, 'Haken', '', 'Drei Haken im Spiel (eigener PS5-Screenshot)'],
      ['fp-billard', 'Billard-Gegner geschlagen', 7, 'Gegner', '', '100 %: 5 von 7'],
      ['fp-minigolf', 'Minigolf-Plätze', 3, 'Plätze', '', '100 %: 2 von 3'],
      ['fp-basketball', 'Basketballkörbe', 100, 'Körbe', 'cat:basketball', '100 %: 90 von 100'],
      ['fp-stunts', 'Stunts', 397, 'Stunts', '', '100 %: 300 von 397'],
      ['fp-bret', 'Brets Ziel-Decks (Jagd)', 15, 'Decks', '', '100 %: alle 15']
    ]],
    ['kontakte', '📇', 'Kontakte', 'Leute, die bei dir kaufen oder dir etwas liefern. Im Spiel gibt es hier keine Zähler.', []],
    ['gangs', '💀', 'Gangs', 'Gang-Operationen in ganz Leonida ausheben.', [
      ['fp-gangops', 'Gang-Operationen', 39, 'Operationen', '', '100 %: alle. Eine Seite nennt 40 statt 39']
    ]],
    ['raub', '💰', 'Raubzüge', 'Banken, Kredithaie, Juweliere, Überfälle und die Hehlerei.', [
      ['fp-bank', 'Bankjobs', 22, 'Jobs', '', '100 %: alle 22'],
      ['fp-payday', 'Payday-Loan-Jobs', 7, 'Jobs', '', '100 %: alle 7'],
      ['fp-smash', 'Smash ’n’ Grab', 35, 'Läden', '', '100 %: 34 von 35'],
      ['fp-stickup', 'Überfälle (Stick Ups)', 91, 'Überfälle', '', '100 %: 50 von 91'],
      ['fp-tresor', 'Tresorräume geknackt', 8, 'Tresore', '', '100 %: alle 8'],
      ['fp-h-drogen', 'Drogen verhökert', 100000, '$', '', '100 %: 100.000 $'],
      ['fp-h-schmuck', 'Schmuck verhökert', 100000, '$', '', '100 %: 100.000 $'],
      ['fp-h-scheine', 'Markierte Scheine gewaschen', 250000, '$', '', '100 %: 250.000 $'],
      ['fp-h-autos', 'Fahrzeuge verhökert', 200000, '$', '', '100 %: 200.000 $']
    ]],
    ['herausf', '🎯', 'Herausforderungen', '80 Herausforderungen, je 10 in 8 Bereichen.', [
      ['fp-herausf', 'Herausforderungen gesamt', 80, 'geschafft', 'sum:fp-h1+fp-h2+fp-h3+fp-h4+fp-h5+fp-h6+fp-h7+fp-h8', '100 %: 70 von 80. Füllt sich aus den Bereichen darunter'],
      ['fp-h1', 'Kampf', 10, 'geschafft', '', ''],
      ['fp-h2', 'Kriminell', 10, 'geschafft', '', ''],
      ['fp-h3', 'Erkunden', 10, 'geschafft', '', ''],
      ['fp-h4', 'Fitness', 10, 'geschafft', '', ''],
      ['fp-h5', 'Shopping', 10, 'geschafft', '', ''],
      ['fp-h6', 'Sport', 10, 'geschafft', '', ''],
      ['fp-h7', 'Überleben', 10, 'geschafft', '', ''],
      ['fp-h8', 'Fahrzeuge', 10, 'geschafft', '', '']
    ]],
    ['story', '📖', 'Story-Rückblick', 'Alle gespielten Missionen Kapitel für Kapitel. In der App findest du das im Reiter „Kapitel“.', []]
  ]
};
window.EXTRAS.trophaeenZiele = window.EXTRAS.trophaeenZiele || {};
for (const k of window.EXTRAS.fortschritt.karten) for (const z of k[4]) window.EXTRAS.trophaeenZiele[z[0]] = [z[2], z[3], z[4] || undefined];
