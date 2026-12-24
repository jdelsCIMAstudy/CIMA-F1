// Offline cache. Only ever deletes its own old versions, since other apps share this address.
const CACHE = 'yoga-c012bb88af';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/mukta-devanagari-400-normal.woff2', 'fonts/mukta-devanagari-600-normal.woff2', 'fonts/mukta-devanagari-700-normal.woff2', 'fonts/mukta-latin-400-normal.woff2', 'fonts/mukta-latin-600-normal.woff2', 'fonts/mukta-latin-700-normal.woff2', 'fonts/mukta-latin-ext-400-normal.woff2', 'fonts/mukta-latin-ext-600-normal.woff2', 'fonts/mukta-latin-ext-700-normal.woff2', 'fonts/tiro-devanagari-sanskrit-devanagari-400-normal.woff2', 'fonts/tiro-devanagari-sanskrit-latin-400-normal.woff2', 'fonts/tiro-devanagari-sanskrit-latin-ext-400-normal.woff2'];
const fill = async () => { const c = await caches.open(CACHE); for (const f of FILES) if (!await c.match(f)) await c.add(f); };
self.addEventListener('install', e => e.waitUntil(fill().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('yoga-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // refill if another app on this address cleared the cache
  if (e.request.mode === 'navigate') e.waitUntil(fill().catch(() => {}));
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
