/* Meditation spots (own summary based on gtabase.com, article from 26.11.2026).
   18 meditations = 8 spots once each with Jason and Lucia + Jason's house (Jason only) + Ascent (both together, one checkmark each for Jason and Lucia, counts as one; eins:1). */
window.EXTRAS = window.EXTRAS || {};
window.EXTRAS.medi = {
  frei: [
    'Chapter 1: After "Down to Earth", talk to Lucia in the kitchen and accept her invitation to meditate.',
    'Or Chapter 2: After "Coffee Break", accept Lucia’s invitation by text.'
  ],
  wie: [
    'At the spot, choose "Meditate".',
    'Hold R2/RT and L2/LT together until the bar is full, then release until it is completely empty. Repeat a few times (like deep breathing).',
    'If the stick icons drift out of their circles, move the sticks so they are back inside the circles.',
    'Alternate both until the meditation is done. This takes a few minutes.'
  ],
  tipp: 'Bring Jason and Lucia together: meditate with one character first, then switch and do it with the other. Saves travel.',
  belohnung: 'Each meditation improves the character’s focus. 15 of 18 are enough for 100 %. The trophy "Positive Mental Attitude" needs all 18.',
  list: [
    {id:'haus', m:'jason-s-house-meditation', t:'Jason’s House', ort:'Balcony of Jason’s house, after "Down to Earth" in Chapter 1.', wer:'j', hinweis:'⚠️ Missable, only in Chapter 1 and only for Jason.'},
    {id:'sumpf', m:'swamp-meditation', t:'Swamp', ort:'Buckskin Swamp, on a wooden boardwalk by an observation tower.', wer:'jl', serie:'medi-sumpf-lucia', hinweis:'✅ Tested ourselves (12.12.) with Lucia: wooden dock in the swamp, you can drive the pickup through the shallow water.'},
    {id:'stein', m:'worn-stone-meditation', t:'Worn Stone', ort:'On the bank of the Emerald River at Camp Moonflower.', wer:'jl'},
    {id:'sand', m:'smooth-sand-meditation', t:'Smooth Sand', ort:'In the north of a small island northwest of Capri.', wer:'jl'},
    {id:'felsen', m:'red-rocks-meditation', t:'Red Rocks', ort:'In Manifest Canyon.', wer:'jl'},
    {id:'meer', m:'seaside-meditation', t:'Seaside', ort:'On the beach east of Waning Sands.', wer:'jl'},
    {id:'wasserfall', m:'waterfall-meditation', t:'Waterfall', ort:'At a waterfall northwest of Tallaloko.', wer:'jl'},
    {id:'klippe', m:'jutting-cliff-meditation', t:'Jutting Cliff', ort:'On a cliff next to a tower on Mount Kalaga.', wer:'jl'},
    {id:'rad', m:'water-wheel-meditation', t:'Water Wheel', ort:'Next to the old water wheel at the Lawton Co. paper mill.', wer:'jl', serie:'medi-wasserrad-jason', hinweis:'✅ Tested ourselves (12.12.) with Jason and Lucia: candles and a singing bowl right in front of the water wheel.'},
    {id:'aufstieg', m:'ascent-meditation', t:'Ascent', ort:'In the stone circle on the summit of Mount Kalaga.', wer:'jl', eins:1, hinweis:'Only works with Jason and Lucia together. Check it off for both, then it counts as one meditation.'}
  ],
  extra: {m:'meditation-spot', t:'Additional meditation spot from the fan map', ort:'On the fan map, but not in the GTAbase list of 18. Not counted here.'}
};
Object.assign(window.TITLE_DE = window.TITLE_DE || {}, {
  "Jason's House Meditation":'Meditation: Jasons Haus','Swamp Meditation':'Meditation: Sumpf','Worn Stone Meditation':'Meditation: Verwitterter Stein',
  'Smooth Sand Meditation':'Meditation: Glatter Sand','Red Rocks Meditation':'Meditation: Rote Felsen','Seaside Meditation':'Meditation: Am Meer',
  'Waterfall Meditation':'Meditation: Wasserfall','Jutting Cliff Meditation':'Meditation: Vorspringende Klippe','Water Wheel Meditation':'Meditation: Wasserrad',
  'Ascent Meditation':'Meditation: Aufstieg','Meditation Spot':'Meditationsplatz'
});
