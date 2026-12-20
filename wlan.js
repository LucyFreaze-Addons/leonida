/* Bilder direkt von Gerät zu Gerät übertragen (WebRTC): Ein Gerät zeigt einen QR-Code, das andere scannt ihn.
   Der Vermittler (ntfy.sh) reicht nur die verschlüsselten Kontaktdaten weiter, die Bilder gehen direkt und verschlüsselt übers WLAN. */
/* ---------- QR-Code, feste Größe: Version 5 (37x37), Fehlerstufe M, bis 84 Zeichen ---------- */
function qrMatrix(text){
  const data = new TextEncoder().encode(text), N = 37; if (data.length > 84) throw new Error('QR: zu lang');
  const bits = [], put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push(v >> i & 1); };
  put(4, 4); put(data.length, 8); data.forEach(b => put(b, 8)); put(0, Math.min(4, 688 - bits.length)); while (bits.length % 8) bits.push(0);
  const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let p = 236; cw.length < 86; p ^= 236 ^ 17) cw.push(p);
  const mul = (a, b) => { let r = 0; for (let i = 7; i >= 0; i--) { r = r << 1 ^ (r >> 7) * 0x11D; r ^= (b >> i & 1) * a; } return r; };
  let gen = [1]; for (let i = 0, root = 1; i < 24; i++, root = mul(root, 2)) { const g = gen.concat(0); for (let j = 0; j < gen.length; j++) g[j + 1] ^= mul(gen[j], root); gen = g; }
  const ecc = d => { const r = d.concat(Array(24).fill(0)); for (let i = 0; i < d.length; i++) { const f = r[i]; if (f) for (let j = 0; j < 25; j++) r[i + j] ^= mul(gen[j], f); } return r.slice(d.length); };
  const A = cw.slice(0, 43), B = cw.slice(43), eA = ecc(A), eB = ecc(B), all = []; for (let i = 0; i < 43; i++) all.push(A[i], B[i]); for (let i = 0; i < 24; i++) all.push(eA[i], eB[i]);
  const m = Array.from({length: N}, () => Array(N).fill(0)), fix = Array.from({length: N}, () => Array(N).fill(false)), set = (x, y, v) => { if (x >= 0 && y >= 0 && x < N && y < N) { m[y][x] = v ? 1 : 0; fix[y][x] = true; } };
  for (let i = 0; i < N; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [N - 4, 3], [3, N - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4); }
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(30 + dx, 30 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  const format = k => { let r = k; for (let i = 0; i < 10; i++) r = r << 1 ^ (r >> 9) * 0x537; const f = (k << 10 | r) ^ 0x5412, b = i => f >> i & 1;
    for (let i = 0; i < 6; i++) set(8, i, b(i)); set(8, 7, b(6)); set(8, 8, b(7)); set(7, 8, b(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, b(i));
    for (let i = 0; i < 8; i++) set(N - 1 - i, 8, b(i)); for (let i = 8; i < 15; i++) set(8, N - 15 + i, b(i)); set(8, N - 8, 1); };
  format(0); let n = 0;
  for (let r = N - 1; r >= 1; r -= 2) { if (r === 6) r = 5; for (let v = 0; v < N; v++) for (let j = 0; j < 2; j++) { const x = r - j, y = (r + 1 & 2) === 0 ? N - 1 - v : v; if (!fix[y][x] && n < all.length * 8) { m[y][x] = all[n >> 3] >> 7 - (n & 7) & 1; n++; } } }
  const M = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => ((x / 3 | 0) + (y / 2 | 0)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
  const flip = k => { for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!fix[y][x] && M[k](x, y) === 0) m[y][x] ^= 1; };
  const cost = () => { let p = 0, dark = 0; for (const g of [(a, b) => m[a][b], (a, b) => m[b][a]]) for (let a = 0; a < N; a++) { const s = Array.from({length: N}, (_, b) => g(a, b)).join(''); for (const r of s.match(/0{5,}|1{5,}/g) || []) p += r.length - 2; for (let i = 0; i + 11 <= N; i++) { const t = s.substr(i, 11); if (t === '10111010000' || t === '00001011101') p += 40; } }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { dark += m[y][x]; if (x && y && m[y][x] === m[y - 1][x] && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x - 1]) p += 3; } return p + Math.floor(Math.abs(dark * 20 - N * N * 10) / (N * N)) * 10; };
  let best = 0, low = Infinity; for (let k = 0; k < 8; k++) { format(k); flip(k); const c = cost(); flip(k); if (c < low) { low = c; best = k; } } format(best); flip(best);
  return m;
}
function qrSvg(text){ const m = qrMatrix(text), N = m.length; let d = ''; m.forEach((r, y) => r.forEach((v, x) => { if (v) d += `M${x + 4} ${y + 4}h1v1h-1z`; })); return `<svg viewBox="0 0 ${N + 8} ${N + 8}" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`; }

