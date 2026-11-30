/* Deutsche Namen für die Kartenpunkte.
   1. TITLE_DE: ganze Namen (von Hand übersetzt), Schlüssel = englischer Name ohne „#3“ oder „($240)“ am Ende
   2. PAREN_DE: Zusätze in Klammern, z. B. „(trailer)“
   3. Regeln für feste Muster (Kartensets, „… Stunt Jump“, „Safe - …“ usw.)
   Eigennamen (Läden, Straßen, Fahrzeuge, Waffen, Buchtitel) bleiben, wie sie im Spiel heißen. */
window.TITLE_DE = window.TITLE_DE || {};
window.PAREN_DE = window.PAREN_DE || {};
(function(){
const COLOR = {'Standard':'Standard','Bronze':'Bronze','Silver':'Silber','Gold':'Gold','Light Blue':'Hellblau','Pink':'Rosa',
  'Dusty Pink':'Altrosa','Deep Red':'Dunkelrot','Navy Blue':'Marineblau','Teal':'Petrol','Orange':'Orange','Bright Orange':'Leuchtorange',
  'Purple':'Lila','Yellow':'Gelb','Green':'Grün','Blue':'Blau','Maroon':'Weinrot','Red':'Rot','White':'Weiß'};
const PREFIX = [
  ['Yellow Loot Box','Gelbe Beutekiste'],['Towable ATM','Abschleppbarer Geldautomat'],['ATM','Geldautomat'],
  ['Under the Bridge','Unter der Brücke durch'],['Meteorite Fragment','Meteoritensplitter'],['Meteorite','Meteorit'],
  ['Hoop','Basketballkorb'],['EV Charger','Ladesäule'],['Electric Vehicle Charger','Ladesäule'],['SCOOP Container','SCOOP-Container'],['SCOOP Crate','SCOOP-Kiste'],
  ['Cocaine Flamingos','Kokain-Flamingos'],['Cocaine Flamingo','Kokain-Flamingo'],['Street Food Vendor','Imbissstand'],['Street Food','Imbiss'],
  ['Hotspot','Angelplatz'],['Bus Stop','Bushaltestelle'],['Helipad','Hubschrauberlandeplatz'],['Luxury Watch','Luxusuhr'],
  ['Book Swap','Bücher-Tausch'],['Book','Buch'],['Kitty Litter Lab','Katzenstreu-Labor'],['Styling Magazine','Styling-Magazin'],['Tattoo Magazine','Tattoo-Magazin'],
  ['Magazine','Magazin'],['Cafe','Café'],['Parachute','Fallschirm'],['Safe Deposit Box','Schließfach'],['Warehouse Safe','Lager-Tresor'],
  ['Armory Safe','Waffenkammer-Tresor'],['Locked Safe','Verschlossener Tresor'],['Office Safe','Büro-Tresor'],['Garage Safe','Garagen-Tresor'],
  ['Wall Safe','Wandtresor'],['Floor Safe','Bodentresor'],['Safe','Tresor'],['Robbery Opportunity','Überfall-Gelegenheit'],['Knife Flight','Messerflug'],
  ['No Flusher Tag','No-Flusher-Tag'],['Peewees Billboard','Peewees-Plakat'],['Opponent Pool','Billard-Gegner'],['Pool Table','Billardtisch'],['Pool','Billardtisch'],
  ['Message in a Bottle','Flaschenpost'],['Meditation Spot','Meditationsplatz'],['Mural','Wandbild'],['Treasure','Schatz'],['Easter Egg','Easter Egg'],
  ['Weapon Locker','Waffenschrank'],['Hidden Package','Verstecktes Paket'],['Unique Weapon','Spezialwaffe'],['Shooting Range','Schießstand'],
  ['Stunt Jump','Stuntsprung'],['Base Jump','BASE-Sprung'],['Hunting Spot','Jagdgebiet'],['Gym','Fitnessstudio'],['Hospital','Krankenhaus'],
  ['Police Station','Polizeiwache'],['Fire Station','Feuerwache'],['Gas Station','Tankstelle'],['Car Wash','Waschanlage'],['Hotel','Hotel'],['Bar','Bar']
];
const SUFFIX = [
  [' Stunt Jump','Stuntsprung'],[' Base Jump','BASE-Sprung'],[' Knife Flight','Messerflug'],[' Hunting Spot','Jagdgebiet'],
  [' Meditation','Meditation'],[' Shooting Range','Schießstand'],[' Range','Schießbahn'],[' Safe','Tresor'],[' Stash','Versteck']
];
const FISH = {'American Eel':'Amerikanischer Aal','Permit':'Permit','Spotted Moray Eel':'Gefleckte Muräne','Littlehead Porgy':'Kleinkopf-Meerbrasse',
  'Yellowtail Snapper':'Gelbschwanz-Schnapper','Redfin Pickerel':'Rotflossen-Hecht','Bluegill':'Blauer Sonnenbarsch','Mahi-Mahi':'Goldmakrele',
  'Black Grouper':'Schwarzer Zackenbarsch','Lake Chubsucker':'Seesauger','Largemouth Bass':'Forellenbarsch','Spanish Mackerel':'Spanische Makrele',
  'Atlantic Spadefish':'Atlantischer Spatenfisch','Redbreast Sunfish':'Rotbrust-Sonnenbarsch','Stoplight Parrotfish':'Ampel-Papageifisch',
  'Striped Bass':'Felsenbarsch','Tarpon':'Tarpun','Bonefish':'Grätenfisch','Snook':'Snook','Red Drum':'Roter Trommler','Black Drum':'Schwarzer Trommler',
  'Great Barracuda':'Großer Barrakuda','Barracuda':'Barrakuda','Sailfish':'Fächerfisch','Swordfish':'Schwertfisch','Blue Marlin':'Blauer Marlin',
  'White Marlin':'Weißer Marlin','Bull Shark':'Bullenhai','Hammerhead Shark':'Hammerhai','Tiger Shark':'Tigerhai','Lemon Shark':'Zitronenhai',
  'Nurse Shark':'Ammenhai','Channel Catfish':'Getüpfelter Gabelwels','Flathead Catfish':'Flachkopfwels','Blue Catfish':'Blauer Katzenwels',
  'Alligator Gar':'Alligatorhecht','Longnose Gar':'Langnasen-Knochenhecht','Florida Gar':'Florida-Knochenhecht','Bowfin':'Kahlhecht',
  'Chain Pickerel':'Kettenhecht','Peacock Bass':'Pfauenaugenbarsch','Mangrove Snapper':'Mangroven-Schnapper','Red Snapper':'Roter Schnapper',
  'Mutton Snapper':'Hammel-Schnapper','Gag Grouper':'Gag-Zackenbarsch','Goliath Grouper':'Riesenzackenbarsch','Cobia':'Königsbarsch',
  'King Mackerel':'Königsmakrele','Wahoo':'Wahoo','Yellowfin Tuna':'Gelbflossen-Thun','Bluefin Tuna':'Roter Thun','Pompano':'Pompano',
  'Sheepshead':'Schafskopf-Brasse','Hogfish':'Schweinsfisch','Lionfish':'Rotfeuerfisch','Crappie':'Crappie','Black Crappie':'Schwarzer Crappie',
  'Warmouth':'Warmaul-Barsch','Pumpkinseed':'Gemeiner Sonnenbarsch','Spotted Sunfish':'Gefleckter Sonnenbarsch','Common Carp':'Karpfen',
  'Grass Carp':'Graskarpfen','Oscar':'Pfauenaugen-Buntbarsch','Mayan Cichlid':'Maya-Buntbarsch','Snakehead':'Schlangenkopf','Bullseye Snakehead':'Augenfleck-Schlangenkopf',
  'Tiger Grouper':'Tiger-Zackenbarsch','Sea Rock Bass':'Meeres-Felsenbarsch','Common Snook':'Gemeiner Snook','Salt Fish':'Salzfisch','Candy Fish':'Bonbonfisch',
  'Red Northern Snapper':'Nördlicher Roter Schnapper','Green Moray Eel':'Grüne Muräne','Red Lionfish':'Roter Feuerfisch','Blue Striped Grunt':'Blaustreifen-Grunzer',
  'Atlantic Herring':'Atlantischer Hering','Greater Amberjack':'Große Bernsteinmakrele','Atlantic Tarpon':'Atlantischer Tarpun'};
function prefix(t){
  for (const [en,de] of PREFIX) {
    if (t === en) return de;
    if (t.startsWith(en) && /^(:| -| –| \(| #| \d)/.test(t.slice(en.length))) return de + t.slice(en.length).replace(/^ - /,' – ');
  }
  return null;
}
function rules(t){
  let m;
  if ((m = /^(.*?) card: (.*?)(?: \((.*)\))?$/i.exec(t))) {
    const v = m[3] ? (m[3].split(' — ')[0]) : '';
    return `Karte: ${m[2]}${v ? ' (' + (COLOR[v] || v) + ')' : ''} · ${m[1]}`;
  }
  if ((m = /^Hotspot - (.*)$/.exec(t))) return 'Angelplatz: ' + (FISH[m[1]] || m[1]);
  if ((m = /^(.*) \((Randy|Moses)'s? request\)$/.exec(t))) return `${m[1]} (Auftrag von ${m[2]})`;
  if ((m = /^(.*) part (\d+\/\d+)$/.exec(t))) return `${m[1]} – Teil ${m[2]}`;
  if ((m = /^Top Fun Drones - (.*)$/.exec(t))) return 'Drohnenrennen: ' + m[1];
  for (const [en,de] of SUFFIX) if (t.endsWith(en) && t.length > en.length) return `${de}: ${t.slice(0, -en.length)}`;
  return prefix(t);
}
function paren(p){ return window.PAREN_DE[p] || window.PAREN_DE[p.toLowerCase()] || p; }
function core(t){
  const D = window.TITLE_DE;
  if (D[t]) return D[t];
  const m = /^(.*?) \(([^()]*)\)$/.exec(t);
  if (m && !/ card: /i.test(t) && !/request\)$/.test(t)) {
    const base = D[m[1]] || rules(m[1]) || m[1];
    return `${base} (${paren(m[2])})`;
  }
  return rules(t) || t;
}
const cache = {};
window.deTitle = function(t){
  if (t in cache) return cache[t];
  if (window.TITLE_DE[t]) return cache[t] = window.TITLE_DE[t];
  const m = /^(.*?)((?:\s*#\d+)?(?:\s*\(\$[^)]*\))?(?:\s*#\d+)?)$/.exec(t);
  return cache[t] = core(m[1]) + m[2];
};
})();
