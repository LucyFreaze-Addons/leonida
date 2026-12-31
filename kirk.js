/* Kirks Skunk-Ape-Reihe (Wunsch Cheffe 16.12.): drei Missionen mit Vorschritten und Karten-Knöpfen je Schritt.
   Quellen: powerpyx.com (alle drei Missionen, Bigfoot), videogameschronicle.com (Flyer, Figuren). Stand 16.12.2026.
   MISSION_CHAIN: zusammengehörende Missionen. STEP_PLACES: Kartenpunkte je Schritt (Index ab 0). MISSION_TAGS: zusätzliche Suchwörter. */
(() => {
const K1 = 'Skunk Apeology 101', K2 = 'Search for Tree Effigies', K3 = 'Help Kirk Find Mr. Mangrove';
/* Baumfiguren von Nord nach Süd nummeriert */
const FIG = ['skunk-ape-effigy-130','skunk-ape-effigy-055','skunk-ape-effigy-057','skunk-ape-effigy-056','skunk-ape-effigy-131','skunk-ape-effigy-097','skunk-ape-effigy-132','skunk-ape-effigy-077','skunk-ape-effigy-134','skunk-ape-effigy-133','skunk-ape-effigy-441'];
window.MARKER_NR = Object.assign(window.MARKER_NR || {}, Object.fromEntries(FIG.map((id, i) => [id, i + 1])));
const tag = 'kirk skunk ape bigfoot sasquatch mr. mangrove sumpfaffe baumfigur baumfiguren tree effigy effigies';
window.MISSION_TAGS = Object.assign(window.MISSION_TAGS || {}, {[K1]: tag, [K2]: tag, [K3]: tag,
  'Skunk Apeology 101': 'bigfoot kirks drei missionen',
  'Search for Tree Effigies': 'bigfoot kirks drei missionen',
  'Help Kirk Find Mr. Mangrove': 'bigfoot kirks drei missionen',
  'Talking Parrot': 'papagei parrot three sheets liquor exotic animals vogel versteck geld stash shirley',
  'Dolores the Snake': 'dolores schlange snake python eier nest jasons haus treppe',
  'Chase and the Furry': 'furry fuchs fox furverts apex spirit kostüm costume anzug no paws clause schlamm dw-9',
  'Manhunt': 'saw jigsaw menschenjagd sprengstoff halsband hyde island',
  'Los Santos Boat': 'michael de santa gta 5 gta v jacht marquis',
  'GTA Theme Keyboard': 'piano klavier musik melodie gta 4 vice city',
  'Ghostbusters Car': 'ghostbusters ecto-1 geisterjäger halloween',
  'Ninja Turtles': 'tmnt teenage mutant ninja turtles splinter schildkröten',
  'Tommy Vercetti Gnome': 'tommy vercetti zwerg gnome gartenzwerg',
  'Exploding Whale': 'wal whale explodiert strand',
  'Haunted Car': 'geist geisterfrau nebelstraße nebel spukauto geist ghost la llorona nebel fog spuk',
  'Ratman Suit': 'ratman ratface batman kostüm costume anzug outfit furry superheld'});
window.MARKER_TAGS = Object.assign(window.MARKER_TAGS || {}, Object.fromEntries([...FIG, 'skunk-apeology-101', 'skunk-ape-flyer', 'skunk-ape-poster', 'skunk-ape-sighting', 'easter-egg-skunk-ape-attack-video', 'bigfoot'].map(id => [id, tag])));
Object.assign(window.MARKER_TAGS, Object.fromEntries(['voice-in-the-sewer','strange-voice-in-the-sewer','man-in-the-sewer','man-in-the-sewer-dna'].map(id => [id, 'gully mann im gully seltsame stimme nichtspüler noflushers wasserbehörde dna andrew node drain'])));
Object.assign(window.MARKER_TAGS, Object.fromEntries(['vapid-dominator-gt','vapid-dealership','capri-classic'].map(id => [id, 'mustang ford mustang dominator gt cabrio convertible muscle car'])));
window.MISSION_CHAIN = Object.assign(window.MISSION_CHAIN || {}, {[K1]: [K1, K2, K3], [K2]: [K1, K2, K3], [K3]: [K1, K2, K3]});

const ST = window.MISSION_STEPS, SE = window.MISSION_STEPS_EN = window.MISSION_STEPS_EN || {};
ST[K1] = {s: [
  'Einen Skunk-Ape-Flyer von Kirk ansehen: in Skeeter’s Bar in Hamlet oder im Rusty Anchor in Key Lento.',
  'Kirk über die Kontakte im Handy anrufen. Danach ist der Treffpunkt markiert.',
  'Nachts zu Kirk und seinem Truck im Sumpf von Mariana County. Ist es noch hell, im Bett schlafen, bis es Nacht ist.',
  'Kirks Drohne durch den Sumpf folgen und dem Geräusch nachgehen.',
  'Nach Mr. Mangrove suchen und ihn bis zum Waldrand verfolgen.',
  'Die Figur am Baum untersuchen und zum Truck zurückgehen. Unterwegs rammt dich ein Wildschwein, Kirk hilft dir.'],
  t: 'Belohnung: 1.000 $. Mit Jason oder Lucia spielbar, nur nachts. Überleg dir die Figur vorher: Laut PowerPyx geht Teil 3 nur mit der Figur, die Teil 1 und 2 gemacht hat. Im Dunkeln hilft die Taschenlampe im Waffenrad. Die Reihe kann auch ohne Flyer beginnen, wenn du dem Skunk Ape zufällig begegnest.'};
SE[K1] = {s: [
  'Look at one of Kirk’s Skunk Ape flyers: in Skeeter’s bar in Hamlet or in the Rusty Anchor in Key Lento.',
  'Call Kirk from your phone contacts. The meeting point is then marked.',
  'Go to Kirk and his truck in the Mariana County swamp at night. If it is still light, sleep in your bed until night.',
  'Follow Kirk’s drone through the swamp and investigate the sound.',
  'Search for Mr. Mangrove and chase him to the edge of the woods.',
  'Inspect the figure on the tree and walk back to the truck. On the way a wild boar rams you and Kirk helps you.'],
  t: 'Reward: $1,000. Playable with Jason or Lucia, nights only. Choose your character with care: according to PowerPyx part 3 only works with the character who did parts 1 and 2. The flashlight in the weapon wheel helps in the dark. The series can also start without a flyer if you run into the Skunk Ape by chance.'};
ST[K2] = {s: [
  'Nach Teil 1 weiterspielen, bis Kirk eine SMS schreibt. Das kann eine Weile dauern.',
  'Zum großen Suchgebiet im Pelican Valley in Mariana County. Manche Figuren liegen hinter Wasser, ein Sumpfboot hilft.',
  '3 Baumfiguren finden und untersuchen, die Reihenfolge ist egal. Auf der Karte sind 11 mögliche Orte eingetragen, von Nord nach Süd nummeriert. Du brauchst nur drei im markierten Suchgebiet. Nach der dritten ist die Mission automatisch fertig.'],
  t: 'Keine Belohnung, aber nötig für Teil 3. Am besten nachts suchen, dann sieht man das orange Leuchten der Figuren besser. Mit Jason oder Lucia spielbar. Nicht belegt ist, ob alle 11 Orte im Suchgebiet liegen.'};
SE[K2] = {s: [
  'After part 1 keep playing until Kirk texts you. This can take a while.',
  'Go to the large search area in Pelican Valley, Mariana County. Some figures are across water, an airboat helps.',
  'Find and inspect 3 tree figures in any order. The map shows 11 possible spots, numbered from north to south. You only need three inside the marked search area. After the third the mission completes automatically.'],
  t: 'No reward, but required for part 3. Best searched at night, when the orange glow of the figures is easier to see. Playable with Jason or Lucia. Not confirmed: whether all 11 spots are inside the search area.'};
ST[K3].t = 'Ab Kapitel 2, nur nachts. Laut PowerPyx nur mit der Figur, die Teil 1 und 2 gemacht hat. Das Betäubungsgewehr darfst du behalten.';
if (SE[K3]) SE[K3].t = 'From chapter 2, nights only. According to PowerPyx only with the character who did parts 1 and 2. You keep the tranquilizer rifle.';

Object.assign(window.MISSION_DESC, {
  [K1]: 'Kirk sucht im Sumpf den Skunk Ape, den er Mr. Mangrove nennt. Ein Flyer in der Kneipe führt dich zu ihm.',
  [K2]: 'Kirk will mehr Spuren vom Skunk Ape und schickt dich zu den seltsamen Figuren an den Bäumen.'});
Object.assign(window.MISSION_DESC_EN = window.MISSION_DESC_EN || {}, {
  [K1]: 'Kirk is looking for the Skunk Ape in the swamp and calls it Mr. Mangrove. A flyer in the bar leads you to him.',
  [K2]: 'Kirk wants more traces of the Skunk Ape and sends you to the strange figures on the trees.'});

const fig = FIG.map((id, i) => [id, 'Figur ' + (i + 1)]);
window.STEP_PLACES = Object.assign(window.STEP_PLACES || {}, {
  [K1]: {0: [['skeeter-s', 'Flyer: Skeeter’s Bar (Hamlet)'], ['the-rusty-anchor', 'Flyer: Rusty Anchor (Key Lento)'], ['skunk-ape-flyer', 'Weiterer Flyer laut Karte'], ['skunk-ape-poster', 'Plakat laut Karte']],
         2: [['skunk-apeology-101', 'Treffpunkt mit Kirk']]},
  [K2]: {2: fig},
  [K3]: {0: [['safe-code-44017', 'Cottonmouth Lake (ungefähr)']]}});
Object.assign(window.MISSION_PLACES, {
  [K1]: [['skeeter-s', 'Start: Flyer in Skeeter’s Bar'], ['skunk-apeology-101', 'Treffpunkt mit Kirk'], ['skunk-ape-flyer', 'Weiterer Flyer laut Karte'], ['skunk-ape-poster', 'Plakat laut Karte']],
  [K2]: fig});
Object.assign(window.MISSION_PLACE_LABEL_EN = window.MISSION_PLACE_LABEL_EN || {}, {
  'Flyer: Skeeter’s Bar (Hamlet)': 'Flyer: Skeeter’s bar (Hamlet)', 'Flyer: Rusty Anchor (Key Lento)': 'Flyer: Rusty Anchor (Key Lento)', 'Weiterer Flyer laut Karte': 'Another flyer per map', 'Plakat laut Karte': 'Poster per map',
  'Treffpunkt mit Kirk': 'Meeting point with Kirk', 'Start: Flyer in Skeeter’s Bar': 'Start: flyer in Skeeter’s bar', 'Cottonmouth Lake (ungefähr)': 'Cottonmouth Lake (approx.)'}, Object.fromEntries(FIG.map((_, i) => ['Figur ' + (i + 1), 'Figure ' + (i + 1)])));
})();
/* Untermissionen (Wunsch Cheffe 16.12.): {Untermission: Hauptmission}. Stehen eingerückt, die Suche zeigt immer beide. */
window.MISSION_SUB = Object.assign(window.MISSION_SUB || {}, {'Project Rumba': "President Russo's Bunkers"});
window.MISSION_CHAIN = Object.assign(window.MISSION_CHAIN || {}, {"President Russo's Bunkers": ["President Russo's Bunkers", 'Project Rumba'], 'Project Rumba': ["President Russo's Bunkers", 'Project Rumba']});
/* Rauls Reihe (Wunsch Cheffe 19.12.): Brian (Triff die Heders) als Anfang, alle weiteren Raul-Missionen aus Kapitel 3 eingerückt darunter.
   MISSION_ORD merkt sich die Story-Reihenfolge für „Als Nächstes“. Der Überfall selbst bleibt am Kapitelende (Punkt ohne Rückkehr). */
