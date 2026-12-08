const CACHE = 'isee-lower-page-c597629df962';
const page = new URL('index.html', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.add(new Request(page, {cache: 'reload'}));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('isee-lower-page-') && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.mode !== 'navigate' || ![self.registration.scope, page].includes(url.origin + url.pathname)) return;
  event.respondWith((async () => {
    try { const res = await fetch(event.request); if (res.ok) return res; } catch {}
    const stored = await (await caches.open(CACHE)).match(page);
    return stored || Response.error();
  })());
});
