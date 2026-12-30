// Offline-Betrieb: mit Internet immer die neuste Version, ohne Internet die gespeicherte.
const CACHE = 'anja-12';
const FILES = ['./', 'index.html', '../style.css', '../kern.js', '../ton/liste.js', '../app.js', '../inhalt/es.js', '../inhalt/fr.js', '../inhalt/en.js', '../inhalt/sprechen.js', '../inhalt/spass.js', '../inhalt/mehr-es.js', '../inhalt/mehr-fr.js', '../inhalt/mehr-en.js', '../spass.js', '../lernplan.js', '../inhalt/pruefung.js', '../familjen.woff2', '../figtree.woff2', 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', '../inhalt/c1-en.js', '../inhalt/c1-test1.js', '../inhalt/c1-test2.js', '../inhalt/c1-training.js', '../inhalt/c1-training2.js', '../inhalt/b2-es.js', '../inhalt/b2-fr.js', 'profil.js', 'britisch.js', 'persona.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// Nur eigene alte Versionen löschen: die Gym-App teilt sich dieselbe Adresse.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k === 'ton-1' || k === 'ton-2' || k.startsWith('anja-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/ton\/.*\.mp3$/.test(e.request.url)) return e.respondWith(aufnahme(e.request));
  e.respondWith(caches.open(CACHE).then(async c => {
    try { const r = await fetch(e.request, { cache: 'no-cache' }); if (r.ok) c.put(e.request, r.clone()); return r; }
    catch (x) { return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? c.match('index.html') : Response.error()); }
  }));
});
// Aufnahmen: einmal laden, dann bleiben sie auch offline. Safari verlangt Teilstücke (206).
async function aufnahme(q) {
  const c = await caches.open('ton-3'); let r = await c.match(q.url);
  if (!r) { r = await fetch(q.url); if (!r.ok) return r; await c.put(q.url, r.clone()); }
  const m = /bytes=(\d+)-(\d*)/.exec(q.headers.get('range') || ''); if (!m) return r;
  const b = await r.arrayBuffer(), von = +m[1], bis = m[2] ? Math.min(+m[2], b.byteLength - 1) : b.byteLength - 1;
  if (von > bis) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + b.byteLength } });
  return new Response(b.slice(von, bis + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': bis - von + 1, 'Content-Range': `bytes ${von}-${bis}/${b.byteLength}` } });
}
