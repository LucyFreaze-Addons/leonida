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
const wlCode = () => { let s = ''; while (s.length < 10) for (const b of crypto.getRandomValues(new Uint8Array(16))) if (b < 248 && s.length < 10) s += WL.abc[b % 31]; return s; };
const wlClean = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
const b64 = u => { let s = ''; for (const b of u) s += String.fromCharCode(b); return btoa(s); }, unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
/* Kanal beim Vermittler: Name und Schlüssel kommen beide aus dem Code, der Vermittler sieht nur verschlüsselten Text */
async function wlChannel(code, role, onMsg, onOpen, onErr){
  const enc = new TextEncoder(), base = await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']);
  const k = new Uint8Array(await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('leonida-wlan-1'), iterations: 250000}, base, 384));
  const topic = 'leo' + [...k.slice(32)].map(b => b.toString(16).padStart(2, '0')).join(''), key = await crypto.subtle.importKey('raw', k.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const es = new EventSource(WL.relay + topic + '/sse');
  es.onopen = () => onOpen(); es.onerror = () => { if (es.readyState === 2) onErr(); };
  es.onmessage = async e => { let m; try { const u = unb64(JSON.parse(e.data).message); m = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: u.slice(0, 12)}, key, u.slice(12)))); } catch (x) { return; } if (m.r !== role) onMsg(m); };
  return {close: () => es.close(), send: async m => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv}, key, enc.encode(JSON.stringify({...m, r: role})))), u = new Uint8Array(12 + c.length); u.set(iv); u.set(c, 12);
    const r = await fetch(WL.relay + topic + '?cache=no&firebase=no', {method: 'POST', body: b64(u), referrerPolicy: 'no-referrer'}); if (!r.ok) throw new Error('HTTP ' + r.status); }};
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
const wlNoWay = () => T('Das hat nicht geklappt. Sind beide Geräte im <b>selben WLAN</b> (nicht im Gast-WLAN) und beide online? Ein VPN bitte kurz ausschalten. Sonst nimm „Alle Bilder als ZIP“ oder LocalSend.','That did not work. Are both devices on the <b>same Wi-Fi</b> (not the guest network) and online? Please switch off any VPN for a moment. Otherwise use "All pictures as ZIP" or LocalSend.');
const wlMb = n => (n / 1048576).toFixed(1).replace('.', T(',','.')) + ' MB';

