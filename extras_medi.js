/* Meditationsplätze (eigene Zusammenfassung nach gtabase.com, Artikel vom 26.11.2026).
   18 Meditationen = 8 Plätze je einmal mit Jason und Lucia + Jasons Haus (nur Jason) + Aufstieg (beide zusammen, je ein Haken für Jason und Lucia, zählt als eine; eins:1). */
window.EXTRAS = window.EXTRAS || {};
window.EXTRAS.medi = {
  frei: [
    'Kapitel 1: Nach „Down to Earth“ mit Lucia in der Küche reden und ihre Einladung zur Meditation annehmen.',
    'Oder Kapitel 2: Nach „Kaffeepause“ Lucias Einladung per SMS annehmen.'
  ],
  wie: [
    'Am Platz „Meditieren“ wählen.',
    'R2/RT und L2/LT zusammen halten, bis der Balken voll ist, dann loslassen, bis er ganz leer ist. Ein paar Mal wiederholen (wie tiefes Atmen).',
    'Wandern die Stick-Symbole aus ihren Kreisen, die Sticks so bewegen, dass sie wieder in den Kreisen sind.',
    'Beides abwechselnd, bis die Meditation fertig ist. Das dauert ein paar Minuten.'
  ],
  tipp: 'Jason und Lucia zusammen hinbringen: erst mit einer Figur meditieren, dann umschalten und mit der anderen. Das spart Wege.',
  belohnung: 'Jede Meditation verbessert den Fokus der Figur. Für 100 % reichen 15 von 18. Für die Trophäe „Positive mentale Einstellung“ braucht man alle 18.',
  list: [
    {id:'haus', m:'jason-s-house-meditation', t:'Jasons Haus', ort:'Balkon von Jasons Haus, nach „Down to Earth“ in Kapitel 1.', wer:'j', hinweis:'⚠️ Verpassbar, nur in Kapitel 1 und nur für Jason.'},
    {id:'sumpf', m:'swamp-meditation', t:'Sumpf', ort:'Buckskin Swamp, auf einem Holzsteg an einem Aussichtsturm.', wer:'jl', serie:'medi-sumpf-lucia', hinweis:'✅ Selbst getestet (12.12.) mit Lucia: Holzsteg im Sumpf, man kommt mit dem Pickup durchs flache Wasser hin.'},
    {id:'stein', m:'worn-stone-meditation', t:'Verwitterter Stein', ort:'Am Ufer des Emerald River im Camp Moonflower.', wer:'jl'},
    {id:'sand', m:'smooth-sand-meditation', t:'Glatter Sand', ort:'Im Norden einer kleinen Insel nordwestlich von Capri.', wer:'jl'},
    {id:'felsen', m:'red-rocks-meditation', t:'Rote Felsen', ort:'Im Manifest Canyon.', wer:'jl'},
    {id:'meer', m:'seaside-meditation', t:'Am Meer', ort:'Am Strand östlich von Waning Sands.', wer:'jl'},
    {id:'wasserfall', m:'waterfall-meditation', t:'Wasserfall', ort:'Bei einem Wasserfall nordwestlich von Tallaloko.', wer:'jl'},
    {id:'klippe', m:'jutting-cliff-meditation', t:'Vorspringende Klippe', ort:'Auf einer Klippe neben einem Turm am Mount Kalaga.', wer:'jl'},
    {id:'rad', m:'water-wheel-meditation', t:'Wasserrad', ort:'Neben dem alten Wasserrad bei der Papierfabrik Lawton Co.', wer:'jl', serie:'medi-wasserrad-jason', hinweis:'✅ Selbst getestet (12.12.) mit Jason und Lucia: Kerzen und Klangschale direkt vor dem Wasserrad.'},
    {id:'aufstieg', m:'ascent-meditation', t:'Aufstieg', ort:'Im Steinkreis auf dem Gipfel des Mount Kalaga.', wer:'jl', eins:1, hinweis:'Geht nur mit Jason und Lucia zusammen. Für beide abhaken, zählt dann als eine Meditation.'}
  ],
  extra: {m:'meditation-spot', t:'Weiterer Meditationspunkt der Fan-Karte', ort:'Steht auf der Fan-Karte, aber nicht in der GTAbase-Liste der 18. Zählt hier nicht mit.'}
};
Object.assign(window.TITLE_DE = window.TITLE_DE || {}, {
  "Jason's House Meditation":'Meditation: Jasons Haus','Swamp Meditation':'Meditation: Sumpf','Worn Stone Meditation':'Meditation: Verwitterter Stein',
  'Smooth Sand Meditation':'Meditation: Glatter Sand','Red Rocks Meditation':'Meditation: Rote Felsen','Seaside Meditation':'Meditation: Am Meer',
  'Waterfall Meditation':'Meditation: Wasserfall','Jutting Cliff Meditation':'Meditation: Vorspringende Klippe','Water Wheel Meditation':'Meditation: Wasserrad',
  'Ascent Meditation':'Meditation: Aufstieg','Meditation Spot':'Meditationsplatz'
});
