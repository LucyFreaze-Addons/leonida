/* Zwischenschritte der Fremden-Missionen (Teil 2, eigene Zusammenfassung nach gtabase.com, Stand 29.11.2026).
   Ergänzt MISSION_STEPS, MISSION_DESC und MISSION_PLACES. Schlüssel = englischer Missionsname ohne Klammerzusatz. */
Object.assign(window.MISSION_STEPS, {
"Gellhorn's Missing Tourists":{s:[
  'Ein Vermisstenplakat in Port Gellhorn ansehen, z. B. in Lindas Büro im Starlet Motel oder an der Wand vor dem 24-Stunden-Laden südlich von Delights. Danach steht die Tipp-Hotline von Kelly County in den Kontakten.',
  'Zur verrosteten Lagerhalle gegenüber von Moses’ Werkstatt, rechts neben Burnout Scooters. Das Rolltor fällt wieder zu: rechts herum nach hinten, zwischen zwei roten Fässern durch das Loch kriechen.',
  'Drinnen ist es stockdunkel: mit dem Fokusmodus suchen. Hinter dem Raum mit dem roten Licht liegt der Trophäenraum mit dem Stuhl vor den Spinden. Die drei Fotos ansehen.',
  'Schrottplatz-Foto: Schrottplatz direkt hinter dem Pay ’n’ Spray in Port Gellhorn, beim „Parken verboten“-Schild über den Zaun. Das pinke Auto, links das vierte in der Reihe: Kofferraum öffnen, Leiche melden.',
  'Wohnwagen-Foto: zum großen Wasserturm im Norden von Port Gellhorn. Rechts davon durch das offene Tor in den verlassenen Wohnwagenpark, in den blauen Wohnwagen, die kaputten Dielen neben der Tür ansehen, Leiche melden.',
  'Baum-Foto: kleiner C-förmiger Teich am Südwestrand der Stadt, zwischen Flugplatz und Port Gellhorn, wo die Sümpfe von Wild Hog Point beginnen. Hinter dem schiefen Baum ragt beim umgestürzten Stamm ein Autodach aus dem Wasser: Auto untersuchen, letzte Leiche melden.',
  'Mögliches weiteres Opfer: nicht sofort zur Lagerhalle zurück, sondern erst etwas warten. Dann liegt Zach aus dem Starlet Motel in der untersten Gondel vom Riesenrad im Gellhorn Fun Fair.'],
  t:'⚠️ Zach im Riesenrad verpasst man, wenn man nach der dritten Leiche gleich zur Lagerhalle geht (Quelle: holdtoreset.com, noch nicht selbst geprüft). Spielerberichte sagen: Zach taucht auf, wenn man die Einladung der Hotline lange liegen lässt oder den Fall nicht vor Kapitel 4 abschließt. Das vierte Foto zeigt Jason und Lucia: Das vierte Opfer soll dein Partner werden (spielst du Lucia, ist es Jason), du rettest ihn aus der Mine. Die drei Leichen gehen in beliebiger Reihenfolge, tagsüber sieht man die Orte besser. Im Lager passiert dir nichts, aber es gibt einen Schreckmoment. Am besten machen, wenn Jason wieder fit ist. Mit Jason oder Lucia spielbar, zählt für die Strangers-Trophäe.'},
'Missing Person':{s:[
  'Allein zurück in den Trophäenraum der Lagerhalle gegenüber von Moses (auf der Karte „Zurück zum Trophäenraum“).',
  'Hinten wieder durch das Loch kriechen, dem Mann antworten und den Raum betreten.',
  'Mit der anderen Figur weiter: der SMS zur alten Mine am Kalaga-Stausee folgen (südwestliche Ausläufer von Lummox County), den Hügel hoch zum Auto mit dem grünen Licht.',
  'Taschenlampe an, dem Tunnel bis in den großen Raum folgen und an der Stelle am Boden die Steine wegräumen: der Partner liegt in einem Sarg.',
  'Tiefer in die Mine: der Entführer greift mindestens zweimal an. Abwehren, ihm an jeder Abzweigung folgen, auf seine Stimme achten und schießen, sobald man freie Sicht hat.',
  'Zurück zum Partner und ihm aus dem Loch helfen.'],
  t:'✅ Selbst getestet (17.12.): die drei Opfer und das Ende in der Mine. 👻 Danach lohnt sich ein zweiter Besuch: Fährst du später wieder zur Mine, ruft dich der Mörder. Geh hinein bis zum Loch und dreh dich um: Sein Geist packt dich am Bein und zieht dich hinein. Geh mit der Figur hin, die ihn auch getötet hat. Dabei stirbst du, also vorher das Taschengeld wegbringen. ⚠️ Unbedingt allein hingehen! Kommen Jason und Lucia zusammen, ist die Mission sofort vorbei, und es gibt keinen Bonus für die Beziehung. Eine Belohnung für die Touristen gibt es nicht. Zählt für die Strangers-Trophäe.'}
});
Object.assign(window.MISSION_DESC, {
"Gellhorn's Missing Tourists":'In Port Gellhorn verschwinden Touristen. Ein Vermisstenplakat führt zu einer verlassenen Lagerhalle und zu drei Fotos mit den Fundorten der Leichen.',
'Missing Person':'Die Tipp-Hotline will dich allein im Trophäenraum treffen. Danach geht es in eine alte Mine am Kalaga-Stausee.'
});
Object.assign(window.MISSION_PLACES, {
"Gellhorn's Missing Tourists":[['starlet-motel','Start: Plakat im Motelbüro'],['247-port-gellhorn','Oder: Plakat am 24/7-Laden'],['serial-killer-warehouse','Lagerhalle des Mörders'],['missing-person-pink-car-prtygrl','Opfer 1: pinkes Auto'],['missing-person-poster','Opfer 2: Wohnwagen am Wasserturm'],['missing-person-sunken-car','Opfer 3: versunkenes Auto'],['gellhorn-fun-fair','Riesenrad: Zach (nicht bestätigt)']],
'Missing Person':[['serial-killer-warehouse','Start: Lagerhalle des Mörders'],['serial-killer-mine','Verlassene Mine']]
});
/* Runde 1: Kirk, No Flushers, Freddie, Kyle, Bret, Moses */
Object.assign(window.MISSION_STEPS, {
'Help Kirk Find Mr. Mangrove':{s:[
  'Ein paar Tage nach „Suche nach Baumfiguren“ schreibt Kirk. Nur nachts: so lange weiterspielen, bis die SMS kommt, dann zu Kirk am Cottonmouth Lake.',
  'In Kirks Hubschrauber steigen. Man bekommt das Betäubungsgewehr „Mister Mangrove Laird 350“. Ob man trifft, ist egal, Mr. Mangrove flieht immer in eine Hütte.',
  'Nach der Landung zu Fuß in die Hütte rechts vom Suchgebiet. Mr. Mangrove bricht zusammen: aufheben, die Sporen machen dich bewusstlos.',
  'Als Frosch Fliegen fressen: über dem toten Wildschwein, unter der Laterne auf dem Weg zu den Docks und am Kadaver unter den Docks.',
  'Als Fliege nach Osten und auf Kirks Hubschrauber landen (wird nach ein paar Sekunden markiert) und Kirk belauschen.',
  'Aufwachen und entscheiden.'],
  c:'Mr. Mangrove erschießen: 10.000 $ über BuckMe, aber der Hubschrauber stürzt danach ab. Kirk erschießen oder niemanden: Mr. Mangrove trägt Kirk in den Sumpf, kein Geld. Jedes Ende zählt für die Trophäe.',
  t:'Mit Jason oder Lucia spielbar, nur nachts.'},
'The Final Flush':{s:[
  'Ein „Stop, Don’t Flush!“-Plakat in einer öffentlichen Toilette finden. ✅ Selbst gefunden (13.12.): in der Herren- und der Damentoilette im kleinen Gebäude an den Stegen der Shoeless Keys, gleich neben der Karte Christian Delgado (Knopf oben). Weitere Plakate laut Quelle: Herrentoilette im einzigen Gebäude auf Corsair Key, Campingplatz-Toiletten an der Ostseite der Watson Bay oder Damentoilette im Nine1Nine in Salton.',
  'QR-Code mit der WAiNK-App scannen und mit „TRUTH/WAHRHEIT“ antworten. Den Code aus der zweiten SMS merken: 00-00-02.',
  'Nachts zu Frank’s Waffles in Tequesta (tagsüber gesperrt). Der Mann sitzt in einer Nische bei den Toiletten: beim Ansehen die Dialogtaste halten und die Code-Antwort wählen.',
  'Den Forschungs-Van von Dr. Merle nach seinen Ansagen fahren (zuerst Süden, dann Osten, dann Highway) bis zum Klärwerk auf Gloriana Key.',
  'Am Tor Wache halten, während er das Schloss knackt: nahende Lieferwagen ankündigen. Fragt ein Arbeiter nach, „Entschärfen“ wählen.',
  'Unbemerkt zum markierten Gebäude, die zwei Arbeiter mit „Lügen“ anschwindeln, durch die kleine Seitentür hinein.',
  'Treppe zum Steg hoch, am Bedienfeld die Knöpfe neben den roten Lampen (mittel und unten) drücken, bis alle drei grün sind, dann den großen Hebel umlegen.',
  'Dr. Merle durch die geöffnete Bodentreppe folgen, am Bedienfeld den roten Knopf drücken und danach selbst in die Kammer steigen.'],
  t:'Belohnung: dauerhaft mehr Ausdauer, aber nur für eine Figur. Lucia ist die bessere Wahl, weil sie später oft sprinten muss. Ein Fahndungsstern kommt dazu. Zählt für die Strangers-Trophäe.'},
"Retest Freddie's Defenses":{s:[
  'Vorher einmal in Freddies Anwesen in North Leonard County, nördlich des Lake Leonida, einbrechen (grüne Zäune). Mit dem Radlader den orangen Container auf der Ostseite wegschieben, darunter ist die Treppe in den Tunnel.',
  'Im Gelände liegen Annäherungsminen mit kleinem rotem Licht, die piepen: mit dem Fokus finden und umgehen oder abschießen. Die zwei Sprengdrohnen vom Dach abschießen.',
  'Ein paar Spieltage warten, bis Freddie schreibt. Eine automatische Waffe mitnehmen.',
  'Der Tunnel ist jetzt zu: Den Wasserturm in der Nordostecke bis zur ersten Ebene hochklettern und aufs Dach des Gebäudes darunter springen.',
  'Wieder Minen abschießen, dann die Drohnen in zwei Wellen (2, dann 3) aus der Deckung abschießen und mit der Bunkertür interagieren.',
  'Freddie durch den Bunker folgen und am Ende entscheiden: bleiben oder gehen.'],
  c:'Gehen ist besser: Man sieht sofort den ersten Hurrikan. Wer bleibt, wartet den Sturm im Bunker ab, und der Partner ist danach sauer (schlechter für die Beziehung).',
  t:'Belohnung 5.000 $. Danach gibt es Hurrikane im normalen Wetter. Mit dem Fokus zielt es sich leichter auf die Drohnen. Zählt für die Strangers-Trophäe.'},
'Check Out McKittrick Farm':{s:[
  'Kyles Flyer an der Wand vor der Rezeption des Starlet Motels lesen.',
  'Zum Flugfeld östlich des Motels, Kyle landet gerade. Mit ihm reden und den Auftrag annehmen.',
  'Ins Sprühflugzeug, die Landebahn entlang starten, im Waffenrad links „Sprühchemikalien“ wählen und über dem markierten Feld die Taste halten.',
  'Sicher landen, das Flugzeug abstellen und mit Kyle reden.'],
  t:'Belohnung 400 $. Kyle meldet sich später wieder, das kann dauern.'},
'Collect Chemicals for Kyle':{s:[
  'Etwa einen Spieltag später kommt Kyles SMS. Zum Gelände in Leonard County, die Frau am Tor lässt dich rein.',
  'Am anderen Ende steht der weiße Lieferwagen. Die Final Chapter wollen 5.000 $ (runterhandeln geht bis 3.000 $).',
  'Mit dem Lieferwagen zurück zu Kyles Farm und in der Scheune parken.',
  'Die Erdbeere annehmen und essen.'],
  c:'Bezahlen: kein Kampf. Verweigern oder zu lange feilschen: Schießerei, Verfolgung und zwei Fahndungssterne, dafür kein Geld weg.',
  t:'⚠️ Die Erdbeere unbedingt essen: dauerhaft mehr Ausdauer, ohne Nachteil. Die Schale in der Scheune ist später oft leer. Geht das Tor im Van nicht auf, kurz aussteigen und ein anderes Auto davorstellen.'},
'Buddy?':{s:[
  'Auf Kyles seltsame Nachricht warten. Das dauert lange, oft bis zur Mitte von Kapitel 3.',
  'Zur McKittrick Farm: Die Polizei hat alles abgesperrt.'],
  c:'Raushalten (nicht mit dem Polizeichef reden, mit Fernglas warten): Kyle bricht als Mutant aus, danach kann man ihn umarmen, keine Belohnung. Polizei helfen („Kyles Freund“, „Mir geht es gut“, Schutzanzug, zur Scheune): Kyle töten, 5.000 $ über BuckMe.',
  t:'Kyles Körper nicht aufheben, er erdrückt dich. Danach lohnt ein Besuch im Chemikalienlager: Kyle hat dort aufgeräumt, es liegen ein besonderes Motorrad und eine Schrotflinte herum. Jedes Ende zählt für die Trophäe.'},
'Veteran Hunted':{s:[
  'Einige Zeit nach „Kaffeepause“ schreibt Bret Vogel an Jason. Allein, ohne Lucia, zu seiner Hütte im Norden von Lummox County.',
  'Man bekommt das Jagdgewehr Killtelligence SM-69. In Brets Pick-up zum markierten Waldstück fahren.',
  'Mit dem Fokus der weißen Duftspur folgen (wird gelb, wenn man näher kommt) und das Reh mit Fernglas oder Zielfernrohr beobachten.',
  'Mit einem Schuss ins Herz oder in den Kopf erlegen, damit das Fell einwandfrei bleibt, und auf die Ladefläche legen.',
  'Zurück zur Hütte und das Reh in den Verarbeitungsbereich bringen.'],
  t:'Nur Jason. Belohnung 500 $. Danach gibt es Brets Jagdaufträge (lila auf der Karte).'},
"Bret's Hunting Decks":{s:[
  'Nach „Veteran Hunted“ schickt Bret nacheinander 15 Jagdaufträge. Den aktiven findet man auf der Karte unter Aktivitäten > Target Deck, die Suchgebiete sind lila.',
  'Nur einwandfreie oder gute Tiere zählen. Mit dem Fokus der Spur folgen, sauber in Kopf oder Herz schießen, vorher mit Fernglas prüfen, ob es das richtige Tier ist.',
  'Große Tiere (Hirsch, Wildschwein): Gewehr wie das SM-69. Kleine Tiere: kleines Kaliber wie die Wortham W-22, und einen Pick-up mit offener Ladefläche mitbringen.',
  'Deck 1: ein Weißwedel-Hirsch und eine Hirschkuh (Mount Kalaga, beim alten Betonwerk). Danach: Wildschwein, Aga-Kröte, Klapperschlange und Gürteltier, schwarzes Fell, Krokodil und Wassermokassin, weißes Fell und Federn, Wildschwein und Bär, Schildkröte und Leguan, Moschus und Alligator, seltene Felle.',
  'Deck 13–15: Fotos mit Snapmatic von Panther, Kojote und weißem Fuchs.'],
  t:'Nur Jason. Belohnung für alle 15: Brets Pick-up „Rebel“, er steht dann immer vor Brets Laden. Kommt kein neues Deck, mit Jason prüfen, ob ein Tier fehlt. Auch nach der Story spielbar. Nötig für 100 %, ein einzigartiges Tier gibt die Trophäe „Fair Game“.'},
'Steal Vehicles for Moses':{s:[
  '1. Declasse Yosemite 1500, Bastion St. im Südwesten von Port Gellhorn: hängt schon am Abschleppwagen. Fahrer niederschlagen, hinten am Abschleppwagen absenken. 1.850 $.',
  '2. Karin Futo ’85, Draper Island Docks: vor dem Tor parken, über den Zaun, hinten in die große Postverteilhalle. Den Arbeiter in Ruhe lassen, Knopf neben dem Garagentor drücken. 1.500 $.',
  '3. Annis Hellion ’95, Orchard Avenue im Süden von Port Gellhorn: den bellenden Hund beruhigen. Der Besitzer kommt mit Schrotflinte raus. 1.400 $.',
  '4. BF Bandito ’77, Buckskin Swamp im Südosten von Kelly County: der silberne bei der Gelände-Gruppe. Nur ein Sitz, also vorher den Partner wegschicken. Die Freunde verfolgen dich. 3.350 $.',
  '5. Declasse Vamos ’74, Hof voller Warnschilder in den Bergen nordöstlich von Grayson: im Schuppen östlich vom Haus, Türcode 2727 (steht im Wohnwagen). Im Werkzeugkasten liegt eine Sammelkarte. 4.200 $.',
  '6. Western Nightblade bei den Final Chapter in Ambrosia: Schutzweste und Gewehr mitnehmen. Nordseite über den grünen Container und den Zaun oder die Leiter aufs Dach. Das orange Motorrad steht unten in der mittleren Garage. Erst alle ausschalten, dann aufsteigen (Alarm), Tor per Schalter öffnen. 6.310 $.'],
  t:'Moses schickt immer nur ein Auto. Je besser der Zustand, desto mehr Bonus. Fotos stehen in der Galerie, mit WAiNK kann man das Auto prüfen. Zusammen 18.610 $. Bei den Final Chapter liegt die einzigartige Schrotflinte KVGA-12.'}
});
Object.assign(window.MISSION_DESC, {
'Help Kirk Find Mr. Mangrove':'Kirk will nachts am Cottonmouth Lake mit dem Hubschrauber Jagd auf das Sumpfwesen Mr. Mangrove machen.',
'The Final Flush':'Die „No Flushers“ glauben, dass mit Leonidas Abwasser etwas nicht stimmt. Dr. Merle will es mit einem verschluckten Peilsender beweisen.',
"Retest Freddie's Defenses":'Weltuntergangs-Podcaster Freddie hat seine Verteidigung verbessert und fordert dich heraus, noch einmal in seinen Bunker einzubrechen.',
'Check Out McKittrick Farm':'Ein Flyer sucht einen Piloten für die McKittrick Farm. Kyle hat sich die Hand verletzt und braucht jemanden fürs Sprühflugzeug.',
'Collect Chemicals for Kyle':'Kyle braucht Chemikalien für eine neue Behandlung seiner Pflanzen. Die Final Chapter haben sie.',
'Buddy?':'Kyle schickt eine seltsame Nachricht. Auf seiner Farm ist die Polizei.',
'Veteran Hunted':'Jasons alter Armeefreund Bret Vogel will Hilfe bei seinem Jagdgeschäft am Mount Kalaga.',
"Bret's Hunting Decks":'15 Jagdaufträge von Bret, jeweils für bestimmte Tiere in gutem Zustand.',
'Steal Vehicles for Moses':'Moses hat eine Liste mit sechs Fahrzeugen, die er gestohlen in seiner Werkstatt haben will, eins nach dem anderen.'
});
Object.assign(window.MISSION_PLACES, {
'The Final Flush':[['qr-code','✅ Plakat in Herren- und Damentoilette (Stege Shoeless Keys)'],['nine1nine','Plakat in der Damentoilette (Nine1Nine)'],['non-flusher-movement-meeting-frank-s-waffle','Treffen: Frank’s Waffles']],
'Check Out McKittrick Farm':[['starlet-motel','Flyer am Starlet Motel'],['crop-dusting-job-mckittrick-farm','McKittrick Farm']],
'Collect Chemicals for Kyle':[['crop-dusting-job-mckittrick-farm','Ziel: McKittrick Farm']],
'Buddy?':[['crop-dusting-job-mckittrick-farm','McKittrick Farm']],
'Steal Vehicles for Moses':[['moses','Abgabe: Moses']]
});
/* Runde 2: Moses' Geschenk, UFO, Satan, Hyde Island, Pilztrip, Yago 1 */
Object.assign(window.MISSION_STEPS, {
"Collect Moses' Gift":{s:[
  'Nach dem letzten Auto aus „Steal Vehicles for Moses“ schreibt Moses, dass ein Geschenk in seiner Werkstatt wartet.',
  'Zur Werkstatt in Port Gellhorn und die Tür der kleinen Garage neben der Hauptgarage öffnen: Moses’ Sultan gehört jetzt dir.'],
  t:'Mit Jason oder Lucia. Den Sultan registrieren, damit er in der Sammlung bleibt, oder verkaufen.'},
'UFO Abduction':{s:[
  'Teil 1: Ab Kapitel 2 nachts nach 22 Uhr allein dunkle Feldwege in Kelly County fahren (Wald im mittleren Gellhorn, Straßen östlich von Port Gellhorn). Das Radio stottert und wird still, wenn man nah dran ist: ein Auto mit offenen Türen und flackerndem Licht. Mit dem Fokus prüfen.',
  'Mit Taschenlampe der Kleiderspur folgen. Wird es dunkel, Lampe aus und auf das helle blau-weiße Licht zugehen.',
  'Der Frau helfen: Sie greift dich an. Wegstoßen, mit ihr reden, bis sie zu sich kommt, und Hilfe anbieten.',
  'Zurück zum Auto (rosa Punkt) und einsteigen: Man wacht Tage später am Boden auf.',
  'Teil 2: Etwas weiterspielen und mit der entführten Figur schlafen. Im weißen Raum umdrehen und in die schwarze Leere laufen.',
  'Eier-Raum: die ganze Zeit langsam schleichen (nicht rennen). Blaue und gelbe Eier nie berühren. Ziel ist das gelbe Licht.',
  'Den Globus ansehen (er zeigt eine eingezäunte Anlage neben einem Turm). Am Tastenfeld den Code aus den Strichgruppen darüber eingeben (meist 2314, manchmal 2431: selbst nachzählen).',
  'Am Lichtpult den roten Knopf unter der orangen Lampe drücken, dann die vier Knöpfe in dieser Reihenfolge: 3-2-4-4-3-2-2-1. Den blauen Hebel ziehen.',
  'Nicht durch die mittlere Tür (tut weh). Links die Milchflasche vom Tisch nehmen, rechts in den Behälter stellen.',
  'Teil 3: Die Anlage liegt nördlich von Key Lento: Über die Shoeless-Keys-Brücke Richtung Hamlet, kurz vor dem Ende links im Sumpf. Tor mit dem Auto rammen.',
  'Doppeltür eintreten, links die dunkle Treppe runter (Taschenlampe!), Tür mit dem Code aus dem Traum öffnen, Aufzug nach unten, rechts, dann links.',
  'Im Kontrollraum wieder 3-2-4-4-3-2-2-1, Milch von links nach rechts bringen.',
  'Den Inhalt der Maschine tragen, den grünen Lichtern zum Aufzug und nach oben folgen und am Ende ins Licht treten.'],
  t:'Ohne Partner hingehen. Belohnung: dauerhafter Bonus auf einen Wert. Man kann Teil 2 überspringen, verpasst dann aber die Codes. Hinweis: Wer vorher Bud am Strand im Süden von Kelly County trifft, findet das Auto oft in derselben Nacht.'},
'Defeat Satan':{s:[
  'Voraussetzung: Die Hauptmission „Kaffeepause“ in Kapitel 2 ist geschafft (dort wird der Wechsel zwischen Jason und Lucia freigeschaltet). Vorher startet die Mission nicht.',
  'Nur eine Figur kann sie machen, Jason oder Lucia, nicht beide. Achtung: Die Beziehung zwischen Jason und Lucia sinkt dabei um 1 Stufe. Tipp: Erst machen, wenn die Beziehung auf 4/4 „Hot Together“ steht, danach wieder etwas zusammen unternehmen, z. B. Tankstellen überfallen (✅ Selbst getestet, 14.12.).',
  'Start: einen Block südlich des Wasserturms im Norden von Port Gellhorn, braun-gelbes Haus rechts mit „Willkommen im Höllenloch!“.',
  'Zwischen 22 und 4 Uhr nachts hingehen (Eurogamer: mit Lucia gegen 3 Uhr in Kapitel 2). Nur wenn die Garage offen ist, rot leuchtet und zwei Metalheads darin rocken. Sonst später wiederkommen.',
  'Mit Beelzebub und Dave reden, das angebotene Bier aus der Kühlbox nehmen, freundlich bleiben („Habt ihr Spaß?“, „Alles gut“). Nicht provozieren!',
  'Warten, bis ein Freund der beiden mit einem Lieferwagen kommt. Wenn du aufgefordert wirst, hinten einsteigen.',
  'Nach der Zwischensequenz bist du im Rausch im Wald: zum Lagerfeuer gehen und L2 (PlayStation) bzw. LT (Xbox) halten, um ins Feuer zu schauen.',
  'In der Hölle hast du die Schrotflinte Hellspawn Comshot 12 mit unbegrenzter Munition. In Bewegung bleiben, nicht einkreisen lassen, große Dämonen fallen mit einem Kopfschuss. Weg: links am riesigen Schädel vorbei, durch die grünen Portale, an den Rippenkäfigen rechts, dann links bis zum Thron.',
  'Satan: Solange sein Balken schwarz ist, erst die Diener abschießen (vor allem die explodierenden mit Geschwüren). Nach etwa zwei Explodierern und einigen Ziegenwesen wird der Balken rot: jetzt auf Satan schießen, bis er wieder schwarz wird. Wiederholen.',
  'Bei Tagesanbruch auf dem Thron im Wald aufwachen und die Schrotflinte (deutsch „Comshot 12 Höllenbrut“) neben dem Thron selbst aufheben, bevor du gehst!'],
  t:'Belohnung: dauerhaft mehr Gesundheit, Oberteil „Circles of Hell“, Hellspawn Comshot 12, ein Satan-Tattoo und Fortschritt für die Trophäe „Fremde & Freaks“. Nur 3 Versuche: Stirbst du, wachst du am Lagerfeuer auf, dann zum Thron gehen und „Essen“ wählen, um wieder in die Hölle zu kommen. Bleibt die Garage zu: Zufallsereignisse in der Nähe erledigen, schlafen, das eigene Auto vom Garagentor wegstellen. Quelle für Start und Ablauf: Eurogamer (07.12.). ✅ Selbst getestet (14.12., mit Lucia): Ablauf stimmt. Danach kamen „Shirt Circles of Hell“, „Maximale Gesundheit erhöht“, die Schrotflinte heißt auf Deutsch „Comshot 12 Höllenbrut“, und in allen Tattoostudios gibt es ein neues Tattoo. Die Beziehung von Jason und Lucia hat sich verschlechtert (auf „Crazy in Love“), gemeinsam etwas unternehmen (z. B. Tankstellen überfallen) macht das wieder gut. Darum am besten mit Beziehung 4/4 hingehen.'},
'Manhunt':{s:[
  'Hinkommen: Mit dem Boot von den Anlegern am Moreau River nach Hyde Island im Norden von Lummox County fahren, oder in Vice City der Frau helfen, ein Sofa auf ihren Pick-up zu laden.',
  'Im Container aufwachen, ohne Ausrüstung, mit Bombenhalsband. Nach der Rede bleiben 10 Sekunden: ins beleuchtete Zelt direkt vorne, Pistole nehmen (2 Schuss).',
  'Zum nächsten Außenposten, Treppe oder Containerstapel hoch: Schrotflinte und Munition. An den beleuchteten Stellen weiter plündern, Adrenalinspritze mitnehmen, 5–6 Schrotpatronen sammeln.',
  'Den Hund Caesar (rotes Licht am Halsband) aus der Deckung mit dem Fokus ausschalten.',
  'Den Jäger (grüne Nachtsichtbrille) im Dunkeln hinter voller Deckung nah herankommen lassen: Pistole auf den Kopf, dann Schrotflinte aus nächster Nähe. Liegt er, weiterschießen. Nahkampf bringt nichts.',
  'Seine Leiche plündern: das Scharfschützengewehr Insel-Wildhüter FF-50 und das Messer mitnehmen.',
  'Zum Bootshaus an der Westseite, an Bord und die Reisetasche auf dem Sitz nehmen.'],
  t:'Anspielung auf die Saw-Filme. Vorher speichern und das Bargeld einzahlen. Belohnung: deine Sachen zurück und etwa 15.000 $ (andere Quellen: 20.000 bis 25.000 $). Beim Plündern immer in Bewegung bleiben. Wer stirbt, verliert Geld und muss die Rede noch einmal anhören.'},
'Mushroom Trip':{s:[
  'Zum kleinen Lager auf der Baustelle am Südostufer des Lake Tallaloko, nördlich von Millport: drei Container mit rotem Grill, Kühlbox und Picknicktisch, der mittlere ist orange und offen.',
  'Drinnen das Paket „???“ auf der Werkbank essen. Vorher die richtige Figur wählen! Der Trip geht nur mit einer Figur.',
  'Am Ende des langen grauen Gangs den Hebel ziehen (rotes Licht), dann umdrehen und zurück. Ohne Hebel wiederholen sich die Gänge endlos.',
  'Durch den roten Container in die dunklen Räume mit hängenden Baumstämmen, bis zur Wand, rechts in den rosa Gang. Im dunkelroten Bereich rechts in den leicht übersehbaren hellen Durchgang, durch die halboffene Tür.',
  'Im großen Raum die Container in der Mitte hoch und über die schwebenden Teile zur blau beleuchteten Öffnung. Der Tunnel führt absichtlich zurück: wieder hoch, dann links Richtung „AUSGANG“.',
  'Im tiefen Wasser dem beleuchteten Weg zur Stelle mit dem roten und grünen Blinklicht folgen (man kann nicht ertrinken).',
  'Durch die grünen und orangen Räume, am Feuer vorbei, durch die lila Splitter und vom Vorsprung hinunterspringen.'],
  t:'✅ Selbst getestet (06.12.) mit Lucia: Der Container steht gleich südlich der M7-Grasplantage am Ostufer des Lake Tallaloko. Paket „???“ auf dem Tisch essen, der Trip dauert etwa 12 Minuten. Am Ende kommen die Meldungen „Maximale Ausdauer erhöht“ und „Du hast bei allen Tattoostudios ein neues Tattoodesign freigeschaltet“. ✅ Tipp aus eigenem Spiel (06.12.): Der Pilztrip geht nur mit einer Figur. Darum vorher gut überlegen, wer die Ausdauer am meisten braucht, und mit dieser Figur essen. Belohnung: dauerhaft mehr Ausdauer, nur für die Figur, die isst, und das Tattoo „Mind Maze Left Leg Award“ in jedem Tattoo-Studio. Nicht „Aufgeben“ drücken, sonst gibt es nichts.'},
'Join a Street Race':{s:[
  'Ein paar Minuten nach „Dealer’s Choice“ fügt Manuel Jason zu einem Gruppenchat hinzu. Das Rennen ist in Salton markiert.',
  'Eins der drei Mietautos nehmen (600–900 $). Das teuerste gewinnt am leichtesten.',
  'Das Rennen fahren und danach mit Yago reden.'],
  t:'Bis zu 3.000 $ für Platz 1. Yago meldet sich danach mit „Bumper to Bumper“, „Race Against Yago“ und „Brother To Brother“. Zählt für die Strangers-Trophäe.'}
});
Object.assign(window.MISSION_DESC, {
"Collect Moses' Gift":'Als Dank für die sechs Autos wartet in Moses’ Werkstatt ein Geschenk.',
'UFO Abduction':'Ein Auto mit offenen Türen und flackerndem Licht auf einer dunklen Straße in Kelly County ist der Anfang eines der seltsamsten Rätsel in Leonida.',
'Defeat Satan':'Zwei Metalheads in Port Gellhorn feiern eine Party, die an einem sehr heißen Ort endet.',
'Manhunt':'Ein maskierter Mann hat Hyde Island in sein eigenes tödliches Spiel verwandelt, und du bist die Beute.',
'Mushroom Trip':'Ein seltsames Paket in einem Container am Lake Tallaloko schickt jeden, der davon isst, auf einen sehr seltsamen Trip.',
'Join a Street Race':'Bei den Hit ’n’ Run VC in Salton ein Straßenrennen fahren und Yago kennenlernen.'
});
Object.assign(window.MISSION_PLACES, {
"Collect Moses' Gift":[['moses','Moses’ Werkstatt']],
"Peewees' Billboards":[['peewees-billboard-mariana-county','Mariana County'],['peewees-billboard-vice-dale','Vice-Dale'],['peewees-billboard-leonard-county','Leonard County'],['peewees-billboard-lummox-county','Lummox County'],['peewees-belville','Belohnung: Peewees Belville']],
'UFO Abduction':[['ufo-event-suspicious-car','Verdächtiges Auto (ein möglicher Ort)']],
'Defeat Satan':[['easter-egg-satan','Start: Haus „Höllenloch“']],
'Manhunt':[['hyde-island-kidnap-challenge','Hyde Island'],['saw-easter-egg','Saw'],['lady-loading-a-couch-hyde-island','Frau mit dem Sofa (Vice City)']],
'Mushroom Trip':[['mushroom-trip','Start: oranger Container'],['trip-of-a-lifetime','Lager am Lake Tallaloko']]
});
/* Runde 3: Yago, Billy, Andy */
Object.assign(window.MISSION_STEPS, {
'Bumper to Bumper':{s:[
  'Ein paar Spieltage nach „Join a Street Race“ taucht Yago in Little Cuba auf. Steht ein Schloss da, in der Wohnung schlafen und nachmittags oder abends wiederkommen.',
  'In Yagos Restaurant in Little Cuba das Auto ansehen.',
  'Im Tuning-Laden (Yago zahlt): Pro Builds > Komplettsets > Individueller Straßenrenn-Umbau, dann Leistung > Boost > Lachgas-Boost.',
  'Zum Treffpunkt vom ersten Rennen, parken und Yago zu Fuß folgen.',
  'Das Rennen fahren (kein Preisgeld).',
  'Nach der Grenze kommt die Polizei: abhängen und zum Treffpunkt im Norden von Vice City.'],
  t:'Nur Jason, 500 $. ⏳ Danach aufs Handy achten: „Race Against Yago“ kommt ein paar Tage später und ist dann nur kurz verfügbar.'},
'Brother To Brother':{s:[
  'Nach „Bumper to Bumper“ und „Race Against Yago“ ein paar Spieltage auf Yago warten. Start an der Hintertür des El Rincon Notorio in Little Cuba.',
  'Zum Treffen in West Vice City fahren und neben dem Rennwagen parken.',
  'Yago und Manuel zum Guardia-Bruder folgen. Es kommt zur Schießerei.',
  'Die Tasche aufheben und dich zurück zum Auto kämpfen, nah bei Yago bleiben.',
  'Yago im anderen Auto folgen bis zum Unfall und zur Unfallstelle gehen.'],
  c:'Tür abreißen oder weggehen. Am Ende ändert sich nur dein Verbrecherprofil, weggehen gibt „Rücksichtslos“.',
  t:'Nur Jason. Die Tasche bei einem Hehler verkaufen und Yagos Auto „Yago’s Elegy“ behalten (Garage) oder verkaufen. Gute Gelegenheit, die Waffen der Gang für Fortschritt > Waffen einzusammeln. Zählt für die Strangers-Trophäe.'},
'Mall Rats':{s:[
  'Nach „Twist Wrist, Smash, Grab“ in Kapitel 3 auf Billy warten (oft erst um „Credit Check“ herum). Allein, ohne Partner, gut bewaffnet nach Ocean Beach, hinter das Malibu.',
  'Auf dem Dirtbike Billy durch das Parkhaus ins Einkaufszentrum zum Juwelier folgen.',
  'Vitrinen einschlagen und den Tresor im Hinterzimmer sprengen oder warten, bis Billy den Code bekommt (oft 4207).',
  'Aus dem Einkaufszentrum fahren, dicht bei Billy bleiben, nicht stürzen.',
  'Hinten in den Lieferwagen fahren.'],
  t:'Belohnung 12.000 $. Nur allein startbar. Zählt für die Strangers-Trophäe.'},
'The Impaler':{s:[
  'Nach „Mall Rats“ ein paar Tage auf Billys Anruf und Wymans SMS warten und Wyman antworten.',
  'Zum Polizei-Abstellplatz in Ambrosia. Am ruhigsten geht es über das Dach nebenan: hochklettern, geduckt nach hinten und beim Polizeiboot in den Hof hinunter.',
  '⚠️ Nicht verwechseln: Gesucht ist der alte schwarz-weiße Declasse Impaler SZ (1995) mit „SHERIFF“ auf der Tür. Die weißen Polizeiwagen und Pick-ups mit gelbem Streifen zählen nicht.',
  'Der einzige schwarz-weiße Streifenwagen steht hinten mit zwei Polizisten. Leise oder mit Waffe ausschalten, einsteigen, Knopf links vom Haupttor drücken.',
  'Drei Sterne loswerden: Im Eisenbahntunnel nördlich von Ambrosia verfolgt dich die Polizei nicht.',
  'Ohne Schaden zum Tunnel nördlich vom Mud Club, im Tunnel parken und aussteigen. Nicht zu Wymans Werkstatt bringen.',
  'Am Tunnel hat Wyman ein Motorrad für die Rückfahrt abgestellt (Maibatsu Sanchez).'],
  t:'Zählt nicht für die Strangers-Trophäe. ✅ Selbst getestet (31.12.) mit Lucia, mit eigener Bilderserie. Beim ersten Versuch war es der falsche Wagen, ein Polizei-Pick-up. Beim zweiten Versuch über das Dach ging es ohne viel Stress.'},
'Hometown Heroes':{s:[
  'Ein paar Tage nach „The Impaler“ schreibt Billy. Start im Thrillbilly Mud Club, Jason und Lucia sind beide dabei.',
  'Als Jason im umgebauten Streifenwagen den Bikern zur Rennstrecke folgen und die anderen Fahrer rammen.',
  'Als Lucia mit dem Dirtbike hinter Billy her, zu Fuß ins Büro der Rennstrecke und den offenen Tresor leeren.',
  'Der Hinterhalt der Final Chapter: Angreifer ausschalten, wieder aufs Motorrad und Billy Deckung geben.',
  'Als Jason zur Zuckerfabrik, nach oben zu Lucia kämpfen und alle drei lebend rausbringen.',
  'Mit irgendeinem Fahrzeug weit genug wegfahren.'],
  t:'Belohnung 10.000 $ und Trophäe „The Lone Rider“. Zählt nicht für die Strangers-Trophäe.'},
'Climbing the Cellerichain':{s:[
  'In Kapitel 3 ruft Andy Lucia an (meist nach „Mami Knows Best“ und „Car Service“) und schickt die neue Adresse in Belville.',
  'Teil 1: Das Willkommenspaket auf der Küchentheke nehmen (Cellerica-Kappe und Manifestick). Andys Paket nach Waning Sands bringen und im Garten auf den Tisch legen.',
  'Teil 2: Im Wohnzimmer ein Foto von Andy machen und das Paket zum Cellerica-Stand auf dem Markt in North Vice City bringen.',
  'Teil 3: Paket in der Garage holen (daneben liegt eine Sammelzeitschrift!), zum Haus in Ambrosia, klopfen.',
  'Der echte Besitzer öffnet das Garagentor: Paket hineinlegen.'],
  c:'Dem Junkie das Paket geben: er rennt weg, hinterher und schubsen. Verweigern: er geht einfach, das ist schneller.',
  t:'Nur Lucia. Zählt nicht für die Strangers-Trophäe.'},
'Pay the Cellerica Fee':{s:[
  'Als Lucia auf Andys Anruf warten. Die Mission steht ohne Zielort in der Liste.',
  'In der BuckMe-App 5.000 $ an Andy überweisen.'],
  t:'Kostet 5.000 $, keine Belohnung. Danach kommt „Peach!“.'},
'Peach!':{s:[
  'Als Lucia weiterspielen, bis Andy schreibt. Zum Punkt in Belville und auf die Bank setzen.',
  'Andy über das Cellerica-Gelände folgen.',
  'Im Raum mit den Yogamatten durch die weiße Seitentür in die Umkleide und mit der Kleiderbox interagieren.',
  'Mit Andy im Golfwagen zu Cecilias Villa, auf dem Sofa in der Lobby Platz nehmen (Videoanruf).',
  'Rausgehen und Andy den Manifestick aus der Schachtel geben.'],
  t:'Nur Lucia. Die Antworten bei der Einweihung ändern nichts. Wer immer annimmt und beruhigt, bekommt am Ende Cecilias Lob. ✅ Selbst getestet (06.12.) mit Lucia, mit eigener Bilderserie: Im Videoanruf stellt sich Cecilia als Cecilia Richardson vor, Gründerin und CEO von Cellerica. Sie lässt eine Schachtel mit dem „stärksten, hochwertigsten Manifestick auf dem Markt“ da. Danach fährt Andy Lucia im Golfwagen nach Hause.'},
'Read the Label':{s:[
  'Als Lucia spielen, bis Cecilia schreibt (kann dauern).',
  'Am markierten Ort in North Vice City die zwei Junkies am Lieferwagen ausschalten und einsteigen.',
  'Zum Lager in Belville fahren und auf dem gelben Parkplatz abstellen.'],
  t:'Nur Lucia, 1.800 $ über BuckMe. Danach kommt „Verdampft“. ✅ Selbst getestet (31.12.) mit eigener Bilderserie: Der grüne Lieferwagen von „Paper Boys“ steht unter der Autobahnbrücke am Wasser. Unterwegs ruft Andy an.'}
});
Object.assign(window.MISSION_DESC, {
'Bumper to Bumper':'Yago will, dass Jason ihm alles übers Rennenfahren beibringt.',
'Brother To Brother':'Yago braucht Rückendeckung bei einem Drogendeal, und Jason ist der, den er anruft.',
'Mall Rats':'Billy und seine Crew rauben mit Dirtbikes einen Juwelier mitten im Einkaufszentrum aus.',
'The Impaler':'Wyman und Billy brauchen einen ganz bestimmten Streifenwagen vom Polizei-Abstellplatz.',
'Hometown Heroes':'Billys Crew plant ihren größten Coup an der Rennstrecke.',
'Climbing the Cellerichain':'Andy liefert für die Firma Cellerica Vape-Sticks aus und braucht Lucias Hilfe, in drei kurzen Teilen.',
'Pay the Cellerica Fee':'Bevor Lucia bei Cellerica einsteigen darf, will Andy die Aufnahmegebühr.',
'Peach!':'Lucias Einweihung bei Cellerica auf dem Gelände der Gruppe.',
'Read the Label':'Cellerica-Chefin Cecilia will einen gestohlenen Lieferwagen zurück.'
});
Object.assign(window.MISSION_PLACES, {
'Hometown Heroes':[['thrillbilly-mud-club','Start: Thrillbilly Mud Club']],
'Twist Wrist, Smash, Grab':[['thrillbilly-mud-club','Billy im Mud Club']]
});
/* Runde 4: Andy-Ende, Yasmani, Randy */
Object.assign(window.MISSION_STEPS, {
'Puff Puff Pass':{s:[
  'Als Lucia spielen, bis Cecilia dich ins Lager in Belville bestellt.',
  'Butler Felix durch die Produktion folgen und nah bei ihm bleiben.',
  'Im verschlossenen Raum oben wartet Andy. Lucia weigert sich, sie zu töten.',
  'Andy vor den Sektenmitgliedern beschützen und das ganze Gebäude freikämpfen.',
  'Mit irgendeinem Fahrzeug zu Cecilias Villa: in der Lobby durch die rechte Tür, die Treppe hoch, in den Raum am Ende des Flurs. Sie greift an: schnell schießen.'],
  t:'Nur Lucia. Trophäe „Road to Rehabilitation“. ✅ Selbst getestet (31.12.) mit eigener Bilderserie: Das Geld kommt nicht sofort. Erst einige Zeit später schreibt Andy Lucia an und schickt 10.000 $ über BuckMe, als zurückgeholte Mitgliedsgebühr, Dank und Entschuldigung.'},
"Yasmani's ATM Jobs":{s:[
  'Nach „Yasmani’s Jewelry Jobs“ und „Credit Check“ auf Yasmani warten. Ohne das Farbbomben-Störgerät aus „Credit Check“ keinen Automaten anfassen!',
  'Ein Fahrzeug mit Seilwinde holen: am einfachsten Yasmanis Declasse Rancher ’86 hinter seinem Vape & Smoke Shop, oder einen Abschleppwagen stehlen.',
  '⏳ Die drei vollen Automaten noch am selben Spieltag anfahren: Casino (Balsero), Megamart (Salton) und Xero Gas (Crosstown). Sie sind nur einen Tag voll. Die Reihenfolge ist egal, oben kannst du jeden einzeln abhaken.',
  'Rückwärts an den Automaten, bis die Winde einrastet, und vorwärts herausreißen. Weiterziehen, bis er zerbricht, oder mit Haftbomben sprengen.',
  'Die vier Geldkassetten ($ auf der Minikarte) aufschlagen oder anschießen und die Scheine nehmen.',
  'Abkoppeln, vor der Polizei abhauen und die markierten Scheine bei einem Hehler verkaufen (Yasmani zahlt am besten).'],
  t:'✅ Selbst getestet (11.12.) mit Lucias Caracara 4x4 mit Winde: 13:31 Uhr angefangen, 18:07 Uhr im Spiel fertig, Yasmani zahlte für alle drei zusammen 33.120 $. Am Casino kam die Polizei schnell (3 Sterne): Jason und Lucia trennten sich, und Jason versteckte sich im Gebüsch. Nach dem letzten Automaten bei Pay ’n’ Spray reparieren und umlackieren (zusammen 695 $), dann sucht die Polizei das Auto nicht mehr. Danach schreibt Yasmani, dass man bei ihm gegen Gebühr Überfall-Tipps kaufen kann. — Andere Spieler nennen für alle drei etwa 30.000–40.000 $. Am Casino reicht eine Haftbombe am Automaten. Verpasst man sie, gibt es trotzdem die nächsten Aufträge. Weitere Automaten stehen auf der Karte unter Überfälle > Abschleppbare Geldautomaten.'},
"Yasmani's Payday Loan Jobs":{s:[
  'Nach „Yasmani’s Jewelry Jobs“ und „Credit Check“ in Yasmanis Laden in Little Cuba den Tipp für 1.000 $ kaufen. Haftbomben hinten im Laden mitnehmen.',
  'Yasmani nennt zwei Läden (meist Payday Loan Southside und Rockridge, kann wechseln). Auf der Karte unter Überfälle > Payday Loans.',
  'In jedem Laden den Kassierer bedrohen und das Geld vom Tresen nehmen.',
  'Den Tresor hinten auch leeren: Hintertür mit der Snap Gun (kein Alarm) oder Zahlenschloss sprengen (Alarm). Kleine Tresoren gehen mit dem Schraubenzieher.',
  'Fahndung loswerden, dann den zweiten Laden genauso.',
  'Die markierten Scheine bei Yasmani verkaufen.'],
  t:'Ein Laden zählt nur, wenn Tresen und Tresor geplündert sind. Hellgrünes Symbol = fertig, dunkelgrün = es fehlt noch was. Etwa 12.000 $ pro Tresor.'},
'Steal the Gold Blammer':{s:[
  'Nach mindestens einem Payday-Loan-Job Yasmani in seinem Laden nach einem neuen Tipp fragen. Möglichst früh fragen, sonst kann er übersprungen werden.',
  'Die Goldkette ist in einem von vier Läden in Rockridge: Vice City Gun & Pawn (meistens), Dorado Pawn, Emilio’s Auto Center oder La Madre Cafeteria. Leise vorgehen.',
  'Dorado Pawn: durch die Garage hinten, Alarm aus, Kameraaufnahmen löschen, Tresor rechts.',
  'Emilio’s: Garage hinten, Tür „Nur für Personal“, Alarm aus, links: Aufnahmen vorne, Koffer rechts.',
  'La Madre: kein Alarm, nur ein Koffer neben der Kasse. Warten, bis die Kunden weg sind.',
  'Gun & Pawn: Snap Gun an der rechten Tür, die zwei bewaffneten Angestellten schnell mit Schalldämpfer ausschalten. Hinterzimmer: Aufnahmen links, Koffer auf dem Schreibtisch.',
  'Die Kette bei Yasmani für 15.000 $ verkaufen.'],
  t:'Der Laden kann bei jedem Durchgang und nach Neuladen wechseln. Kann man auslassen, man verliert keinen Fortschritt.'},
'Tail the Security Van':{s:[
  'Nach „That’s Where the Money Is…“ bei Yasmani 10.000 $ für den Tipp bezahlen. Erst kaufen, wenn man bereit ist, der Tipp läuft ab.',
  'Schutzweste, gute Waffe und am besten den Partner mitnehmen (zwei tragen mehr).',
  'Der Geldtransporter ist lila markiert und fährt feste Strecken durch Downtown und Ocean Beach.',
  'Mit ein paar Autos Abstand folgen, nie überholen. Meldung „Du hast den Geldtransporter alarmiert“: von vorn.',
  'Verkleidung an und dem Wachmann mit dem Geldkoffer in die Bank folgen. Die Tresortür ist nur offen, während er liefert. Die Tür mit Tastenfeld aufbrechen, die Wachen schießen sofort.',
  'Wagen, Schließfächer und Tresor plündern, bis die Tasche voll ist. Taschen dem Partner zuwerfen.',
  'Mit 4 Sternen abhauen (Motorrad in der Stadt, Schnellboot in Ocean Beach) und die Scheine bei Yasmani verkaufen.'],
  t:'Meist etwa 100.000 $, große Lombank-Filialen bis rund 205.000 $. Geht es schief, kann man den Transporter selbst ausrauben (nur ein paar Tausend $).'},
"Randy's Wish List":{s:[
  'Startet nach „Clonin’ Keys, Makin’ GS“, wenn der Zorrusso bei Randy ist. Man bekommt den Schlüssel-Kloner.',
  'Die Liste hat 19 Autos (laut GameStar), Reihenfolge egal. Fortschritt: Karte > Überfälle > Randy’s Wish List.',
  '✅ Tipp: Jedes Auto vor dem Abgeben reparieren. Die Tankstelle RON Gas in Balsero liegt kurz vor Randy. So gibt es den vollen Preis plus Zustandsbonus (bei uns 7.500 $).',
  'Manche Autos gibt es erst nach Randys Tipp (Suchgebiet auf der Karte): nach jeder Abgabe mit Randy reden. Die anderen stehen bei Autohäusern, Villen, Autotreffen oder fahren herum.',
  'Beispiel Pegassi Vitello: Villa im Süden von Waning Sands bei Dwindle Wood, übers Tor, Garage rechts, Leckerli für den Hund mitnehmen.',
  'Beispiel Pegassi Infernus ’96: 7. Stock im Polizei-Parkhaus im Südwesten von Crosstown, gelber Aufzug in der Südwestecke oder Treppenhaus mit Code 5270. ✅ Selbst geholt (11.12.), Bilder beim Eintrag „Randy: Pegassi ’96 Infernus“.',
  'Jedes Auto sofort in Randys Showroom in Balsero bringen.'],
  t:'Die meisten Autos haben einen Peilsender: direkt hinfahren. Schaden kostet Geld, guter Zustand gibt Bonus. Nördlich vom Showroom ist eine Tankstelle zum Reparieren. Nach ein paar Autos kommen Randys Folgeaufträge.'},
'Dale Mamba':{s:[
  'Nach etwa fünf Autos von der Liste meldet sich Randy. Nach Leaf Links (Golfinsel nordöstlich von Vice City) und Randy anrufen.',
  'Der Mamba GT steht vor der Villa im Süden der Insel, rechts in der Einfahrt.',
  'Der Kloner geht hier nicht: Der Schlüssel liegt in der roten Schale hinter dem Sofa im Wohnzimmer. Die bewaffneten Wachen leise ausschalten.',
  'Sofort einsteigen und zu Leonida Auto World fahren.'],
  t:'12.110 $ plus Zustandsbonus. Danach kann man Autos mit Peilsender registrieren und verkaufen.'},
'Mansion Thrax':{s:[
  'Wenn alle Autos der Liste abgegeben sind und „Dale Mamba“ fertig ist, ruft Randy etwa einen Tag später an.',
  'Mit Fähre, Boot oder Hubschrauber nach Dalton Island (keine Straße) und am Dalton Island Club Randy anrufen.',
  'Westseite des Clubs beim Bogen „SPA SPLENDIDO“: Der Truffade Thrax steht auf dem Parkplatz.',
  'Die Männer in schwarzen Anzügen in der Nähe leise ausschalten und einsteigen.',
  'Zur Fähre an der Nordseite der Insel. Bei Alarm nicht anhalten, nur durch.',
  'Polizei am Fähranleger abschütteln und den Thrax in die markierte Garage bringen.'],
  t:'Belohnung 31.510 $. Der Thrax ist das schnellste Auto im Spiel.'},
'Collect the Tempesta':{s:[
  'Nach „Delivery Day“ ruft Randy wegen einer Belohnung an.',
  'Zur markierten Garage in Balsero und den Pegassi Tempesta (Rauls Tempesta) nehmen.'],
  t:'Dazu gibt es die Garage Domestic Timbers mit einem Stellplatz. Registrieren kostet etwa 11.600 $, verkaufen bringt rund 27.150 $.'}
});
Object.assign(window.MISSION_DESC, {
'Puff Puff Pass':'Cecilia hat ein Problem im Lager der Paper Boys, und Lucia soll es lösen.',
"Yasmani's ATM Jobs":'Yasmani will, dass du mit einer Seilwinde Geldautomaten aus der Wand reißt.',
"Yasmani's Payday Loan Jobs":'Zwei Kredithai-Läden in Southside und Rockridge haben gerade viel mehr Bargeld als sonst.',
'Steal the Gold Blammer':'Yasmani will eine gestohlene Goldkette. Sie ist in einem Laden in Rockridge, aber er weiß nicht, in welchem.',
'Tail the Security Van':'Einem Geldtransporter zur Bank folgen, dem Wachmann zum Tresor hinterher und alles ausräumen.',
"Randy's Wish List":'Randy hat eine Liste der seltensten und teuersten Autos in Leonida, und du sollst jedes davon stehlen.',
'Dale Mamba':'Randy will einen Declasse Mamba GT vor einer Villa in Leaf Links, und dafür braucht man den echten Schlüssel.',
'Mansion Thrax':'Ein Spa-Gast auf Dalton Island fährt einen Truffade Thrax, das seltenste Auto, das Randy je wollte.',
'Collect the Tempesta':'Als Dank für die Exportliste hat Randy dir ein Geschenk in Balsero hinterlassen.'
});
Object.assign(window.MISSION_PLACES, {
"Yasmani's ATM Jobs":[['towable-atm-040','Casino (Balsero)'],['towable-atm-076','Megamart (Salton)'],['towable-atm-027','Xero Gas (Crosstown)'],['yasmani','Verkauf: Yasmanis Laden']],
"Yasmani's Payday Loan Jobs":[['yasmani','Tipp: Yasmanis Laden']],
'Steal the Gold Blammer':[['yasmani','Tipp und Verkauf: Yasmani']],
'Tail the Security Van':[['yasmani','Tipp und Verkauf: Yasmani']],
'Dale Mamba':[['under-the-bridge-leonida-auto-world','Ziel: Leonida Auto World']]
});
/* Runde 5: Capri Cops, Tyrone, Dunk, Dodos, Russo */
Object.assign(window.MISSION_STEPS, {
'Capri Cops':{s:[
  'Geheime Mission ohne Markierung. Treffpunkt: der Pavillon am Beacon Circle mitten in Capri, beim goldbemalten Straßenkünstler.',
  'Auslösen: Hält dich ein Polizist an, im Gespräch bleiben, bis du verhaftet wirst, und dich nicht wehren. Oder: mit dem Goldkünstler reden, bei ihm bleiben, mit den Polizisten reden, dann in Capri 1–2 Sterne holen und dich ergeben.',
  'Im Käfig aufwachen. Warten, bis ein Polizist den Goldkünstler rausbringt, dann so lange gegen die Käfigtür schlagen, bis sie aufgeht.',
  'Durch die Tür des Polizisten und außer Sicht. Den Polizisten am Garagentor von hinten überwältigen und die Käfigschlüssel nehmen. Leiche verstecken.',
  'Hinter dem Garagentor im offenen Kofferraum des Streifenwagens die Ausrüstung zurückholen und die Schrotflinte CPD Moreland 850 aufheben!',
  'Die Polizisten an Grill und Garage einzeln ausschalten. Den Rekruten am Ende gehen lassen oder nicht.',
  'Die zwei übrigen Käfige öffnen (Schlüssel oder Schloss anschießen) und mit Auto oder Boot vom Steg verschwinden.'],
  t:'Die Schrotflinte gibt es nur im Kofferraum, nicht als Belohnung. Den Goldkünstler kann man nicht retten.'},
'Take Out Kitty Litter':{s:[
  'Questreihe von Tyrone: „Hier, Katzi, Katzi!“ → Katzenstreu-Labore → „Dreh dich darum“. Das erste Labor heißt im Spiel „Zerstöre das Drogenlabor“, danach kommen die weiteren Labore als eigene kleine Aufträge. Alle 20 Labore stehen unten als 📍-Knöpfe und auf der Karte unter „Katzenstreu-Labore“.',
  'Startet direkt nach „Here, Kitty Kitty“. Jedes Labor ist ein lila Suchgebiet: das Gebäude mit rosa Rauch suchen, rein und die Anlage zerstören. So erkennst du es: dicke gelbe Schläuche, die außen nach oben führen, rosa Rauch über dem Dach, rosa Flecken und Dosen am Boden, oft eine aufgemalte Katze an der Wand.',
  'Erstes Labor: Wohnwagen im südlichen Mittelblock mit rosa Rauch, gelben Schläuchen und zwei Wachen.',
  'Balsero (3): Garage im Norden mit drei Bewaffneten, Garage im Hauptgebäude hinter Tastenfeld (Code 1999, steht auf einer Werbetafel), zweiter Wohnwagen von Süden mit „Spin On This“-Lieferwagen.',
  'Central Rockridge: Garage in der Mitte, Zugang über die Gasse im Westen. Crosstown (3): Wohnung im 1. Stock auf der Nordseite, Garage hinter Cross My Heart Tattoos, Garage an der Ostseite.',
  '✅ Selbst getestet (11.12.) „Labor in Crosstown“ (Garage Mitte-Crosstown): In das Tattoostudio gehen und hinten die verschlossene Tür knacken. Im Hof steht eine Wache. Das Labor ist die Garage mit der aufgemalten Katze an der Wand und rosa Rauch auf dem Dach: Rolltor öffnen, drinnen liegen 145 $ Bargeld. Auf die Glasgeräte im Regal schießen, dann brennt es: sofort raus! Bargeld vorher einsammeln. Danach 2.000 $ über BuckMe. ✅ Selbst getestet (12.12.), in dieser Reihenfolge: 1) „Labor in Crosstown“ zum zweiten Mal, diesmal die Wohnung (New Avalon Apts an der NE 3rd Ave): Bewohner im Hof fragen, an den Türen klopfen und die Wohnungen durchsuchen. Das Labor ist eine Wohnung im Obergeschoss, die Geräte brennen sofort. Danach 2.000 $ über BuckMe. 2) „Labor in Vice City“ (Garage Vice City): In der Gasse die Frau bei den Reifen fragen, über die Leiter aufs Dach und hinten runter. Das Labor ist die gelbe Rolltor-Garage mit der aufgemalten Katze. Drinnen liegt eine Tankstellenrechnung von 24/7, die führt zum nächsten Labor. 3) „Labor in Salton“ (Garage Salton): An den Gleisen suchen, mit dem Fokusmodus den Arbeiter unter dem Zelt finden und nach „Katzenstreu“ fragen. Die Wachen am Lieferwagen ausschalten, das Labor ist die Garage dahinter.',
  'Weitere Labore in Decor District, Little Cuba, Salton, Tequesta und Vice-Dale. Neue Orte gibt es bei Tyrone und Dook, man kann die Gebiete aber auch selbst absuchen.',
  '✅ Selbst getestet (16.12.) mit Jason und Lucia: 1) Wohnwagen in La Perle: Wachen davor ausschalten, rein und in der Küche auf die Geräte schießen. 2) „Labor im Zentrum von Rockridge“: im Hof hinter der Cornerback Sports Bar and Grill, Garage mit Rolltor und aufgemalter Katze. Drinnen liegen Adrenalin und das Sturmgewehr Kozlov Hind. Tyrone zahlt je 2.000 $ über BuckMe.'],
  t:'2.000–2.500 $ pro Labor über BuckMe. Gastanks oder Benzinkanister anschießen oder einen Molotow durch die Tür werfen. ✅ Selbst getestet (06.12.) mit Jason: Labor 1 ist der Wohnwagen Ost-La Perle („Zerstöre das Drogenlabor“). Danach ruft Dook an („is’ nur ein Spot, die haben garantiert noch mehr“, er hat etwas von einer Wäscherei namens Spin On This gehört). Dann werden Labor 2 (Garage Süd-Balsero) und Labor 3 (Wohnung Salton) angezeigt. Danach kommen weitere Suchgebiete auf die Karte, zum Beispiel „Labor in Crosstown“ (11.12. erledigt). Vor den 📍-Knöpfen kannst du jedes Labor abhaken. Unterwegs bei Labor 2 in Balsero kam der Anwalt im Müllcontainer (Easter Eggs).'},
'Spin On This':{s:[
  'Genug Labore zerstören. Start im Diner außerhalb von Grayson in Lummox County. Vorher Schutzweste und Gewehr ausrüsten, man sitzt danach gleich im Auto.',
  'Zum Motel östlich vom Diner.',
  'Links die Treppe runter zur grünen Tür, die Wache leise ausschalten. Drinnen die große Holzfalltür ansehen.',
  'Durch die Küche zur Rezeption und beim Angestellten den Schlüssel nehmen.',
  'Falltür öffnen, die Treppe runterkämpfen, auch die Schützen hinten oben ausschalten.',
  'Sprengstoff auf die zwei Behälter oben, die zweite Welle an der Tür abwehren.',
  'Mit Tyrone ins Rohr, bis zum Ende rennen (nicht schießen). Draußen Rocky verfolgen und ausschalten (Kopfschuss), dann zu Tyrone.'],
  t:'Belohnung 10.000 $ und Trophäe „Spin On This!“.'},
"Dunk's Robbery Tips":{s:[
  'Dunks Tipps stehen auf der Karte. Mit der Maus drüberfahren zeigt seinen Hinweis. In der Nähe hilft der Fokus.',
  '1. Wohnwagenpark Scattered Pines in Port Gellhorn, südlich von Wild Hog Point: die Wohnwagen nach Crystal durchsuchen.',
  '2. Wohnwagenpark Lost Vista in Kelly County: Pillenversteck in einem der Wohnwagen.',
  'Bei Dunks Wohnwagen verkaufen (die ersten beiden brachten etwa 2.160 $).',
  '3. Tankstelle 247 in Kelly County an der Grenze zu Leonard County: Crystal suchen und auch bei Dunk verkaufen.',
  '4. Starlet Motel in Port Gellhorn (Kapitel 3, jetzt verlassen): Vor den Zimmern sind ein paar Leute, die sich wehren. Die blaue Tür von Zimmer 08 aufbrechen, drinnen wartet noch jemand. Crystal an der Küchenzeile einsammeln und das Gebiet verlassen.'],
  t:'✅ Starlet Motel selbst getestet (31.12.) mit eigener Bilderserie: Crystal im Wert von 3.320 $. Dunk zahlt schlecht. Schmuck und markierte Scheine lieber bei besseren Hehlern verkaufen.'},
'Bring Out the Chimp':{s:[
  'Die Demonstranten unter dem gelben Zelt am südlichen Autobahnrand beim VCIA finden und mit Noah (Megafon) reden.',
  'Auf Noahs SMS warten, zum pinken Dodo-Punkt südlich davon: Boot unter einer Brücke. Nachts fahren sie dich zum Labor.',
  'Noah durch die Käfige folgen, Wachen von hinten würgen. Die sieben Käfige mit pinken Pfeilen fotografieren.',
  'Am verschlossenen Tor die Wache ausschalten und die Schimpansen (pinke Punkte) fotografieren.',
  'Hinter dem großen SCOOP-Laster die zwei Wachen verprügeln. Mit dem Gabelstapler langsam und gerade unter den Käfig fahren und anheben.',
  'Noah zurück zum Steg folgen.'],
  t:'Kann vor oder nach „Sisters of the Sea“ gespielt werden.'},
'Sisters of the Sea':{s:[
  'Täglich auf die Karte schauen: Ein lila Fragezeichen „Protest“ erscheint. Zum Vice City Oceanarium auf Catalan Key nördlich von Key Lento und mit Rosebud (grüne Haare) reden.',
  'Ein paar Spieltage später schreibt Rosebud: Parkplatz südlich vom Oceanarium, sie sitzt im Planschbecken hinter dem bunten Lieferwagen.',
  'Nachts über den Zaun folgen, geduckt durchs Gras, die Leitern hoch zum Seekuh-Becken.',
  'Ins Becken tauchen und mit dem Fokus den weißen Kristall am Boden holen. Man darf ihn behalten.',
  'Am Delfinbecken vorbei, an den Automaten den Wachmann würgen. Draußen einen Arbeiter am Orca-Laster bedrohen.',
  'Den Laster vorsichtig zur Küste nordöstlich von Key Lento fahren.',
  'Polizei mit Hubschrauber abschütteln, am besten mit einem anderen Auto.'],
  t:'Wer ein „professionelles“ Verbrecherprofil will, schlägt die Wachen nur bewusstlos (Nahkampf oder Taser). Keine Belohnung.'},
'Twin Flames':{s:[
  'Nach „Sisters of the Sea“ und „Bring Out the Chimp“ schreibt Tyler. Pinker Dodo an der Tankstelle in Watson Bay.',
  'Den Laster mit den Klohäuschen zur Fracking-Anlage fahren und am Tor sagen, dass du die Toiletten lieferst.',
  'Feueralarm: Mit Blick nach Osten die kleine weiße Treppe hoch, über den Steg, am Ende runter, an den vier Ventilen links vorbei, links, an der hohen Treppe mit gelbem Geländer vorbei. Der Alarm hängt am roten Gebäude rechts neben der weißen Tür.',
  'Am „Weihnachtsbaum“: zuerst dem schwarzen Rohr mit rotem Streifen bis zu seinem Ventil folgen und drehen, dann dem unteren rosa Rohr zu den vier Ventilen und das zweite von links drehen.',
  'Grüne Treppe, gelbe Treppe, Leiter rechts, nach links zur pinken Markierung und den Bohrer zurückziehen.',
  'Entscheiden und dann zur Markierung rennen.'],
  c:'Steve helfen und zu Tyler tragen: Steve überlebt, Tyler nicht. Tyler folgen: Steve überlebt nicht.'},
'Dodo Rise':{s:[
  'Nach „Twin Flames“ schreibt eine unbekannte Nummer. Als Lucia zum Zoo Emerald Springs in Keeley County östlich von Port Gellhorn und mit dem Wachmann rechts vom Willkommensschild reden.',
  'Den grünen Sprunk-Pfeilen am Boden folgen (Fokus): am Pflanzkübel rechts, an der ersten Gabelung links, rechts bleiben, geradeaus, langer überdachter Weg, unter dem Sprunk-Bogen durch, über die Holzbrücke, rechts. Das Ei ist im kleinen Glashaus links vom Gebäude mit blauem Dach.',
  'Alarm gibt es immer: Wachen und den Wissenschaftler ausschalten, Ei nehmen, Hintertür rechts vom Computer aufbrechen, mit dem Propellerboot zu Jeffs grünem Wohnmobil.',
  'Am Obststand will der Dodo kein Obst, sondern Sprunk: am grünen Automaten links vom Stand ziehen.',
  'Den Dieb mit einem Dirtbike verfolgen (Fokus), abseits der Straße vom Motorrad schießen und die Tasche nehmen.',
  'In Capri durch die Tür in der Gasse in die PetPep-Klinik. Den Tierarzt abwehren, die Männer in Anzügen ausschalten und die schwarzen SUVs abhängen.',
  'Am Wachturm mit Jason die Hälfte der Männer ausschalten, dann die Wendeltreppe hoch zu Yvonne.'],
  t:'Nur Lucia. Einige Zeit später schickt Yvonne 5.000 $.'},
"President Russo's Bunkers":{s:[
  'Geheime Reihe ohne Markierung: Am Denkmal „Friends of Freedom“ im Osten von Downtown Vice City mit dem betrunkenen José Bermudez an der Mauer reden und fragen, was wirklich passiert ist.',
  'Zu Josés Wohnung im lachsfarbenen Haus mit kubanischen Flaggen in der NW 4th Avenue, Little Cuba. Alles ansehen: Russo wurde am 3. Januar 1917 geboren.',
  'Nach Sharktooth Island nördlich von Waning Sands, beim unbeschrifteten Gebäude 010317 eingeben. Rechts den Strom einschalten, zum Konferenzraum.',
  'Auf Russos Stuhl setzen, Schublade öffnen, den roten Hörer nehmen, im Nebenraum am Funkgerät die Aufnahme anhören (5-2-9-7, „Protokoll 2“). Den Ordner in der Schublade lesen: Protokoll 2 ist 2341.',
  'Tresor mit 2975 öffnen: Russos Pistole von 1922 und ein Foto mit „OBSESS“.',
  'Im Wald von Big Pine (zwischen Big Pine und Tola Bay, südlich vom Ammu-Nation am Autobahnkreuz) die Bodenluke mit Tastenfeld am Baum suchen, besser tagsüber: Code 085355.',
  'Leiter runter, links den Strom einschalten, im Büro hinten rechts die Akte lesen und den Kassettenrekorder abspielen, dann im Kontrollraum den Knopf für die Fahrzeughalle drücken.',
  'Den Ridgway-Panzer und das Sturmgewehr Cold War 556 (an der Holzkiste hinten) mitnehmen.',
  'Es geht weiter, der Panzer ist noch nicht das Ende: zurück in den Kontrollraum und den zweiten Knopf drücken. Dann öffnet sich vorne am Bunkereingang eine Tür. Dahinter beginnt „Projekt Rumba (Gehirnwäsche)“, und am Ende musst du Präsident Russo töten. Alle Schritte stehen bei dieser Mission.'],
  t:'Der Panzer passt in keine Garage, steht aber immer wieder im Bunker. Danach geht es mit „Project Rumba“ weiter.'},
'Project Rumba':{s:[
  'Im Bunker von Big Pine die neue Aufnahme im Büro abspielen und den zweiten Knopf im Kontrollraum drücken. Am Flur beim Eingang links die offene Tür mit dem Hypnose-Bildschirm und auf den Stuhl setzen.',
  'Tipp: Geht die Tür nach dem Knopf nicht auf, einmal schlafen und wieder hingehen.',
  'Die Uhr an der Rezeption wechselt zwischen Vergangenheit (sauber) und Gegenwart (zerstört).',
  'Schleife 1: Den Ausgangsschildern zurück in den Startraum folgen, das rote Telefon abnehmen, dann durch die andere Tür an der Rezeption.',
  'Schleife 2: In der Gegenwart merken, welche Betten stehen. Durchs kaputte Bürofenster, rotes Telefon. In der Vergangenheit sind es die Betten 06, 07 und 09: 090607 am Tastenfeld rechts der Rezeption.',
  'Schleife 3: Rotes Telefon am Computer, Anmeldung mit Passwort „President Russo 0612“. Zuerst „Open Your Eyes“, dann „Find the Source“. Noch nicht „Break the Cycle“!',
  'Schleife 4: Im Labor ans rote Telefon, mit der Uhr in die Gegenwart, das Foto an der Wand mit Zielen heranzoomen, bis es rot wird, dann die Pistole nehmen.',
  'Schleife 5: In die Vergangenheit, im Kontrollraum „Break the Cycle“, durch die roten Türen und Russo mit einem einzigen tödlichen Schuss (Kopf oder Herz) erwischen.',
  'Nach dem Schuss wachst du wieder auf dem Stuhl auf. Neben dem Fernseher liegt die Pistole Brainwasher 1922: mitnehmen! (Quelle: PC Games, 26.11.)',
  'Schluss nicht vergessen: Im Raum mit dem Tonbandgerät liegt jetzt eine Akte. Mitnehmen, zu Josés Wohnung in Little Cuba fahren und neben den schlafenden José legen. Erst dann ist die Reihe fertig. (Quelle: PC Games, 26.11.)'],
  t:'Belohnung: dauerhaft mehr Fokus, das Tattoo „Brainwash“ für beide Figuren und die Pistole Brainwasher 1922.'}
});
Object.assign(window.MISSION_DESC, {
'Capri Cops':'Die Polizei in Capri hat ihre eigene Art, mit Unruhestiftern umzugehen.',
'Take Out Kitty Litter':'Tyrone will alle Kitty-Litter-Labore in Vice City dichtmachen.',
'Spin On This':'Tyrone will die Hauptproduktion der synthetischen Drogen endgültig stoppen.',
"Dunk's Robbery Tips":'Dunk kennt ein paar Drogenverstecke in Kelly County und kauft alles, was du findest.',
'Bring Out the Chimp':'Dodos Rising will Beweise aus einem Affenlabor beim VCIA, vor allem von einem bestimmten Schimpansen.',
'Sisters of the Sea':'Rosebud von Dodos Rising will einen Orca aus dem Vice City Oceanarium befreien.',
'Twin Flames':'Tyler und Steve von Dodos Rising wollen eine Fracking-Anlage in Watson Bay lahmlegen.',
'Dodo Rise':'Lucias eigener Auftrag für Dodos Rising: ein ganz besonderes Ei aus einem Zoo stehlen.',
"President Russo's Bunkers":'Ein alter Mann an einem Denkmal in Vice City schwört, die Geschichte vom Mord an Präsident Russo sei gelogen.',
'Project Rumba':'Die Akten im Bunker deuten auf ein geheimes Programm von früher. Es gibt nur einen Weg herauszufinden, was es getan hat.'
});
Object.assign(window.MISSION_PLACES, {
'Capri Cops':[['capri-cops-kidnap-you','Start: Beacon Circle in Capri']],
"Dunk's Robbery Tips":[['dunk','Verkauf: Dunks Wohnwagen']]
});
/* Runde 6: Kenton, Papa Audacity */
Object.assign(window.MISSION_STEPS, {
'Maritime Dispute':{s:[
  'Voraussetzung: „Island Dreams“, mindestens drei von Kentons Tauchplätzen und die kurze Szene „Check in with Kenton“ im Laden. In Kapitel 3 ruft Kenton Jason an.',
  'Im Laden in Key Lento wartet Todd statt Kenton. Mit Kentons Boot zur Gambit Bay, Todd übernimmt, Jason hält mit dem Fernglas Ausschau.',
  'Am Schiff die Leiter hoch, nach der Szene zur Plattform runter, Tauchausrüstung anziehen und springen.',
  'Senkrecht runter, dann südlich der Markierung ins Unterwassertal. Mit dem Metalldetektor der Spur aus Flugzeugteilen folgen, bis das Tal rechts abbiegt: Das Flugzeug liegt hinter einem Felsen.',
  'An jeder markierten Kiste einen Hebeballon befestigen. Dann schnell die Taste drücken und die Harpune nehmen.',
  'Die zwei Taucher mit der Harpune erledigen und durch die Öffnung im Rumpf ins Schiff. Das Sturmgewehr links vor der Treppe nehmen.',
  'Am Deckrand entlang zum Frachtraum D am anderen Ende: an der Wand mit dem großen „D“ links, Tür neben dem Container.',
  'Die Gangster ausschalten, Kenton zum Ausgang folgen und die Schwimmtaste halten.'],
  t:'Nur Jason. Trophäe „This Was No Boat Accident“. Kenton markiert danach die letzten zwei Tauchplätze, sein Laden bleibt offen. Auf den Sauerstoff achten.'},
'The Unknown Stuntman':{s:[
  'Das Plakat der Stuntshow in der Lobby der Bayside-Wohnung lesen.',
  'Zum Park am Südende von Ocean Beach und mit dem Stuntman im weißen Anzug reden.',
  'Am anderen Ende der Strecke den Gaskanister an der Seite der Rampe reparieren.',
  'Zurück zum Anfang der Rampe und vorne am Motorrad die Lunte anzünden.',
  'Mit dem AudaCity-Ingenieur reden und deine Daten angeben.'],
  t:'⚠️ Alle sechs Papa-Audacity-Missionen mit derselben Figur spielen, man kann sie nicht zwischen Jason und Lucia aufteilen. Zählt für die Strangers-Trophäe.'},
'Trial by Tire':{s:[
  'Ein paar Spieltage später meldet sich die Crew. Im Parkhaus in La Perle mit dem Ingenieur reden (gleiche Figur wie vorher).',
  'Auf dem Dirtbike den Parcours im Untergeschoss fahren, den rosa Kistenstapeln ausweichen.',
  'Oben auf dem Dach in gut einer Minute einen x50-Multiplikator holen: zuerst die großen Sprünge in der Mitte, jeder gibt anfangs x10.',
  'Mit Vollgas über die große Rampe in der Dachecke ins Wasser springen.',
  'Zur Mauer beim Ingenieur zurückschwimmen.'],
  t:'Zählt für die Strangers-Trophäe.'},
'Quit Your Job, Sell Your House':{s:[
  'Diesmal braucht Papa Jason und Lucia. Falls getrennt, erst im freien Spiel treffen. Zu den Peacock Bay Condominiums, Aufzug aufs Dach.',
  'Am Hubschrauberlandeplatz in den Hubschrauber, während der Pilot abgelenkt ist, und warten, bis beide drin sind.',
  'Richtung Catalan Key fliegen. Der Absprungpunkt ist hoch oben: notfalls höher steigen.',
  'Springen und erst auf Papas Ruf den Fallschirm öffnen, ihm ins Stadion folgen.',
  'Papa aus dem Stadion folgen und unter das lila Vordach springen, um zu filmen.',
  'Ihn zum AudaCity Sandking tragen und zum markierten Krankenhaus fahren. Über die Brücke springen, um die Polizei abzuhängen.'],
  t:'Kein Geld, aber der Sandking mit eigener Lackierung gehört dir (Verkauf über 10.000 $). Beim Fallschirm Taste halten gibt eine Rauchspur.'},
'AudaCity Stunts':{s:[
  'Das Team schickt fünf Stunt-Punkte, danach kommen noch zwei. Bei den ersten fünf das bereitstehende AudaCity-Dirtbike und genau den markierten Stunt nehmen.',
  '1. Statue auf Dalton Island (nur mit Fähre, Boot oder Hubschrauber): die Rückseite der goldenen Statue hoch als Rampe.',
  '2. Leonida Power and Light: nördlich über die Schotterrampe über den Fluss. Bei Verkehr neu starten.',
  '3. Parkhaus Ocean Beach: Aufzug hinter der Einfahrt aufs Dach, Rampe im Süden, mitten in der Gasse landen.',
  '4. St. Vitus Medical Center: Aufzug an der Straße aufs Parkhausdach, Rampe in der Nordostecke, Richtung Norden.',
  '5. Mastodon-Sandmühle: schnell aufs Rad, Rampe im Nordosten durch das Loch im Schild auf die Autobahn.',
  '6. Downtown: markierter Raum, Aufzug aufs Dach, mit Fallschirm von der Rampe, durch die Ringe zum Kreis bei der Menge.',
  '7. VCIA: Westseite des Flughafens, über die Boote ohne Tempo zu verlieren und über das VICE-CITY-Schild.'],
  t:'Diese sieben zählen nicht zu den 250 Stunts für „Cunning Stunts“.'},
'Catching a Whale':{s:[
  'Nach allen sieben Stunts ruft Papa zum Sundown Airfield in Waning Sands.',
  'Mit Papa ins Flugzeug und die Markierungen nacheinander abfliegen, jeweils warten, bis das Ziel umspringt: Golfplatz Leaf Links in weiten Kurven, Hafen (ein paar Tricks), Schleife um Tequesta Retreat, beim Gericht in Vice City bleiben, um das Kreuzfahrtschiff.',
  'Am Südende von Ocean Beach starten und an der Küste nach Norden fliegen (andersrum zählt nicht), ruhig halten, auf Ansage steigen.',
  'Auf Kommando abspringen, Fallschirm öffnen und zur Jacht steuern.'],
  t:'Kein Geld. Etwa einen Tag später kommt die Einladung zur Launch-Party.'},
'The Audacity':{s:[
  'Vorher manuell speichern! Zu den Neo Paloma Apartments in Tequesta, die Ingenieure bei den Aufzügen hinten in der Lobby suchen.',
  'Mit dem Ingenieur im Aufzug hoch. Verkaufen geht schon, der Kurs steigt aber noch: Präsentation ansehen, hinter die Bühne zu Papa.',
  'Nach dem Hubschrauberflug Papa die Treppe zur Rampe hoch folgen. Jetzt verkaufen: warten, bis der Kurs etwa 5,05 $ hat, und alle 5.000 DCTY verkaufen.',
  'Aufs Motorrad, L3 halten zum Beschleunigen und genau auf den Pool auf dem Hoteldach zielen.',
  'Durch die Schützen zum Gebäude gegenüber vom Pool, Aufzug nach unten.',
  'Wegfahren, bis die Sterne weg sind, dann Papa Audacity anrufen.'],
  t:'⚠️ Unbedingt vor dem Sprung verkaufen, danach sind die Coins nichts mehr wert. Rund 25.250 $. Rechtzeitiger Verkauf bringt später auch ein Lob vom Partner.'}
});
Object.assign(window.MISSION_DESC, {
'Maritime Dispute':'Kenton weiß mehr über die Medaillons und will, dass Jason in seinem Laden in Key Lento vorbeikommt.',
'The Unknown Stuntman':'Ein waghalsiger Stuntman macht in Ocean Beach Werbung und kann Hilfe brauchen.',
'Trial by Tire':'Die AudaCity-Crew will erst sehen, was du auf dem Dirtbike kannst.',
'Quit Your Job, Sell Your House':'Für den nächsten Stunt braucht Papa Audacity zwei Paar Hände, diesmal Jason und Lucia.',
'AudaCity Stunts':'Sieben Stunts in ganz Vice City sollen die Vorfreude auf AudaCity anheizen.',
'Catching a Whale':'Papa Audacity plant etwas Großes und braucht einen Piloten.',
'The Audacity':'Die Launch-Party für AudaCity und DacityCoin in den Neo Paloma Apartments, und du stehst auf der Gästeliste.'
});
Object.assign(window.MISSION_PLACES, {
'The Unknown Stuntman':[['lucia-s-safehouse','Plakat: Lobby der Bayside-Wohnung']],
'Catching a Whale':[['sundown-private-airfield','Start: Sundown Airfield']]
});
/* Runde 7: Pilot Pete, Cal, Waffe, Thrillbillies */
Object.assign(window.MISSION_STEPS, {
'The Last Mile: Passing the Torch':{s:[
  'Früh in Kapitel 4, kurz nach „Pool Day“, ruft Pete an. Zum Sundown-Flugplatz in Leonard County.',
  'Durch die rote Tür in den hinteren Raum des Hangars: Petes Sturmgewehr KZ-59 vom Tisch nehmen und den Tresor mit 3718 öffnen.',
  'Ins Flugzeug im Hangar steigen.',
  'Über den drei markierten Punkten je ein Paket abwerfen.',
  'Auf dem markierten Flugplatz südlich von Port Gellhorn landen, zum Hangar rollen und aussteigen.'],
  t:'Nur Jason. 12.000 $ über BuckMe, danach Lieferflüge für je 20.000 $.'},
'The Last Mile: Backseat Pilot':{s:[
  'Etwa einen halben Spieltag später schreibt Pete. Das Wasserflugzeug steht im Hangar am Wild Hog Airfield westlich von Port Gellhorn (die Uhr springt auf 21:40).',
  'Ab jetzt zwei Spielstunden für sieben Lieferungen. Nach dem Start das Fahrwerk einfahren und tief fliegen.',
  'Langsam neben dem Boot des Lieferanten auf dem Wasser landen und laden.',
  'Über den sieben rosa Käufer-Punkten je ein Paket abwerfen. Gute Route: mit dem Käufer direkt nördlich vom Lieferanten anfangen, dann gegen den Uhrzeigersinn.',
  'Fahrwerk wieder raus, landen und das Flugzeug in denselben Hangar stellen.'],
  t:'Nur Jason. 20.000 $, wenn alles pünktlich ist. Rote Kreise (Küstenwache) meiden, sonst gibt es Sterne. Steht das Flugzeug nicht im Hangar, zieht Pete Geld ab.'},
"Pete's Deliveries: Southpoint Airfield":{s:[
  'Das Flugzeug steht vor dem Hangar bei Pete in Grassrivers. Etwa zwei Spielstunden Zeit, alle sieben Pakete vor 20:00 Uhr.',
  'Beim Lieferanten in Mariana County auf dem Feld landen: Es gibt eine Schießerei. Nicht kämpfen, nur schnell die Tasche nehmen und wieder starten.',
  'Polizei: tief und aus ihrer Reichweite nach Südosten Richtung Mariana County fliegen.',
  'Mit dem nächstgelegenen Käufer anfangen und im Kreis alle sieben abwerfen.',
  'Das Flugzeug vor dem Start-Hangar abstellen.'],
  t:'Nur Jason, 20.000 $. Mit „Avery Allen & Co.“ in beliebiger Reihenfolge.'},
"Pete's Deliveries: Avery Allen & Co.":{s:[
  'Das Wasserflugzeug steht vor dem Hangar von Avery Allen & Co. Weniger als zwei Spielstunden, alle sieben Pakete vor 14:00 Uhr.',
  'Beim Lieferanten auf dem Wasser landen, er wirft dir die Pakete zu.',
  'Eine runde Strecke um die Küstenwachen-Kreise planen, ohne viele enge Kurven, und alle sieben abwerfen.',
  'Das Flugzeug zurück zum Start-Hangar.'],
  t:'Nur Jason, 20.000 $.'},
'Deliver Packages':{s:[
  'Nach beiden „Pete’s Deliveries“ ein paar Spieltage warten. Das Flugzeug steht vor dem Hangar am Sundown-Flugplatz.',
  'Früh abbremsen und auf dem Feld beim Bauernhof des Lieferanten landen.',
  'Mit dem Abwurfpunkt direkt nördlich oder südlich der Farm anfangen und dann im Kreis durch Leonard County. Alle sieben vor 8:00 Uhr.',
  'Nach der vierten Lieferung gibt es Sterne: aus der Reichweite fliegen, tief bleiben, weitermachen.',
  'Das Flugzeug zurück zum Start-Hangar.'],
  t:'Nur Jason, 20.000 $. Ende von Petes Reihe, zählt für die Strangers-Trophäe.'},
'Catch a Bigger Fish':{s:[
  'Nach „Feng Shui“ fordert Cal Jason heraus: ein Ampel-Papageifisch über 2 Pfund an der markierten Stelle in der Gambit Bay.',
  'Ein Boot holen: in Kapitel 1 das Boot an Jasons Haus, sonst ein Fischerboot an den Docks beim Rusty Anchor.',
  'Zur Stelle fahren, im Fahrzeugmenü „Ankern“ wählen.',
  'Die Angel unten rechts im Waffenrad nehmen (Köder „Kleines Salzwasser“ reicht) und angeln, bis ein Papageifisch über 2 Pfund dran ist.',
  'Den Fang an Cal schicken.'],
  t:'Nur Jason. Bleibt auch nach Kapitel 1 offen. Nötig für 100 %.'},
'Pick Up A Gun':{s:[
  'Nach „Girls’ Trip“ zum Ammu-Nation (Gellhorn Outfitters) in Port Gellhorn.',
  'Eine Waffe kaufen oder kostenlos eine alte aus dem grünen Waffenschrank holen.'],
  t:'Die günstigste neue Waffe ist die Scorpio Nipper .38 für 495 $, aus dem Schrank kostet es nichts. Nötig für 100 %.'},
'Thrillbillies':{s:[
  'In der Kaffeepause erzählt Wyman vor dem Motel vom Thrillbilly Mud Club.',
  'Am Eingang im Fanshop Kleidung für Jason und Lucia kaufen.',
  'Bei Roostere’s Rentals ein Motorrad mieten: Sanchez ist teurer, aber schneller.',
  'Gegen 13 Fahrer antreten. Nicht Letzter werden reicht, Autos nicht rammen.'],
  t:'1. Platz 2.500 $, 3. Platz etwa 625 $. Danach meldet sich Billy mit „Twist Wrist, Smash, Grab“.'}
});
Object.assign(window.MISSION_DESC, {
'The Last Mile: Passing the Torch':'Pilot Pete braucht jemanden, der sein Flugzeug fliegt und die Abwürfe macht.',
'The Last Mile: Backseat Pilot':'Eine neue Runde Abwürfe vom Wild Hog Airfield aus, mit Zeitlimit.',
"Pete's Deliveries: Southpoint Airfield":'Noch eine Reihe Abwürfe für Pete, diesmal mit Start in Mariana County.',
"Pete's Deliveries: Avery Allen & Co.":'Pete hat neue Abwürfe, die in Kelly County beginnen.',
'Deliver Packages':'Petes letzter Lieferflug startet in Leonard County.',
'Catch a Bigger Fish':'Cal wettet, dass Jason keinen Ampel-Papageifisch über 2 Pfund fängt.',
'Thrillbillies':'Im Thrillbilly Mud Club gibt es Preisgeld für alle, die sich schmutzig machen.'
});
Object.assign(window.MISSION_PLACES, {
'The Last Mile: Backseat Pilot':[['airfield-port-gellhorn','Start: Wild Hog Airfield']],
"Pete's Deliveries: Southpoint Airfield":[['ltf-airfield','Southpoint Airfield']],
'Deliver Packages':[['sundown-private-airfield','Start: Sundown-Flugplatz']],
'Catch a Bigger Fish':[['the-rusty-anchor','Boote am Rusty Anchor']],
'Pick Up A Gun':[['gellhorn-outfitters','Gellhorn Outfitters']]
});
/* Runde 8: Billy 2, die vier Jobs nach der Kaffeepause, Auto, Yago-Rennen */
Object.assign(window.MISSION_STEPS, {
'Twist Wrist, Smash, Grab':{s:[
  'Ein paar Spielstunden nach „Thrillbillies“ schreibt Billy. In Port Gellhorn auf die Bank an der Markierung setzen: Billy bringt ein Highwayman-Sanchez-Dirtbike.',
  'Billy folgen, dann den Geldtransporter mit der Crew verfolgen, bis er gegen einen Baum fährt. Schießen muss man nicht, nur oben bleiben.',
  'Hinten am Laster Sprengstoff anbringen und zünden. Den Wachmann betäuben oder gehen lassen und die Tasche hinter dem Laster nehmen.',
  'Wieder aufs Motorrad und Billy den Berg hoch zur Crew folgen.'],
  t:'Belohnung 2.000 $. Den Highwayman Sanchez danach in die Garage stellen und bei Moses registrieren, er ist super fürs Gelände. Nötig für 100 %.'},
'Hit Avery Pawn':{s:[
  'Einer der vier Jobs nach „Kaffeepause“. Zum Pfandhaus in Port Gellhorn, Waffe ziehen und das Personal bedrohen.',
  'Die Vitrinen einschlagen und den Schmuck nehmen. Bedrohte Angestellte nennen oft den Tresorcode hinten (bei GTAbase 6943, kann zufällig sein).',
  'Beim ersten aufgebrochenen Koffer oder einer Tür kommen zwei Sterne: abhauen, Motorrad oder Gelände hilft.',
  'Die Tasche bei Dunks Wohnwagen verkaufen (für den Abschluss nicht nötig).'],
  t:'Nötig für 100 %.'},
'Hit Kingpin Bowling':{s:[
  'Einer der vier Jobs nach „Kaffeepause“. Das Gelände ist voller Kolts: den Partner dazuholen (Steuerkreuz rechts halten).',
  'Fünf Zombix aus einem Laden, Schutzweste bei Ammu-Nation auffüllen und dort Haftbomben kaufen.',
  'Zur Bowlingbahn freikämpfen und alle drei Wertsachen holen: Luxusuhr im Südosten, Schrotflinte „Gutterball Moreland 850“ auf dem Billardtisch im Nordosten, Tresor im kleinen Büro im Nordosten (mit Haftbombe sprengen).',
  'Raus, ein Fahrzeug nehmen und die zwei Sterne loswerden.'],
  t:'Trophäe „Let’s Go Bowling“ für alle drei Wertsachen. Nicht verpassbar: Die Bowlingbahn kommt in Kapitel 3 wieder.'},
'Impounded Vehicle':{s:[
  'Nach „Breakfast Run“ wird Lucias Auto automatisch abgeschleppt: grünes Autosymbol bei der Polizei in Port Gellhorn.',
  'Durch den Zaun fahren, die zwei Polizisten geben zwei Sterne.',
  'In Lucias Auto springen und abhauen.'],
  t:'Später holt man abgeschleppte Autos über die Scooter-Bros-App gegen Gebühr zurück, mit dem Premium-Paket für 12.500 $ täglich kostenlos.'},
'Get Your Wheels':{s:[
  'Startet zu Beginn von Kapitel 3 nach dem Einzug in die Bayside-Wohnung. Keine Markierung, man sieht sie über das Story-Symbol auf der Karte.',
  'Entweder ein abgeschlepptes Auto über die Scooter-Bros-App zurückholen (etwa 700–900 $).',
  'Oder irgendein Auto bei einem Pay ’n’ Spray registrieren (braucht einen freien Stellplatz).'],
  t:'Ein Auto reicht für den Abschluss, man kann aber beide zurückholen. Nötig für 100 %.'},
'Race Against Yago':{s:[
  'Ein paar Spieltage nach „Bumper to Bumper“ schreibt Yago an Jason. Sanduhr: sofort zum Treffpunkt in Salton.',
  'Mit Santiago reden und das zweite Rennen „Freeway Run“ wählen.',
  'Ein Auto mieten und das Rennen fahren.'],
  t:'⏳ Läuft die Sanduhr ab, ist die Mission weg (keine Folgen für Trophäen). 1. Platz 3.800 $.'}
});
Object.assign(window.MISSION_DESC, {
'Twist Wrist, Smash, Grab':'Billy plant einen Überfall und braucht noch einen Fahrer für seine Crew.',
'Hit Kingpin Bowling':'Die Kolts haben die Bowlingbahn übernommen, ein gutes nächstes Ziel.',
'Impounded Vehicle':'Lucias Auto wurde abgeschleppt, und sie will es zurück.',
'Get Your Wheels':'Jasons und Lucias Autos wurden nach der Flucht beschlagnahmt. Besorg dir ein Auto für Vice City.',
'Race Against Yago':'Fordere Yago zu einem Rennen heraus. Zeitlich begrenzt und leicht zu verpassen.'
});
Object.assign(window.MISSION_PLACES, {
'Hit Avery Pawn':[['avery-pawn','Avery Pawn'],['dunk','Verkauf: Dunks Wohnwagen']]
});
/* Runde 9: übrige Missionen mit GTAbase-Seite */
Object.assign(window.MISSION_STEPS, {
"Get Shirley's Rum":{s:[
  'Nach „Ausrüstung aufladen“, „Laborgebühren“, „Nur ein Kratzer“ und „Unerwünschte Aufmerksamkeit“ ruft Shirley Jason in Key Lento zu, wenn er vorbeigeht. Mit ihr reden und Rum anbieten.',
  'Im Spirituosenladen „Three Sheets“ im Süden den Verkäufer nach Shirleys Rum fragen. Fragt man nach den Vogelgeräuschen, wird die illegale Tierhandlung hinter dem Laden markiert.',
  'Den Rum zu Shirley bringen.'],
  t:'⚠️ Nur in Kapitel 1, verschwindet mit „Tourist Trap“.'},
'Steal the Scooter':{s:[
  'Etwa einen Tag nach dem Rum streitet Shirley mit ihrer Nachbarin Peggy. Danach bittet sie Jason, Peggys Elektromobil zu stehlen.',
  'Peggys Haus liegt hinter Shirleys, auf der anderen Seite des Wassers: rüberschwimmen oder die Straße nehmen. Das Mobil steht in der Einfahrt neben der Treppe.',
  'Peggy anlügen oder einfach losfahren, sie erkennt Jason nicht.',
  'Zurück zu Shirley und auf ihre Veranda fahren.'],
  t:'⚠️ Nur in Kapitel 1, verschwindet mit „Tourist Trap“.'},
'Meditate with Lucia':{s:[
  'Am Morgen nach „Down to Earth“ als Jason mit Lucia in der Küche reden.',
  'Ihr auf den Balkon folgen, oben rechts erscheint die optionale Mission.',
  'Lucia ansehen und „Akzeptieren“ wählen.'],
  t:'⚠️ Nur in Kapitel 1. Zählt als eine der 18 Meditationen für „Positive mentale Einstellung“ (für 100 % reichen 15).'},
'Find the Lost Drugs':{s:[
  'Nach „Down to Earth“ kommt ein Anruf. Im Sumpf gibt es vier Suchzonen, die Pakete piepen und blinken gelb.',
  'Erholungsgebiet (ganz im Süden): ein Paket im Baum am Strand (drei Gegner, Paket herunterschießen), eins im Wasser am Ende des Stegs.',
  'Abgebrannte Häuser: am Südufer vor dem zweiten Haus von Osten, im einzelnen Haus am Nordufer, im blauen Planschbecken mit Rutsche in der Südwestecke.',
  'Pelican Valley: zwei Pakete bei den Alligatoren, die Tiere mit Schüssen verscheuchen.',
  'Thorpe Adventures (Norden): im Schuppen die zwei Gegner ausschalten und den halben Ziegel Kokain nehmen.',
  'Alles zu Donnies Wohnwagen bringen.'],
  t:'Vor „Clear Skies“ machen: Donnie zahlt 3.400 $, Brian nur 2.720 $.'},
'Clock Out':{s:[
  'Tagsüber ruft Lucia an, weil sie früher Schluss hat. Annehmen, sonst ist die Mission weg.',
  'Mit einem Auto (gestohlen geht auch) vor 16 Uhr zum Key Lento Community Center. Zu Fuß weigert sie sich.',
  'Lucia zu Jasons Haus fahren.'],
  t:'Der Anruf kommt nicht immer, eventuell erst ab Beziehung „Verrückt verliebt“ (3/4). Gut für die Beziehung.'},
'Ring the Bell!':{s:[
  'Auf dem Weg zu Brian in „Swamped“ schreibt Cal: vor dem Treffen zum Rusty Anchor fahren.',
  'Hinten an der Bar mit Cal trinken (oder ablehnen). Wer alle drei Shots trinkt, ist betrunken.',
  '„Mitfahrgelegenheit nach Hause“ wählen (zweimal ablehnen beendet die Mission ohne Belohnung).',
  'Cal zum Auto bringen, ihm aufhelfen, wenn er fällt, Beifahrertür öffnen.',
  'Langsam zu Cal fahren und ihm die Treppe hoch helfen.'],
  t:'⚠️ Nur in Kapitel 1, vor „Swamped“. Danach schreibt Cal: Weißes Rusty-Anchor-T-Shirt und Kappe werden in der Bar freigeschaltet, ohne die Mission gibt es sie nicht.'},
'Tyrone':{s:[
  'Einige Zeit nach „Dealer’s Choice“ meldet sich Tyrone. Nur Jason: zu Tyrones Wohnung, die du mit Dre’Quan besucht hast, und klopfen.',
  'Mit Tyrone reden. Er kauft alles von der Straße, nur kein Kitty Litter. Danach geht es direkt mit „Here, Kitty Kitty“ weiter.'],
  t:'Wie er dich begrüßt, hängt davon ab, ob du in „Dealer’s Choice“ reine oder gestreckte Ware verkauft hast.'},
"Yasmani's Jewelry Jobs":{s:[
  'Nach „Boobie Time“ meldet sich Yasmani. In jedem der drei Läden will er ein bestimmtes Stück aus dem Tresor, Reihenfolge egal.',
  'Das erste Stück sofort zu Yasmani bringen: Man bekommt die Pickpistole (Snap Gun) und öffnet damit verschlossene Türen leise.',
  'Casa de Empeño (zuerst, keine Hintertür): Büffelschädel-Kette, 6.300 $. Tresor im kleinen Hinterzimmer, Code 1680, links daneben Aufnahmen löschen. ✅ Selbst getestet (04.12.): Yasmani zahlt 6.300 $ für die Kette, der Schmuck aus den Vitrinen brachte noch 3.470 $ dazu.',
  'Richardson Jewelry: Diamantring, ab 9.000 $. Pickpistole an der Hintertür, Sicherheit am Pult rechts der Tür zum Mittelraum aus, Aufnahmen unter dem Gitter löschen. Tresor Nordostecke, Code 6815. ✅ Selbst getestet (04.12.): Yasmani zahlt 9.000 $ für den Ring, der Vitrinen-Schmuck brachte noch 5.960 $ dazu.',
  'Donovan Banks & Co.: Amethystkette, 4.700 $. Pickpistole an der Hintertür, Aufnahmen und Sicherheit im kleinen Hinterzimmer. Tresor in der Mitte des langen Flurs, Code 0104. ✅ Selbst getestet (04.12.): Yasmani zahlt 4.700 $ für die Kette, der Vitrinen-Schmuck brachte noch 5.190 $ dazu. Laut Karte: Security mittel, Beutewert 14.000–25.000 $.',
  'Alles bei Yasmani verkaufen.'],
  t:'Wer stirbt oder verhaftet wird, verliert die ganze Beute. Vitrinen vorne bringen extra Schmuck. Selbst getestet: Alle drei Läden gehen lautlos – Leute k. o. schlagen statt schießen, Tresor leeren und in Ruhe abhauen.'},
"It's A Date!":{s:[
  'Direkt nach „Heavy Lifting“ mit Jason und Lucia zur Courtyard Bar in Stockyard.',
  'An der Bar etwas zu trinken bestellen, wer mag, tanzt noch.',
  'Die Bar verlassen.'],
  t:'Eine der kürzesten Missionen. Auslassen hat keine Folgen, ist aber ein schneller Beziehungs-Bonus.'}
});
Object.assign(window.MISSION_PLACES, {
'Find the Lost Drugs':[['donnie','Verkauf: Donnies Wohnwagen']]
});

