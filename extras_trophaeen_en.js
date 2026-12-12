/* GTA 6 trophies (55). English copy of extras_trophaeen.js, tips in our own words based on gtabase.com. As of 01.12.2026.
   Entry: [id, name, original name, tier P/G/S/B, how to get it, tip, links]
   Links: ms = missions (English base name), tab = Extras tab, cat = category in the list. */
window.EXTRAS = window.EXTRAS || {};
window.EXTRAS.trophaeen = {
  info: 'All 55 trophies are in single player. 28 of them are hidden in the PS App. You tick them off yourself, ideally compare once with the PS App. Cheats disable trophies and saving until you quit.',
  gruppen: [
    ['Platinum and 100%', [
      ['platin', 'Vice Got a Price!', 'Vice Got a Price!', 'P', 'Collect all other trophies.', 'About 200 hours, most of it for the 100% list. One playthrough is enough, no difficulty levels, nothing online.'],
      ['langer-weg', 'A Long Road', 'A Long Road', 'G', 'Complete the game 100%.', 'The list (Progress > Stats > 100%) only appears after the story, but everything before already counts. Nothing on it is missable. Not everything is required: e.g. 70 of 80 challenges, 300 stunts, 100 WAiNK scans, all heists (8 bank vaults, 39 gang operations).']
    ]],
    ['Story', [
      ['paradies', 'Just Like Paradise', 'Just Like Paradise', 'B', 'Complete the mission "Gone Fishing".', 'Comes automatically in Chapter 1.', {ms:['Gone Fishing']}],
      ['paradise-lost', 'Paradise Lost', 'Paradise Lost', 'B', 'Complete Chapter 1.', 'Unlocks with the first mission of Chapter 2.'],
      ['drogengeld', 'T**s Ass Drug Money', 'T**s Ass Drug Money', 'B', 'Complete Chapter 2.', 'Unlocks at the start of Chapter 3 after "Welcome to Vice City".'],
      ['vice-city-baby', 'Vice City, Baby!', 'Vice City, Baby!', 'B', 'Complete Chapter 3.', 'Unlocks after the first two missions of Chapter 4.'],
      ['welt-gehoert-uns', 'Top of the World, Ma', 'Top of the World, Ma', 'B', 'Complete Chapter 4.', 'Not missable.'],
      ['abspringen', 'You Gotta Know When to Get Off', 'You Gotta Know When to Get Off', 'G', 'Complete the final mission.', 'Free roam continues afterwards, everything else can be done later.'],
      ['vertrauen', 'Trust', 'Trust', 'B', 'Complete the mission "Breakfast Run".', 'Chapter 2.', {ms:['Breakfast Run']}],
      ['bank', 'Break the Bank', 'Break the Bank', 'B', 'Complete the mission "The Cartel Heist".', 'Chapter 3.', {ms:['The Cartel Heist']}],
      ['familie', 'Family Matters', 'Family Matters', 'B', 'Complete the mission "Child\'s Play".', 'Chapter 4.', {ms:["Child's Play"]}],
      ['dwnfall', 'DWNFALL', 'DWNFALL', 'B', 'Complete the mission "Headliners".', 'Chapter 4.', {ms:['Headliners']}],
      ['hijacked', 'Hi-Jacked', 'Hi-Jacked', 'B', 'Complete the mission "VCIA Takedown".', 'Chapter 4.', {ms:['VCIA Takedown']}],
      ['schneesturm', 'Snow Storm', 'Snow Storm', 'B', 'Complete the mission "Operation: Savage Glory".', 'Chapter 5.', {ms:['Operation Savage Glory']}]
    ]],
    ['Strangers & Freaks', [
      ['fremde', 'Strangers & Freaks', 'Strangers & Freaks', 'S', 'Complete 8 Strangers mission strands.', 'According to GTAbase, Kirk, Kyle, Yago and Pilot Pete count, among others, but not Moses, Tyrone, Yasmani, Andy, Billy and Eddie. The trophy shows the counter in the PS App. Stays available after the story.'],
      ['besserung', 'Road to Rehabilitation', 'Road to Rehabilitation', 'B', 'Complete the last mission for Andy.', 'Lucia only, from Chapter 3. Five missions in order, the last one is "Puff Puff Pass".', {ms:['Climbing the Cellerichain','Puff Puff Pass']}],
      ['bootsunfall', 'This Was No Boat Accident', 'This Was No Boat Accident', 'B', 'Complete the last mission for Kenton.', 'Jason only. Kenton sends you to dive sites with treasure. He gets back in touch in Chapter 3.', {ms:['Island Dreams','Maritime Dispute']}],
      ['biker', 'The Lone Rider', 'The Lone Rider', 'B', 'Complete the last mission for Billy.', 'Billy\'s jobs start after "Coffee Break" at the Thrillbilly Mud Club. The last one is "Hometown Heroes".', {ms:['Thrillbillies','Hometown Heroes']}],
      ['angebot', 'Supply & Demand', 'Supply & Demand', 'B', 'Complete the last mission for Randy.', 'After "Clonin\' Keys, Makin\' GS". Deliver the cars on Randy\'s list, then "Delivery Day".', {ms:["Randy's Wish List",'Delivery Day']}],
      ['spin', 'Spin On This!', 'Spin On This!', 'B', 'Complete the last mission for Tyrone.', 'Jason only. Destroy enough Kitty Litter labs, then "Spin On This" comes.', {ms:['Take Out Kitty Litter','Spin On This']}]
    ]],
    ['Side Activities', [
      ['stunts', 'Cunning Stunts', 'Cunning Stunts', 'S', 'Complete 250 stunts.', 'Any 250 of 397: stunt jumps, flights under bridges, knife flights, BASE jumps. Flying under bridges is fastest. For 100% you need 300.', {cat:['under-the-bridge','stunt-jumps']}],
      ['scharfschuetze', 'The Shootist', 'The Shootist', 'S', 'Get gold in all shooting range challenges.', '42 gold medals at 12 shooting ranges. Also raises your focus, which helps with "Gunslinger".', {cat:['shooting-ranges']}],
      ['deck', "Don't Touch My Deck", "Don't Touch My Deck", 'S', 'Complete three collectible card sets.', 'Any 3 sets will do. Under Progress > Collections you can see the status of each set.', {cat:['collectible-cards']}],
      ['wainker', 'You WAiNKer!', 'You WAiNKer!', 'S', 'Use the WAiNK feature at 100 locations.', 'Scan with the WAiNK app (hold D-pad ↑, then R1). Landmarks, curiosities, sculptures and No Flusher signs count.', {cat:['waink-landmarks','waink-curiosities','waink-sculptures']}],
      ['von-allem', 'Master of None', 'Master of None', 'B', 'Try every type of activity once.', 'All 9: fishing, hunting, golf, shooting range, pool, basketball (one basket), an arcade game, win a race, one stunt. Progress > Activities shows what is missing.'],
      ['top-fun', 'Top Fun', 'Top Fun', 'B', 'Win a Top Fun drone race at every location.', 'One win at each of the 14 locations. For 100% you need all 42 races.', {cat:['drone-races']}],
      ['kudos', 'Earn Cash, Not Kudos', 'Earn Cash, Not Kudos', 'B', 'Win 20 different races.', '20 of 40 races. Winning the same race twice does not count.', {cat:['races']}],
      ['aal', 'Baited My Tackle', 'Baited My Tackle', 'B', 'Beat Cal in a fishing challenge.', 'After "Feng Shui", Cal texts you and marks a fishing spot.', {ms:['Catch a Bigger Fish']}],
      ['joystick', 'Stick Fiddler', 'Stick Fiddler', 'B', 'Beat an arcade game.', 'Three games run on the TV at home (Tenebrae Lux, Street Trash III, Time Jackers Rewind), "Bang For Your Buck" on arcade machines in Leonida.', {cat:['arcades']}],
      ['meditation', 'Positive Mental Attitude', 'Positive Mental Attitude', 'B', 'Meditate at all meditation spots.', '⚠️ Possibly missable: the meditation with Lucia in Jason\'s house is only in Chapter 1. 18 meditations in total.', {ms:['Meditate with Lucia'], tab:'medi'}],
      ['freiwild', 'Fair Game', 'Fair Game', 'B', 'Hunt a unique animal for Bret.', 'Jason only. Bret\'s hunting jobs start after "Coffee Break". The unique animals come in the last jobs.', {ms:['Veteran Hunted',"Bret's Hunting Decks"]}],
      ['letzte-sache', 'One Last Thing', 'One Last Thing', 'B', 'Complete 50 challenges.', 'Many get done on their own while playing. Progress > Challenges shows the status.'],
      ['goodtime', 'The Goodtime State', 'The Goodtime State', 'B', 'Explore all of Leonida.', 'Clear the fog from the whole map. Fastest by plane over the dark areas.'],
      ['anfang', 'In The Beginning…', 'In The Beginning…', 'B', 'Drink a cocktail with a view of Ocean Beach.', 'Exact spot still unconfirmed: try a bar with a view of Ocean Beach in Vice City.'],
      ['bowlen', "Let's Go Bowling", "Let's Go Bowling", 'B', 'Pull off the job at the Kolt & Associates bowling alley.', 'Grab all three valuables at Kingpin Bowling and escape. Comes back in Chapter 3 if you miss something.', {ms:['Hit Kingpin Bowling']}],
      ['strike', 'Ten Pin', 'Ten Pin', 'B', 'Knock someone down with a melee drive-by.', 'Exact condition still unconfirmed: knock someone down with melee from a vehicle.']
    ]],
    ['Crime and Combat', [
      ['abhebung', 'Maximum Withdrawal', 'Maximum Withdrawal', 'S', 'Rob five bank vaults and escape.', 'Vaults are available from "That\'s Where the Money Is…" in Chapter 4: follow a security van to the bank. Give the bags to your partner, flee on a fast motorcycle. For 100% all 8.', {ms:["That's Where The Money Is…",'Tail the Security Van']}],
      ['hot', 'Hot Together', 'Hot Together', 'B', 'Escape a 4-star wanted level with your partner.', 'From "Coffee Break". Only counts outside the red zone. The railway tunnel north of Ambrosia helps. A bank vault often gives 4 stars right away.'],
      ['frust', 'Retail Therapy', 'Retail Therapy', 'B', 'Rob three stores in a row with your partner without losing the wanted level.', 'The three jewelers in the north of Vice City are close together (from Yasmani\'s jewelry jobs). Bring body armor and sticky bombs. If nothing happens, rob a fourth store.', {ms:["Yasmani's Jewelry Jobs"]}],
      ['revolver', 'Gunslinger', 'Gunslinger', 'B', 'Take out five enemies with a single combat focus.', 'Fill your focus first (eat, drink, wash), take an assault rifle. Gangsters at gang operations work well, police probably don\'t count.'],
      ['elster', 'Sneakthief', 'Sneakthief', 'B', 'Rob a jeweler undetected.', '⚠️ Save first. Use the Snap Gun on the back door, turn off the alarm, empty the safe without being seen. Richardson Jewelry works well.', {ms:["Yasmani's Jewelry Jobs"]}],
      ['blitz', 'A Classic Blitz Play', 'A Classic Blitz Play', 'B', 'Rob a security van and escape.', 'A bank vault counts too. Or box in the van, put a sticky bomb on the rear doors, loot it and escape.', {ms:['Twist Wrist, Smash, Grab','Tail the Security Van']}],
      ['schaedling', 'Pest Control', 'Pest Control', 'B', 'Rob an illegal operation from every gang.', 'One operation from each of the 9 gangs (yellow icons). Progress > Gangs keeps count. For 100% all 39.', {cat:['illegal-operations']}],
      ['catch', 'Catch Me If You Can', 'Catch Me If You Can', 'B', 'Make an "unscheduled departure" at VCIA.', 'Steal a large passenger plane parked at a jet bridge (not on the apron). Reverse, take off and get about 1 km away. Easiest at gate E3 or E4.'],
      ['capital', 'Capital Offense', 'Capital Offense', 'B', 'Break out of a dealership showroom in a vehicle.', 'Exact condition still unconfirmed: drive a car through the window of a car dealership.', {cat:['car-dealers']}],
      ['panzer', 'Challenging Tank', 'Challenging Tank', 'B', 'Take out enemies with a tank.', 'Steal a tank at Mile Zero Air Station (southwest island of Mariana County, south end of the base) and take out enemies with it until the trophy pops.']
    ]],
    ['Money, Cars and Property', [
      ['autos', 'Whip It Good', 'Whip It Good', 'B', 'Discover 100 different vehicles.', 'Scan traffic on a busy street with the WAiNK app, you don\'t have to drive them. For 100% you need 200.', {tab:'gfz'}],
      ['waschen', 'Dime on the Dollar', 'Dime on the Dollar', 'B', 'Launder $250,000 in marked bills through contacts.', 'After "Credit Check" you get the dye pack jammer. Sell loot from banks and payday loan stores, Yasmani pays best.', {ms:["Yasmani's ATM Jobs","Yasmani's Payday Loan Jobs"]}],
      ['goenn', 'Treat Yo Self', 'Treat Yo Self', 'B', 'Spend $100,000 in stores.', 'Counts across all stores combined. Weapons, tuning and tattoos are fastest.'],
      ['boxen', 'Little Boxes', 'Little Boxes', 'B', 'Buy all garages.', 'The 8 garages in the "Vice City Real Estate" app (from "Daily Driver"), about $160,000 in total. The story garages don\'t count.', {tab:'garagen'}],
      ['sofort', 'On the Spot', 'On the Spot', 'B', 'Register ten vehicles in the Scooter Bros app.', 'Respray and register stolen cars at Moses\', from Chapter 3 also with a tracker at Pay \'n\' Spray. Needs free garage spaces and costs money.', {ms:['Steal Vehicles for Moses']}]
    ]],
    ['Mystery Trophies', [
      ['bestleistung', 'Personal Best', 'Personal Best', 'B', 'Max out strength for Jason and Lucia.', 'Train at the gym with your partner, then the other one trains too. After the story it also works at home. Status: Pause menu > Jason & Lucia > Strength.', {tab:'stats'}],
      ['taten', 'Actions Speak Louder', 'Actions Speak Louder', 'B', '500 actions that change your criminal profile.', 'Usually comes on its own. Turn on the criminal profile hints under Settings > Interface. Don\'t deliberately play towards "Incorrigible", that sticks.'],
      ['pech', 'Bad Luck, I Guess', 'Bad Luck, I Guess', 'B', 'Still unknown.', '"Second time\'s the charm": succeed at something on the second try. Exact condition still unconfirmed.'],
      ['wahrheit', 'The Truth Is Out There', 'The Truth Is Out There', 'B', 'Still unknown.', 'Probably a strange event or Easter egg. Possibly something with UFOs, still unconfirmed.']
    ]]
  ]
};
/* Targets for trophies with a counter: id -> [target, unit, auto source] (auto: medi, cards, waink, garagen, troph) */
window.EXTRAS.trophaeenZiele = {
  'platin': [54, 'trophies', 'troph'], 'langer-weg': [100, '%'],
  'fremde': [8, 'mission strands'], 'stunts': [250, 'stunts'], 'scharfschuetze': [42, 'gold medals'],
  'deck': [3, 'card sets', 'cards'], 'wainker': [100, 'WAiNK locations', 'waink'], 'von-allem': [9, 'activity types'],
  'top-fun': [14, 'locations'], 'kudos': [20, 'races'], 'meditation': [18, 'meditations', 'medi'],
  'letzte-sache': [50, 'challenges'], 'goodtime': [100, '% of the map'], 'abhebung': [5, 'bank vaults'],
  'schaedling': [9, 'gangs'], 'autos': [100, 'vehicles'], 'waschen': [250000, '$'], 'goenn': [100000, '$'],
  'boxen': [8, 'garages', 'garagen'], 'sofort': [10, 'vehicles'], 'taten': [500, 'actions']
};
