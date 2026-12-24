// Allan's Railway: the copy kept on the iPad, so the game opens with no internet.
// build.mjs fills in VERSION and FILES and writes sw.js. Edit this file, not sw.js.
//
// It can not leave the iPad stuck on an old version:
//  - the page itself is always asked for from the internet first; the kept copy is only for no (or very slow) internet
//  - every other file is asked for by its full address with its version stamp, so a new page never gets old code
//  - a new version is kept only once every file has arrived; then the old copy goes
const VERSION = '3.2-1e1ab72e79';
const FILES = [
 "./",
 "icons/icon-180.png?v=2.2",
 "icons/icon-192.png?v=2.2",
 "manifest.webmanifest?v=3.2",
 "style.css?v=3.2",
 "game.js?v=3.2",
 "title-1076.jpg?v=3.0",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "pics/nsw.jpg?v=3.0",
 "pics/sa.jpg?v=3.0",
 "pics/tas.jpg?v=3.0",
 "pics/vic.jpg?v=3.0",
 "models/1076.glb?v=3.0",
 "models/ad60-6029.glb?v=3.0",
 "models/c36-3642.glb?v=3.0",
 "models/c38-3801.glb?v=3.0",
 "models/c38-3813.glb?v=3.0",
 "models/c40-4004.glb?v=3.0",
 "models/c421-42106.glb?v=3.0",
 "models/c44-4488.glb?v=3.0",
 "models/c45-4532.glb?v=3.0",
 "models/c81-8124.glb?v=3.0",
 "models/c82-8218.glb?v=3.0",
 "models/c86-8650.glb?v=3.0",
 "models/cph-1.glb?v=3.0",
 "models/cr-nm25.glb?v=3.0",
 "models/d50-5221.glb?v=3.0",
 "models/d59-5910.glb?v=3.0",
 "models/sar-520.glb?v=3.0",
 "models/tgr-x1.glb?v=3.0",
 "models/tgr-x3.glb?v=3.0",
 "models/vr-na6a.glb?v=3.0",
 "models/vr-r707.glb?v=3.0",
 "models/vr-s300.glb?v=3.0",
 "models/xpt-xp2000.glb?v=3.0",
 "models/z12-1210.glb?v=3.0",
 "sounds/manifest.json",
 "sounds/chuffs-tank.m4a",
 "sounds/horn-leslie.m4a",
 "sounds/horn-railcar.m4a",
 "sounds/whistle-hooter.m4a",
 "sounds/whistle-p8.m4a"
];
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
