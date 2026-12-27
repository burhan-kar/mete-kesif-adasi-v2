// İnternetsiz çalışma: tüm dosyalar ilk açılışta önbelleğe alınır.
const PREFIX = 'mete:' + self.registration.scope + ':';
const VERSION = PREFIX + 'macera-59eb90892e';
const FILES = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "manifest.webmanifest",
  "fonts/fredoka-latin-ext-wght-normal.woff2",
  "fonts/fredoka-tr-wght-normal.woff2",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "audio/boing.mp3",
  "audio/chirp.mp3",
  "audio/chomp.mp3",
  "audio/correct.mp3",
  "audio/fanfare.mp3",
  "audio/flip.mp3",
  "audio/music-island.mp3",
  "audio/music-play.mp3",
  "audio/note0.mp3",
  "audio/note1.mp3",
  "audio/note2.mp3",
  "audio/note3.mp3",
  "audio/note4.mp3",
  "audio/note5.mp3",
  "audio/note6.mp3",
  "audio/note7.mp3",
  "audio/paint.mp3",
  "audio/pop.mp3",
  "audio/rise.mp3",
  "audio/snap.mp3",
  "audio/star.mp3",
  "audio/tap.mp3",
  "audio/whoosh.mp3",
  "audio/wrong.mp3",
  "models/aslan.glb",
  "models/ayi.glb",
  "models/fil.glb",
  "models/inek.glb",
  "models/kedi.glb",
  "models/kopek.glb",
  "models/koyun.glb",
  "models/kurbaga.glb",
  "models/maymun.glb",
  "models/ordek.glb",
  "models/panda.glb",
  "models/pofi.glb",
  "models/tavsan.glb",
  "voice/index.json"
];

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
