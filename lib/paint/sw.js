// Lets the picture maker use every core of the processor: browsers allow that only on a page of its own kind ("isolated").
// This worker looks after room.html and nothing else of the site. It keeps no copies of files.
onactivate = (e) => e.waitUntil(clients.claim()); oninstall = () => skipWaiting();
onfetch = (e) => {
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (!r.ok || r.type === 'opaqueredirect') return r; const h = new Headers(r.headers); h.set('Document-Isolation-Policy', 'isolate-and-credentialless'); h.set('Cross-Origin-Embedder-Policy', 'credentialless'); h.set('Cross-Origin-Resource-Policy', 'same-origin'); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); }));
};