(() => {
  const A = 'Meet the Heders', K = ['Car Service', 'First Impressions', 'Crosstown Traffic', 'Credit Check', 'Sinfrontera National Bank', 'Security Expert', 'Heist Planning', 'Company Property', "Raul's Next Job", 'Safe Word', 'The Missing Link', 'Hidden Charges'];
  const bs = l => (l.split('|')[2] || '').replace(/ \(.*\)$/, '').trim();
  let L = (window.MISSIONS_RAW || '').split('\n');
  window.MISSION_ORD = {}; L.forEach((l, i) => { const p = l.split('|'); if (p[2]) window.MISSION_ORD['ms:' + p[0] + '|' + p[2]] = i; });
  const all = [A, ...K, 'The Cartel Heist', 'Ocean Beach', 'Heavy Lifting', 'Making Gainz'];
  for (const n of all) window.MISSION_CHAIN[n] = all;
  for (const n of K) window.MISSION_SUB[n] = A;
  const Z = K.map(n => L.find(l => bs(l) === n)).filter(Boolean);
  L = L.filter(l => !Z.includes(l)); const a = L.findIndex(l => bs(l) === A);
  if (a < 0) return;
  L.splice(a + 1, 0, ...Z); window.MISSIONS_RAW = L.join('\n');
})();
/* Serienmörder (Wunsch Cheffe 17.12.): Easter Egg als Überschrift, die zwei Fremden-Missionen eingerückt darunter, der Reihe nach */
(() => {
  const E = 'Serial Killer of Port Gellhorn', A = "Gellhorn's Missing Tourists", B = 'Missing Person', K = [A, B];
  Object.assign(window.MISSION_SUB, {[A]: E, [B]: E});
  Object.assign(window.MISSION_CHAIN, {[E]: K, [A]: K, [B]: K});
  const L = (window.MISSIONS_RAW || '').split('\n'), e = L.findIndex(l => l.split('|')[2] === E);
  if (e < 0) return;
  const z = L.splice(e, 1)[0], a = L.findIndex(l => l.split('|')[2] === A);
  L.splice(a < 0 ? e : a, 0, z); window.MISSIONS_RAW = L.join('\n');
})();
/* Suche: So ähnlich heißen die Missions-Karten im Spiel, wenn sie anders heißen als die Mission (Cheffe 20.12.: „Drehe das Musikvideo“ = Cooties). Übersetzt, nicht im Spiel geprüft. */
for (const [n, w] of Object.entries({
  "Thrillbillies": "schau dir den mud club an schlammclub",
  "Twist Wrist, Smash, Grab": "begleite billy bei einem job hilf",
  "Mall Rats": "begleite billy bei einem job hilf",
  "Hometown Heroes": "begleite billy bei einem job hilf",
  "Veteran Hunted": "triff bret",
  "Missing Person": "kehre zum trophäenraum zurück",
  "Dealer's Choice": "geh zu dre'quan triff besuche",
  "Meet the Heders": "triff brian und lori",
  "Car Service": "stiehl das auto für raul klau",
  "First Impressions": "triff raul treffen mit raul",
  "Crosstown Traffic": "triff raul triff karim",
  "Credit Check": "triff rauls crew",
  "Sinfrontera National Bank": "späh die bank aus kundschafte auskundschaften",
  "Safe Word": "stiehl den übungstresor übungssafe klau tresor safe",
  "Hidden Charges": "bereite den sprengstoff vor sprengladungen vorbereiten",
  "Dubious Provenance": "besuche den antiquitätenladen geh zum",
  "Mami Knows Best": "triff mia besuche",
  "Here, Kitty Kitty": "sprich mit tyrone rede",
  "Spin On This": "leg die labore still schließe zerstöre drogenlabore",
  "Top Billing": "sieh dir die real dimez an schau auftritt",
  "Boobie Time": "sprich mit boobie rede",
  "Dale Mamba": "stiehl den declasse mamba gt klau",
  "Mansion Thrax": "stiehl den truffade thrax klau",
  "Delivery Day": "triff randy",
  "Join a Street Race": "yago",
  "Bumper to Bumper": "hilf yago trainiere unterrichte mentor",
  "Ride Or Die": "triff dre'quan",
  "Cooties": "drehe das musikvideo dreh ein musikvideo drehen mach",
  "South Leonida Real Estate": "triff mia",
  "This is a Free Call From…": "hol shayna ab",
  "Bricked Up": "kehre zur wohnung zurück apartment",
  "Buddy?": "sieh nach kyle schau",
  "The Impaler": "stiehl den impaler klau pfähler polizeiauto streifenwagen sheriff",
  "Brother To Brother": "unterstütze yago hilf",
  "Maritime Dispute": "schau bei kentons laden vorbei besuche geschäft",
  "Peach!": "nimm an der cellerica-aufnahme teil einführung initiation",
  "Read the Label": "hol den cellerica-van zurück transporter lieferwagen",
  "Puff Puff Pass": "treffen am lagerhaus triff lagerhalle zug zug weiter cellerica andy cecilia",
  "Trial by Tire": "triff den audacity-ingenieur ingenieurin",
  "Quit Your Job, Sell Your House": "hilf papa audacity",
  "Catching a Whale": "hilf papa audacity",
  "The Audacity": "besuche die launchparty startparty geh zur launch-party",
  "The Cartel Heist": "starte den überfall beginne raubüberfall",
  "Company Cars": "sprich mit dem concierge rede",
  "Lawyer Up": "triff abe gonzalez",
  "Party Hard": "arbeite als personenschutz personenschützer leibwächter",
  "Heavy Lifting": "bring raul die festplatte",
  "Photo/Shoot": "drehe einen werbespot dreh ein promo",
  "Bad Driver!": "finde felipe such",
  "Making Gainz": "rauls plan",
  "Blood Sweat and Gear": "trainiere training fitnessstudio",
  "Too Much Baggage": "späh den flughafen aus kundschafte auskundschaften",
  "Watch It": "triff dre'quan",
  "Amateur Hour": "trainiere training",
  "Cash Injections": "häng mit nate ab triff",
  "Dirty Work": "kümmere dich um raina",
  "Nate Will Be in Touch": "hilf kordells crew",
  "Adventures in Babysitting": "arbeite als security für andrés sicherheitsdienst",
  "Fresh Evidence": "triff dre'quan",
  "Child's Play": "rette rafa vor den entführern",
  "Power Play": "hilf kordells crew",
  "Close Surveillance": "spioniere die bodybuilder aus beobachte",
  "Delivery Method": "hilf andrea",
  "Team Building": "triff kordell",
  "Fully Catered": "stiehl einen catering-truck klau cateringwagen",
  "Headliners": "hilf bei der launchparty launch-party",
  "VCIA Takedown": "starte den flughafenüberfall flughafen-überfall beginne",
  "That's Where The Money Is…": "warte im café cafe",
  "The Last Mile: Passing the Torch": "hol petes flugzeug zurück berge",
  "The Last Mile: Backseat Pilot": "liefere pakete aus",
  "Sunset": "geh zur rezeption empfang",
  "Doggie Bag": "triff vinny",
  "VC Baby": "sprich mit mattia rede",
  "Honest Abe": "verhandle mit abe deal aushandeln",
  "Protective Custody": "triff abe",
  "The Final Flush": "triff dich bei frank's waffles treffen",
  "Bring Out the Chimp": "hilf die schimpansen zu retten",
  "Sisters of the Sea": "hilf den orca zu befreien",
  "Twin Flames": "leg die fracking-anlage still schließe",
  "Dodo Rise": "triff den dodos-kontakt kontaktperson",
  "Scarlet Sun": "kehre zu scarlet zurück",
})) window.MISSION_TAGS[n] = ((window.MISSION_TAGS[n] || '') + ' ' + w).trim();
/* Name der Missions-Karte im Spiel, steht unter dem Titel (nur Deutsch). ! = vom Cheffe im Spiel gesehen, sonst aus dem Englischen übersetzt und mit „etwa“ gezeigt. */
window.MISSION_KARTE = {
  "Thrillbillies": "Schau dir den Mud Club an",
  "Twist Wrist, Smash, Grab": "!Begleite Billy bei einem Job",
  "Mall Rats": "!Begleite Billy bei einem Job",
  "Hometown Heroes": "!Begleite Billy bei einem Job",
  "Veteran Hunted": "Triff Bret",
  "Missing Person": "Kehre zum Trophäenraum zurück",
  "Dealer's Choice": "Geh zu Dre’Quan",
  "Meet the Heders": "Triff Brian und Lori",
  "Car Service": "Stiehl das Auto für Raul",
  "First Impressions": "Triff Raul",
  "Crosstown Traffic": "Triff Raul oder Triff Karim",
  "Credit Check": "Triff Rauls Crew",
  "Sinfrontera National Bank": "Kundschafte die Bank aus",
  "Safe Word": "Stiehl den Übungstresor",
  "Hidden Charges": "Bereite den Sprengstoff vor",
  "Dubious Provenance": "Besuche den Antiquitätenladen",
  "Mami Knows Best": "Triff Mia",
  "Here, Kitty Kitty": "Sprich mit Tyrone",
  "Spin On This": "Leg die Labore still",
  "Top Billing": "Sieh dir die Real Dimez an",
  "Boobie Time": "Sprich mit Boobie",
  "Dale Mamba": "Stiehl den Declasse Mamba GT",
  "Mansion Thrax": "Stiehl den Truffade Thrax",
  "Delivery Day": "Triff Randy",
  "Bumper to Bumper": "Trainiere Yago",
  "Ride Or Die": "Triff Dre’Quan",
  "South Leonida Real Estate": "Triff Mia",
  "This is a Free Call From…": "!Hole Shayna ab",
  "Bricked Up": "!Kehre zum Apartment zurück",
  "Buddy?": "Sieh nach Kyle",
  "The Impaler": "!Stiehl den Impaler",
  "Brother To Brother": "Unterstütze Yago",
  "Maritime Dispute": "Schau bei Kentons Laden vorbei",
  "Peach!": "Nimm an der Cellerica-Aufnahme teil",
  "Read the Label": "Hol den Cellerica-Van zurück",
  "Puff Puff Pass": "!Begib dich zum Lagerhaus",
  "Trial by Tire": "Triff den AudaCity-Ingenieur",
  "Quit Your Job, Sell Your House": "Hilf Papa Audacity",
  "Catching a Whale": "Hilf Papa Audacity",
  "The Audacity": "Besuche die Launch-Party",
  "The Cartel Heist": "Starte den Überfall",
  "Company Cars": "Sprich mit dem Concierge",
  "Lawyer Up": "Triff Abe Gonzalez",
  "Party Hard": "Arbeite als Personenschutz",
  "Heavy Lifting": "Bring Raul die Festplatte",
  "Photo/Shoot": "Drehe einen Werbespot",
  "Bad Driver!": "Finde Felipe",
  "Making Gainz": "Rauls Plan",
  "Blood Sweat and Gear": "Trainiere",
  "Too Much Baggage": "Kundschafte den Flughafen aus",
  "Watch It": "Triff Dre’Quan",
  "Amateur Hour": "Trainiere",
  "Cash Injections": "Häng mit Nate ab",
  "Dirty Work": "Kümmere dich um Raina",
  "Nate Will Be in Touch": "Hilf Kordells Crew",
  "Adventures in Babysitting": "Arbeite als Security für Andrés",
  "Fresh Evidence": "Triff Dre’Quan",
  "Child's Play": "Rette Rafa vor den Entführern",
  "Power Play": "Hilf Kordells Crew",
  "Close Surveillance": "Spioniere die Bodybuilder aus",
  "Delivery Method": "Hilf Andrea",
  "Team Building": "Triff Kordell",
  "Fully Catered": "Stiehl einen Catering-Truck",
  "Headliners": "Hilf bei der Launch-Party",
  "VCIA Takedown": "Starte den Flughafen-Überfall",
  "That's Where The Money Is…": "Warte im Café",
  "The Last Mile: Passing the Torch": "Hol Petes Flugzeug zurück",
  "The Last Mile: Backseat Pilot": "Liefere Pakete aus",
  "Sunset": "Geh zur Rezeption",
  "Doggie Bag": "Triff Vinny",
  "VC Baby": "Sprich mit Mattia",
  "Honest Abe": "Verhandle mit Abe",
  "Protective Custody": "Triff Abe",
  "The Final Flush": "Treffen bei Frank’s Waffles",
  "Bring Out the Chimp": "Hilf, die Schimpansen zu retten",
  "Sisters of the Sea": "Hilf, den Orca zu befreien",
  "Twin Flames": "Leg die Fracking-Anlage still",
  "Dodo Rise": "Triff den Kontakt der Dodos",
  "Scarlet Sun": "Kehre zu Scarlet zurück",
  "Dunk's Robbery Tips": "!Überfalltipps von Dunk",
  "Find Transgressors": "!Finde Autos für Wyman",
};
for (const n in window.MISSION_KARTE) window.MISSION_TAGS[n] = ((window.MISSION_TAGS[n] || '') + ' ' + window.MISSION_KARTE[n].toLowerCase().replace(/[’'!,]/g, '')).trim();
Object.assign(window.MARKER_TAGS, {'man-tied-up-in-a-barn':'hilfe hilferufe schreie schreien biker scheune motorrad reynolds','starlet-motel':'zimmergeld 900 geld rezeption crystal zimmer 08'});
