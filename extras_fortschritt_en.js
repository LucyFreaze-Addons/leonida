/* The 12 cards in the in-game "Progress" menu with their counters. English copy of extras_fortschritt.js.
   Sources: gameta.gg (Progress menu), outputlag.com (100% list), progressbar.gg (as of 01.12.2026).
   Counter: [id, name, target, unit, auto, hint]. auto: 'cat:<category>' = ticks in the app list,
   'sum:a+b' = sum of other counters, otherwise as for trophies (cards, waink, medi). Without auto: enter yourself. */
window.EXTRAS = window.EXTRAS || {};
window.EXTRAS.fortschritt = {
  info: 'Just like in the game under Pause → Progress. Tap a card to see its counters. Enter your status from the game, some counters also fill themselves from your ticks in the app. "100%" shows how much you need for 100% game completion.',
  karten: [
    ['stats', '📈', 'Stats', 'General values, separate for Jason and Lucia. At the top is 100% completion, which is locked until the end of the story.', [
      ['fp-gesamt', 'Overall completion', 100, '%', '', 'Only unlocks after the story'],
      ['fp-story', 'Story completion', 100, '%', '', 'The story counts for about half of overall completion'],
      ['fp-standout', 'Standout vehicles found', 280, 'vehicles', 'cat:standout-vehicles', 'Partner progress'],
      ['fp-unikwaffen', 'Unique weapon variants', 130, 'weapons', 'waffen', 'Partner progress. Fills from Extras → Weapons'],
      ['fp-gym', 'Gym memberships', 8, 'gyms', '', 'Partner progress']
    ]],
    ['fahrzeuge', '🚗', 'Vehicles', 'Scan vehicles with the WAiNK app. Boats and planes count, standout vehicles do not.', [
      ['fp-fzscan', 'Base models scanned', 277, 'vehicles', '', '100%: 200 of 277']
    ]],
    ['waffen', '🔫', 'Weapons', 'All standard weapons you can buy or find.', [
      ['fp-waffen', 'Standard weapons', 66, 'weapons', 'waffenstd', '100%: 50 of 66. Fills from Extras → Weapons → Standard']
    ]],
    ['tiere', '🐾', 'Animals', '255 animals in 8 groups. You research them e.g. by hunting, fishing or taking photos.', [
      ['fp-tiere', 'Animals researched (total)', 255, 'animals', 'sum:fp-t-jagd+fp-t-voegel+fp-t-angeln+fp-t-katzen+fp-t-sonst+fp-t-saeuger+fp-t-wasser+fp-t-reptil', '100%: 100 of 255. Fills from the groups below'],
      ['fp-t-jagd', 'Hunting', 61, 'animals', '', ''],
      ['fp-t-voegel', 'Birds', 60, 'animals', '', ''],
      ['fp-t-angeln', 'Fishing', 35, 'fish', '', ''],
      ['fp-t-katzen', 'Cats and Dogs', 34, 'animals', '', ''],
      ['fp-t-sonst', 'Other', 23, 'animals', '', ''],
      ['fp-t-saeuger', 'Mammals', 18, 'animals', '', ''],
      ['fp-t-wasser', 'Aquatic Animals', 18, 'animals', '', ''],
      ['fp-t-reptil', 'Reptiles and Amphibians', 6, 'animals', '', '']
    ]],
    ['ausruestung', '🎒', 'Equipment', 'Your devices and tools, 12 in the game. There is no goal here, but some tools count along: the Slim Jim counts opened vehicle doors, the cut-off saw counts cut locks.', []],
    ['sammlungen', '🃏', 'Collections', 'Collectible cards, WAiNK locations, Kenton\'s treasures and everything to discover.', [
      ['fp-kartensets', 'Complete collectible card sets', 18, 'sets', 'cards', '100%: 15 of 18. Fills from your ticks'],
      ['fp-waink', 'WAiNK locations scanned', 100, 'locations', 'waink', '100%: 100. Fills from your ticks'],
      ['fp-kenton', 'Kenton\'s treasure sets', 7, 'sets', '', '100%: 5 of 7'],
      ['fp-unterwasser', 'Underwater discoveries', 33, 'finds', 'cat:underwater-discoveries', '100%: all 33'],
      ['fp-lesen', 'Magazines, books and comics', 34, 'items', '', '100%: 30 of 34'],
      ['fp-medi', 'Meditation spots', 18, 'meditations', 'medi', '100%: 15 of 18'],
      ['fp-flamingo', 'Cocaine Flamingos', 125, 'flamingos', '', '100%: 100 of 125'],
      ['fp-playlist', 'Special playlists', 2, 'playlists', '', '100%: 2 of 2'],
      ['fp-stile', 'Styles discovered', 79, 'styles', '', '100%: 70 of 79']
    ]],
    ['aktivitaeten', '🏁', 'Activities', '64 activities: races, shooting ranges, drones, sports, games and stunts.', [
      ['fp-rennen', 'Different races won', 40, 'races', '', '100%: 30 of 40'],
      ['fp-rennch', 'Race challenges with gold', 13, 'gold', '', '100%: 10 of 13'],
      ['fp-schiess', 'Shooting range gold medals', 42, 'gold', '', '100%: all 42 (14 shooting ranges)'],
      ['fp-drohne', 'Drone time trials', 42, 'runs', '', '100%: all 42 (14 Top Fun locations)'],
      ['fp-videospiele', 'Video games played', 4, 'games', '', '100%: all 4. Known: Bang for Your Buck, Street Trash 3: Dezombifier, Tenebrae Lux, the fourth is still locked'],
      ['fp-bfyb-a', 'Bang for Your Buck: A++ in every level', 3, 'levels', '', 'Extra goal in game (own PS5 screenshot)'],
      ['fp-bfyb-p', 'Bang for Your Buck: 1st place on all machines', 15, 'machines', '', 'Extra goal in game (own PS5 screenshot)'],
      ['fp-bfyb-b', 'Bang for Your Buck: B in every level, rifle only', 3, 'levels', '', 'Extra goal in game (own PS5 screenshot)'],
      ['fp-bfyb-h', 'Bang for Your Buck: finish a level and hunt all does', 1, 'ticks', '', 'Extra goal in game (own PS5 screenshot)'],
      ['fp-st3', 'Street Trash 3: Dezombifier, evacuations', 6, 'ticks', '', 'Six ticks: successful, with "Feeling lucky", after a 666 kill streak, pistol only without reloading, in mode 666, in mode 666 with "Feeling lucky" (own PS5 screenshot)'],
      ['fp-tl-seiten', 'Tenebrae Lux: notebook pages found', 11, 'pages', '', 'Extra goal in game (own PS5 screenshot)'],
      ['fp-tl-raetsel', 'Tenebrae Lux: puzzles solved', 12, 'puzzles', '', 'Extra goal in game (own PS5 screenshot)'],
      ['fp-tl-haken', 'Tenebrae Lux: door to the beyond, fourth wall, "The End"', 3, 'ticks', '', 'Three ticks in game (own PS5 screenshot)'],
      ['fp-billard', 'Pool opponents beaten', 7, 'opponents', '', '100%: 5 of 7'],
      ['fp-minigolf', 'Mini golf courses', 3, 'courses', '', '100%: 2 of 3'],
      ['fp-basketball', 'Basketball hoops', 100, 'hoops', 'cat:basketball', '100%: 90 of 100'],
      ['fp-stunts', 'Stunts', 397, 'stunts', '', '100%: 300 of 397'],
      ['fp-bret', 'Bret’s Target Decks (hunting)', 15, 'decks', '', '100%: all 15']
    ]],
    ['kontakte', '📇', 'Contacts', 'People who buy from you or deliver something to you. There are no counters here in the game.', []],
    ['gangs', '💀', 'Gangs', 'Bust gang operations all over Leonida.', [
      ['fp-gangops', 'Gang operations', 39, 'operations', '', '100%: all. One site says 40 instead of 39']
    ]],
    ['raub', '💰', 'Heists', 'Banks, loan sharks, jewelers, stick-ups and fencing.', [
      ['fp-bank', 'Bank jobs', 22, 'jobs', '', '100%: all 22'],
      ['fp-payday', 'Payday loan jobs', 7, 'jobs', '', '100%: all 7'],
      ['fp-smash', 'Smash \'n\' Grab', 35, 'stores', '', '100%: 34 of 35'],
      ['fp-stickup', 'Stick Ups', 91, 'stick-ups', '', '100%: 50 of 91'],
      ['fp-tresor', 'Vaults cracked', 8, 'vaults', '', '100%: all 8'],
      ['fp-h-drogen', 'Drugs fenced', 100000, '$', '', '100%: $100,000'],
      ['fp-h-schmuck', 'Jewelry fenced', 100000, '$', '', '100%: $100,000'],
      ['fp-h-scheine', 'Marked bills laundered', 250000, '$', '', '100%: $250,000'],
      ['fp-h-autos', 'Vehicles fenced', 200000, '$', '', '100%: $200,000']
    ]],
    ['herausf', '🎯', 'Challenges', '80 challenges, 10 each in 8 categories.', [
      ['fp-herausf', 'Challenges total', 80, 'done', 'sum:fp-h1+fp-h2+fp-h3+fp-h4+fp-h5+fp-h6+fp-h7+fp-h8', '100%: 70 of 80. Fills from the categories below'],
      ['fp-h1', 'Combat', 10, 'done', '', ''],
      ['fp-h2', 'Criminal', 10, 'done', '', ''],
      ['fp-h3', 'Exploration', 10, 'done', '', ''],
      ['fp-h4', 'Fitness', 10, 'done', '', ''],
      ['fp-h5', 'Shopping', 10, 'done', '', ''],
      ['fp-h6', 'Sports', 10, 'done', '', ''],
      ['fp-h7', 'Survival', 10, 'done', '', ''],
      ['fp-h8', 'Vehicles', 10, 'done', '', '']
    ]],
    ['story', '📖', 'Story Recap', 'All played missions chapter by chapter. In the app you find this in the "Chapters" tab.', []]
  ]
};
window.EXTRAS.trophaeenZiele = window.EXTRAS.trophaeenZiele || {};
for (const k of window.EXTRAS.fortschritt.karten) for (const z of k[4]) window.EXTRAS.trophaeenZiele[z[0]] = [z[2], z[3], z[4] || undefined];
