/* Offline-Speicher der Web-Version. Version 202612021126 */
const CACHE = 'leonida-202612021126';
const PRE = ["anleitung.js", "anleitung_en.js", "beschreibung_de.js", "beschreibung_de2.js", "cards.js", "data/markers.json", "en_daten.js", "extras.js", "extras_cheats.js", "extras_cheats_en.js", "extras_en.js", "extras_fahrzeuge.js", "extras_fortschritt.js", "extras_fortschritt_en.js", "extras_medi.js", "extras_medi_en.js", "extras_trophaeen.js", "extras_trophaeen_en.js", "extras_waffen.js", "flavor.js", "fotos.js", "fotos_eigen.js", "fotos_lokal.js", "fundorte.js", "fundorte_en.js", "icon-192.png", "icon-512.png", "icon.svg", "index.html", "manifest.webmanifest", "missions.js", "missions_en.js", "missions_orte.js", "missions_text.js", "quellen_links.js", "recht.js", "recht_en.js", "schritte.js", "schritte2.js", "schritte2_en.js", "schritte_en.js", "tiles/2/0/0.jpg", "tiles/2/0/1.jpg", "tiles/2/0/2.jpg", "tiles/2/0/3.jpg", "tiles/2/1/0.jpg", "tiles/2/1/1.jpg", "tiles/2/1/2.jpg", "tiles/2/1/3.jpg", "tiles/2/2/0.jpg", "tiles/2/2/1.jpg", "tiles/2/2/2.jpg", "tiles/2/2/3.jpg", "tiles/3/1/1.jpg", "tiles/3/1/2.jpg", "tiles/3/1/3.jpg", "tiles/3/1/4.jpg", "tiles/3/1/5.jpg", "tiles/3/1/6.jpg", "tiles/3/2/1.jpg", "tiles/3/2/2.jpg", "tiles/3/2/3.jpg", "tiles/3/2/4.jpg", "tiles/3/2/5.jpg", "tiles/3/2/6.jpg", "tiles/3/3/1.jpg", "tiles/3/3/2.jpg", "tiles/3/3/3.jpg", "tiles/3/3/4.jpg", "tiles/3/3/5.jpg", "tiles/3/3/6.jpg", "tiles/3/4/1.jpg", "tiles/3/4/2.jpg", "tiles/3/4/3.jpg", "tiles/3/4/4.jpg", "tiles/3/4/5.jpg", "tiles/3/4/6.jpg", "tiles/3/5/1.jpg", "tiles/3/5/2.jpg", "tiles/3/5/3.jpg", "tiles/3/5/4.jpg", "tiles/3/5/5.jpg", "tiles/3/5/6.jpg", "tiles/4/10/10.jpg", "tiles/4/10/11.jpg", "tiles/4/10/12.jpg", "tiles/4/10/2.jpg", "tiles/4/10/3.jpg", "tiles/4/10/4.jpg", "tiles/4/10/5.jpg", "tiles/4/10/6.jpg", "tiles/4/10/7.jpg", "tiles/4/10/8.jpg", "tiles/4/10/9.jpg", "tiles/4/2/10.jpg", "tiles/4/2/11.jpg", "tiles/4/2/12.jpg", "tiles/4/2/2.jpg", "tiles/4/2/3.jpg", "tiles/4/2/4.jpg", "tiles/4/2/5.jpg", "tiles/4/2/6.jpg", "tiles/4/2/7.jpg", "tiles/4/2/8.jpg", "tiles/4/2/9.jpg", "tiles/4/3/10.jpg", "tiles/4/3/11.jpg", "tiles/4/3/12.jpg", "tiles/4/3/2.jpg", "tiles/4/3/3.jpg", "tiles/4/3/4.jpg", "tiles/4/3/5.jpg", "tiles/4/3/6.jpg", "tiles/4/3/7.jpg", "tiles/4/3/8.jpg", "tiles/4/3/9.jpg", "tiles/4/4/10.jpg", "tiles/4/4/11.jpg", "tiles/4/4/12.jpg", "tiles/4/4/2.jpg", "tiles/4/4/3.jpg", "tiles/4/4/4.jpg", "tiles/4/4/5.jpg", "tiles/4/4/6.jpg", "tiles/4/4/7.jpg", "tiles/4/4/8.jpg", "tiles/4/4/9.jpg", "tiles/4/5/10.jpg", "tiles/4/5/11.jpg", "tiles/4/5/12.jpg", "tiles/4/5/2.jpg", "tiles/4/5/3.jpg", "tiles/4/5/4.jpg", "tiles/4/5/5.jpg", "tiles/4/5/6.jpg", "tiles/4/5/7.jpg", "tiles/4/5/8.jpg", "tiles/4/5/9.jpg", "tiles/4/6/10.jpg", "tiles/4/6/11.jpg", "tiles/4/6/12.jpg", "tiles/4/6/2.jpg", "tiles/4/6/3.jpg", "tiles/4/6/4.jpg", "tiles/4/6/5.jpg", "tiles/4/6/6.jpg", "tiles/4/6/7.jpg", "tiles/4/6/8.jpg", "tiles/4/6/9.jpg", "tiles/4/7/10.jpg", "tiles/4/7/11.jpg", "tiles/4/7/12.jpg", "tiles/4/7/2.jpg", "tiles/4/7/3.jpg", "tiles/4/7/4.jpg", "tiles/4/7/5.jpg", "tiles/4/7/6.jpg", "tiles/4/7/7.jpg", "tiles/4/7/8.jpg", "tiles/4/7/9.jpg", "tiles/4/8/10.jpg", "tiles/4/8/11.jpg", "tiles/4/8/12.jpg", "tiles/4/8/2.jpg", "tiles/4/8/3.jpg", "tiles/4/8/4.jpg", "tiles/4/8/5.jpg", "tiles/4/8/6.jpg", "tiles/4/8/7.jpg", "tiles/4/8/8.jpg", "tiles/4/8/9.jpg", "tiles/4/9/10.jpg", "tiles/4/9/11.jpg", "tiles/4/9/12.jpg", "tiles/4/9/2.jpg", "tiles/4/9/3.jpg", "tiles/4/9/4.jpg", "tiles/4/9/5.jpg", "tiles/4/9/6.jpg", "tiles/4/9/7.jpg", "tiles/4/9/8.jpg", "tiles/4/9/9.jpg", "titel.js", "titel_de.js", "titel_de2.js", "titel_de3.js", "titel_de4.js", "titel_de5.js", "waffen_en.js"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./'].concat(PRE))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('leonida-') && k !== CACHE && k !== 'leonida-tiles').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const isTile = /\/tiles\//.test(u.pathname);
  if (isTile) {
    // Kacheln ändern sich nie: erst Speicher, sonst Netz
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open('leonida-tiles').then(c => c.put(e.request, copy)); }
      return r;
    })));
    return;
  }
  if (u.origin !== location.origin) return;
  // App-Dateien: erst Netz (damit Updates sofort da sind), ohne Netz aus dem Speicher
  e.respondWith(fetch(e.request.url, {cache: 'no-cache'}).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(hit => hit || caches.match('./'))));
});
