// ============================================================
//  STUDYTRACK SERVICE WORKER - Offline-First PWA
// ============================================================

const CACHE_NAME = 'studytrack-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
  // Dexie.js from CDN is cached via runtime caching below
];

// Install: Cache app shell
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate: Clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch: Cache-first strategy with runtime CDN caching
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Skip non-GET requests
  if (request.method !== 'GET') return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request)
        .then((response) => {
          // Don't cache opaque responses or non-success
          if (!response || response.status !== 200 || response.type === 'opaque') {
            return response;
          }

          // Cache CDN assets (Dexie.js) at runtime
          const url = new URL(request.url);
          if (url.hostname.includes('cdn.jsdelivr.net')) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
          }

          return response;
        })
        .catch(() => {
          // Offline fallback - could return a custom offline page here
          return new Response('Offline. Please check your connection.', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: { 'Content-Type': 'text/plain' }
          });
        });
    })
  );
});
