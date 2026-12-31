const CACHE_NAME = 'dois-z-pwa-v10';
const APP_SHELL = [
  './',
  './portfolio/',
  './links/',
  './selecao/',
  './selecao/gestao/',
  './css/styles.css',
  './css/selection.css',
  './data/portfolio-data.js',
  './js/analytics.js',
  './js/site.js',
  './js/home.js',
  './js/portfolio.js',
  './js/image-protection.js',
  './js/selection-config.js',
  './js/selection-client.js',
  './js/selection-admin.js',
  './assets/logo-doisz-transparent.png',
  './assets/logo-doisz.png',
  './assets/pix-doisz.png',
  './assets/pwa-icon-192.png',
  './assets/pwa-icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => Promise.all(
      cacheNames
        .filter(cacheName => cacheName.startsWith('dois-z-') && cacheName !== CACHE_NAME)
        .map(cacheName => caches.delete(cacheName))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