/* ---------- Verbindung ---------- */
const WL = {abc: 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', relay: 'https://ntfy.sh/', ice: [{urls: 'stun:stun.cloudflare.com:3478'}]};
/* Eigener Vermittler (Wunsch Cheffe 17.12.): steht nur auf diesem Gerät (LS 'relay'), im QR-Code geht er einmalig mit, das andere Gerät speichert ihn nicht */
const wlOwn = (u, k) => { u = String(u || '').trim().replace(/\/+$/, ''); k = String(k || '').trim(); if (u && !/^https?:\/\//i.test(u)) u = 'https://' + u; return /^(https:\/\/[a-z0-9.-]+|http:\/\/localhost)(:\d{1,5})?$/i.test(u) && /^(tk_[a-z0-9]{20,40})?$/.test(k) ? {u: u + '/', k} : null; };
let wlLink = null, wlUsed = {u: WL.relay, k: ''}; const wlR = () => { const o = wlLink || LS.get('relay', null); return o && wlOwn(o.u, o.k) || {u: WL.relay, k: ''}; };
/* Schlüssel als ?auth= statt als Kopfzeile: „Access-Control-Allow-Headers: *“ deckt Authorization laut Norm nicht ab */
const wlAuth = (o, z) => o.k ? z + 'auth=' + b64(new TextEncoder().encode('Bearer ' + o.k)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') : '';
const wlHostName = o => o.u.replace(/^https?:\/\/|\/$/g, '');
const wlCode = () => { let s = ''; while (s.length < 10) for (const b of crypto.getRandomValues(new Uint8Array(16))) if (b < 248 && s.length < 10) s += WL.abc[b % 31]; return s; };
const wlClean = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
const b64 = u => { let s = ''; for (const b of u) s += String.fromCharCode(b); return btoa(s); }, unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
/* Kanal beim Vermittler: Name und Schlüssel kommen beide aus dem Code, der Vermittler sieht nur verschlüsselten Text */
async function wlChannel(code, role, onMsg, onOpen, onErr){
  const enc = new TextEncoder(), base = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']);
  const k = new Uint8Array(await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('leonida-wlan-1'), iterations: 250000}, base, 384));
  const topic = 'leo' + [...k.slice(32)].map(b => b.toString(16).padStart(2, '0')).join(''), key = await crypto.subtle.importKey('raw', k.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const R = wlUsed = wlR(); wlLink = null; const es = new EventSource(R.u + topic + '/sse' + wlAuth(R, '?'));
  es.onopen = () => onOpen(); es.onerror = () => { if (es.readyState === 2) onErr(); };
  es.onmessage = async e => { let m; try { const u = unb64(JSON.parse(e.data).message); m = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: u.slice(0, 12)}, key, u.slice(12)))); } catch (x) { return; } if (m.r !== role) onMsg(m); };
  return {close: () => es.close(), send: async m => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv}, key, enc.encode(JSON.stringify({...m, r: role})))), u = new Uint8Array(12 + c.length); u.set(iv); u.set(c, 12);
    const r = await fetch(R.u + topic + '?cache=no&firebase=no' + wlAuth(R, '&'), {method: 'POST', body: b64(u), referrerPolicy: 'no-referrer'}).catch(() => null); if (!r || !r.ok) throw Object.assign(new Error('Vermittler ' + (r ? r.status : 'weg')), {relay: 1}); }};
}
/* Kontaktdaten erst schicken, wenn alle Wege bekannt sind; TCP-Wege braucht es nicht */
const wlReady = pc => new Promise(res => { const end = () => res({type: pc.localDescription.type, sdp: pc.localDescription.sdp.split('\r\n').filter(l => !/^a=candidate:\S+ \d+ tcp/i.test(l)).join('\r\n')}); if (pc.iceGatheringState === 'complete') return end(); const t = setTimeout(end, 3000); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); end(); } }); });

