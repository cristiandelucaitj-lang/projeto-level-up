const CACHE_NAME = 'projeto-level-up-v7';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './audio/m1-1.mp3',
  './audio/m1-1-slow.mp3',
  './audio/m1-2.mp3',
  './audio/m1-2-slow.mp3',
  './audio/m1-3.mp3',
  './audio/m1-3-slow.mp3',
  './audio/m1-4.mp3',
  './audio/m1-4-slow.mp3',
  './audio/m1-5.mp3',
  './audio/m1-5-slow.mp3',
  './audio/m1-6.mp3',
  './audio/m1-6-slow.mp3',
  './audio/m1-7.mp3',
  './audio/m1-7-slow.mp3',
  './audio/m1-8.mp3',
  './audio/m1-8-slow.mp3',
  './audio/m1-9.mp3',
  './audio/m1-9-slow.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Audio MP3s and icons: Cache-First for instant playback and 100% offline reliability
  if (url.pathname.includes('/audio/') || url.pathname.includes('/icons/')) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        });
      })
    );
    return;
  }

  // Navigation requests (including ?missao=...): Network-First so app updates arrive automatically
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', clone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // HTML/CSS/JS/Manifest: Network-First for automatic updates, with offline fallback
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