/* Wymans Projektautos (eigene Zusammenfassung nach giga.de, gamestar.de, jessirocks.tv und videogameschronicle.com, Stand 02.12.2026) */
Object.assign(window.MISSION_STEPS, {
'Find Transgressors':{s:[
  'Wyman lernt man in Kapitel 2 am Starlet Motel in Port Gellhorn kennen. Nach „Thrillbillies“ schreibt er: erst seinen ’67 Dominator Buggy in der Paradise Garage (Watson Bay) abholen.',
  'Etwas Spielzeit später kommt seine SMS zum ’67 Transgressor. Drei Wracks in Port Gellhorn finden, Reihenfolge egal. Die Wracks fahren nicht, man muss sie nur finden.',
  'Bei jedem Wrack aussteigen und mit der WAiNK-App scannen (Handy, dann Scannen). Jeder Scan schickt Wyman den Ort und bringt 125 $.',
  'Teil 1: Wohnwagensiedlung in der Mitte der Stadt (Prairie Court, hinter McCarthy’s Obst- und Gemüsestand). Am Wohnwagen mit dem Hausschwein vorbei, das Wrack steht im Schatten auf einer Betonplatte.',
  'Teil 2: Norden der Stadt, nahe Kolt & Associates. Blaues Haus mit grün-weißer Sonnenblumen-Deko, das Wrack steht im offenen Schuppen hinter dem Pick-up in der Einfahrt.',
  'Teil 3: Südrand der Stadt. Neben dem Motorradladen den Feldweg in die kleine Wohnwagensiedlung, hinter dem kleinen Haus mit dem Wohnmobil davor am Holzzaun.',
  'Nach allen drei Scans auf Wymans Nachricht warten und die Restaurierung bezahlen (1.500 $ per BuckMe-Anfrage).',
  'Das Auto bei Wyman abholen (Schrottplatz mit dem W auf der Karte). Zum Behalten im Pay ’n’ Spray registrieren (100 $). Ohne freien Garagenplatz geht das nicht. Wird es nicht gespeichert, kehrt es zum Schrottplatz zurück.'],
  t:'✅ Selbst getestet (31.12.) mit eigener Bilderserie. Laut zwei Quellen gehört die Wyman-Reihe zur Ultimate Edition. Danach folgen Riata, Mamba GT und Kit Car. Die Teile stehen in der Liste „Oldtimer-Teile“ mit Haken.'},
"Wyman's '70 Riata":{s:[
  'Nach dem Transgressor meldet sich Wyman nach etwas Spielzeit wieder: drei Wracks eines ’70 Riata in den Leonida Keys.',
  'Teil 1: Key Lento, hinter der Polizeiwache am Sunbelt Highway. Hochgebautes Haus über einer Einfahrt, neben einem Jetski auf dem Anhänger.',
  'Teil 2 und 3: weiter im Westen und Süden der Keys, jeweils unter einem Haus am Wasser oder an einer alten Tankstelle mit offener Werkstatt. Am besten über die Kartenknöpfe hinfahren.',
  'Jedes Wrack mit WAiNK scannen (je 50 $), dann 1.500 $ für die Restaurierung zahlen und bei Wyman abholen.'],
  t:'Die Quellen nummerieren die Wracks unterschiedlich. Die Kartenpunkte stimmen, die Nummer ist egal.'},
"Wyman's '64 Mamba GT":{s:[
  'Nach dem Riata kommt der ’64 Mamba GT: vier Wracks.',
  'Teil 1: Kelly County, Garage eines Bauernhauses nördlich vom Leonida State Prison.',
  'Teil 2: Ambrosia, Gasse hinter den Läden, Garagentor neben einem grünen Wohnwagen.',
  'Teil 3: Kaputte Brücke nördlich von Moreau, Richtung Grenze. Das Wrack liegt unten in der Schlucht unter den Trümmern.',
  'Teil 4: Thrillbilly Mud Club, im Teich halb unter Wasser.',
  'Alle vier mit WAiNK scannen (je 50 $), 1.500 $ zahlen und bei Wyman abholen.'],
  t:'Teil 4 liegt im Wasser: nah ranfahren oder hinwaten, dann scannen.'},
'Find Kit Cars':{s:[
  'Startet erst, wenn Transgressor, Riata und Mamba GT fertig sind. Wyman schreibt, dass er fünf Reynolds Kit Cars sucht.',
  'Teil 1: Vice City, Salton, nahe Pawn City. Willie’s Service Center (orange-blau, unter der Hochstraße): Tore sind zu, durch die Seitentür einbrechen (Alarm geht los).',
  'Teil 2: Casanova Island (Rialto Islands). Auf der nördlichen Straße bis zum leeren Grundstück, beim Haus daneben das Tor zur Einfahrt öffnen.',
  'Teil 3: Wild Hog Point westlich von Port Gellhorn. Bis zum Ende der Landebahn, rechts auf den Sandweg, zwischen alten Containern steht der SCOOP-Container. Er geht nur mit dem Trennschleifer auf (gibt es in Kapitel 3 bei „Meet the Heders“).',
  'Teil 4: Watson Bay, Seabell Avenue beim Pay ’n’ Spray und Poppers. Hinter der Werkstatt links herum, vor den geschlossenen Rolltoren bei Reifen und grüner Tonne.',
  'Teil 5: Capri, Nordwestspitze. Gegenüber der weiß-braunen Villa die Einfahrt runter zur holzverkleideten Garage, Tür oder Tor aufbrechen.',
  'Alle fünf mit WAiNK scannen (je 50 $), 1.500 $ zahlen und das Kit Car bei Wyman abholen.'],
  t:'Ohne Trennschleifer kommt man an Teil 3 nicht ran. Die Quellen beschreiben Teil 1 und 4 leicht anders, die Kartenpunkte stimmen.'},
"Wyman's Born Free Deviant":{s:[
  'Wenn alle vier Projektautos fertig sind, meldet sich Wyman nach etwas Spielzeit mit einem Dankeschön: einem Schyster Deviant.',
  'Die BuckMe-Anfrage bezahlen (je nach Quelle 1.000 bis 1.500 $).',
  'Zum markierten Schrottplatz fahren und mit dem Scheunentor neben der Garage interagieren. Dann kommt die Zwischensequenz und das Auto gehört dir.'],
  t:'Das Auto heißt „Born Free Deviant“. Danach in einer freien Garage anmelden.'}
});
Object.assign(window.MISSION_DESC, {
'Find Transgressors':'Wyman will einen ’67 Transgressor aufbauen. Du suchst die Wracks in Port Gellhorn und scannst sie.',
"Wyman's '70 Riata":'Wymans nächstes Projekt: drei Riata-Wracks in den Keys finden und scannen.',
"Wyman's '64 Mamba GT":'Wymans drittes Projekt: vier Mamba-GT-Wracks quer durch Kelly County und Ambrosia.',
'Find Kit Cars':'Wymans letztes Projekt: fünf Reynolds-Kit-Car-Wracks, eins davon in einem verschlossenen SCOOP-Container.',
"Wyman's Born Free Deviant":'Als Dank für alle Projektautos bekommst du von Wyman einen Born Free Deviant.'
});
Object.assign(window.MISSION_PLACES, {
'Find Transgressors':[['starlet-motel','Wyman: Starlet Motel'],['paradise-garage','Paradise Garage (Buggy)'],['67-transgressor-part-1-3','Wrack 1'],['67-transgressor-part-2-3','Wrack 2'],['67-transgressor-part-3-3','Wrack 3']],
"Wyman's '70 Riata":[['70-riata-part-1-3','Wrack 1'],['70-riata-part-2-3','Wrack 2'],['70-riata-part-3-3','Wrack 3']],
"Wyman's '64 Mamba GT":[['64-mamba-gt-part-1-4','Wrack 1'],['64-mamba-gt-part-2-4','Wrack 2'],['64-mamba-gt-part-3-4','Wrack 3'],['64-mamba-gt-part-4-4','Wrack 4']],
'Find Kit Cars':[['reynolds-kit-car-part-1-5','Wrack 1'],['reynolds-kit-car-part-2-5','Wrack 2'],['reynolds-kit-car-part-3-5','Wrack 3 (SCOOP-Container)'],['reynolds-kit-car-part-4-5','Wrack 4'],['reynolds-kit-car-part-5-5','Wrack 5']]
});
/* Peewees-Werbetafeln: selbst gespielt am 11.12. */
Object.assign(window.MISSION_STEPS, {
"Peewees' Billboards":{s:[
  '1. Tafel: Mariana County. Anhalten, aussteigen, Handy raus und die Tafel mit WAiNK scannen. Es geht auch, wenn die Tafel weiter weg steht.',
  '2. Tafel: Vice-Dale County (Balsero, an der Auffahrt).',
  '3. Tafel: Leonard County (Waning Sands).',
  '4. Tafel: Lummox County (südöstlich von Grayson). Danach kommt ein Glückwunsch-Bild aufs Handy.',
  'Zur Peewees-Filiale in Belville fahren. An der Kasse ganz links steht das Management im dunklen Hemd: Dort „Preis erhalten“ wählen.'],
  t:'✅ Selbst getestet (11.12.) mit eigener Bilderserie. Die Reihenfolge der Tafeln ist egal. Im Spiel steht schon nach der 4. Tafel „Abgeschlossen“, die Belohnung gibt es aber erst in der Filiale: Kappe und T-Shirt „Mr. Enigma x Peewees“. Die Filialleitung sagt: Mit diesem Outfit gibt es in allen Peewees-Restaurants Rabatt. Oben kannst du alle 5 Teile einzeln abhaken.'}
});
/* Vice-City-Portal (Wunsch Cheffe 13.12., nach Eurogamer und conquestcapped.com) */
Object.assign(window.MISSION_STEPS, {"Vice City Portal":{s:["Vorbereitung: allein spielen (ohne Partner) und die ganze Kette mit derselben Figur machen. Hubschrauber und Fallschirm sind ideal (Gratis-Hubschrauber in Southwind, Landeplatz östlich von Hamlet), mit Hubschrauber etwa 1 Stunde, mit Auto bis 2 Stunden. Am besten morgens starten.", "⚠️ Das setzt alles auf Anfang zurück: sterben, verhaftet werden, Schnellreise, Taxi oder Fahrdienst RydeMe, Autopilot, Auto über die Scooter-Bros-App bestellen, Figur wechseln, schlafen oder Zeit vorspulen und das Fahrzeug reparieren. Tanken und eine Fahndung abschütteln ist erlaubt. Speichern ist erlaubt (sogar empfohlen nach dem Turm und nach der SMS), nur schlafen nicht.", "Badger-R&D-Funkturm mitten in Key Lento (südlich von Jasons Unterkunft): Treppen und Leitern hoch zum Kontrollraum. Den Hebel am Schaltkasten neben der Leiter (unter „High Voltage“) ziehen, dann den Knopf am Schrank neben dem Fernseher drücken. Der Fernseher zeigt jetzt das Malibu-Club-Logo. Bleibt er schwarz: Hebel und Knopf noch einmal. Danach von Hand speichern.", "So gehen die Umspannwerke: An jedem LPL-Umspannwerk gibt es Schalter mit lila Klebeband: „Press D“, „Press A“, „Press W“ oder „Press •“. Das Etikett genau lesen (mit dem rechten Stick heranzoomen), es gibt Attrappen. Die 12 Werke genau in dieser Reihenfolge, keines auslassen. Zwischendurch gibt es keine Rückmeldung. Die Wandbuchstaben ergeben zusammen LIFE IS PASSING ME BY.", "1. Umspannwerk „L“, Downtown: Gelände am Fluss gleich östlich der Hochstraße, südlich von Downtown Richtung Tequesta. Über den Zaun, das L-Gebäude links, drinnen an einer Schaltanlage „Press D“. Besser nachts: tagsüber schlagen Arbeiter Alarm.", "2. Umspannwerk „iF“, West-Balsero: Westlich von Balsero zwischen den zwei Autobahnen, gleich östlich vom großen Kleeblatt-Kreuz. Im Hauptgebäude (Tür neben „iF“ hinten) gleich links an der Wand „Press D“.", "3. Umspannwerk „Ei“, Nordost-Key Lento: Nordosten von Key Lento, östlich der Hauptstraße am Ufer. Kleines Hauptgebäude mit Alarmanlage: Tür hinten neben dem Rolltor aufbrechen (oder Dietrich-Pistole), „Press •“ drücken und schnell raus.", "4. Umspannwerk „S“, Nord-Penmarch Isle: Nordspitze von Penmarch Isle (Vice Beach), gegenüber vom Golfplatz Leaf Links, hinter dem Krankenhaus. Kleine Hütte direkt am Zaun, drinnen links „Press A“.", "5. Umspannwerk „P“, Bayside: Bayside an der Grenze zu La Perle, gleich östlich der Hochstraße. Hebel außen an der Wand des Hauptgebäudes neben dem P: „Press •“.", "6. Umspannwerk „A“, Port Gellhorn: Mitte von Port Gellhorn, westlich der Hauptstraße an der Bucht. Hebel an der Seitenwand des Hauptgebäudes neben dem Turm in der Ecke, unter dem A: „Press A“.", "7. Umspannwerk „Ss“, Ost-Hamlet: Ost-Hamlet zwischen Autobahn und Fluss, nördlich der Straße zum Kraftwerk. Kleines Gebäude mit „Ss“ in der Ecke des Geländes: an der linken Wand drei Schaltanlagen, den mittleren Knopf „Press A“. Oft Arbeiter dort.", "8. Umspannwerk „iN“, Gloriana Key: Kläranlage auf Gloriana Key, unten an der Südstraße unter den runden Becken (Tor mit dem Auto rammen). Kleine Hütte: Knopf direkt gegenüber der Tür „Press A“. Daneben ein falscher Schrank mit •. Ist ein Arbeiter drin, leise ausschalten.", "9. Umspannwerk „G“, West-Hamlet: West-Hamlet nördlich vom Boone Speedway. Flaches Gebäude mit SUBSTATION vorne: rechts herum nach hinten, Hebel an der Westwand neben einer Leiter (bei den Gastanks) „Press •“. Erst G, dann später B.", "10. Umspannwerk „Me“, Süd-Port Gellhorn: Süd-Port Gellhorn, direkt am Nordende der Rennstrecke Gellhorn International Raceway. Hebel an der Wand des Gebäudes gegenüber dem Haupttor, genau unter „ME“: „Press W“.", "11. Umspannwerk „B“, Süd-Hamlet: Süd-Hamlet, kleines Umspannwerk südlich der Hauptstraße, östlich vom Boone Speedway. An der Seitenwand drei Hebel, unter dem B hängen D und W nebeneinander: den linken nehmen „Press D“.", "12. Umspannwerk „Y“, Nord-Grassrivers: Nord-Grassrivers westlich vom Flughafen Vice City (bei Breakwater-Steinbruch), in der Gebäudegruppe auf dem Hügel. Mehrere Hebel an der Seitenwand: den direkt unter dem „Y“, „Press W“.", "SMS von „Unbekannt“: „U-235 REACTOR2 19-06“. Nur diese SMS zeigt, dass alle 12 richtig waren. Sofort speichern. Kommt keine SMS: Spielstand vom Turm laden und alle 12 neu.", "Bis 19 Uhr warten (nicht schlafen) und zum T.H.-Kraftwerk östlich von Hamlet. Mit dem Fallschirm in die Mitte springen oder durch die Tore fahren. Es gibt 4 Sterne und die Wachen schießen, das Portal geht trotzdem. Nur mit der Figur, die die SMS bekam, ohne Partner, nur von 19 bis 6 Uhr.", "Am Reaktor 2 (Blitze um das Portal): zuerst den Schalter links am Portal ziehen, dann hineingehen.", "Malibu Club im PS2-Look: an der Bar einen Drink bestellen, auf der Tanzfläche tanzen, dann die Treppe hinter der Bar hoch zu Kent Paul.", "Belohnung: Zurück im heutigen Leonida trägst du Tommy Vercettis türkises Hawaiihemd (danach im Kleiderschrank, für Jason und Lucia). Draußen steht das Motorrad Western Malibu Zombie Bobber: sofort bei Pay ’n’ Spray anmelden oder in eine eigene Garage stellen, sonst ist es weg. Eurogamer nennt das Motorrad „American Glory“, conquestcapped „Western Malibu Zombie Bobber“. Außerdem gibt es bei Vice Vinyl eine neue Lackierung zu kaufen und später einen lustigen Anruf (laut Eurogamer)."],t:"Eigene Zusammenfassung nach Eurogamer (26.11.) und conquestcapped.com (03.12.), noch nicht selbst getestet. Alle 12 Umspannwerke, Turm und Portal sind jetzt auf der Karte (Knöpfe unten), Punkte nach der Eurogamer-Karte übertragen."}});
Object.assign(window.MISSION_DESC, {"Vice City Portal":"Ein Funkturm, zwölf Umspannwerke und eine rätselhafte SMS: Wer alles richtig schaltet, landet durch ein Portal im Malibu Club von 2002."});
Object.assign(window.MISSION_PLACES, {"Vice City Portal":[["vice-city-portal-step-1", "Start: Funkturm (Key Lento)"], ["vice-city-portal-step-2", "1. Umspannwerk „L“ (Downtown)"], ["vice-city-portal-sub-02", "2. Umspannwerk „iF“ (West-Balsero)"], ["vice-city-portal-step-3", "3. Umspannwerk „Ei“ (Nordost-Key Lento)"], ["vice-city-portal-sub-04", "4. Umspannwerk „S“ (Nord-Penmarch Isle)"], ["vice-city-portal-sub-05", "5. Umspannwerk „P“ (Bayside)"], ["vice-city-portal-sub-06", "6. Umspannwerk „A“ (Port Gellhorn)"], ["vice-city-portal-sub-07", "7. Umspannwerk „Ss“ (Ost-Hamlet)"], ["vice-city-portal-sub-08", "8. Umspannwerk „iN“ (Gloriana Key)"], ["vice-city-portal-sub-09", "9. Umspannwerk „G“ (West-Hamlet)"], ["vice-city-portal-sub-10", "10. Umspannwerk „Me“ (Süd-Port Gellhorn)"], ["vice-city-portal-sub-11", "11. Umspannwerk „B“ (Süd-Hamlet)"], ["vice-city-portal-sub-12", "12. Umspannwerk „Y“ (Nord-Grassrivers)"], ["vice-city-portal-final-step", "Portal: Reaktor 2 (T.H.-Kraftwerk)"]]});
/* Nachgetragen am 19.12. (Wunsch Cheffe). Quellen: powerpyx.com, gta.wiki, allthings.how, theclick.gg, criticalhits.com.br */
Object.assign(window.MISSIONS_DE, {"Search the Dive Sites": "Kentons Tauchplätze absuchen", "Check in with Kenton": "Bei Kenton vorbeischauen", "Collect the Dominator Buggy": "Hol den Dominator Buggy ab", "Collect Tyrone's Gift": "Hol Tyrones Geschenk ab", "Tyrone's Robbery Tips": "Tyrones Überfall-Tipps"});
Object.assign(window.MISSION_DESC, {"Search the Dive Sites": "Kenton markiert Wracks, an denen Jason nach Schätzen tauchen soll.", "Check in with Kenton": "Kenton bittet Jason in seinen Laden in Key Lento.", "Collect the Dominator Buggy": "Wyman überlässt dir seinen ’67 Dominator Buggy.", "Collect Tyrone's Gift": "Tyrone bedankt sich bei Jason für die Hilfe mit den Laboren.", "Tyrone's Robbery Tips": "Tyrone kennt vier Verstecke, an denen es etwas zu holen gibt."});
Object.assign(window.MISSION_STEPS, {"Search the Dive Sites": {"s": ["Einige Zeit nach „Island Dreams“ meldet sich Kenton. Danach sind die Tauchplätze auf der Karte markiert.", "Mit Boot und Taucherausrüstung hinfahren, tauchen und mit dem Metalldetektor alle Schätze am Platz einsammeln.", "Runde 1: Ética Laxa (5 Schätze) und La Noche (7).", "Runde 2, nach dem Besuch in Kentons Laden: Cinco Torres, Lujuriosa und Santa Sierra (je 6).", "Runde 3, nach „Maritime Dispute“: Bobcat Dive Site (6) und Belpoint Strait (5).", "Die Schätze zu Kenton bringen."], "t": "200 $ je Schatz, dazu ein Bonus für vollständige Plätze. Nur Jason. Nicht verpassbar. Das Wrack aus „Island Dreams“ zählt nicht zu den sieben."}, "Check in with Kenton": {"s": ["Erst alle bisher markierten Tauchplätze absuchen. Dann bittet Kenton Jason in seinen Laden.", "Nach Key Lento in Kentons Laden gehen. Es läuft nur eine Zwischenszene.", "Danach markiert Kenton drei weitere Tauchplätze."], "t": "Nötig für „Maritime Dispute“ in Kapitel 3. Ob dafür zwei oder drei Plätze reichen, sagen die Quellen verschieden."}, "Collect the Dominator Buggy": {"s": ["Etwa einen Spieltag nach „Thrillbillies“ meldet sich Wyman.", "Zur Paradise Garage im Nordosten von Watson Bay fahren.", "Am braunen Rolltor öffnen und den Buggy mitnehmen."], "t": "Dazu gibt es die Garage. ⚠️ Laut PowerPyx können Wymans Projektautos hängen bleiben, wenn man sie erst ab Kapitel 4 anfängt. Besser in Kapitel 2 oder 3 machen."}, "Collect Tyrone's Gift": {"s": ["Nach „Spin On This“ mit Jason zu Tyrones Wohnung in La Perle.", "Das Geschenk mitnehmen: eine goldene W-10 Maschinenpistole."]}, "Tyrone's Robbery Tips": {"s": ["Die Tipps erscheinen auf der Karte unter „Überfälle“, erst zwei, danach zwei weitere.", "Tipp 1: Wohnung eines Dealers in Little Cuba.", "Tipp 2: Dachpool der Ocala Court Apartments.", "Tipp 3: drei Behälter in einer Lagerhalle. Die Arbeiter dort können die Polizei rufen.", "Tipp 4: Wohnung im Obergeschoss in Southside, mit Wachen.", "Danach kommt ein Anruf: Gegen eine Gebühr holt jemand die ganze Beute ab. Sonst selbst verkaufen."], "t": "Bisher nur eine ausführliche Quelle (criticalhits.com.br), von uns noch nicht getestet. Nicht verwechseln mit „Dunks Überfall-Tipps“ in Port Gellhorn."}});
Object.assign(window.MISSION_PLACES, {"Search the Dive Sites": [["nuestra-senora-de-la-etica-laxa-001", "Ética Laxa"], ["nuestra-senora-de-la-noche-002", "La Noche"], ["urca-de-cinco-torres-004", "Cinco Torres"], ["nuestra-senora-lujuriosa-005", "Lujuriosa"], ["urca-de-santa-sierra-006", "Santa Sierra"], ["bobcat-dive-site-port-gellhorn", "Bobcat Dive Site"], ["belpoint-strait", "Belpoint Strait"]], "Check in with Kenton": [["kenton", "Kentons Laden"]], "Collect the Dominator Buggy": [["paradise-garage", "Paradise Garage"]], "Collect Tyrone's Gift": [["tyrone", "Tyrones Wohnung"]], "Tyrone's Robbery Tips": [["tyrone", "Tyrone"]]});