function wlBox(title, html){
  $('#fpBox')?.remove();
  const box = document.createElement('div'); let off = [];
  box.id = 'fpBox'; box.innerHTML = `<div><button class="fpx" aria-label="${T('Schließen','Close')}">✕</button><h2>📶 ${title}</h2>${html}<p class="wls" aria-live="polite"></p></div>`;
  const esc1 = e => { if (e.key === 'Escape') B.close(); };
  const B = {box, open: true, say: t => { box.querySelector('.wls').innerHTML = t; }, onClose: f => off.push(f), close: () => { if (!B.open) return; B.open = false; off.forEach(f => { try { f(); } catch (x) {} }); box.remove(); document.removeEventListener('keydown', esc1); }};
  document.addEventListener('keydown', esc1); box.querySelector('.fpx').onclick = B.close; document.body.append(box); return B;
}
const wlNoWay = kind => T('Das hat nicht geklappt. Sind beide Geräte im <b>selben WLAN</b> (nicht im Gast-WLAN) und beide online? Ein VPN bitte kurz ausschalten. Sonst nimm ' + (kind === 'p' ? '„Fotos sichern (Datei)“.' : kind === 'h' ? 'den Fortschritt-Link.' : '„Alle Bilder als ZIP“ oder LocalSend.'),'That did not work. Are both devices on the <b>same Wi-Fi</b> (not the guest network) and online? Please switch off any VPN for a moment. Otherwise use ' + (kind === 'p' ? '"Back up photos (file)".' : kind === 'h' ? 'the progress link.' : '"All pictures as ZIP" or LocalSend.'));
/* Der Vermittler lehnt ab (z. B. 403 „blocked“, 17.12.) oder ist weg: nicht dem WLAN die Schuld geben */
const wlRelay = kind => (wlUsed.u !== WL.relay ? T('Dein eigener Vermittler antwortet nicht oder lehnt den Schlüssel ab. Läuft er, und stimmen Adresse und Schlüssel unter „Daten“?','Your own relay is not answering or is refusing the key. Is it running, and are the address and key under "Data" correct?') : T('Der Vermittlungsdienst (ntfy.sh) antwortet gerade nicht oder lehnt ab. Wenn du online bist, liegt das nicht an deinem WLAN. Versuch es später noch einmal.','The relay service (ntfy.sh) is not answering or is refusing right now. If you are online, your Wi-Fi is not the problem. Please try again later.')) + (kind === 'h' ? '<br>' + T('So geht es sofort: am PC unter „Daten“ auf „Per QR-Code aufs Handy“ klicken und scannen. Vom Handy zum PC nimmst du den Fortschritt-Link.','This works right away: on the PC, click "To your phone by QR code" under "Data" and scan it. From phone to PC, use the progress link.') : '');
const wlOld = () => T('Auf dem anderen Gerät läuft noch eine ältere Version von Leonida. Bitte dort ganz schließen, neu öffnen und noch einmal abgleichen.','The other device still runs an older version of Leonida. Please close it completely there, open it again and sync once more.');
/* Fortschrittsbalken, p von 0 bis 1 */
const wlBar = p => `<span class="wlb"><i style="width:${Math.round(Math.max(0, Math.min(1, p || 0)) * 100)}%"></i></span>`;
const wlMb = n => (n / 1048576).toFixed(1).replace('.', T(',','.')) + ' MB';

