/* Sprachen (Lina, 16.12.2026). Deutsch und Englisch stehen in den App-Dateien. Jede weitere Sprache liegt fertig in lang/<kürzel>.js
   und wird nur geladen, wenn sie gewählt ist. Sie baut auf Englisch auf: Was in lang/ fehlt, erscheint auf Englisch.
   Schlüssel = Prüfzahl des englischen Textes. Ändert sich der englische Text, passt die alte Übersetzung nicht mehr und es steht wieder Englisch da.
   Erzeugt werden die Dateien von tools/sprachen.py aus tools/sprachen/<kürzel>/. Muss vor allen anderen Dateien geladen werden. */
window.SPRACHEN = [['de','🇩🇪','Deutsch','de-DE'],['en','🇬🇧','English','en-US'],['it','🇮🇹','Italiano','it-IT'],['fr','🇫🇷','Français','fr-FR'],['es','🇪🇸','Español','es-ES'],['pl','🇵🇱','Polski','pl-PL'],['ru','🇷🇺','Русский','ru-RU']];
window.__LANG = (function(){
  var ok = function(l){ return window.SPRACHEN.some(function(s){ return s[0] === l; }); };
  try { var q = new URLSearchParams(location.search).get('lang'); if (ok(q)) return q; } catch (e) {}
  try { var v = JSON.parse(localStorage.getItem('ls_lang')); if (ok(v)) return v; } catch (e) {}
  var n = String(navigator.language || 'de').slice(0, 2).toLowerCase(); return ok(n) ? n : 'en';
})();
window.__EN = window.__LANG !== 'de';
function LJS(n){ document.write('<script src="' + n + (window.__EN ? '_en' : '') + '.js"><\/script>'); }
window.LX = null;
if (window.__LANG !== 'de' && window.__LANG !== 'en') document.write('<script src="lang/' + window.__LANG + '.js"><\/script>');

/* Erster Besuch: Die Sprachdatei kam, bevor der Offline-Speicher lief. Einmal nachladen, dann geht sie auch ohne Netz. */
if ('serviceWorker' in navigator && window.__LANG !== 'de' && window.__LANG !== 'en') navigator.serviceWorker.addEventListener('controllerchange', function(){ fetch('lang/' + window.__LANG + '.js').catch(function(){}); });

/* Prüfzahl eines Textes, gleich gerechnet in tools/sprachen.py */
function lxKey(s){ var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + (s.length % 36).toString(36); }
/* „{0} Bilder“: {0} = eingesetzter Wert, {0~eins~viele} oder {0~eins~wenige~viele} = passende Mehrzahl zur Zahl in {0} */
function lxFill(t, g){
  return t.replace(/\{(\d)(~[^}]*)?\}/g, function(_, i, f){
    var v = g[i] === undefined ? '' : g[i]; if (!f) return lxText(v);
    var w = f.slice(1).split('~'), n = parseInt(String(v).replace(/<[^>]*>/g, ''), 10) || 0, c = new Intl.PluralRules(window.__LANG).select(n);
    return c === 'one' ? w[0] : w.length < 3 ? w[1] : c === 'few' ? w[1] : w[2];
  });
}
/* Bedienungstext: erst wörtlich, dann die Muster mit eingesetzten Werten, sonst Englisch */
var lxMem = new Map();
function lxText(s){
  if (!window.LX || typeof s !== 'string' || !s) return s;
  if (lxMem.has(s)) return lxMem.get(s);
  var k = lxKey(s), r = LX.u[k]; if (r === undefined) r = LX.d[k];
  if (r === undefined && /\d|["“„:]/.test(s)) for (var i = 0; i < LX.p.length && r === undefined; i++) {
    var p = LX.p[i], rx = p.rx || (p.rx = new RegExp('^' + p[0] + '$')), m = rx.exec(s); if (m) r = lxFill(p[1], m.slice(1));
  }
  if (r === undefined) r = s;
  if (lxMem.size > 5000) lxMem.clear();
  lxMem.set(s, r); return r;
}
/* Daten (Missionen, Extras, Fundorte …) einmal beim Start übersetzen. Schlüsselfelder und IDs bleiben unberührt. */
var LX_FEST = {id:1, m:1, ms:1, art:1, v:1, code:1, serie:1, tab:1, cat:1, waffen:1, waffenArten:1, waffenSD:1, trophaeenZiele:0};
function lxWalk(o, fn){
  if (!o || typeof o !== 'object') return;
  for (var k in o) {
    if (!Array.isArray(o) && LX_FEST[k]) continue;
    var v = o[k];
    if (typeof v === 'string') { if (v) { var n = fn(v); if (n !== undefined && n !== v) o[k] = n; } }
    else if (v && typeof v === 'object') lxWalk(v, fn);
  }
}
var lxData = function(s){ if (!window.LX) return undefined; var k = lxKey(s), r = LX.d[k]; return r === undefined ? LX.u[k] : r; };
/* Namen der Trophäen: offizieller Name der Sprache, wenn belegt, sonst Englisch */
function lxStart(listen){
  if (!window.LX) return;
  lxWalk(listen, lxData);
  var T = (window.EXTRAS || {}).trophaeen; if (T) T.gruppen.forEach(function(g){ g[1].forEach(function(t){ t[1] = LX.r[lxKey(t[2])] || t[2]; }); });
}
function lxMission(name, base){
  if (!window.LX) return '';
  var r = LX.m[lxKey(name)] || LX.m[lxKey(base)] || '', t = /\(Teil ([^)]*)\)/.exec(name);
  return t ? (r || base) + ' (' + {it:'parte', fr:'partie', es:'parte', pl:'część', ru:'часть'}[LX.l] + ' ' + t[1] + ')' : r;
}
/* Name in den Anführungszeichen der Sprache (Deutsch und Englisch wie bisher) */
function lxQ(s){ return !window.LX ? '„' + s + '“' : LX.l === 'pl' ? '„' + s + '”' : LX.l === 'fr' ? '«\u00a0' + s + '\u00a0»' : '«' + s + '»'; }
/* Namen der Kartenpunkte: ganzer Name, sonst Grundname, Klammer und feste Muster getrennt. Eigennamen bleiben. */
function lxTitle(t){
  if (!window.LX || !t) return t;
  var get = function(s){ return LX.t[lxKey(s)]; }, r = get(t); if (r) return r;
  var m = /^(.*?)((?:\s*#\d+)?(?:\s*\(\$[^)]*\))?(?:\s*#\d+)?)$/.exec(t), c = m[1], end = m[2];
  var teil = function(s){
    var x = get(s); if (x) return x;
    for (var i = 0; i < LX.k.length; i++) { var p = LX.k[i], q = (p.rx || (p.rx = new RegExp('^' + p[0] + '$'))).exec(s); if (q) return p[1].replace(/\{(\d)\}/g, function(_, n){ var g = q[+n + 1] || ''; return get(g) || g; }); }
    return s;
  };
  if ((r = get(c))) return r + end;
  var z = /^(.*?) \(([^()]*)\)$/.exec(c);
  if (z && !/ card: /i.test(c) && !/request\)$/.test(c)) return teil(z[1]) + ' (' + (get(z[2]) || z[2]) + ')' + end;
  return teil(c) + end;
}
