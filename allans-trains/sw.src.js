// Allan's Railway: the copy kept on the iPad, so the game opens with no internet.
// build.mjs fills in VERSION and FILES and writes sw.js. Edit this file, not sw.js.
//
// It can not leave the iPad stuck on an old version:
//  - the page itself is always asked for from the internet first; the kept copy is only for no (or very slow) internet
//  - every other file is asked for by its full address with its version stamp, so a new page never gets old code
//  - a new version is kept only once every file has arrived; then the old copy goes
const VERSION = '__VERSION__';
const FILES = __FILES__;
const PREFIX = 'allans-railway-';
const NAME = PREFIX + VERSION;
const PAGE = './';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const kept = (req, opt) => caches.open(NAME).then((c) => c.match(req, opt));

async function page(req) {
  const net = fetch(req.url, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r; });
  net.catch(() => {});
  const slow = new Promise((ok) => setTimeout(ok, 5000)).then(() => kept(PAGE));
  try {
    return (await Promise.race([net, slow])) || (await net);
  } catch (err) {
    return (await kept(PAGE)) || Response.error();
  }
}
async function file(req) {
  const hit = await kept(req);
  if (hit) return hit;
  try {
    return await fetch(req);
  } catch (err) {
    return (await kept(req, { ignoreSearch: true })) || Response.error();
  }
}
self.addEventListener('fetch', (e) => {
  const q = e.request;
  if (q.method !== 'GET' || !q.url.startsWith(self.registration.scope)) return;
  e.respondWith(q.mode === 'navigate' ? page(q) : file(q));
});
