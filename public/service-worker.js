// Ritual Launchpad Service Worker
const CACHE_NAME = 'ritual-launchpad-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
];

// Install event - cache essential files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Skip chrome extensions
  if (event.request.url.startsWith('chrome-extension://')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      // Return cached response if available
      if (response) {
        return response;
      }

      // Otherwise fetch from network
      return fetch(event.request)
        .then((response) => {
          // Don't cache non-successful responses
          if (!response || response.status !== 200 || response.type === 'error') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          // Cache the new response
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });

          return response;
        })
        .catch(() => {
          // Return cached version if network fails
          return caches.match(event.request);
        });
    })
  );
});

// Background sync for transactions (optional)
self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-transactions') {
    event.waitUntil(syncTransactions());
  }
});

// Sync transactions helper
async function syncTransactions() {
  // Implementation for syncing transactions when connection is restored
  try {
    // This would sync any pending transactions
    console.log('Syncing transactions...');
  } catch (error) {
    console.error('Failed to sync transactions:', error);
  }
}

// Push notification handler (optional)
self.addEventListener('push', (event) => {
  const options = {
    body: event.data ? event.data.text() : 'New notification',
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect width="192" height="192" fill="%239d4edd"/><circle cx="96" cy="96" r="70" fill="none" stroke="%233a86ff" stroke-width="4"/><text x="96" y="115" text-anchor="middle" font-size="100" fill="%2300d9ff" font-family="Arial" font-weight="bold">◆</text></svg>',
    badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><circle cx="48" cy="48" r="40" fill="%239d4edd"/><circle cx="48" cy="48" r="30" fill="none" stroke="%233a86ff" stroke-width="2"/></svg>',
  };

  event.waitUntil(
    self.registration.showNotification('Ritual Launchpad', options)
  );
});

console.log('Ritual Launchpad Service Worker loaded');
