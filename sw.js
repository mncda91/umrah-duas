const CACHE = 'umrah-duas-b3e2560e';
const TILES = 'umrah-tiles-v1';
const MAX_TILES = 2500;
const FILES = ["./", "index.html", "manifest.json", "quran/ar.json", "quran/tr.json", "quran/btr.json", "quran/en.json", "quran/bn.json", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/anek-bangla-bengali-400-normal.woff2", "fonts/anek-bangla-bengali-500-normal.woff2", "fonts/anek-bangla-bengali-600-normal.woff2", "fonts/baloo-da-2-bengali-400-normal.woff2", "fonts/baloo-da-2-bengali-500-normal.woff2", "fonts/baloo-da-2-bengali-600-normal.woff2", "fonts/hind-siliguri-bengali-400-normal.woff2", "fonts/hind-siliguri-bengali-500-normal.woff2", "fonts/hind-siliguri-bengali-600-normal.woff2", "fonts/lateef-arabic-400-normal.woff2", "fonts/noto-sans-bengali-bengali-400-normal.woff2", "fonts/noto-sans-bengali-bengali-500-normal.woff2", "fonts/noto-sans-bengali-bengali-600-normal.woff2", "fonts/noto-serif-latin-400-italic.woff2", "fonts/noto-serif-latin-400-normal.woff2", "fonts/noto-serif-latin-700-normal.woff2", "fonts/noto-serif-latin-ext-400-italic.woff2", "fonts/noto-serif-latin-ext-400-normal.woff2", "fonts/noto-serif-latin-ext-700-normal.woff2", "fonts/scheherazade-new-arabic-400-normal.woff2", "fonts/tiro-bangla-bengali-400-normal.woff2", "lib/leaflet.js", "lib/leaflet.css"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== TILES).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
async function tile(req) {
  const c = await caches.open(TILES);
  const hit = await c.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok || res.type === 'opaque') {
      await c.put(req, res.clone());
      c.keys().then(ks => { if (ks.length > MAX_TILES) ks.slice(0, ks.length - MAX_TILES).forEach(k => c.delete(k)); });
    }
    return res;
  } catch (err) { return new Response('', { status: 504 }); }
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.hostname === 'tile.openstreetmap.org') { e.respondWith(tile(e.request)); return; }
  if (u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
