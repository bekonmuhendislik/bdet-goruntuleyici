// B-DET Görüntüleyici: sayfayı cihazda saklar (internetsiz açılış). Sürüm değişince eski kopya silinir.
const AD = 'bdet-goruntuleyici-71acb9e8c583';
const DOSYALAR = ['./', 'index.html', 'manifest.webmanifest', 'simge-180.png', 'simge-192.png', 'simge-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYALAR))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== AD).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(AD).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
