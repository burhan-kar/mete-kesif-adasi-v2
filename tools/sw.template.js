// İnternetsiz çalışma: tüm dosyalar ilk açılışta önbelleğe alınır.
const PREFIX = 'mete:' + self.registration.scope + ':';
const VERSION = PREFIX + '__VERSION__';
const FILES = __FILES__;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (!url.href.startsWith(self.registration.scope) || e.request.headers.has('range')) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const response = await fetch(e.request);
      if (response.status === 200 && url.pathname.endsWith('.mp3')) {
        await cache.put(e.request, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      if (e.request.mode === 'navigate') return cache.match('index.html');
      throw error;
    }
  })());
});
