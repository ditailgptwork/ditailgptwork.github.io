/* 브라우저 뷰어(/txt-reader/)를 인터넷 없이도 연다. 쪽은 새 것을 먼저 받고, 못 받으면 저장해 둔 것을 쓴다 */
var C = "rd-6", CORE = ["/assets/rd/reader.js?v=6", "/assets/rd/w.js?v=2", "/assets/rd/hero2.webp"];
self.addEventListener("install", function (e) { self.skipWaiting(); e.waitUntil(caches.open(C).then(function (c) { return c.addAll(CORE) })) });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return x.indexOf("rd-") === 0 && x !== C }).map(function (x) { return caches.delete(x) })) }).then(function () { return self.clients.claim() })) });
self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url); if (r.method !== "GET" || u.origin !== self.location.origin) return;
  function keep(k, x) { if (x.ok) { var y = x.clone(); caches.open(C).then(function (c) { c.put(k, y) }) } return x }
  if (r.mode === "navigate") e.respondWith(fetch(r).then(function (x) { return keep(u.pathname, x) }).catch(function () { return caches.match(u.pathname).then(function (m) { return m || Response.error() }) }));
  else if (u.pathname.indexOf("/assets/rd/") === 0) e.respondWith(caches.match(r).then(function (m) { return m || fetch(r).then(function (x) { return keep(r, x) }) }));
});
