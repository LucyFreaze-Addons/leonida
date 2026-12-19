/* Reihenfolge der Missionen (Wunsch Cheffe 19.12.): was vorher nötig ist und was danach kommt.
   MISSION_NEED: {Mission: {b: [Missionen davor], x: T(andere Bedingung), e: 1 = selbst getestet}}. Nur mit Quelle eingetragen, sonst steht nichts da. */
window.FOLGE = (() => {
  const N = window.MISSION_NEED || {}, nm = m => N[m.name] ? m.name : mBase(m.name), ms = n => MISSIONS.find(x => x.name === n) || MISSIONS.find(x => mBase(x.name) === n), nach = {};
  for (const n in N) for (const v of N[n].b || []) (nach[v] = nach[v] || []).push(n);
  /* alle noch offenen Missionen davor, auch über mehrere Stufen, älteste zuerst */
  function offen(n, seen = new Set(), sicher){
    const out = []; if (sicher && (N[n] || {}).u) return out;   /* beim Nachfragen nur, worin sich die Quellen einig sind */
    for (const v of (N[n] || {}).b || []) { if (seen.has(v)) continue; seen.add(v); const m = ms(v); if (!m || found[m.key]) continue; out.push(...offen(v, seen, sicher), m); }
    return out;
  }
  const kn = n => { const m = ms(n); return m ? `<button data-jm="${esc(n)}">${found[m.key] ? '✓ ' : ''}${esc(m.de || m.name)}</button>` : ''; };
  /* Reihenfolge egal (Wunsch Cheffe 19.12.): alle müssen fertig sein, bevor die Zielmission kommt */
  const EGAL = {'The Cartel Heist': ['Safe Word', 'The Missing Link', 'Hidden Charges']};
  function egal(b){
    for (const z in EGAL) { const l = EGAL[z]; if (b !== z && !l.includes(b)) continue;
      const n = l.filter(x => (ms(x) || {}).key in found && found[ms(x).key]).length, zm = ms(z);
      return `<div class="egal"><b>🔀 ${T('Reihenfolge egal', 'Any order')}</b> · ${n}/${l.length} ✓<div>${T('Diese Missionen müssen alle fertig sein, erst dann kommt das Finale:', 'All of these missions have to be done, only then comes the finale:')} <b>${esc(zm ? zm.de || zm.name : z)}</b></div><div class="flz">${l.map(kn).join('')}</div></div>`; }
    return '';
  }
  function html(m){
    const b = nm(m), d = N[b], f = nach[b] || []; if (!d && !f.length) return '';
    const fehlt = offen(b).length, da = (d && d.b || []).length;
    let h = egal(b);
    if (da) h += `<div class="flz"><span class="${found[m.key] ? '' : fehlt ? 'fl0' : 'fl1'}">${found[m.key] ? '⬅️' : fehlt ? '🔒' : '🔓'} ${T('Vorher nötig:', 'Needed before:')}</span>${d.b.map(kn).join('')}</div>`;
    if (d && d.u && da) h += `<div class="small">❔ ${T('Die Quellen sind sich hier nicht ganz einig.', 'The sources don’t fully agree here.')}</div>`;
    if (d && d.x) h += `<div class="small">⏳ ${esc(d.x)}</div>`;
    if (f.length) h += `<div class="flz"><span>➡️ ${T('Danach möglich:', 'Possible afterwards:')}</span>${f.map(kn).join('')}</div>`;
    return h;
  }
  /* Beim Abhaken: fehlen nötige Missionen davor, nachfragen (wer die spätere hat, hat auch die früheren) */
  const nein = new Set(LS.get('folgeNein', []));   /* mit Nein beantwortet: nicht noch einmal fragen */
  function frage(key, fertig){
    const m = MISSIONS.find(x => x.key === key), l = m ? offen(nm(m), new Set(), 1).filter(x => !nein.has(x.key)) : [];
    if (!l.length) return;
    ask(T('Dafür waren im Spiel diese Missionen nötig, sie sind hier noch offen:', 'The game needs these missions first, they are still open here:') + `<br><br><span style="display:block;max-height:38vh;overflow:auto;text-align:left">${l.map(x => '• ' + esc(x.de || x.name)).join('<br>')}</span><br><br>` + T('Auch abhaken?', 'Tick them too?'),
      () => { for (const x of l) if (!found[x.key]) msTick(x.key, true); fertig(); }, () => { l.forEach(x => nein.add(x.key)); LS.set('folgeNein', [...nein]); }, T('Ja, auch abhaken', 'Yes, tick them too'), T('Nein, offen lassen', 'No, leave them open'));
  }
  const st = document.createElement('style');
  st.textContent = '.egal{margin-top:7px;padding:8px 10px;border:1px solid #6a5aa8;border-radius:12px;background:#221b3d;font-size:12.5px}.flz{display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:6px;font-size:12.5px;color:#d9cdee}.flz button{background:#1c2740;color:#cfe6ff;border:1px solid #35507c;border-radius:12px;padding:5px 9px;font-size:12.5px}.fl0{color:#ff9db0}.fl1{color:#7ee2a0}';
  document.head.appendChild(st);
  return {html, offen, frage, nach, frei: new Set(Object.values(EGAL).flat())};
})();
