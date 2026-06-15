/* ═══════════════════════════════════════════════════
   EcoTrack Service Worker
   Strategy: Cache-first for assets, network-first for API calls.
   Enables offline calculator use after first visit.
═══════════════════════════════════════════════════ */

const CACHE_NAME = 'ecotrack-v1';

// Assets to pre-cache on install
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
];

// ── Install: pre-cache shell ──────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

// ── Activate: delete old caches ───────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// ── Fetch: stale-while-revalidate for pages/assets
//          network-only for Anthropic API calls    ─
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Never intercept Anthropic API — always network
  if (url.hostname === 'api.anthropic.com') return;

  // Cache-first for static assets
  if (request.destination === 'script' ||
      request.destination === 'style'  ||
      request.destination === 'image') {
    event.respondWith(
      caches.match(request).then(cached =>
        cached || fetch(request).then(response => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(c => c.put(request, clone));
          return response;
        })
      )
    );
    return;
  }

  // Network-first for HTML (ensures fresh app shell)
  event.respondWith(
    fetch(request)
      .then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(c => c.put(request, clone));
        return response;
      })
      .catch(() => caches.match(request))
  );
});
