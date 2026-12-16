/* „Für unterwegs“ (Wunsch Cheffe 16.12.): Beim ersten Öffnen kommt nur App, Texte und Grundkarte in den Speicher (sw.js),
   Bilder erst beim Ansehen. Hier kann man alle auf einmal laden. Liste: bilder.json, beim Bauen von tools/stage.py geschrieben ([Pfad, KB]). */
window.UNTERWEGS = (() => {
  const NAME = 'leonida-bilder';
  let list = null, have = null, run = false, msg = '';
  const $i = id => document.getElementById(id);
  const ok = () => window.FLAVOR === 'web' && 'caches' in window && 'serviceWorker' in navigator;
  const url = p => new URL(p, location.href.split(/[?#]/)[0]).href;
  async function stand(){
    if (!list) { const r = await fetch('bilder.json'); if (!r.ok) throw new Error('bilder.json'); list = await r.json(); }
    const c = await caches.open(NAME); have = new Set((await c.keys()).map(r => r.url.split(/[?#]/)[0]));
  }
  function zeigen(){
    const st = $i('uwStand'), b = $i('uwLaden'); if (!st || !b || !list || !have) return;
    const offen = list.filter(x => !have.has(url(x[0]))), mb = Math.max(1, Math.round(offen.reduce((a, x) => a + x[1], 0) / 1024));
    st.innerHTML = T('Gespeicherte Bilder', 'Saved pictures') + ': <b>' + (list.length - offen.length) + ' / ' + list.length + '</b>';
    b.disabled = !offen.length && !run;
    b.textContent = run ? '⏸️ ' + T('Anhalten', 'Pause') : offen.length ? '📥 ' + T('Alle Bilder laden', 'Load all pictures') + ' (' + mb + ' MB)' : '✓ ' + T('Alle Bilder sind gespeichert', 'All pictures are saved');
    $i('uwMsg').textContent = msg;
  }
  async function laden(){
    if (run) { run = false; zeigen(); return; }
    run = true; msg = ''; zeigen();
    try {
      await stand();
      const c = await caches.open(NAME), rest = list.map(x => url(x[0])).filter(u => !have.has(u)); let fehler = 0, voll = false;
      const einer = async () => {
        while (run && rest.length) {
          const u = rest.shift(); let r = null;
          try { r = await fetch(u); } catch (e) {}
          if (!r || !r.ok) { if (++fehler > 12) run = false; await new Promise(f => setTimeout(f, 1000)); continue; }
          try { await c.put(u, r); have.add(u); } catch (e) { if (e && e.name === 'QuotaExceededError') { voll = true; run = false; } else fehler++; }
          zeigen();
        }
      };
      await Promise.all([1, 2, 3, 4].map(einer));
      if (voll) msg = T('Der Speicher auf deinem Gerät ist voll.', 'The storage on your device is full.');
      else if (fehler) msg = T('Ein paar Bilder kamen nicht an. Bitte später noch einmal drücken.', 'A few pictures did not arrive. Please press again later.');
    } catch (e) { msg = T('Ein paar Bilder kamen nicht an. Bitte später noch einmal drücken.', 'A few pictures did not arrive. Please press again later.'); }
    run = false; zeigen();
  }
  function card(){
    if (!ok()) return '';
    return `<div class="card" id="uwCard"><h2>📥 ${T('Für unterwegs', 'For on the go')}</h2><p>${T('Die App läuft auch ohne Internet. Bilder werden gespeichert, sobald du sie ansiehst. Hier kannst du alle auf einmal laden, am besten im WLAN.', 'The app also works without internet. Pictures are saved as soon as you look at them. Here you can load all of them at once, preferably on Wi-Fi.')}</p><p class="small">${T('Die genaue Karte wird gespeichert, wo du sie schon angesehen hast.', 'The detailed map is saved wherever you have already looked at it.')}</p><p id="uwStand"></p><button class="btn" id="uwLaden" disabled>📥 ${T('Alle Bilder laden', 'Load all pictures')}</button><div id="uwMsg" class="small" role="status"></div></div>`;
  }
  function bind(){ const b = $i('uwLaden'); if (!b) return; b.onclick = laden; if (run) zeigen(); else stand().then(zeigen).catch(() => { const st = $i('uwStand'); if (st) st.textContent = ''; }); }
  return {card, bind};
})();
