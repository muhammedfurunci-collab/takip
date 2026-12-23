// İnternet yokken son görülen sayfayı açar. İnternet varsa hep yenisini alır.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const d = await caches.open('son');
    try { const r = await fetch(e.request); if (r.ok) await d.put(u.pathname, r.clone()); return r; }
    catch (h) { const r = await d.match(u.pathname); if (r) return r; throw h; }
  })());
});
