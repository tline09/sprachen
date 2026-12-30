// Offline-Betrieb: mit Internet immer die neuste Version, ohne Internet die gespeicherte.
const CACHE = 'anja-2';
const FILES = ['./', 'index.html', '../style.css', '../kern.js', '../app.js', '../inhalt/es.js', '../inhalt/fr.js', '../inhalt/en.js', '../inhalt/sprechen.js', '../inhalt/spass.js', '../inhalt/mehr-es.js', '../inhalt/mehr-fr.js', '../inhalt/mehr-en.js', '../spass.js', '../lernplan.js', '../inhalt/pruefung.js', '../familjen.woff2', '../figtree.woff2', 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', '../inhalt/c1-en.js', '../inhalt/b2-es.js', '../inhalt/b2-fr.js', 'profil.js', 'britisch.js', 'persona.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// Nur eigene alte Versionen löschen: die Gym-App teilt sich dieselbe Adresse.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('anja-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    try { const r = await fetch(e.request, { cache: 'no-cache' }); if (r.ok) c.put(e.request, r.clone()); return r; }
    catch (x) { return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? c.match('index.html') : Response.error()); }
  }));
});