/* Gerät, das den QR-Code zeigt. kind: 'b' = Bilder, 'h' = Haken; use(dc, B, ok, bad) macht die eigentliche Übertragung */
async function wlHost(kind, title, steps, hand, use){
  const code = wlCode(), url = new URL('./', location.href.split(/[?#]/)[0]).href + ({h: '#h=', p: '#p='}[kind] || '#w=') + code, R = wlR(), full = R.u === WL.relay ? url : url + '~' + encodeURIComponent(R.u.replace(/^https:\/\/|\/$/g, '')) + '~' + R.k;
  const B = wlBox(title, `<p>${steps}</p><div class="wlq">${full === url ? qrSvg(url) : QRWEG.svg(QRWEG.matrix(full, '', 25))}</div>${full === url ? '' : `<p class="small">🏠 ${T('Läuft über deinen eigenen Vermittler. Der Code im Bild enthält deinen Schlüssel, zeig ihn niemandem. Zum Eintippen muss der Vermittler auch am anderen Gerät eingetragen sein.','Runs through your own relay. The picture contains your key, so do not show it to anyone. To type the code, the relay must be set on the other device too.')}</p>`}<p class="small">${hand}</p><p class="wlc">${code.slice(0, 5)}-${code.slice(5)}</p>`);
  const pcs = {}; let done = false; const bad = x => B.open && !done && B.say('⚠️ ' + (x && x.relay ? wlRelay(kind) : wlNoWay(kind)));
  B.say(T('⏳ Verbindung wird vorbereitet …','⏳ Preparing connection …'));
  const ch = await wlChannel(code, 's', async m => {
    try {
      if (m.t === 'hallo') {
        if ((m.k || 'b') !== kind) { await ch.send({t: 'falsch', id: m.id, k: kind}); return; }
        if (kind === 'h' && !(m.v >= 2)) { B.say(wlOld()); return; }
        if (pcs[m.id]) { if (pcs[m.id].offer) await ch.send(pcs[m.id].offer); return; }
        if (Object.keys(pcs).length > 4) return;
        const pc = new RTCPeerConnection({iceServers: WL.ice}), p = pcs[m.id] = {pc}, dc = pc.createDataChannel('leonida'); dc.binaryType = 'arraybuffer'; B.say(T('🔗 Anderes Gerät gefunden, Verbindung wird aufgebaut …','🔗 Other device found, connecting …'));
        use(dc, B, () => { done = true; }, bad);
        pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') bad(); };
        await pc.setLocalDescription(await pc.createOffer()); const sdp = await wlReady(pc); p.offer = {t: 'an', id: m.id, v: 2, sdp}; await ch.send(p.offer);
      } else if (m.t === 'ja' && pcs[m.id] && pcs[m.id].pc.signalingState === 'have-local-offer') await pcs[m.id].pc.setRemoteDescription(m.sdp);
    } catch (x) { bad(x); }
  }, () => { if (B.open && !Object.keys(pcs).length) B.say(T('👀 Warte auf das andere Gerät …','👀 Waiting for the other device …')); }, () => bad({relay: 1}));
  B.onClose(() => { ch.close(); Object.values(pcs).forEach(p => p.pc.close()); }); if (!B.open) ch.close();
}
/* Gerät, das gescannt oder den Code eingetippt hat */
async function wlJoin(kind, code, title, use){
  const B = wlBox(title, ''), id = wlCode(); let pc = null, done = false, tell = 0, stop = 0;
  const bad = t => { if (!B.open || done) return; clearInterval(tell); clearTimeout(stop); B.say('⚠️ ' + (t || wlNoWay(kind))); };
  B.say(T('⏳ Suche das andere Gerät …','⏳ Looking for the other device …'));
  stop = setTimeout(() => bad(pc ? '' : T('Das andere Gerät antwortet nicht. Ist dort das Fenster mit dem QR-Code noch offen und stimmt der Code?','The other device does not answer. Is the window with the QR code still open there, and is the code correct?')), 35000);
  const ch = await wlChannel(code, 'e', async m => {
    if (m.id !== id || pc) return;
    if (m.t === 'falsch') { bad(m.k === 'p' ? T('Dieser Code ist für eigene Fotos. Nimm hier „Code eingeben“ unter „Meine Fotos“.','This code is for own photos. Use "Enter code" under "My photos" here.') : m.k === 'h' ? T('Dieser Code ist für Haken. Nimm hier „Code eingeben“ unter „Mein Fortschritt“.','This code is for checkmarks. Use "Enter code" under "My progress" here.') : T('Dieser Code ist für Hintergründe und Missionsbilder. Nimm hier „Per WLAN holen“ bei den eigenen Hintergründen.','This code is for backgrounds and mission pictures. Use "Get via Wi-Fi" in the backgrounds section here.')); ch.close(); return; }
    if (m.t !== 'an') return; if (kind === 'h' && !(m.v >= 2)) { bad(wlOld()); ch.close(); return; } clearInterval(tell);
    try {
      pc = new RTCPeerConnection({iceServers: WL.ice}); B.say(T('🔗 Gefunden, Verbindung wird aufgebaut …','🔗 Found, connecting …'));
      pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') bad(); };
      pc.ondatachannel = ev => { ev.channel.binaryType = 'arraybuffer'; use(ev.channel, B, () => { done = true; clearTimeout(stop); ch.close(); }, bad, () => clearTimeout(stop)); };
      await pc.setRemoteDescription(m.sdp); await pc.setLocalDescription(await pc.createAnswer()); await ch.send({t: 'ja', id, sdp: await wlReady(pc)});
    } catch (x) { bad(x.relay ? wlRelay(kind) : ''); }
  }, () => { if (pc || tell) return; const hi = () => ch.send({t: 'hallo', id, k: kind, v: 2}).catch(() => bad(wlRelay(kind))); setTimeout(hi, 50); tell = setInterval(hi, 4000); }, () => bad(wlRelay(kind)));
  B.onClose(() => { clearInterval(tell); clearTimeout(stop); ch.close(); if (pc) pc.close(); }); if (!B.open) ch.close();
}

/* ---- Bilder: eine Richtung ---- */
async function wlSend(){
  const l = await PDB.deko(); if (!l.length) return; const bytes = new TextEncoder().encode(dekoText(l));
  return wlHost('b', T('Per WLAN aufs andere Gerät','To another device via Wi-Fi'),
    T('<b>1.</b> Scanne den Code mit der <b>Kamera</b> am Handy und öffne den Link.<br><b>2.</b> Am Handy „Holen“ tippen. Dieses Fenster so lange offen lassen.','<b>1.</b> Scan the code with your phone’s <b>camera</b> and open the link.<br><b>2.</b> Tap "Get" on your phone. Keep this window open until it is done.'),
    T('Leonida ist als App installiert (vor allem am iPhone) oder Scannen geht nicht? Dann in der App unter „Daten“ auf „Per WLAN holen“ tippen und diesen Code eingeben:','Leonida is installed as an app (especially on iPhone) or scanning does not work? Then tap "Get via Wi-Fi" under "Data" in the app and enter this code:'),
    (dc, B, ok, bad) => {
      dc.bufferedAmountLowThreshold = 262144;
      dc.onopen = async () => { try { dc.send(JSON.stringify({n: bytes.length, c: l.length})); for (let o = 0; o < bytes.length && B.open; o += 16384) { if (dc.bufferedAmount > 1048576) await new Promise(r => { dc.onbufferedamountlow = r; dc.onclose = r; }); if (dc.readyState !== 'open') throw 0; dc.send(bytes.slice(o, o + 16384)); B.say(T('📤 Sende … ','📤 Sending … ') + Math.round(Math.min(1, (o + 16384) / bytes.length) * 100) + ' % (' + wlMb(bytes.length) + ')' + wlBar((o + 16384) / bytes.length)); } } catch (x) { bad(); } };
      dc.onmessage = e => { if (e.data === 'ok') { ok(); B.say(T(`✅ Fertig! ${l.length === 1 ? '1 Bild ist' : l.length + ' Bilder sind'} auf dem anderen Gerät. Du kannst das Fenster schließen.`, `✅ Done! ${l.length === 1 ? '1 picture is' : l.length + ' pictures are'} on the other device. You can close this window.`)); } };
    });
}
const wlGet = code => wlJoin('b', code, T('Bilder per WLAN holen','Get pictures via Wi-Fi'), (dc, B, ok, bad, alive) => {
  const parts = []; let h = null, n = 0, busy = false;
  dc.onclose = () => { if (h && n < h.n) bad(); };
  dc.onmessage = async e => {
    if (!h) { h = JSON.parse(e.data); alive(); if (!(h.n > 0 && h.n < 3e8)) { h = null; dc.close(); bad(); } return; }
    parts.push(e.data); n += e.data.byteLength; B.say(T('📥 Empfange … ','📥 Receiving … ') + Math.round(n / h.n * 100) + ' % (' + wlMb(h.n) + ')' + wlBar(n / h.n));
    if (n >= h.n && !busy) { busy = true; try { await readBackup(await new Blob(parts).text()); dc.send('ok'); ok(); B.say(T('✅ Fertig! Alle Bilder sind da.','✅ Done! All pictures have arrived.')); setTimeout(B.close, 2500); } catch (x) { bad(); } }
  };
});

/* ---- Haken: beide Richtungen, neue und weggenommene; für jeden Haken gilt die letzte Änderung ---- */
function wlSwap(dc, B, ok, bad, alive){
  let txt = '', here = null, there = null;
  const end = () => { if (here === null || there === null) return; ok();
    const z = (n, x) => `${n}: <b>${x.add}</b> ${T('neu','new')}, <b>${x.del}</b> ${T('weggenommen','removed')}${x.mv ? `, 📅 <b>${x.mv}</b> ${T('verschoben','moved')}` : ''}`;
    B.say(T('✅ Fertig! Beide Geräte haben jetzt dieselben Haken.','✅ Done! Both devices now have the same checkmarks.') + `<br>${z(T('Hier','Here'), here)}<br>${z(T('Anderes Gerät','Other device'), there)}<br>${T('Du kannst das Fenster schließen.','You can close this window.')}`); };
  const start = async () => { try { if (alive) alive(); B.say(T('🔄 Haken werden abgeglichen …','🔄 Syncing checkmarks …')); const s = syncData(); for (let o = 0; o < s.length; o += 16000) dc.send('d' + s.slice(o, o + 16000)); dc.send('e'); } catch (x) { bad(); } };
  if (dc.readyState === 'open') start(); else dc.onopen = start;
  dc.onclose = () => { if (here === null || there === null) bad(); };
  dc.onmessage = async e => { try {
    const m = String(e.data);
    if (m[0] === 'd') { txt += m.slice(1); if (txt.length > 5e6) { dc.close(); bad(); } }
    else if (m[0] === 'e') { const n = applySync(JSON.parse(txt)); dc.send('k' + JSON.stringify(n)); here = n; end(); }
    else if (m[0] === 'k') { const x = JSON.parse(m.slice(1)); there = {add: +x.add || 0, del: +x.del || 0, mv: +x.mv || 0}; end(); }
  } catch (x) { bad(); } };
}
const wlSync = () => wlHost('h', T('Haken per WLAN abgleichen','Sync checkmarks via Wi-Fi'),
  T('<b>1.</b> Scanne den Code mit der <b>Kamera</b> am Handy und öffne den Link.<br><b>2.</b> Am Handy „Abgleichen“ tippen. Dieses Fenster so lange offen lassen.<br>Neue und weggenommene Haken gehen dabei in <b>beide Richtungen</b>.','<b>1.</b> Scan the code with your phone’s <b>camera</b> and open the link.<br><b>2.</b> Tap "Sync" on your phone. Keep this window open until it is done.<br>New and removed checkmarks go <b>both ways</b>.'),
  T('Leonida ist als App installiert (vor allem am iPhone) oder Scannen geht nicht? Dann in der App unter „Daten“ bei „Mein Fortschritt“ auf „Code eingeben“ tippen:','Leonida is installed as an app (especially on iPhone) or scanning does not work? Then tap "Enter code" under "Data", "My progress" in the app:') + `<br><button class="btn" data-qrweg style="margin-top:10px">🔳 ${T('Klappt nicht? Direkt per QR-Code aufs Handy','Not working? Straight to your phone by QR code')}</button>`, wlSwap);
const wlSyncJoin = code => wlJoin('h', code, T('Haken per WLAN abgleichen','Sync checkmarks via Wi-Fi'), wlSwap);
/* ---- Eigene Fotos von Fundorten: beide Richtungen. Jedes Gerät holt nur, was ihm fehlt und was es nicht selbst gelöscht hat; gelöscht wird nichts ---- */
const picKey = v => v.id + '|' + v.t;
const picOk = v => v && typeof v.id === 'string' && v.id && v.id.length < 200 && !v.id.startsWith('__') && +v.t > 0 && typeof v.d === 'string' && v.d.length < 2e7 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v.d);
function wlPics(dc, B, ok, bad, alive){
  let txt = '', here = null, there = null, got = 0, want = 0, sent = 0, give = 0, mine = new Map(), inQ = Promise.resolve(), outQ = Promise.resolve(), dead = false;
  let idle = 0; const fail = () => { if (dead) return; dead = true; clearTimeout(idle); bad(); try { dc.close(); } catch (x) {} loadMyPics().then(refreshViews); };
  /* 15 s ohne Fortschritt (Handy aus, Fenster zu): melden statt ewig warten. Schon geholte Fotos bleiben. */
  const alarm = () => { clearTimeout(idle); if (!dead) idle = setTimeout(fail, 15000); };
  const say = () => { alarm(); 
    const z = (n, all, de, en) => !all ? '' : `<br>${n < all ? T(`${de[0]} Foto ${n + 1} von ${all}`, `${en[0]} photo ${n + 1} of ${all}`) : T(`${de[1]}: ${all} von ${all} Fotos ✓`, `${en[1]}: ${all} of ${all} photos ✓`)}${wlBar(n / all)}`;
    B.say(T('🔄 Fotos werden abgeglichen …','🔄 Syncing photos …') + z(got, want, ['📥 Hole', '📥 Geholt'], ['📥 Getting', '📥 Received']) + z(sent, give, ['📤 Übertrage', '📤 Übertragen'], ['📤 Sending', '📤 Sent'])); };
  const end = () => { if (here === null || there === null) return; dead = true; clearTimeout(idle); ok();
    B.say(T('✅ Fertig! Die Fotos sind abgeglichen.','✅ Done! The photos are synced.') + `<br>${T('Hier','Here')}: <b>${here}</b> ${T('neu','new')}<br>${T('Anderes Gerät','Other device')}: <b>${there}</b> ${T('neu','new')}<br>${T('Du kannst das Fenster schließen.','You can close this window.')}`); };
  dc.bufferedAmountLowThreshold = 262144;
  const room = () => dc.bufferedAmount < 1048576 ? null : new Promise(r => { dc.onbufferedamountlow = r; dc.addEventListener('close', r, {once: true}); });
  const send = (t, o) => { outQ = outQ.then(async () => { const j = JSON.stringify(o); for (let i = 0; i < j.length; i += 16000) { await room(); dc.send('d' + j.slice(i, i + 16000)); } dc.send('x' + t); }).catch(fail); };
  const take = async (t, o) => {
    if (t === 'L') { const weg = LS.get('fotoWeg', {}), w = o.filter(k => typeof k === 'string' && !mine.has(k) && !weg[k]); want = w.length; say(); send('W', w); }
    else if (t === 'W') { const l = o.filter(k => mine.has(k)); give = l.length; say(); for (const k of l) { const v = mine.get(k); send('P', {id: v.id, t: v.t, d: v.d}); } send('Z', 0); }
    else if (t === 'P') { if (!picOk(o)) return; const k = picKey(o); if (!mine.has(k)) { await PDB.put({k, id: o.id, d: o.d, t: +o.t}); mine.set(k, o); got++; say(); } dc.send('n' + got);   /* Sender zählt, was wirklich gespeichert ist */ }
    else if (t === 'Z') { await loadMyPics(); refreshViews(); here = got; send('K', got); end(); }
    else if (t === 'K') { there = +o || 0; end(); }
  };
  const start = async () => { try { if (alive) alive(); for (const v of await PDB.all()) mine.set(picKey(v), v); say(); send('L', [...mine.keys()]); ready(); } catch (x) { fail(); } };
  let ready; const loaded = new Promise(r => { ready = r; });
  dc.onmessage = e => { const m = String(e.data); if (!dead) alarm();
    if (m[0] === 'n') { sent = Math.min(give, +m.slice(1) || 0); if (!dead) say(); return; }   /* Rückmeldung sofort zeigen, nicht hinter dem Speichern anstellen */
    inQ = inQ.then(async () => { await loaded; if (m[0] === 'd') { txt += m.slice(1); if (txt.length > 3e7) throw 0; } else if (m[0] === 'x') { const o = JSON.parse(txt); txt = ''; await take(m[1], o); } }).catch(fail); };
  dc.onclose = () => { if (here === null || there === null) fail(); };
  if (dc.readyState === 'open') start(); else dc.onopen = start;
}
const wlPic = () => wlHost('p', T('Eigene Fotos per WLAN abgleichen','Sync own photos via Wi-Fi'),
  T('<b>1.</b> Scanne den Code mit der <b>Kamera</b> am Handy und öffne den Link.<br><b>2.</b> Am Handy „Abgleichen“ tippen. Dieses Fenster so lange offen lassen.<br>Fehlende Fotos gehen in <b>beide Richtungen</b>. Es wird kein Foto gelöscht.','<b>1.</b> Scan the code with your phone’s <b>camera</b> and open the link.<br><b>2.</b> Tap "Sync" on your phone. Keep this window open until it is done.<br>Missing photos go <b>both ways</b>. No photo is deleted.'),
  T('Leonida ist als App installiert (vor allem am iPhone) oder Scannen geht nicht? Dann in der App unter „Daten“ bei „Meine Fotos“ auf „Code eingeben“ tippen:','Leonida is installed as an app (especially on iPhone) or scanning does not work? Then tap "Enter code" under "Data", "My photos" in the app:'), wlPics);
const wlPicJoin = code => wlJoin('p', code, T('Eigene Fotos per WLAN abgleichen','Sync own photos via Wi-Fi'), wlPics);
const wlFail = () => { const B = wlBox('WLAN', ''); B.say('⚠️ ' + wlNoWay('b')); };

/* Code von Hand eingeben */
function wlAsk(kind){
  const h = kind === 'h', p = kind === 'p';
  const B = wlBox(p ? T('Eigene Fotos per WLAN abgleichen','Sync own photos via Wi-Fi') : h ? T('Haken per WLAN abgleichen','Sync checkmarks via Wi-Fi') : T('Bilder per WLAN holen','Get pictures via Wi-Fi'), `<p>${p ? T('Tippe am anderen Gerät unter „Daten“ auf „Fotos per WLAN abgleichen“ und gib den Code von dort ein. Fehlende Fotos gehen in beide Richtungen, es wird kein Foto gelöscht.','On the other device, tap "Sync photos via Wi-Fi" under "Data" and enter the code shown there. Missing photos go both ways, no photo is deleted.') : h ? T('Tippe am anderen Gerät unter „Daten“ auf „Haken per WLAN abgleichen“ und gib den Code von dort ein. Neue und weggenommene Haken gehen in beide Richtungen.','On the other device, tap "Sync checkmarks via Wi-Fi" under "Data" and enter the code shown there. New and removed checkmarks go both ways.') : T('Tippe am anderen Gerät unter „Daten“ auf „Per WLAN senden“ und gib den Code von dort ein. Bilder für dieselben Bereiche werden hier ersetzt.','On the other device, tap "Send via Wi-Fi" under "Data" and enter the code shown there. Pictures for the same sections will be replaced here.')}</p><input class="wli" maxlength="14" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE-FGHJK" aria-label="Code"><button class="btn main" data-go>${h || p ? T('Abgleichen','Sync') : T('Holen','Get')}</button>`);
  const i = B.box.querySelector('.wli'), go = () => { const c = wlClean(i.value); if (c.length !== 10) { B.say(T('Der Code hat 10 Zeichen.','The code has 10 characters.')); return; } B.close(); (p ? wlPicJoin : h ? wlSyncJoin : wlGet)(c).catch(wlFail); };
  B.box.querySelector('[data-go]').onclick = go; i.onkeydown = e => { if (e.key === 'Enter') go(); }; i.focus();
}
/* Eigenen Vermittler eintragen: erst prüfen, dann speichern */
function wlSetup(){
  const o = LS.get('relay', null), B = wlBox('', `<p>${T('Der WLAN-Abgleich braucht kurz einen Vermittler, damit sich die Geräte finden. Normal ist das ntfy.sh. Wenn du selbst einen ntfy-Server betreibst, kannst du ihn hier eintragen.','Wi-Fi sync briefly needs a relay so the devices can find each other. Normally that is ntfy.sh. If you run your own ntfy server, you can enter it here.')}</p><label>${T('Adresse','Address')}<input class="wli" data-ra style="text-transform:none;letter-spacing:0;font-size:16px" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://"></label><label>${T('Zugangsschlüssel','Access key')}<input class="wli" data-rk type="password" style="text-transform:none;letter-spacing:0;font-size:16px" autocomplete="off" placeholder="tk_…"></label><p class="small">${T('Beides bleibt nur auf diesem Gerät. Beim Scannen geht es im QR-Code ans andere Gerät mit, wird dort aber nicht gespeichert.','Both stay on this device only. When scanning, they go to the other device inside the QR code but are not stored there.')}</p><button class="btn main" data-go>✓ ${T('Prüfen und speichern','Check and save')}</button>${o ? `<button class="btn" data-weg>↩ ${T('Wieder ntfy.sh benutzen','Use ntfy.sh again')}</button>` : ''}`);
  B.box.querySelector('h2').textContent = '🏠 ' + T('Eigener Vermittler','Own relay'); const u = B.box.querySelector('[data-ra]'), k = B.box.querySelector('[data-rk]'); if (o) { u.value = o.u; k.value = o.k; }
  B.box.querySelector('[data-go]').onclick = async () => { const n = wlOwn(u.value, k.value); if (!n) { B.say('⚠️ ' + T('Die Adresse muss mit https:// anfangen und der Schlüssel mit tk_.','The address must start with https:// and the key with tk_.')); return; }
    B.say(T('⏳ Wird geprüft …','⏳ Checking …')); const r = await fetch(n.u + 'leotest/auth' + wlAuth(n, '?'), {cache: 'no-store', referrerPolicy: 'no-referrer'}).catch(() => null);
    if (!r) { B.say('⚠️ ' + T('Der Vermittler antwortet nicht. Stimmt die Adresse, und ist er erreichbar?','The relay does not answer. Is the address correct, and is it reachable?')); return; }
    if (!r.ok) { B.say('⚠️ ' + T('Der Vermittler ist da, lehnt den Schlüssel aber ab.','The relay is there but refuses the key.')); return; }
    LS.set('relay', n); B.close(); toast(T('✅ Eigener Vermittler gespeichert','✅ Own relay saved')); };
  const w = B.box.querySelector('[data-weg]'); if (w) w.onclick = () => { LS.set('relay', null); B.close(); toast(T('Es gilt wieder ntfy.sh','ntfy.sh is used again')); };
}
document.addEventListener('click', e => { if (e.target.closest('[data-relay]')) wlSetup(); });
const wlDec = s => { try { return decodeURIComponent(s); } catch (x) { return ''; } };
/* Link aus dem QR-Code */
function wlFromLink(){
  const h = location.hash.startsWith('#h='), p = location.hash.startsWith('#p='); if (!h && !p && !location.hash.startsWith('#w=')) return; const part = location.hash.slice(3).split('~'), c = wlClean(part[0]), o = part[1] ? wlOwn(wlDec(part[1]), part[2]) : null; history.replaceState(null, '', location.pathname + location.search); if (c.length !== 10 || part[1] && !o) return;
  const ask = (t, yes, no, l) => window.ask(t + (o ? `<br>🏠 ${T('Vermittler:','Relay:')} <b>${esc(wlHostName(o))}</b>` : ''), () => { wlLink = o; yes(); }, no, l);
  if (p) { loadMyPics().then(() => { const n = myPicCount(); ask(T(`Eigene Fotos mit dem anderen Gerät per WLAN abgleichen?<br>Hier sind jetzt <b>${n}</b> eigene Fotos. Fehlende gehen in beide Richtungen, es wird kein Foto gelöscht.`, `Sync own photos with the other device via Wi-Fi?<br>There are <b>${n}</b> own photos here now. Missing ones go both ways, no photo is deleted.`) + (n || Object.keys(found).length ? '' : T('<br>⚠️ Fehlen hier auch deine Haken? Dann ist das der falsche Browser. Brich ab und öffne deine gewohnte Leonida-App, dort unter „Daten“ bei „Meine Fotos“ auf „Code eingeben“ tippen.','<br>⚠️ Are your checkmarks missing here too? Then this is the wrong browser. Cancel, open your usual Leonida app and tap "Enter code" under "Data", "My photos" there.')), () => { wlPicJoin(c).catch(wlFail); }, null, T('Abgleichen','Sync')); }); return; }
  if (h) { freshen(true); const n = Object.keys(found).length; ask(T(`Haken mit dem anderen Gerät per WLAN abgleichen?<br>Hier sind jetzt insgesamt <b>${n}</b> Haken. Neue und weggenommene gehen in beide Richtungen.${n ? '' : '<br>⚠️ Fehlen hier deine Haken? Dann ist das der falsche Browser. Brich ab und öffne deine gewohnte Leonida-App, dort unter „Daten“ auf „Code eingeben“ tippen.'}`, `Sync checkmarks with the other device via Wi-Fi?<br>There are <b>${n}</b> checkmarks in total here now. New and removed ones go both ways.${n ? '' : '<br>⚠️ Are your checkmarks missing here? Then this is the wrong browser. Cancel, open your usual Leonida app and tap "Enter code" under "Data" there.'}`), () => { wlSyncJoin(c).catch(wlFail); }, null, T('Abgleichen','Sync')); return; }
  ask(T('Hintergründe und Missionsbilder vom anderen Gerät per WLAN holen?<br>Bilder für dieselben Bereiche werden hier ersetzt. Deine Haken bleiben, wie sie sind.','Get backgrounds and mission pictures from the other device via Wi-Fi?<br>Pictures for the same sections will be replaced here. Your checkmarks stay as they are.'), () => { wlGet(c).catch(wlFail); }, null, T('Holen','Get'));
}
