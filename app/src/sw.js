/* ZKMAP Studio as an app: opens without internet. Written to the site root by the build (vite.config.ts), which fills in the two lists.
   The program itself (SHELL) comes from the internet when there is one, so nobody is left on an old version; without it, the copy kept at install is used, all files of one build.
   The big parts (LIB) are kept when first used, under their fingerprint, and never fetched twice.
   Only the stores named here are touched: projects, pictures and the AI picture model live elsewhere. */
const SHELL = __SHELL__, LIB = __LIB__; // path -> [fingerprint, bytes]
const APP = 'zkmap-app-__BUILD__', KEEP = 'zkmap-lib', FONT = 'zkmap-font', ROOT = new URL('./', self.location).href;
const path = (u) => (u.startsWith(ROOT) ? decodeURIComponent(u.slice(ROOT.length).replace(/[?#].*$/, '')) || 'index.html' : ''), key = (p) => `${ROOT}${p}?v=${LIB[p][0]}`;
const print = async (b) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 6).map((n) => n.toString(16).padStart(2, '0')).join('');

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const box = await caches.open(APP);
  try {
    await Promise.all(Object.keys(SHELL).map(async (p) => {
      const r = await fetch(ROOT + p, { cache: 'reload' }); if (!r.ok) throw new Error(p);
      if (await print(await r.clone().arrayBuffer()) !== SHELL[p][0]) throw new Error(`${p}: the site is being updated`); // tried again at the next visit
      await box.put(ROOT + p, r);
    }));
  } catch (x) { await caches.delete(APP); throw x; }
  await self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('zkmap-app-') && n !== APP) await caches.delete(n);
  const box = await caches.open(KEEP), now = new Set(Object.keys(LIB).map(key)); for (const r of await box.keys()) if (!now.has(r.url)) await box.delete(r);
  await self.clients.claim();
})()));

const shell = async (req, p) => { try { return await fetch(req); } catch (x) { const r = await (await caches.open(APP)).match(ROOT + p); if (r) return r; throw x; } };
async function big(e, p) {
  const box = await caches.open(KEEP), k = key(p), had = await box.match(k); if (had) return had;
  const r = await fetch(e.request); if (r.status === 200) { const c = r.clone(); e.waitUntil((async () => { const b = await c.arrayBuffer(); if (await print(b) === LIB[p][0]) await box.put(k, new Response(b, { headers: c.headers })); })().catch(() => { /* no room: it is fetched again next time */ })); } return r;
}
async function font(e) {
  const box = await caches.open(FONT), had = await box.match(e.request.url), fresh = fetch(e.request.url, { mode: 'cors', credentials: 'omit' }).then(async (r) => { if (r.ok) await box.put(e.request.url, r.clone()).catch(() => {}); return r; });
  if (had) { e.waitUntil(fresh.catch(() => {})); return had; } return fresh;
}
self.addEventListener('fetch', (e) => {
  const q = e.request, u = q.url; if (q.method !== 'GET' || q.headers.has('range')) return;
  if (/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u)) { e.respondWith(font(e)); return; }
  const p = path(u); if (SHELL[p]) e.respondWith(shell(q, p)); else if (LIB[p]) e.respondWith(big(e, p));
});