/* Gerät mit den Bildern: QR-Code zeigen und senden */
async function wlSend(){
  const l = await PDB.deko(); if (!l.length) return;
  const code = wlCode(), url = new URL('./', location.href.split(/[?#]/)[0]).href + '#w=' + code, bytes = new TextEncoder().encode(dekoText(l));
  const B = wlBox(T('Per WLAN aufs andere Gerät','To another device via Wi-Fi'), `<p>${T('<b>1.</b> Scanne den Code mit der <b>Kamera</b> am Handy und öffne den Link.<br><b>2.</b> Am Handy „Holen“ tippen. Dieses Fenster so lange offen lassen.','<b>1.</b> Scan the code with your phone’s <b>camera</b> and open the link.<br><b>2.</b> Tap "Get" on your phone. Keep this window open until it is done.')}</p><div class="wlq">${qrSvg(url)}</div><p class="small">${T('Leonida ist als App installiert (vor allem am iPhone) oder Scannen geht nicht? Dann in der App unter „Daten“ auf „Per WLAN holen“ tippen und diesen Code eingeben:','Leonida is installed as an app (especially on iPhone) or scanning does not work? Then tap "Get via Wi-Fi" under "Data" in the app and enter this code:')}</p><p class="wlc">${code.slice(0, 5)}-${code.slice(5)}</p>`);
  const bad = () => B.open && B.say('⚠️ ' + wlNoWay()); let pcs = {}, done = false;
  B.say(T('⏳ Verbindung wird vorbereitet …','⏳ Preparing connection …'));
  const ch = await wlChannel(code, 's', async m => {
    try {
      if (m.t === 'hallo') {
        if (pcs[m.id]) { if (pcs[m.id].offer) await ch.send(pcs[m.id].offer); return; }
        if (Object.keys(pcs).length > 4) return;
        const pc = new RTCPeerConnection({iceServers: WL.ice}), p = pcs[m.id] = {pc}, dc = pc.createDataChannel('bilder'); B.say(T('🔗 Handy gefunden, Verbindung wird aufgebaut …','🔗 Phone found, connecting …'));
        dc.bufferedAmountLowThreshold = 262144;
        dc.onopen = async () => { try { dc.send(JSON.stringify({n: bytes.length, c: l.length})); for (let o = 0; o < bytes.length && B.open; o += 16384) { if (dc.bufferedAmount > 1048576) await new Promise(r => { dc.onbufferedamountlow = r; dc.onclose = r; }); if (dc.readyState !== 'open') throw 0; dc.send(bytes.slice(o, o + 16384)); B.say(T('📤 Sende … ','📤 Sending … ') + Math.round(Math.min(1, (o + 16384) / bytes.length) * 100) + ' %'); } } catch (x) { bad(); } };
        dc.onmessage = e => { if (e.data === 'ok') { done = true; B.say(T(`✅ Fertig! ${l.length} Bilder sind auf dem anderen Gerät. Du kannst das Fenster schließen.`, `✅ Done! ${l.length} pictures are on the other device. You can close this window.`)); } };
        pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed' && !done) bad(); };
        await pc.setLocalDescription(await pc.createOffer()); const sdp = await wlReady(pc); p.offer = {t: 'an', id: m.id, sdp}; await ch.send(p.offer);
      } else if (m.t === 'ja' && pcs[m.id] && pcs[m.id].pc.signalingState === 'have-local-offer') await pcs[m.id].pc.setRemoteDescription(m.sdp);
    } catch (x) { bad(); }
  }, () => { if (B.open && !Object.keys(pcs).length) B.say(T('👀 Warte auf das andere Gerät …','👀 Waiting for the other device …')); }, bad);
  B.onClose(() => { ch.close(); Object.values(pcs).forEach(p => p.pc.close()); }); if (!B.open) ch.close();
}
/* Anderes Gerät: Bilder holen */
async function wlGet(code){
  const B = wlBox(T('Bilder per WLAN holen','Get pictures via Wi-Fi'), ''), id = wlCode(); let pc = null, got = false, tell = 0, stop = 0;
  const bad = t => { if (!B.open || got) return; clearInterval(tell); B.say('⚠️ ' + (t || wlNoWay())); };
  B.say(T('⏳ Suche das andere Gerät …','⏳ Looking for the other device …'));
  stop = setTimeout(() => bad(pc ? '' : T('Das andere Gerät antwortet nicht. Ist dort das Fenster mit dem QR-Code noch offen und stimmt der Code?','The other device does not answer. Is the window with the QR code still open there, and is the code correct?')), 35000);
  const ch = await wlChannel(code, 'e', async m => {
    if (m.t !== 'an' || m.id !== id || pc) return; clearInterval(tell);
    try {
      pc = new RTCPeerConnection({iceServers: WL.ice}); B.say(T('🔗 Gefunden, Verbindung wird aufgebaut …','🔗 Found, connecting …'));
      pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') bad(); };
      pc.ondatachannel = ev => { const dc = ev.channel, parts = []; let head = null, n = 0; dc.binaryType = 'arraybuffer';
        dc.onclose = () => { if (head && n < head.n) bad(); };
        dc.onmessage = async e => {
          if (!head) { head = JSON.parse(e.data); clearTimeout(stop); if (!(head.n > 0 && head.n < 3e8)) { head = null; dc.close(); bad(); } return; }
          parts.push(e.data); n += e.data.byteLength; B.say(T('📥 Empfange … ','📥 Receiving … ') + Math.round(n / head.n * 100) + ' % (' + wlMb(head.n) + ')');
          if (n >= head.n && !got) { got = true; try { await readBackup(await new Blob(parts).text()); dc.send('ok'); B.say(T('✅ Fertig! Alle Bilder sind da.','✅ Done! All pictures have arrived.')); ch.close(); setTimeout(B.close, 2500); } catch (x) { got = false; bad(); } }
        }; };
      await pc.setRemoteDescription(m.sdp); await pc.setLocalDescription(await pc.createAnswer()); await ch.send({t: 'ja', id, sdp: await wlReady(pc)});
    } catch (x) { bad(); }
  }, () => { if (pc || tell) return; const hi = () => ch.send({t: 'hallo', id}).catch(() => bad()); setTimeout(hi, 50); tell = setInterval(hi, 4000); }, () => bad());
  B.onClose(() => { clearInterval(tell); clearTimeout(stop); ch.close(); if (pc) pc.close(); }); if (!B.open) ch.close();
}
/* Code von Hand eingeben */
function wlAsk(){
  const B = wlBox(T('Bilder per WLAN holen','Get pictures via Wi-Fi'), `<p>${T('Tippe am anderen Gerät unter „Daten“ auf „Per WLAN senden“ und gib den Code von dort ein. Bilder für dieselben Bereiche werden hier ersetzt.','On the other device, tap "Send via Wi-Fi" under "Data" and enter the code shown there. Pictures for the same sections will be replaced here.')}</p><input class="wli" maxlength="14" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCDE-FGHJK" aria-label="Code"><button class="btn main" data-go>${T('Holen','Get')}</button>`);
  const i = B.box.querySelector('.wli'), go = () => { const c = wlClean(i.value); if (c.length !== 10) { B.say(T('Der Code hat 10 Zeichen.','The code has 10 characters.')); return; } B.close(); wlGet(c).catch(backupBad); };
  B.box.querySelector('[data-go]').onclick = go; i.onkeydown = e => { if (e.key === 'Enter') go(); }; i.focus();
}
/* Link aus dem QR-Code */
function wlFromLink(){
  if (!location.hash.startsWith('#w=')) return; const c = wlClean(location.hash.slice(3)); history.replaceState(null, '', location.pathname + location.search); if (c.length !== 10) return;
  ask(T('Hintergründe und Missionsbilder vom anderen Gerät per WLAN holen?<br>Bilder für dieselben Bereiche werden hier ersetzt. Deine Haken bleiben, wie sie sind.','Get backgrounds and mission pictures from the other device via Wi-Fi?<br>Pictures for the same sections will be replaced here. Your checkmarks stay as they are.'), () => { wlGet(c).catch(backupBad); }, null, T('Holen','Get'));
}
