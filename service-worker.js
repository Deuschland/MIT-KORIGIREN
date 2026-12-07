'use strict';

const CACHE_PREFIX = 'tarif-cache-';
const CACHE_NAME = `${CACHE_PREFIX}v10`;

// These files are required for the application shell to work offline.
const CORE_FILES = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json'
];

// Icons are useful but are not required to install the offline application shell.
const OPTIONAL_FILES = [
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    // addAll rejects the install if even one required resource cannot be cached.
    await cache.addAll(CORE_FILES);

    // Missing optional icons must not prevent the application from being installed.
    await Promise.allSettled(
      OPTIONAL_FILES.map(url => cache.add(url))
    );

    // Tell open clients that an update is ready. The page asks the user before
    // telling this worker to activate, so the current session is not interrupted.
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    clients.forEach(client => client.postMessage({ type: 'NEW_VERSION_AVAILABLE' }));
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response && response.status === 200) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;

      // Only navigation requests may fall back to the application document.
      if (request.mode === 'navigate') {
        const appShell = await caches.match('./index.html');
        if (appShell) return appShell;
      }

      return new Response('Offline resource unavailable', {
        status: 503,
        statusText: 'Service Unavailable',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
  })());
});
