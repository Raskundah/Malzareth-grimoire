/* Use the network when available and keep an offline copy of the app. */
const CACHE = 'malzareth-grimoire-cache-v72';
const ASSETS = [
  './','./index.html','./styles.css','./styles.css?v=53','./data.js','./data.js?v=61','./bulk-level78.js','./slots.js','./divine.js','./divine.js?v=69','./combat-spell-guide.js?v=71','./app.js','./app.js?v=72',
  './manifest.webmanifest','./icons/grimoire.svg','./dice.js','./skills.js','./skills.js?v=67','./sheet-data.js','./sheet-data.js?v=67','./sheet.js','./sheet.js?v=67','./spell-reference.js','./spell-details.js','./spell-details.js?v=57','./spell-facts.js','./spell-tags.js','./combat.js','./combat.js?v=67','./companions.js'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Fetch fresh assets for this cache version.
    await cache.addAll(ASSETS.map(path => new Request(path, {cache:'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith('malzareth-grimoire-cache-') && name !== CACHE)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin ||
      !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;

  event.respondWith((async () => {
    try {
      // Save successful responses for the next offline visit.
      const response = await fetch(request, {cache:'no-store'});
      if (response.ok) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE).then(cache => cache.put(request, copy)));
      }
      return response;
    } catch (error) {
      return await caches.match(request) ||
        (request.mode === 'navigate' ? await caches.match('./index.html') : null) ||
        Response.error();
    }
  })());
});
