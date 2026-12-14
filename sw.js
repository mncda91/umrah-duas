const CACHE = 'umrah-duas-631b35aa-flat';
const FILES = ["./", "index.html", "manifest.json", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "amiri-arabic-400-normal.woff2", "amiri-arabic-700-normal.woff2", "noto-sans-bengali-bengali-400-normal.woff2", "noto-sans-bengali-bengali-600-normal.woff2", "noto-serif-latin-400-italic.woff2", "noto-serif-latin-400-normal.woff2", "noto-serif-latin-700-normal.woff2", "noto-serif-latin-ext-400-italic.woff2", "noto-serif-latin-ext-400-normal.woff2", "noto-serif-latin-ext-700-normal.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match('index.html'))));
});
