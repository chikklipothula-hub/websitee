self.addEventListener('install', (e) => {
  console.log('[Service Worker] Install');
});

self.addEventListener('fetch', (e) => {
  // This allows the app to work even with a spotty connection in Karimnagar
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});