/* Extras: kostenlose Autos, Codes, Garagen, Laptop. Aus Fan-Guides zusammengetragen (Stand 28.11.2026).
   u:1 = nur eine Quelle oder umstritten. m = passender Kartenpunkt (optional). */
window.EXTRAS = {
autos: [
 {id:'growler', t:'Vanessas Pfister Growler (rosa)', ort:'La Perle, Garage am Del Rio Boulevard', wie:'Ab Kapitel 3: Laptop in der Bayside-Wohnung knacken (siehe „Laptop“), dann Garagen-Code 92665. Die Garage gehört danach dir.', hinweis:'Am besten gleich in Kapitel 3 holen, ob es danach noch geht, ist unklar.', m:'pfister-growler-vanessa-s'},
 {id:'penumbra-ff', t:'Maibatsu ’97 Penumbra FF (grün, Paul-Walker-Hommage)', ort:'Vespucci Island, Garage einer Villa Richtung Vice Beach', wie:'Alarm an der Wand ausschalten, dann Garagenschalter. Mit dem Slim Jim von Moses (Kapitel 2) oder Scheibe einschlagen und kurzschließen. Anmelden bei Moses oder im Pay ’n’ Spray.', hinweis:'Von allen Quellen bestätigt. Im Kofferraum ist ein Easter Egg.', m:'maibatsu-penumbra-ff-paul-walker-tribute'},
 {id:'emerus-red', t:'Progen Emerus „Royal Ruby“ (rotes Hypercar)', ort:'Vespucci Island, Garage der Vespucci-Villa am Neptune Circle', wie:'Garage am Eingang der Villa, bewacht. Anmelden kostet etwa 30.000 $.', hinweis:'Laut einer Quelle mit Nitro und ohne Peilsender.', m:'progen-royal-ruby-emerus'},
 {id:'emerus-purple', t:'Progen Emerus „Purple Drank“ (mit Nitro)', ort:'Waxman Island, Container bei Chatfield Storage & Logistics', wie:'Im Container auf dem bewachten Hof. Anmelden im Pay ’n’ Spray, etwa 29.000 $.', u:1, m:'progen-purple-drank-emerus'},
 {id:'thrax', t:'Andrew Nodes Truffade Thrax (Hypercar)', ort:'Starfish Island, Villa-Garage am Sabal Circle (Südseite)', wie:'Offen, kein Peilsender. Gleich anmelden, Randys Liste muss nicht fertig sein.', u:1, m:'truffade-andrew-node-s-thrax'},
 {id:'turbo-ruiner', t:'Imponte Turbo Ruiner (Flammen, Kompressor, Nitro)', ort:'Key Lento, Einfahrt etwa eine Minute von Jasons erstem Haus', wie:'Ab Kapitel 2 anmelden.', hinweis:'Genaue Straße wechselt.', u:1, m:'imponte-ruiner-turbo'},
 {id:'drifter-elegy', t:'Annis Drifter Elegy (Drift-Umbau, großer blauer Flügel)', ort:'Gellhorn International Raceway, südlich von Port Gellhorn', wie:'In einer Garage an der Strecke, welche wechselt.', hinweis:'Ob man ihn behalten kann, ist nicht bestätigt.', u:1, m:'annis-elegy-drift'},
 {id:'firebug', t:'Firebug Dominator (Muscle-Car)', ort:'La Cascara Motel, Port Gellhorn', wie:'Ab Beginn von Kapitel 2, kein Peilsender. Gut für die kostenlose Anmeldung bei Moses (sonst ca. 2.950 $).', u:1, m:'vapid-firebug-dominator'},
 {id:'toros', t:'Verkohlter Toros', ort:'Drogenhaus in La Perle', wie:'Offen, kein Peilsender, billig anzumelden.', u:1},
 {id:'gin-tulip', t:'Declasse Gin Tulip (rosa)', ort:'Janjak’s Garage, La Perle (San4San)', wie:'Beim Überfall auf die Gras-Garage: Büro-Tresor mit Code 4444 (Zettel am Kühlschrank). Dazu San4San KZ-59 und Bargeld.', m:'declasse-pink-gin-tulip'},
 {id:'teniente', t:'Teniente Mañana', ort:'Nova Auto Junkyard, Hamlet (M7)', wie:'Beim Überfall auf den Schrottplatz, Tresor-Code 7777 steht an der Wand.', u:1, m:'albany-teniente-manana'},
 {id:'coquette', t:'Invetero Spiderweb Coquette', ort:'Partyhaus-Garage, Leonida Keys', wie:'Garagen-Code 092319.', u:1, m:'spiderweb-coquette'},
 {id:'applesauce', t:'Declasse Applesauce Bobcat', ort:'Farmer Scrumpy’s Red Apple Orchard, Kelly County', wie:'Garagen-Code 360782 aus dem Magazin ManlyGaze Ausgabe 36 (Juli 1982) auf dem Scheunenboden.', m:'declasse-applesauce-bobcat'},
 {id:'crawler-nancy', t:'Nancys Crawler (weißer Canis 4x4)', ort:'Nancys Garage, Lummox County (nordöstlich von Grayson)', wie:'Code 6156 auf einem Monitor in der Funkturm-Hütte im Manifest Canyon. Wird erst einige Tage nach dem ersten Besuch freigeschaltet.', u:1, m:'canis-nancy-s-crawler'},
 {id:'vamos', t:'Declasse ’74 Vamos', ort:'Schuppen in Grayson', wie:'Moses-Auftrag (Kapitel 2): Code 2727 steht auf den Hausnummern am Nachbarhaus.'},
 {id:'sultan', t:'Emperor Sultan', ort:'Port Gellhorn (Moses)', wie:'Belohnung, wenn du alle sechs Fahrzeug-Aufträge von Moses ablieferst.', u:1, m:'emperor-moses-sultan'},
 {id:'penumbra-shirley', t:'Shirleys Maibatsu Penumbra (rosa)', ort:'Key Lento', wie:'Kapitel 1: Shirleys Aufträge „Get Shirley’s Rum“ und „Steal the Scooter“. Gleich in die Garage fahren.', hinweis:'⚠️ Verpassbar: weg ab „Tourist Trap“.'},
 {id:'devils-rope', t:'Devil’s Rope Gauntlet (Muscle-Car)', ort:'Garage der Hog Stars (Final Chapter), Ambrosia', wie:'Mit Kampf rechnen. Kein Peilsender, Anmelden 8.500 $.', u:1, m:'bravado-devil-s-rope-gauntlet'},
 {id:'caracara', t:'Truth & Justice Caracara', ort:'Garage von Kolt & Associates, Port Gellhorn', wie:'Kein Peilsender, Anmelden 5.550 $.', u:1, m:'vapid-truth-and-justice-caracara'},
 {id:'bison-sheriff', t:'Bison 1800 (Bravado Bison, Sheriff-Pick-up)', ort:'Gator Shack bei Richardson Hunting Supplies, Mariana County (bei Big Pine): gegenüber auf der Nordseite der Schnellstraße, am Rand direkt vor der Abzweigung nach Norden (Kartenknopf)', wie:'Aufbrechen geht ganz normal, kein Peilsender. Bei Moses anmelden: Die erste Anmeldung ist kostenlos, danach kostet der Bison 8.250 $ (der Preis hängt vom Fahrzeug ab). Dann in der Offroad-Tuning-Werkstatt tunen.', hinweis:'In Kapitel 1 schon da, aber beim Aufbrechen geht der Alarm an und er lässt sich noch nicht anmelden. Anmelden geht ab Kapitel 2 bei Moses. Steht nicht immer da. Sonst im Waffenladen speichern, Spiel neu laden und wieder nachsehen, bis er dasteht. Kann Rockstar noch ändern.', liste:{titel:'🚨 Sirene und Blaulicht (PS5)', z:['L2 kurz drücken: Sirene und Blaulicht an','L2 mehrmals drücken: Sirenen-Ton wechseln','L3 ändert nur die Kamera-Ansicht im Auto, nicht die Sirene']}, m:'gator-shack-bison'},
 {id:'driveshaft', t:'DriveShaft Gauntlet („Doms Charger“, rostiger ’69 mit Kompressor)', ort:'Hinter Sid Thompsons Haus, Grayson', wie:'Kein Peilsender, kein Schlüsselkloner nötig.', u:1, m:'bravado-driveshaft-gauntlet'},
 {id:'pixel-elegy', t:'Pixel Elegy (Straßenrenner)', ort:'Capri, gelber Container hinten auf einer Baustelle', wie:'Dixi-Klo und Kiste mit einem Fahrzeug wegschieben, mit dem Trennschleifer öffnen (Kapitel 3).', u:1},
 {id:'sentinel', t:'’85 Sentinel (rotes Cabrio)', ort:'Vice City, Southside', wie:'Kommt zu Beginn von Kapitel 3 vor, weitere fahren in Southside. Anmelden 6.000 $.', u:1},
 {id:'thrax-trailer', t:'Thrax auf einem Anhänger', ort:'Südeingang Boone Speedway', wie:'Taucht wieder auf, wenn er zerstört wird.', u:1},
 {id:'ridgway', t:'Hauners Ridgway (Panzer)', ort:'Hangar am Ende des Bunker-Rätsels um Präsident Russo', wie:'Friends-of-Freedom-Denkmal in Downtown: Fremden fragen → Wohnung in Little Cuba → Bunker auf Sharktooth Island (Tür 010317, Tresor 2975) → zweiter Bunker bei Big Pine (085355) → Hangar, Strom an, roter Knopf.', hinweis:'Kann nicht angemeldet oder in die Garage gestellt werden.', u:1, m:'hauners-ridgway'},
 {id:'rhino', t:'Hauners Rhino (Panzer)', ort:'Mile Zero Air Station, Goose Key', wie:'Ab Kapitel 1 nach „Gone Fishing“: unverschlossen im Süden der Basis. Sofort Fahndung.', hinweis:'Für die Trophäe „Challenging Tank“. Nicht anmeldbar.', u:1},
 {id:'ult-buggy', t:'’67 Vapid Dominator Buggy', ort:'Paradise Garage, Watson Bay', wie:'Nur Ultimate Edition, ab Kapitel 2.'},
 {id:'ult-cheetah', t:'’95 Grotti Cheetah', ort:'—', wie:'Nur Ultimate Edition, ab Kapitel 5.', u:1},
 {id:'stanier', t:'’55 Vapid Stanier', ort:'Shore Court Garage, Ocean Beach', wie:'Nur mit dem Vorbesteller-Paket „Vintage Vice City“, ab Kapitel 3.'},
 {id:'gtaplus-elegy', t:'’90 Annis Venturas BLVD Elegy', ort:'GTA+ Garage, Crosstown', wie:'Nur mit GTA+ (Bezahl-Abo), ab Kapitel 3. Nicht kostenlos.', m:'annis-venturas-blvd-elegy'}
],
codes: [
 {id:'c0420', typ:'Tür', code:'0420', t:'Hinterer Laboreingang, Moonstone Boutique', ort:'Key Lento', clue:'Die Verkäuferin verrät ihn, oder Klebezettel auf dem Block.', inhalt:'Geheimes LSD-Labor', mis:'Lab Fees (Kap. 1)'},
 {id:'c7700', typ:'Tür', code:'7700', t:'Brian’s Lockup', ort:'Key Lento', clue:'Brian ruft an, steht danach in den Notizen.', inhalt:'Lager für Hehlerware, auch später nutzbar', mis:'Lab Fees (Kap. 1)'},
 {id:'c2727', typ:'Schuppen', code:'2727', t:'Schuppen mit dem ’74 Declasse Vamos', ort:'Grayson', clue:'Hausnummern am Nachbarhaus', inhalt:'Declasse ’74 Vamos', mis:'Fahrzeuge für Moses (Kap. 2)'},
 {id:'c2008', typ:'Tresor', code:'2008', t:'Frankies Büro im Delights', ort:'Port Gellhorn', clue:'Vicki schickt ihn per SMS.', inhalt:'Markierte Scheine', mis:'Afternoon Delight (Kap. 2)'},
 {id:'c6499', typ:'Tresor', code:'6499', t:'Avery Pawn (Hintertür)', ort:'Port Gellhorn', clue:'Personal bedrohen', mis:'Hit Avery Pawn (Kap. 2)', u:1, hinweis:'Wahrscheinlich bei jedem anders.'},
 {id:'c1680', typ:'Tresor', code:'1680', t:'Casa de Empeño (Hinterzimmer)', ort:'Vice City', clue:'Auftragskarte von Yasmani', inhalt:'Büffelschädel-Kette', mis:'Yasmanis Schmuckjobs (Kap. 3)', hinweis:'Gilt nur beim Auftrag, spätere Überfälle haben neue Codes.'},
 {id:'c6815', typ:'Tresor', code:'6815', t:'Richardson Jewelry & Diamonds (Mittelraum)', ort:'Vice City', clue:'Auftragskarte von Yasmani', inhalt:'Diamantring', mis:'Yasmanis Schmuckjobs (Kap. 3)'},
 {id:'c0104', typ:'Tresor', code:'0104', t:'Donovan Banks & Co. (Hinterzimmer)', ort:'Vice City', clue:'Auftragskarte und Zettel im Büro. Die Null vorne mit eintippen!', inhalt:'Amethyst-Halskette', mis:'Yasmanis Schmuckjobs (Kap. 3)'},
 {id:'c2404', typ:'Garage', code:'2404', t:'Rauls Garage (Ladebereich)', ort:'Savannah-Lagerraum, Waxman Island', clue:'Steht in den Notizen', inhalt:'Schafter V12 als Fluchtauto', mis:'First Impressions (Kap. 3)'},
 {id:'c1999', typ:'Garage', code:'1999', t:'Katzenstreu-Labor Balsero (mittleres Gebäude)', ort:'Balsero', inhalt:'2.500 $', mis:'Take Out Kitty Litter (Kap. 3)', u:1},
 {id:'c4207', typ:'Tresor', code:'4207', t:'Juwelier bei „Mall Rats“', ort:'—', clue:'Vor Ort, sonst an der Wand im Hinterzimmer nachsehen', mis:'Mall Rats', u:1},
 {id:'c3718', typ:'Tresor', code:'3718', t:'Petes Hangar, Sundown-Flugplatz (Hinterzimmer)', ort:'Leonard County', clue:'Kommt in der Mission vor', inhalt:'Beute, Pete’s KZ-59', mis:'Passing the Torch (Kap. 4)'},
 {id:'c6823', typ:'Tresor', code:'6823', t:'Brooks Boatworks (oben im Büro)', ort:'Port Gellhorn', clue:'Wandkarte im Gebäude östlich der Halle, dort stehen auch 6969 und 0300', mis:'Gang Kolt & Associates'},
 {id:'c6969', typ:'Tresor', code:'6969', t:'La Cascara Motel (Leutnantszimmer)', ort:'Port Gellhorn', clue:'Wandkarte bei Brooks Boatworks', mis:'Gang Kolt & Associates'},
 {id:'c0300', typ:'Tresor', code:'0300', t:'Kingpin Bowling (Büro hinten)', ort:'Port Gellhorn', clue:'Wandkarte bei Brooks Boatworks. Null vorne mit eintippen!', mis:'Gang Kolt & Associates'},
 {id:'c1886', typ:'Tresor', code:'1886', t:'Palmer Fishing Warehouse (oben)', ort:'Bobcat Key', clue:'Monitor im Erdgeschoss', mis:'La Polilla Negra', hinweis:'Eine Quelle nennt 1887.'},
 {id:'c1819', typ:'Tresor', code:'1819', t:'Watson Bay Safe House', ort:'Watson Bay', clue:'E-Mail am Küchencomputer, Tresor unter der Mikrowelle', mis:'La Polilla Negra'},
 {id:'c6769', typ:'Tresor', code:'6769', t:'Sunrise RV Park (Hafenlager)', ort:'Pelican Valley / Cottonmouth Lake', clue:'Notizblock in der Kingfishers-Hütte', inhalt:'ca. 5.000–5.600 $', mis:'Kingfishers'},
 {id:'c7777', typ:'Tresor', code:'7777', t:'Nova Auto Junkyard (Garagenbüro)', ort:'Hamlet', clue:'An die Wand gegenüber gemalt, auch auf dem Lowrider-Kennzeichen', inhalt:'u. a. Teniente Mañana', mis:'M7'},
 {id:'c2121', typ:'Tresor', code:'2121', t:'Farm-Fix-Methlabor', ort:'Belville / McKittrick-Farm', clue:'Notizblock auf dem Labortisch', mis:'Final Chapter'},
 {id:'c4444', typ:'Tresor', code:'4444', t:'Janjak’s Garage (Büro)', ort:'La Perle', clue:'Klebezettel am Kühlschrank', inhalt:'Bargeld, Declasse Gin Tulip, San4San KZ-59', mis:'San4San'},
 {id:'c4124', typ:'Tresor', code:'4124', t:'Illegaler Sneaker-Handel (Drip Drops, Hinterzimmer)', ort:'La Perle', clue:'Zettel im Tresor bei Drip Drops', mis:'San4San', u:1},
 {id:'c1982', typ:'Tresor', code:'1982', t:'Biker-Clubhaus (Thirsty Wolf)', ort:'Belville', clue:'Gründungsjahr auf der schwarzen Club-Fahne am Hinterausgang', mis:'Final Chapter'},
 {id:'c1965', typ:'Tresor', code:'1965', t:'Casa Guardia', ort:'Little Cuba', clue:'Wandkarte im Saber-Schifffahrtsgelände', mis:'Guardia-Brüder'},
 {id:'c1122', typ:'Tresor', code:'1122', t:'Saber Shipping Facility (Lager)', ort:'Balsero', mis:'Guardia-Brüder', hinweis:'Manche Guides nennen 1965.', u:1},
 {id:'c8046', typ:'Tresor', code:'8046', t:'Saber-Werft (Büro hinten)', ort:'Little Cuba', inhalt:'The Guardian ES18', mis:'Guardia-Brüder'},
 {id:'c9256', typ:'Tresor', code:'9256', t:'Leonida Carrier Warehouse (Büro hinten)', ort:'Balsero', clue:'Rein über die Dachluke', inhalt:'Bargeld'},
 {id:'c5800', typ:'Tresor', code:'5800', t:'Chatfield Storage & Logistics (oben)', ort:'Waxman Island', clue:'E-Mail auf dem Laptop im offenen Container', inhalt:'ca. 9.000 $', u:1},
 {id:'c44017', typ:'Tresor', code:'44017', t:'Wohnwagen am Cottonmouth Lake (unter der Mikrowelle)', ort:'Grassrivers', clue:'Weiße Markierungen auf den Postkarten und Fotos im Schlafzimmer. Fünf Ziffern!', inhalt:'Bargeld und Sammelkarte Laki Maivia (Bronze)'},
 {id:'c4242', typ:'Tresor', code:'4242', t:'Belpoint-Schiffswrack', ort:'Belpoint', inhalt:'Bargeld', u:1},
 {id:'cCLEAVES', typ:'Computer', code:'CLEAVES', t:'Computer im Forschungsposten (Krabbenlabor)', ort:'Pelican Valley', clue:'Nach dem Einschalten des Stroms draußen mit Kreide im Nebenraum auf dem Boden', inhalt:'Öffnet das Tresor-Rätsel'},
 {id:'c0072', typ:'Tresor', code:'0072', t:'Tresor neben dem Computer im Forschungsposten', ort:'Pelican Valley', clue:'Rätsel am Computer / Forschernotiz', inhalt:'Bargeld und Türcode 0212'},
 {id:'c0212', typ:'Tür', code:'0212', t:'Bootsschuppen am Forschungsposten', ort:'Pelican Valley', clue:'Zettel im Tresor 0072', inhalt:'Crabshack VF5 und Bargeld'},
 {id:'c360782', typ:'Garage', code:'360782', t:'Garage der Red Apple Orchard', ort:'Kelly County', clue:'Magazin ManlyGaze Nr. 36 auf dem Scheunenboden', inhalt:'Declasse Applesauce Bobcat'},
 {id:'c092319', typ:'Garage', code:'092319', t:'Garage am Partyhaus', ort:'Leonida Keys', inhalt:'Invetero Spiderweb Coquette', u:1},
 {id:'c62412', typ:'Tresor', code:'62412', t:'Wandtresor im verlassenen Waschsalon (Wash House)', ort:'Belville', clue:'Steht unter der Sammelkarte Delord Nathan Alford', inhalt:'Beute'},
 {id:'c9790', typ:'Tresor', code:'9790', t:'Elendshütte (Slum House)', ort:'Vice City', inhalt:'Beute', u:1},
 {id:'c7869', typ:'Tresor', code:'7869', t:'Uncle Jack’s Liquor (Hinterzimmer)', ort:'Bayside', clue:'Bekommt man beim Überfall auf den Laden', inhalt:'u. a. Sammelkarte Vanessa (Gold)'},
 {id:'c789987', typ:'Tür', code:'789987', t:'Bürotür im Black-Eagle-Lager', ort:'Balsero', inhalt:'Beute', u:1},
 {id:'c031462', typ:'Tresor', code:'031462', t:'Tresor im Büro des Black-Eagle-Lagers', ort:'Balsero', inhalt:'Black Eagle Import Kalinga .50', u:1},
 {id:'c955214', typ:'Tresor', code:'955214', t:'Spukhotel Marbelle (Erdgeschoss)', ort:'Crosstown', clue:'Alter Zettel auf dem Dach', inhalt:'Uhr Crowex Ambassador „Breakfast“ und Bargeld'},
 {id:'c92665', typ:'Garage', code:'92665', t:'Garage am Del Rio Boulevard (neben Auntie’s Place)', ort:'La Perle', clue:'Nachricht auf dem Laptop in der Bayside-Wohnung', inhalt:'Vanessas Growler und die Garage', mis:'Kapitel 3'},
 {id:'cMUFFINS', typ:'Laptop', code:'Muffins · Queen · 15', t:'Laptop in der Bayside-Wohnung 201', ort:'Bayside, Vice City', clue:'Hundefoto (Muffins), Notizblock mit gekröntem Hund (Queen), Rückseite „Class of ’15“', inhalt:'Code 92665 für Vanessas Garage', mis:'Kapitel 3'},
 {id:'c69185', typ:'Schuppen', code:'69185', t:'Schuppen am Feuerwachturm', ort:'Mount Kalaga / Stone Hills', clue:'Lila Klebezettel in der Turmhütte', inhalt:'Logbuch „Area 69 Watch Guard“', hinweis:'Ein Guide nennt 691865.', u:1},
 {id:'c6156', typ:'Garage', code:'6156', t:'Nancys Garage', ort:'Lummox County (nordöstlich von Grayson)', clue:'Monitor in der Funkturm-Hütte im Manifest Canyon', inhalt:'Nancys Crawler', u:1},
 {id:'c010317', typ:'Tür', code:'010317', t:'Bunker des Präsidenten (Sharktooth Island)', ort:'nördlich von Waning Sands', mis:'Bunker-Rätsel Präsident Russo'},
 {id:'c2975', typ:'Tresor', code:'2975', t:'Tresor im Präsidentenbunker', ort:'Sharktooth Island', inhalt:'Russos 1922-Pistole und ein Foto', mis:'Bunker-Rätsel Präsident Russo'},
 {id:'c085355', typ:'Luke', code:'085355', t:'Luke südlich vom Ammu-Nation (Big Pine)', ort:'Nord-Mariana County', inhalt:'Cold War 556 und Panzer Ridgway', mis:'Bunker-Rätsel Präsident Russo'},
 {id:'c090607', typ:'Tür', code:'090607', t:'Tür im Gehirnwäsche-Programm', ort:'IAA-Geheimbasis', u:1},
 {id:'c0612', typ:'Computer', code:'President Russo · 0612', t:'Anmeldung im Gehirnwäsche-Programm', ort:'IAA-Geheimbasis', u:1},
 {id:'c1234', typ:'Tür', code:'1, 2, 3, 4 in wechselnder Reihenfolge', t:'UFO-Bunker am South-Point-Flugplatz', ort:'South Point', hinweis:'Kein fester Code.', u:1}
],
geld: [
 {id:'gm-apollo', t:'Apollo Aggregates: Lagerhalle ausräumen', ort:'Apollo Aggregates an der Calderone Ave östlich von Hamlet (South Vice-Dale County): lange rote Halle neben drei großen Wasserbecken (Kartenknopf)', geld:'Erstes Mal rund 20.000 $, danach etwa 8.600 $ pro Runde', s:[
  'Eigenes Auto mit großem Kofferraum direkt vor die Halle stellen.',
  'Die graue Seitentür neben dem Apollo-Anhänger aufbrechen. Die Wachen drinnen sind schon tot.',
  'Alles einsammeln: Kiste draußen, Waffen, Tasche mit markierten Scheinen, Kokain in den beiden Transportern, Büros mit Bargeld und Tresor (dort liegt die Sammelkarte Leroy Rook).',
  'Volle Taschen in den Kofferraum legen und weitersammeln.',
  'Beim Hehler verkaufen: Brian (Lagerraum, nach „Laborgebühren“) oder Donnie (Wohnwagen, zahlt mehr für Kokain, nimmt nach „Unter aller Sau“ aber nichts mehr). Das Geld kommt später, Nachricht abwarten und am Briefkasten bei Jasons Haus abholen.'],
  hinweis:'Wiederholbar: Das Kokain in den Transportern kommt nach einer Weile oder nach Speichern und Laden wieder. Markierte Scheine, Büro-Bargeld, Sammelkarte und die Toten gibt es nur einmal.', m:'apollo-aggregates-money', q:'4fansites.de, 21.11.2026'},
 {id:'gm-vantrick', t:'Van-Trick: Vans durch Figurenwechsel wieder füllen', ort:'Gleiche Halle: Apollo Aggregates östlich von Hamlet (Kartenknopf)', geld:'Laut GameStar bis zu 165.000 $ pro Fuhre bei Tyrone (in Kapitel 3 getestet)', s:[
  'Geht erst ab Kapitel 2, Jason und Lucia müssen beide spielbar sein. In Kapitel 1 klappt es nicht.',
  'Mit einem eigenen Van oder Truck (Platz für 10 Taschen) hinfahren und vor der roten Halle neben dem blauen Teddybär-Van parken.',
  'Kokain aus dem Teddybär-Van vor der Halle und aus dem in der Halle holen, in den Kofferraum legen.',
  'Ein paar Schritte weggehen, dem Partner sagen, dass ihr euch aufteilt, und etwa zwei Minuten warten, bis er weit genug weg ist.',
  'Figur wechseln (Steuerkreuz rechts + R1) und sofort zurückwechseln: Die Vans sind wieder voll.',
  'Wiederholen, bis der Kofferraum voll ist. Dann den weißen Van vor der Halle genauso mit 10 Taschen füllen. 2 weitere Taschen trägt die Figur selbst, zusammen 22.',
  'Mit dem weißen Van zu Tyrone in Vice City fahren, das eigene Auto per ScooterBros-App nachholen. Tyrone zahlt sofort, die anderen Hehler später und weniger.'],
  hinweis:'Mehr Geld mit dem Van: Je mehr Kofferräume voll sind, desto mehr pro Fahrt. Darum beide Vans füllen und zu Tyrone, der am meisten zahlt. Es ist ein Glitch, Rockstar kann ihn mit einem Update entfernen. Die Beute in der Halle selbst kommt nicht wieder, nur die in den Vans.', m:'apollo-aggregates-money', q:'gamestar.de, 25.11.2026'}
],
geldInfo: 'Wiederholbare Wege, an Geld zu kommen. Achtung: Am Ende von Kapitel 1 geht der Großteil vom Bargeld verloren, nur das Familiensparkonto (BuckMe) bleibt. Angaben aus Spielezeitschriften, noch nicht selbst geprüft.',
radio: [{"id": "rs-afrobank", "t": "AfroBank FM", "f": "89.0 FM", "g": "Afrikanische Musik: Klassiker und Neues wie Amapiano", "mo": "Burna, Palmsy"}, {"id": "rs-backcountry", "t": "Back Country Radio", "f": "104.6 FM", "g": "Country", "mo": "MW (Morgan Wallen), Delta Dawne (Lana Del Rey)"}, {"id": "rs-circoloco", "t": "CircoLoco Records Radio", "f": "87.7 FM", "g": "Elektronische Tanzmusik: House und Techno", "mo": "Seth Troxler, Antonio Carbonaro"}, {"id": "rs-cocoteo", "t": "Cocoteo FM", "f": "105.9 FM", "g": "Moderne Latin-Musik: Reggaeton, Dembow, Bachata, Merengue", "mo": "El Martillo (Bad Bunny), La Gata (RaiNao)"}, {"id": "rs-dirtysouth", "t": "Dirty South Classics", "f": "94.8 FM", "g": "Rap und Hip-Hop-Klassiker aus den Südstaaten", "mo": "Trick, Trina"}, {"id": "rs-emotion", "t": "Emotion 98.3", "f": "98.3 FM", "g": "Soft Rock und Power-Balladen", "mo": "Doug Van Dyke (Doug Stanhope)"}, {"id": "rs-flash", "t": "Flash FM", "f": "97.9 FM", "g": "Pop", "mo": "Robyn, Alex Consani"}, {"id": "rs-gloriana", "t": "Gloriana Blues Radio", "f": "107.3 FM", "g": "Blues", "mo": "Keith Richards, Buddy Guy"}, {"id": "rs-honey", "t": "Honey FM", "f": "90.0 FM", "g": "R&B und Soul, vor allem 90er", "mo": "Chilli, T-Boz"}, {"id": "rs-kaleido", "t": "Kaleidoscope FM", "f": "103.1 FM", "g": "Bunte Mischung: Musik aus aller Welt, Synth-Pop, ungewöhnliche Coverversionen", "mo": "Jeremy Irons"}, {"id": "rs-jazz", "t": "Leonida Jazz Radio", "f": "100.5 FM", "g": "Jazz und Jazz-Fusion", "mo": "DJ Randy (Randy Brecker), DJ Stanley (Stanley Clarke)"}, {"id": "rs-laola", "t": "Radio La Ola", "f": "106.5 FM", "g": "Klassische Latin- und Karibik-Musik: Salsa, kubanische Musik, Merengue", "mo": "Gloria und Emilio Estefan"}, {"id": "rs-onu", "t": "Radio On-U", "f": "95.5 FM", "g": "Dub und Reggae", "mo": "Adrian Sherwood"}, {"id": "rs-stockyard", "t": "Stockyard FM", "f": "88.1 FM", "g": "Indie, Dance, House und Elektro", "mo": "Victoria (PinkPantheress), Harrison (The Dare)"}, {"id": "rs-symphony", "t": "Symphony FM", "f": "96.0 FM", "g": "Klassik", "mo": "Yuja Wang"}, {"id": "rs-chamber", "t": "The Chamber 106.6", "f": "106.6 FM", "g": "Metal, Klassiker ab den 80ern", "mo": "DJ Kerry (Kerry King), DJ Tom (Tom Araya)"}, {"id": "rs-wipe", "t": "The Wipe", "f": "92.0 FM", "g": "Talk-Radio mit Satire über Leonida"}, {"id": "rs-vrock", "t": "V-Rock", "f": "99.9 FM", "g": "Classic Rock und Hard Rock", "mo": "The Buck (Lindsey Buckingham), Skipper McD (Michael McDonald)"}, {"id": "rs-vcrr", "t": "VCRR", "f": "92.3 FM", "g": "Aktueller Rap und Trap", "mo": "JT, DJ Stevie J"}, {"id": "rs-vcfm", "t": "Vice City FM", "f": "102.2 FM", "g": "80er-Pop", "mo": "DJ Al (Weird Al Yankovic), Madame Brigitte (Brigitte Nielsen)"}, {"id": "rs-wktt", "t": "WKTT", "f": "1066 AM", "g": "Talk-Radio mit politischer Satire"}, {"id": "rs-worldwide", "t": "Worldwide FM", "f": "90.1 FM", "g": "Jazz, Soul, House und Musik aus aller Welt", "mo": "Gilles Peterson"}, {"id": "rs-vault", "t": "The Vault Radio", "f": "87.3 FM", "g": "Club-Musik: Dance, Elektro, Rave-Mixe (wie im Club)", "mo": "DJ Pretzel", "geheim": 1, "m": "the-vault-poster", "wie": "Versteckter Sender. Im Club The Vault in Downtown Vice City (einen Block westlich vom Nine1Nine) die erste Treppe hoch: Vor dir hängen zwei Plakate. Das The-Vault-Plakat (Gasmaske) mit WAiNK scannen. Danach ist der Sender dauerhaft in der Senderliste."}, {"id": "rs-sniper", "t": "The Sniper of La Perle", "f": "On Demand", "g": "Haitianische und karibische Musik, Mixtape von Kodak Black (präsentiert von Michaël Brun)", "mo": "Kodak Black", "geheim": 1, "m": "the-sniper-of-la-perle-2", "wie": "Versteckte Playlist. 4 Plakate mit WAiNK scannen: Plakat 1: Jack of Hearts (Boobies Stripclub, Crosstown) oben im Aufnahmeraum auf einem Kasten, erst ab Kapitel 3. Plakat 2: Aunt Zola's Soul Food (La Perle, südwestlich von Tyrone) links an der Wand drinnen. Plakat 3: Twa Ponya Tattoo (La Perle) auf dem kleinen Tisch rechts neben der Tür. Plakat 4: Drip Drops (Kleiderladen, La Perle) auf der Theke vorn. Die Nummern sind wie auf der Karte. Danach läuft sie unter On Demand an fast jedem Radio. Alle 4 Plakate sind auf der Karte (Besondere Playlists)."}],
radioInfo: "Alle 24 Sender: 22 normale (davon 2 Talk-Sender) und 2 versteckte zum Freischalten. Radio im Auto: Steuerkreuz links halten, mit R1/L1 durchschalten. Zu Fuß geht es über Kopfhörer am Handy. Einen Hardstyle-Sender gibt es nicht. Am härtesten elektronisch sind CircoLoco Records Radio (House, Techno) und das versteckte The Vault Radio (Rave, Club).",
radioQ: "GTA Wiki (Fandom) nach Rockstar Games, videogameschronicle.com (19.11. und 26.11.2026)",
garagen: [
 {id:'g-mitchell', t:'Mitchell Auto Center', ort:'Kelly County, östlich von Port Gellhorn', preis:4000, art:'kauf'},
 {id:'g-persistence', t:'Persistence Road Garage', ort:'Belville, Leonard County', preis:7600, art:'kauf'},
 {id:'g-7th', t:'7th Avenue Garage', ort:'östlich vom Flughafen VCIA', preis:12000, art:'kauf'},
 {id:'g-storenbolt', t:'Store n’ Bolt', ort:'Norden von Ambrosia', preis:16800, art:'kauf'},
 {id:'g-wyatt', t:'Wyatt Motors', ort:'Mitte von Ambrosia', preis:21600, art:'kauf', hinweis:'Eine Quelle nennt 21.500 $.'},
 {id:'g-velarota', t:'Vela Rota Drive Garage', ort:'Capri', preis:24000, art:'kauf'},
 {id:'g-bonita', t:'Bonita Court Garage', ort:'Washington Island, Vice Beach', preis:34000, art:'kauf'},
 {id:'g-atlantic', t:'Atlantic Court Garage', ort:'Ocean Beach, Vice Beach', preis:40000, art:'kauf'},
 {id:'g-station', t:'Port Gellhorn Station Garage', ort:'Port Gellhorn', preis:0, art:'story', wie:'Kapitel 2, nach „Daily Driver“ von Moses geschenkt', platz:1},
 {id:'g-thompson', t:'Thompson Court Garage', ort:'Ocean Beach', preis:0, art:'story', wie:'Kapitel 4, „Company Cars“', platz:2},
 {id:'g-ne15', t:'NE 15th Street Garage', ort:'Stockyard, Vice City', preis:0, art:'story', wie:'Kapitel 5, „Operation Savage Glory“', platz:2},
 {id:'g-pegassi', t:'Pegassi Residences Garage', ort:'Tequesta, Vice City', preis:0, art:'story', wie:'Kapitel 5, „Operation Savage Glory“', platz:3},
 {id:'g-delrio', t:'Del Rio Boulevard Garage', ort:'La Perle', preis:0, art:'code', wie:'Code 92665 vom Laptop (Kapitel 3), mit Vanessas Growler', platz:1},
 {id:'g-paradise', t:'Paradise Garage', ort:'Watson Bay', preis:0, art:'bonus', wie:'Nur Ultimate Edition (Kapitel 2, Mud Club mit Wyman). Mit Waffenschrank und Hehler-Abgabe, dazu der ’67 Dominator Buggy'},
 {id:'g-shore', t:'Shore Court Garage', ort:'Shore Drive, Ocean Beach', preis:0, art:'bonus', wie:'Vorbesteller-Paket „Vintage Vice City“ (ab Kapitel 3), mit ’55 Vapid Stanier'},
 {id:'g-gtaplus', t:'GTA+ Garage Crosstown', ort:'Crosstown', preis:0, art:'bonus', wie:'Nur mit GTA+ (Abo), ab Kapitel 3, mit ’90 Elegy'}
],
unterkuenfte: [
 {t:'Jasons Haus', ort:'Key Lento', wie:'Kapitel 1, gehört Brian. Am Ende von Kapitel 1 weg.'},
 {t:'Starlet Motel', ort:'Port Gellhorn', wie:'Kapitel 2. Nach „Checking Out“ weg.'},
 {t:'Bayside Apartments 201', ort:'Bayside', wie:'Kapitel 3, „Welcome to Vice City“. Nach Kapitel 3 weg.'},
 {t:'Y Hotel, Zimmer 701', ort:'Washington Beach', wie:'Kapitel 4.'},
 {t:'Pegassi Residences', ort:'Tequesta', wie:'Kapitel 5, nach „Operation Savage Glory“.', u:1}
],
garagenInfo: 'Garagen kauft man in der Handy-App „Vice City Real Estate“. Sie wird in Kapitel 2 nach „Daily Driver“ freigeschaltet. Jede gekaufte Garage hat Platz für 1 Auto. Alle 8 zusammen kosten 160.000 $ und geben die Trophäe „Little Boxes“. Häuser kann man nicht kaufen.',
laptop: {
 titel:'Laptop-Rätsel: Vanessas Growler',
 schritte:[
  'Kapitel 3: In der Bayside-Wohnung 201 (Bayside, Vice City) umsehen, nachdem Jason und Lucia die Schlüssel haben.',
  'Erster Hinweis: Gerahmtes Foto eines Dobermanns mit rosa Halsband, beschriftet „Muffins“ (Tisch/Regal bei der Flamingo-Tapete).',
  'Zweiter Hinweis: Notizblock mit einem gekrönten Hund (Queen), im Schlafzimmer am Schminktisch. Umdrehen: „Class of ’15“ (15).',
  'Laptop öffnen (Schlafzimmer bzw. kleiner Raum hinter Glastüren) und Passwort eingeben: Muffins · Queen · 15. Je nach Fassung aus drei Listen wählen oder ohne Leerzeichen eintippen: MuffinsQueen15.',
  'In WhatUp die Nachricht von „Unknown“ lesen: In La Perle neben „Auntie’s Place“ mit 92665 die Garage öffnen. Der Code landet auch in den Notizen.',
  'Nach La Perle fahren (Süden, nahe TWA Ponya Tattoo): Hinterhof-Parkplatz, graues Rolltor unter einer rosa Schleife an der Wand. Am Tastenfeld 92665 eingeben.',
  'Vanessas rosa Pfister Growler und die Garage gehören jetzt dir. Laut einer Quelle sofort angemeldet, laut einer anderen im Pay ’n’ Spray kostenlos anmelden.'
 ],
 hinweis:'Gleich in Kapitel 3 machen. Ob der Laptop nach dem Auszug am Ende von Kapitel 3 noch geht, ist nicht bestätigt.',
 m:'pfister-growler-vanessa-s'
}
};
/* Fahrzeugklassen der Gratis-Autos (Reihenfolge = Anzeige) */
window.EXTRAS.klassen = ['Hypercars','Sportwagen','Tuner & Drift','Muscle-Cars','Klassiker','SUVs, Geländewagen & Pick-ups','Panzer','Sonstige'];
(function(){
  const K = {
    'emerus-red':'Hypercars','emerus-purple':'Hypercars','thrax':'Hypercars','thrax-trailer':'Hypercars',
    'growler':'Sportwagen','coquette':'Sportwagen','sultan':'Sportwagen','ult-cheetah':'Sportwagen',
    'penumbra-ff':'Tuner & Drift','penumbra-shirley':'Tuner & Drift','drifter-elegy':'Tuner & Drift','pixel-elegy':'Tuner & Drift','gtaplus-elegy':'Tuner & Drift',
    'turbo-ruiner':'Muscle-Cars','firebug':'Muscle-Cars','gin-tulip':'Muscle-Cars','vamos':'Muscle-Cars','devils-rope':'Muscle-Cars','driveshaft':'Muscle-Cars',
    'sentinel':'Klassiker','stanier':'Klassiker',
    'toros':'SUVs, Geländewagen & Pick-ups','applesauce':'SUVs, Geländewagen & Pick-ups','crawler-nancy':'SUVs, Geländewagen & Pick-ups','caracara':'SUVs, Geländewagen & Pick-ups','bison-sheriff':'SUVs, Geländewagen & Pick-ups','ult-buggy':'SUVs, Geländewagen & Pick-ups',
    'ridgway':'Panzer','rhino':'Panzer'
  };
  for (const a of window.EXTRAS.autos) a.kl = K[a.id] || 'Sonstige';
})();
/* Verbindung Extras -> Missionen (englischer Missionsname ohne Klammerzusatz) */
(function(){
  const L = {
    c0420:'Lab Fees', c7700:'Lab Fees', c2727:'Steal Vehicles for Moses', c2008:'Afternoon Delight', c6499:'Hit Avery Pawn',
    c0300:'Hit Kingpin Bowling', c1680:"Yasmani's Jewelry Jobs", c6815:"Yasmani's Jewelry Jobs", c0104:"Yasmani's Jewelry Jobs",
    c2404:'First Impressions', c1999:'Take Out Kitty Litter', c4207:'Mall Rats', c3718:'The Last Mile: Passing the Torch',
    c92665:'Welcome to Vice City', cMUFFINS:'Welcome to Vice City', c44017:'Find the Lost Drugs',
    'penumbra-shirley':["Get Shirley's Rum",'Steal the Scooter'], vamos:'Steal Vehicles for Moses', sultan:"Collect Moses' Gift",
    growler:'Welcome to Vice City', ult_buggy:'Thrillbillies'
  };
  for (const list of [window.EXTRAS.codes, window.EXTRAS.autos]) for (const x of list) {
    const v = L[x.id] || L[x.id.replace(/-/g,'_')]; if (v) x.ms = Array.isArray(v) ? v : [v];
  }
})();
