// Keeps a copy on the device so the game opens with no internet. Internet copy first; kept copy if there is none or it is slow.
const PREFIX = 'tinlocusts-', NAME = PREFIX + '1.0';   // other games share this address: only ever touch PREFIX caches
const FILES = ['./', 'game.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const q = e.request;
  if (q.method !== 'GET' || !q.url.startsWith(self.registration.scope)) return;
  const kept = () => caches.open(NAME).then((c) => c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true }));
  const net = fetch(q.url, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r; });
  net.catch(() => {});
  const slow = new Promise((ok) => setTimeout(ok, 4000)).then(kept);
  e.respondWith(Promise.race([net, slow]).then((r) => r || net).catch(() => kept().then((r) => r || Response.error())));
});
