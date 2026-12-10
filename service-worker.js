'use strict';

const CACHE_PREFIX = 'tarif-cache-';
const CACHE_NAME = `${CACHE_PREFIX}v21`;

const CORE_FILES = [
  './',
  './index.html',
  './style.css',
  './manifest.json',
  './js/config.js',
  './js/data.js',
  './js/photos.js',
  './js/editor.js',
  './js/app.js'
];

const OPTIONAL_FILES = [
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    await cache.addAll(CORE_FILES);

    await Promise.allSettled(
      OPTIONAL_FILES.map(file => cache.add(file))
    );

    const clientsList = await self.clients.matchAll({
      includeUncontrolled: true,
      type: 'window'
    });

    clientsList.forEach(client => {
      client.postMessage({
        type: 'NEW_VERSION_AVAILABLE'
      });
    });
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
        .filter(key =>
          key.startsWith(CACHE_PREFIX) &&
          key !== CACHE_NAME
        )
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

      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }

      return response;
    } catch (error) {
      const cached = await caches.match(request);

      if (cached) return cached;

      if (request.mode === 'navigate') {
        const fallback = await caches.match('./index.html');

        if (fallback) return fallback;
      }

      return new Response('Offline – Datei nicht verfügbar.', {
        status: 503,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8'
        }
      });
    }
  })());
});
