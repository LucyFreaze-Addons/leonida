/* Extras: free cars, codes, garages, laptop. Compiled from fan guides (as of 28.11.2026).
   u:1 = single source or disputed. m = matching map marker (optional). */
window.EXTRAS = {
autos: [
 {id:'growler', t:'Vanessa’s Pfister Growler (pink)', ort:'La Perle, garage on Del Rio Boulevard', wie:'From Chapter 3: crack the laptop in the Bayside apartment (see "Laptop"), then garage code 92665. The garage is yours afterwards.', hinweis:'Best to get it right away in Chapter 3; unclear whether it still works later.', m:'pfister-growler-vanessa-s'},
 {id:'penumbra-ff', t:'Maibatsu ’97 Penumbra FF (green, Paul Walker tribute)', ort:'Vespucci Island, garage of a villa towards Vice Beach', wie:'Turn off the alarm on the wall, then the garage switch. Use the Slim Jim from Moses (Chapter 2) or smash the window and hotwire. Register at Moses or at Pay ’n’ Spray.', hinweis:'Confirmed by all sources. There is an Easter egg in the trunk.', m:'maibatsu-penumbra-ff-paul-walker-tribute'},
 {id:'emerus-red', t:'Progen Emerus "Royal Ruby" (red hypercar)', ort:'Vespucci Island, garage of the Vespucci villa on Neptune Circle', wie:'Garage at the villa entrance, guarded. Registering costs about $30,000.', hinweis:'According to one source, with nitro and no tracker.', m:'progen-royal-ruby-emerus'},
 {id:'emerus-purple', t:'Progen Emerus "Purple Drank" (with nitro)', ort:'Waxman Island, container at Chatfield Storage & Logistics', wie:'In the container in the guarded yard. Register at Pay ’n’ Spray, about $29,000.', u:1, m:'progen-purple-drank-emerus'},
 {id:'thrax', t:'Andrew Nodes’ Truffade Thrax (hypercar)', ort:'Starfish Island, villa garage on Sabal Circle (south side)', wie:'Unlocked, no tracker. Register right away, Randy’s list doesn’t need to be finished.', u:1, m:'truffade-andrew-node-s-thrax'},
 {id:'turbo-ruiner', t:'Imponte Turbo Ruiner (flames, supercharger, nitro)', ort:'Key Lento, driveway about one minute from Jason’s first house', wie:'Register from Chapter 2.', hinweis:'Exact street varies.', u:1, m:'imponte-ruiner-turbo'},
 {id:'drifter-elegy', t:'Annis Drifter Elegy (drift build, big blue wing)', ort:'Gellhorn International Raceway, south of Port Gellhorn', wie:'In a garage at the track; which one varies.', hinweis:'Not confirmed whether you can keep it.', u:1, m:'annis-elegy-drift'},
 {id:'firebug', t:'Firebug Dominator (muscle car)', ort:'La Cascara Motel, Port Gellhorn', wie:'From the start of Chapter 2, no tracker. Good for the free registration at Moses (otherwise approx. $2,950).', u:1, m:'vapid-firebug-dominator'},
 {id:'toros', t:'Charred Toros', ort:'Drug house in La Perle', wie:'Unlocked, no tracker, cheap to register.', u:1},
 {id:'gin-tulip', t:'Declasse Gin Tulip (pink)', ort:'Janjak’s Garage, La Perle (San4San)', wie:'During the raid on the weed garage: office safe with code 4444 (note on the fridge). Plus San4San KZ-59 and cash.', m:'declasse-pink-gin-tulip'},
 {id:'teniente', t:'Teniente Mañana', ort:'Nova Auto Junkyard, Hamlet (M7)', wie:'During the raid on the junkyard, safe code 7777 is on the wall.', u:1, m:'albany-teniente-manana'},
 {id:'coquette', t:'Invetero Spiderweb Coquette', ort:'Party house garage, Leonida Keys', wie:'Garage code 092319.', u:1, m:'spiderweb-coquette'},
 {id:'applesauce', t:'Declasse Applesauce Bobcat', ort:'Farmer Scrumpy’s Red Apple Orchard, Kelly County', wie:'Garage code 360782 from ManlyGaze magazine issue 36 (July 1982) on the barn floor.', m:'declasse-applesauce-bobcat'},
 {id:'crawler-nancy', t:'Nancy’s Crawler (white Canis 4x4)', ort:'Nancy’s garage, Lummox County (northeast of Grayson)', wie:'Code 6156 on a monitor in the radio tower hut in Manifest Canyon. Only unlocks a few days after the first visit.', u:1, m:'canis-nancy-s-crawler'},
 {id:'vamos', t:'Declasse ’74 Vamos', ort:'Shed in Grayson', wie:'Moses job (Chapter 2): code 2727 is the house numbers on the neighboring house.'},
 {id:'sultan', t:'Emperor Sultan', ort:'Port Gellhorn (Moses)', wie:'Reward for delivering all six vehicle jobs for Moses.', u:1, m:'emperor-moses-sultan'},
 {id:'penumbra-shirley', t:'Shirley’s Maibatsu Penumbra (pink)', ort:'Key Lento', wie:'Chapter 1: Shirley’s jobs "Get Shirley’s Rum" and "Steal the Scooter". Drive it straight into the garage.', hinweis:'⚠️ Missable: gone from "Tourist Trap".'},
 {id:'devils-rope', t:'Devil’s Rope Gauntlet (muscle car)', ort:'Hog Stars garage (Final Chapter), Ambrosia', wie:'Expect a fight. No tracker, registering $8,500.', u:1, m:'bravado-devil-s-rope-gauntlet'},
 {id:'caracara', t:'Truth & Justice Caracara', ort:'Kolt & Associates garage, Port Gellhorn', wie:'No tracker, registering $5,550.', u:1, m:'vapid-truth-and-justice-caracara'},
 {id:'bison-sheriff', t:'Bison 1800 (Bravado Bison, sheriff pick-up)', ort:'Gator Shack by Richardson Hunting Supplies, Mariana County (near Big Pine): opposite, on the north side of the highway, at the roadside right before the turn-off to the north (map button)', wie:'Break in as usual, no tracker. Register it at Moses: your first registration is free, after that the Bison costs $8,250 (the price depends on the vehicle). Then tune it at the off-road tuning shop.', hinweis:'Already there in chapter 1, but the alarm goes off when you break in and it cannot be registered yet. Registering works from chapter 2 at Moses. Not always there. Otherwise save in the gun store, reload the game and check again until it spawns. Rockstar may still patch this.', liste:{titel:'🚨 Siren and lights (PS5)', z:['Press L2 briefly: siren and lights on','Press L2 repeatedly: switch the siren sound','L3 only changes the camera view in the car, not the siren']}, m:'gator-shack-bison'},
 {id:'driveshaft', t:'DriveShaft Gauntlet ("Dom’s Charger", rusty ’69 with supercharger)', ort:'Behind Sid Thompson’s house, Grayson', wie:'No tracker, no key cloner needed.', u:1, m:'bravado-driveshaft-gauntlet'},
 {id:'pixel-elegy', t:'Pixel Elegy (street racer)', ort:'Capri, yellow container at the back of a construction site', wie:'Push the portable toilet and crate away with a vehicle, open with the angle grinder (Chapter 3).', u:1},
 {id:'sentinel', t:'’85 Sentinel (red convertible)', ort:'Vice City, Southside', wie:'Appears at the start of Chapter 3, more drive around Southside. Registering $6,000.', u:1},
 {id:'thrax-trailer', t:'Thrax on a trailer', ort:'South entrance of Boone Speedway', wie:'Respawns if destroyed.', u:1},
 {id:'ridgway', t:'Hauner Ridgway (tank)', ort:'Hangar at the end of the President Russo bunker puzzle', wie:'Friends of Freedom memorial in Downtown: ask the stranger → apartment in Little Cuba → bunker on Sharktooth Island (door 010317, safe 2975) → second bunker near Big Pine (085355) → hangar, power on, red button.', hinweis:'Cannot be registered or stored in a garage.', u:1, m:'hauners-ridgway'},
 {id:'rhino', t:'Hauner Rhino (tank)', ort:'Mile Zero Air Station, Goose Key', wie:'From Chapter 1 after "Gone Fishing": unlocked in the south of the base. Instant wanted level.', hinweis:'For the trophy "Challenging Tank". Cannot be registered.', u:1},
 {id:'ult-buggy', t:'’67 Vapid Dominator Buggy', ort:'Paradise Garage, Watson Bay', wie:'Ultimate Edition only, from Chapter 2.'},
 {id:'ult-cheetah', t:'’95 Grotti Cheetah', ort:'—', wie:'Ultimate Edition only, from Chapter 5.', u:1},
 {id:'stanier', t:'’55 Vapid Stanier', ort:'Shore Court Garage, Ocean Beach', wie:'Only with the pre-order pack "Vintage Vice City", from Chapter 3.'},
 {id:'gtaplus-elegy', t:'’90 Annis Venturas BLVD Elegy', ort:'GTA+ Garage, Crosstown', wie:'Only with GTA+ (paid subscription), from Chapter 3. Not free.', m:'annis-venturas-blvd-elegy'}
],
codes: [
 {id:'c0420', typ:'Door', code:'0420', t:'Rear lab entrance, Moonstone Boutique', ort:'Key Lento', clue:'The saleswoman tells you, or sticky note on the pad.', inhalt:'Secret LSD lab', mis:'Lab Fees (Ch. 1)'},
 {id:'c7700', typ:'Door', code:'7700', t:'Brian’s Lockup', ort:'Key Lento', clue:'Brian calls, then it’s in your notes.', inhalt:'Storage for stolen goods, usable later too', mis:'Lab Fees (Ch. 1)'},
 {id:'c2727', typ:'Shed', code:'2727', t:'Shed with the ’74 Declasse Vamos', ort:'Grayson', clue:'House numbers on the neighboring house', inhalt:'Declasse ’74 Vamos', mis:'Steal Vehicles for Moses (Ch. 2)'},
 {id:'c2008', typ:'Safe', code:'2008', t:'Frankie’s office at the Delights', ort:'Port Gellhorn', clue:'Vicki texts it to you.', inhalt:'Marked bills', mis:'Afternoon Delight (Ch. 2)'},
 {id:'c6499', typ:'Safe', code:'6499', t:'Avery Pawn (back door)', ort:'Port Gellhorn', clue:'Threaten the staff', mis:'Hit Avery Pawn (Ch. 2)', u:1, hinweis:'Probably different for everyone.'},
 {id:'c1680', typ:'Safe', code:'1680', t:'Casa de Empeño (back room)', ort:'Vice City', clue:'Job card from Yasmani', inhalt:'Buffalo skull necklace', mis:'Yasmani’s Jewelry Jobs (Ch. 3)', hinweis:'Only valid during the job, later robberies have new codes.'},
 {id:'c6815', typ:'Safe', code:'6815', t:'Richardson Jewelry & Diamonds (middle room)', ort:'Vice City', clue:'Job card from Yasmani', inhalt:'Diamond ring', mis:'Yasmani’s Jewelry Jobs (Ch. 3)'},
 {id:'c0104', typ:'Safe', code:'0104', t:'Donovan Banks & Co. (back room)', ort:'Vice City', clue:'Job card and note in the office. Type the leading zero too!', inhalt:'Amethyst necklace', mis:'Yasmani’s Jewelry Jobs (Ch. 3)'},
 {id:'c2404', typ:'Garage', code:'2404', t:'Raul’s garage (loading area)', ort:'Savannah lockup, Waxman Island', clue:'In your notes', inhalt:'Schafter V12 as getaway car', mis:'First Impressions (Ch. 3)'},
 {id:'c1999', typ:'Garage', code:'1999', t:'Kitty litter lab Balsero (middle building)', ort:'Balsero', inhalt:'$2,500', mis:'Take Out Kitty Litter (Ch. 3)', u:1},
 {id:'c4207', typ:'Safe', code:'4207', t:'Jeweler in "Mall Rats"', ort:'—', clue:'On site, otherwise check the wall in the back room', mis:'Mall Rats', u:1},
 {id:'c3718', typ:'Safe', code:'3718', t:'Pete’s hangar, Sundown airfield (back room)', ort:'Leonard County', clue:'Comes up in the mission', inhalt:'Loot, Pete’s KZ-59', mis:'Passing the Torch (Ch. 4)'},
 {id:'c6823', typ:'Safe', code:'6823', t:'Brooks Boatworks (upstairs office)', ort:'Port Gellhorn', clue:'Wall map in the building east of the hall, which also shows 6969 and 0300', mis:'Gang Kolt & Associates'},
 {id:'c6969', typ:'Safe', code:'6969', t:'La Cascara Motel (lieutenant’s room)', ort:'Port Gellhorn', clue:'Wall map at Brooks Boatworks', mis:'Gang Kolt & Associates'},
 {id:'c0300', typ:'Safe', code:'0300', t:'Kingpin Bowling (back office)', ort:'Port Gellhorn', clue:'Wall map at Brooks Boatworks. Type the leading zero too!', mis:'Gang Kolt & Associates'},
 {id:'c1886', typ:'Safe', code:'1886', t:'Palmer Fishing Warehouse (upstairs)', ort:'Bobcat Key', clue:'Monitor on the ground floor', mis:'La Polilla Negra', hinweis:'One source says 1887.'},
 {id:'c1819', typ:'Safe', code:'1819', t:'Watson Bay Safe House', ort:'Watson Bay', clue:'Email on the kitchen computer, safe under the microwave', mis:'La Polilla Negra'},
 {id:'c6769', typ:'Safe', code:'6769', t:'Sunrise RV Park (harbor storage)', ort:'Pelican Valley / Cottonmouth Lake', clue:'Notepad in the Kingfishers’ hut', inhalt:'approx. $5,000–5,600', mis:'Kingfishers'},
 {id:'c7777', typ:'Safe', code:'7777', t:'Nova Auto Junkyard (garage office)', ort:'Hamlet', clue:'Painted on the opposite wall, also on the lowrider’s license plate', inhalt:'incl. Teniente Mañana', mis:'M7'},
 {id:'c2121', typ:'Safe', code:'2121', t:'Farm Fix meth lab', ort:'Belville / McKittrick Farm', clue:'Notepad on the lab table', mis:'Final Chapter'},
 {id:'c4444', typ:'Safe', code:'4444', t:'Janjak’s Garage (office)', ort:'La Perle', clue:'Sticky note on the fridge', inhalt:'Cash, Declasse Gin Tulip, San4San KZ-59', mis:'San4San'},
 {id:'c4124', typ:'Safe', code:'4124', t:'Illegal sneaker trade (Drip Drops, back room)', ort:'La Perle', clue:'Note in the safe at Drip Drops', mis:'San4San', u:1},
 {id:'c1982', typ:'Safe', code:'1982', t:'Biker clubhouse (Thirsty Wolf)', ort:'Belville', clue:'Founding year on the black club flag at the back exit', mis:'Final Chapter'},
 {id:'c1965', typ:'Safe', code:'1965', t:'Casa Guardia', ort:'Little Cuba', clue:'Wall map at the Saber shipping facility', mis:'Guardia Brothers'},
 {id:'c1122', typ:'Safe', code:'1122', t:'Saber Shipping Facility (warehouse)', ort:'Balsero', mis:'Guardia Brothers', hinweis:'Some guides say 1965.', u:1},
 {id:'c8046', typ:'Safe', code:'8046', t:'Saber shipyard (back office)', ort:'Little Cuba', inhalt:'The Guardian ES18', mis:'Guardia Brothers'},
 {id:'c9256', typ:'Safe', code:'9256', t:'Leonida Carrier Warehouse (back office)', ort:'Balsero', clue:'Get in through the roof hatch', inhalt:'Cash'},
 {id:'c5800', typ:'Safe', code:'5800', t:'Chatfield Storage & Logistics (upstairs)', ort:'Waxman Island', clue:'Email on the laptop in the open container', inhalt:'approx. $9,000', u:1},
 {id:'c44017', typ:'Safe', code:'44017', t:'Trailer at Cottonmouth Lake (under the microwave)', ort:'Grassrivers', clue:'White marks on the postcards and photos in the bedroom. Five digits!', inhalt:'Cash and trading card Laki Maivia (Bronze)'},
 {id:'c4242', typ:'Safe', code:'4242', t:'Belpoint shipwreck', ort:'Belpoint', inhalt:'Cash', u:1},
 {id:'cCLEAVES', typ:'Computer', code:'CLEAVES', t:'Computer in the research outpost (crab lab)', ort:'Pelican Valley', clue:'After turning on the power outside, written in chalk on the floor of the side room', inhalt:'Opens the safe puzzle'},
 {id:'c0072', typ:'Safe', code:'0072', t:'Safe next to the computer in the research outpost', ort:'Pelican Valley', clue:'Puzzle on the computer / researcher’s note', inhalt:'Cash and door code 0212'},
 {id:'c0212', typ:'Door', code:'0212', t:'Boathouse at the research outpost', ort:'Pelican Valley', clue:'Note in safe 0072', inhalt:'Crabshack VF5 and cash'},
 {id:'c360782', typ:'Garage', code:'360782', t:'Red Apple Orchard garage', ort:'Kelly County', clue:'ManlyGaze magazine no. 36 on the barn floor', inhalt:'Declasse Applesauce Bobcat'},
 {id:'c092319', typ:'Garage', code:'092319', t:'Garage at the party house', ort:'Leonida Keys', inhalt:'Invetero Spiderweb Coquette', u:1},
 {id:'c62412', typ:'Safe', code:'62412', t:'Wall safe in the abandoned laundromat (Wash House)', ort:'Belville', clue:'Under the Delord Nathan Alford trading card', inhalt:'Loot'},
 {id:'c9790', typ:'Safe', code:'9790', t:'Slum House', ort:'Vice City', inhalt:'Loot', u:1},
 {id:'c7869', typ:'Safe', code:'7869', t:'Uncle Jack’s Liquor (back room)', ort:'Bayside', clue:'You get it when robbing the store', inhalt:'incl. trading card Vanessa (Gold)'},
 {id:'c789987', typ:'Door', code:'789987', t:'Office door in the Black Eagle warehouse', ort:'Balsero', inhalt:'Loot', u:1},
 {id:'c031462', typ:'Safe', code:'031462', t:'Safe in the Black Eagle warehouse office', ort:'Balsero', inhalt:'Black Eagle Import Kalinga .50', u:1},
 {id:'c955214', typ:'Safe', code:'955214', t:'Haunted Hotel Marbelle (ground floor)', ort:'Crosstown', clue:'Old note on the roof', inhalt:'Crowex Ambassador "Breakfast" watch and cash'},
 {id:'c92665', typ:'Garage', code:'92665', t:'Garage on Del Rio Boulevard (next to Auntie’s Place)', ort:'La Perle', clue:'Message on the laptop in the Bayside apartment', inhalt:'Vanessa’s Growler and the garage', mis:'Chapter 3'},
 {id:'cMUFFINS', typ:'Laptop', code:'Muffins · Queen · 15', t:'Laptop in Bayside apartment 201', ort:'Bayside, Vice City', clue:'Dog photo (Muffins), notepad with crowned dog (Queen), back side "Class of ’15"', inhalt:'Code 92665 for Vanessa’s garage', mis:'Chapter 3'},
 {id:'c69185', typ:'Shed', code:'69185', t:'Shed at the fire lookout tower', ort:'Mount Kalaga / Stone Hills', clue:'Purple sticky note in the tower hut', inhalt:'Logbook "Area 69 Watch Guard"', hinweis:'One guide says 691865.', u:1},
 {id:'c6156', typ:'Garage', code:'6156', t:'Nancy’s garage', ort:'Lummox County (northeast of Grayson)', clue:'Monitor in the radio tower hut in Manifest Canyon', inhalt:'Nancy’s Crawler', u:1},
 {id:'c010317', typ:'Door', code:'010317', t:'President’s bunker (Sharktooth Island)', ort:'north of Waning Sands', mis:'President Russo’s Bunkers'},
 {id:'c2975', typ:'Safe', code:'2975', t:'Safe in the President’s bunker', ort:'Sharktooth Island', inhalt:'Russo’s 1922 pistol and a photo', mis:'President Russo’s Bunkers'},
 {id:'c085355', typ:'Hatch', code:'085355', t:'Hatch south of Ammu-Nation (Big Pine)', ort:'North Mariana County', inhalt:'Cold War 556 and Ridgway tank', mis:'President Russo’s Bunkers'},
 {id:'c090607', typ:'Door', code:'090607', t:'Door in the brainwashing program', ort:'IAA secret base', u:1},
 {id:'c0612', typ:'Computer', code:'President Russo · 0612', t:'Login in the brainwashing program', ort:'IAA secret base', u:1},
 {id:'c1234', typ:'Door', code:'1, 2, 3, 4 in changing order', t:'UFO bunker at South Point airfield', ort:'South Point', hinweis:'No fixed code.', u:1}
],
geld: [
 {id:'gm-apollo', t:'Apollo Aggregates: clear out the warehouse', ort:'Apollo Aggregates on Calderone Ave east of Hamlet (South Vice-Dale County): long red hall next to three big water basins (map button)', geld:'About $20,000 the first time, then about $8,600 per run', s:[
  'Park your own car with a big trunk right in front of the hall.',
  'Break open the grey side door next to the Apollo trailer. The guards inside are already dead.',
  'Grab everything: crate outside, weapons, bag of marked bills, cocaine in both vans, offices with cash and a safe (the Leroy Rook card is in there).',
  'Put full bags in the trunk and keep collecting.',
  'Sell to a fence: Brian (storage unit, after "Lab Fees") or Donnie (trailer, pays more for cocaine but takes nothing after "Swamped"). The money comes later: wait for the message and pick it up at the mailbox by Jason\'s house.'],
  hinweis:'Repeatable: the cocaine in the vans comes back after a while or after saving and loading. Marked bills, office cash, the card and the bodies are one-time only.', m:'apollo-aggregates-money', q:'4fansites.de, 11/21/2026'},
 {id:'gm-vantrick', t:'Van trick: refill the vans by switching characters', ort:'Same hall: Apollo Aggregates east of Hamlet (map button)', geld:'According to GameStar up to $165,000 per load at Tyrone (tested in chapter 3)', s:[
  'Only from chapter 2, Jason and Lucia must both be playable. It does not work in chapter 1.',
  'Drive there in your own van or truck (room for 10 bags) and park in front of the red hall next to the blue teddy bear van.',
  'Take the cocaine from the teddy bear van outside and the one inside, put it in your trunk.',
  'Walk a few steps away, tell your partner to split up and wait about two minutes until they are far enough away.',
  'Switch character (D-pad right + R1) and switch right back: the vans are full again.',
  'Repeat until your trunk is full. Then fill the white van in front of the hall the same way with 10 bags. Your character carries 2 more bags, 22 in total.',
  'Drive the white van to Tyrone in Vice City and call your own car over with the ScooterBros app. Tyrone pays at once, other fences pay later and less.'],
  hinweis:'More money with the van: the more trunks are full, the more each trip pays. So fill both vans and go to Tyrone, who pays the most. It is a glitch, Rockstar may remove it with an update. The loot in the hall itself does not come back, only the loot in the vans.', m:'apollo-aggregates-money', q:'gamestar.de, 11/25/2026'}
],
geldInfo: 'Repeatable ways to make money. Careful: at the end of chapter 1 you lose most of your cash, only the family savings account (BuckMe) stays. Info from gaming magazines, not checked by us yet.',
radio: [{"id": "rs-afrobank", "t": "AfroBank FM", "f": "89.0 FM", "g": "African music: classics and new sounds like amapiano", "mo": "Burna, Palmsy"}, {"id": "rs-backcountry", "t": "Back Country Radio", "f": "104.6 FM", "g": "Country", "mo": "MW (Morgan Wallen), Delta Dawne (Lana Del Rey)"}, {"id": "rs-circoloco", "t": "CircoLoco Records Radio", "f": "87.7 FM", "g": "Electronic dance music: house and techno", "mo": "Seth Troxler, Antonio Carbonaro"}, {"id": "rs-cocoteo", "t": "Cocoteo FM", "f": "105.9 FM", "g": "Modern Latin: reggaeton, dembow, bachata, merengue", "mo": "El Martillo (Bad Bunny), La Gata (RaiNao)"}, {"id": "rs-dirtysouth", "t": "Dirty South Classics", "f": "94.8 FM", "g": "Southern rap and hip-hop classics", "mo": "Trick, Trina"}, {"id": "rs-emotion", "t": "Emotion 98.3", "f": "98.3 FM", "g": "Soft rock and power ballads", "mo": "Doug Van Dyke (Doug Stanhope)"}, {"id": "rs-flash", "t": "Flash FM", "f": "97.9 FM", "g": "Pop", "mo": "Robyn, Alex Consani"}, {"id": "rs-gloriana", "t": "Gloriana Blues Radio", "f": "107.3 FM", "g": "Blues", "mo": "Keith Richards, Buddy Guy"}, {"id": "rs-honey", "t": "Honey FM", "f": "90.0 FM", "g": "R&B and soul, mostly 90s", "mo": "Chilli, T-Boz"}, {"id": "rs-kaleido", "t": "Kaleidoscope FM", "f": "103.1 FM", "g": "Eclectic: world music, synth-pop, unusual covers", "mo": "Jeremy Irons"}, {"id": "rs-jazz", "t": "Leonida Jazz Radio", "f": "100.5 FM", "g": "Jazz and jazz fusion", "mo": "DJ Randy (Randy Brecker), DJ Stanley (Stanley Clarke)"}, {"id": "rs-laola", "t": "Radio La Ola", "f": "106.5 FM", "g": "Classic Latin and Caribbean: salsa, Cuban music, merengue", "mo": "Gloria und Emilio Estefan"}, {"id": "rs-onu", "t": "Radio On-U", "f": "95.5 FM", "g": "Dub and reggae", "mo": "Adrian Sherwood"}, {"id": "rs-stockyard", "t": "Stockyard FM", "f": "88.1 FM", "g": "Indie, dance, house and electronica", "mo": "Victoria (PinkPantheress), Harrison (The Dare)"}, {"id": "rs-symphony", "t": "Symphony FM", "f": "96.0 FM", "g": "Classical", "mo": "Yuja Wang"}, {"id": "rs-chamber", "t": "The Chamber 106.6", "f": "106.6 FM", "g": "Metal, classics from the 80s on", "mo": "DJ Kerry (Kerry King), DJ Tom (Tom Araya)"}, {"id": "rs-wipe", "t": "The Wipe", "f": "92.0 FM", "g": "Talk radio, satire about Leonida"}, {"id": "rs-vrock", "t": "V-Rock", "f": "99.9 FM", "g": "Classic rock and hard rock", "mo": "The Buck (Lindsey Buckingham), Skipper McD (Michael McDonald)"}, {"id": "rs-vcrr", "t": "VCRR", "f": "92.3 FM", "g": "Current rap and trap", "mo": "JT, DJ Stevie J"}, {"id": "rs-vcfm", "t": "Vice City FM", "f": "102.2 FM", "g": "80s pop", "mo": "DJ Al (Weird Al Yankovic), Madame Brigitte (Brigitte Nielsen)"}, {"id": "rs-wktt", "t": "WKTT", "f": "1066 AM", "g": "Talk radio, political satire"}, {"id": "rs-worldwide", "t": "Worldwide FM", "f": "90.1 FM", "g": "Jazz, soul, house and world music", "mo": "Gilles Peterson"}, {"id": "rs-vault", "t": "The Vault Radio", "f": "87.3 FM", "g": "Club music: dance, electronic, rave mixes (like inside the club)", "mo": "DJ Pretzel", "geheim": 1, "m": "the-vault-poster", "wie": "Hidden station. Go into The Vault club in Downtown Vice City (a block west of Nine1Nine), up the first flight of stairs: two posters hang in front of you. Scan the The Vault poster (gas mask) with WAiNK. After that the station is in your radio list for good."}, {"id": "rs-sniper", "t": "The Sniper of La Perle", "f": "On Demand", "g": "Haitian and Caribbean music, mixtape by Kodak Black (presented by Michaël Brun)", "mo": "Kodak Black", "geheim": 1, "m": "the-sniper-of-la-perle-2", "wie": "Hidden playlist. Scan 4 posters with WAiNK: Poster 1: Jack of Hearts (Boobie's strip club, Crosstown) upstairs in the recording booth on a case, only from chapter 3. Poster 2: Aunt Zola's Soul Food (La Perle, southwest of Tyrone) on the left wall inside. Poster 3: Twa Ponya Tattoo (La Perle) on the small table right of the door. Poster 4: Drip Drops (clothing store, La Perle) on the front desk. Numbers as on the map. Then it plays On Demand on almost every radio. All 4 posters are on the map (Special Playlists)."}],
radioInfo: "All 24 stations: 22 regular ones (2 of them talk) and 2 hidden ones to unlock. Radio in a car: hold D-pad left, switch with R1/L1. On foot you can listen with headphones on your phone. There is no hardstyle station. The hardest electronic ones are CircoLoco Records Radio (house, techno) and the hidden The Vault Radio (rave, club).",
radioQ: "GTA Wiki (Fandom) based on Rockstar Games, videogameschronicle.com (11/19 and 11/26/2026)",
garagen: [
 {id:'g-mitchell', t:'Mitchell Auto Center', ort:'Kelly County, east of Port Gellhorn', preis:4000, art:'kauf'},
 {id:'g-persistence', t:'Persistence Road Garage', ort:'Belville, Leonard County', preis:7600, art:'kauf'},
 {id:'g-7th', t:'7th Avenue Garage', ort:'east of VCIA airport', preis:12000, art:'kauf'},
 {id:'g-storenbolt', t:'Store n’ Bolt', ort:'North Ambrosia', preis:16800, art:'kauf'},
 {id:'g-wyatt', t:'Wyatt Motors', ort:'Central Ambrosia', preis:21600, art:'kauf', hinweis:'One source says $21,500.'},
 {id:'g-velarota', t:'Vela Rota Drive Garage', ort:'Capri', preis:24000, art:'kauf'},
 {id:'g-bonita', t:'Bonita Court Garage', ort:'Washington Island, Vice Beach', preis:34000, art:'kauf'},
 {id:'g-atlantic', t:'Atlantic Court Garage', ort:'Ocean Beach, Vice Beach', preis:40000, art:'kauf'},
 {id:'g-station', t:'Port Gellhorn Station Garage', ort:'Port Gellhorn', preis:0, art:'story', wie:'Chapter 2, gift from Moses after "Daily Driver"', platz:1},
 {id:'g-thompson', t:'Thompson Court Garage', ort:'Ocean Beach', preis:0, art:'story', wie:'Chapter 4, "Company Cars"', platz:2},
 {id:'g-ne15', t:'NE 15th Street Garage', ort:'Stockyard, Vice City', preis:0, art:'story', wie:'Chapter 5, "Operation Savage Glory"', platz:2},
 {id:'g-pegassi', t:'Pegassi Residences Garage', ort:'Tequesta, Vice City', preis:0, art:'story', wie:'Chapter 5, "Operation Savage Glory"', platz:3},
 {id:'g-delrio', t:'Del Rio Boulevard Garage', ort:'La Perle', preis:0, art:'code', wie:'Code 92665 from the laptop (Chapter 3), with Vanessa’s Growler', platz:1},
 {id:'g-paradise', t:'Paradise Garage', ort:'Watson Bay', preis:0, art:'bonus', wie:'Ultimate Edition only (Chapter 2, Mud Club with Wyman). With gun locker and fence drop-off, plus the ’67 Dominator Buggy'},
 {id:'g-shore', t:'Shore Court Garage', ort:'Shore Drive, Ocean Beach', preis:0, art:'bonus', wie:'Pre-order pack "Vintage Vice City" (from Chapter 3), with ’55 Vapid Stanier'},
 {id:'g-gtaplus', t:'GTA+ Garage Crosstown', ort:'Crosstown', preis:0, art:'bonus', wie:'Only with GTA+ (subscription), from Chapter 3, with ’90 Elegy'}
],
unterkuenfte: [
 {t:'Jason’s House', ort:'Key Lento', wie:'Chapter 1, belongs to Brian. Gone at the end of Chapter 1.'},
 {t:'Starlet Motel', ort:'Port Gellhorn', wie:'Chapter 2. Gone after "Checking Out".'},
 {t:'Bayside Apartments 201', ort:'Bayside', wie:'Chapter 3, "Welcome to Vice City". Gone after Chapter 3.'},
 {t:'Y Hotel, Room 701', ort:'Washington Beach', wie:'Chapter 4.'},
 {t:'Pegassi Residences', ort:'Tequesta', wie:'Chapter 5, after "Operation Savage Glory".', u:1}
],
garagenInfo: 'Garages are bought in the phone app "Vice City Real Estate". It unlocks in Chapter 2 after "Daily Driver". Each bought garage holds 1 car. All 8 together cost $160,000 and give the trophy "Little Boxes". Houses cannot be bought.',
laptop: {
 titel:'Laptop puzzle: Vanessa’s Growler',
 schritte:[
  'Chapter 3: Look around Bayside apartment 201 (Bayside, Vice City) once Jason and Lucia have the keys.',
  'First clue: framed photo of a Doberman with a pink collar, labeled "Muffins" (table/shelf by the flamingo wallpaper).',
  'Second clue: notepad with a crowned dog (Queen), in the bedroom at the vanity. Turn it over: "Class of ’15" (15).',
  'Open the laptop (bedroom or small room behind glass doors) and enter the password: Muffins · Queen · 15. Depending on the version, pick from three lists or type without spaces: MuffinsQueen15.',
  'In WhatUp, read the message from "Unknown": in La Perle next to "Auntie’s Place", open the garage with 92665. The code also goes into your notes.',
  'Drive to La Perle (south, near TWA Ponya Tattoo): backyard parking lot, gray roller door under a pink bow on the wall. Enter 92665 on the keypad.',
  'Vanessa’s pink Pfister Growler and the garage are now yours. According to one source registered right away, according to another register it for free at Pay ’n’ Spray.'
 ],
 hinweis:'Do it right away in Chapter 3. Not confirmed whether the laptop still works after moving out at the end of Chapter 3.',
 m:'pfister-growler-vanessa-s'
}
};
/* Vehicle classes of the free cars (order = display) */
window.EXTRAS.klassen = ['Hypercars','Sports cars','Tuners & drift','Muscle cars','Classics','SUVs, off-roaders & pick-ups','Tanks','Other'];
(function(){
  const K = {
    'emerus-red':'Hypercars','emerus-purple':'Hypercars','thrax':'Hypercars','thrax-trailer':'Hypercars',
    'growler':'Sports cars','coquette':'Sports cars','sultan':'Sports cars','ult-cheetah':'Sports cars',
    'penumbra-ff':'Tuners & drift','penumbra-shirley':'Tuners & drift','drifter-elegy':'Tuners & drift','pixel-elegy':'Tuners & drift','gtaplus-elegy':'Tuners & drift',
    'turbo-ruiner':'Muscle cars','firebug':'Muscle cars','gin-tulip':'Muscle cars','vamos':'Muscle cars','devils-rope':'Muscle cars','driveshaft':'Muscle cars',
    'sentinel':'Classics','stanier':'Classics',
    'toros':'SUVs, off-roaders & pick-ups','applesauce':'SUVs, off-roaders & pick-ups','crawler-nancy':'SUVs, off-roaders & pick-ups','caracara':'SUVs, off-roaders & pick-ups','bison-sheriff':'SUVs, off-roaders & pick-ups','ult-buggy':'SUVs, off-roaders & pick-ups',
    'ridgway':'Tanks','rhino':'Tanks'
  };
  for (const a of window.EXTRAS.autos) a.kl = K[a.id] || 'Other';
})();
/* Link extras -> missions (English mission name without suffix in brackets) */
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
