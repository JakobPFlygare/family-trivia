/*
 * Offline play. Registered only when someone downloads the game for offline use (app.js,
 * "offline"), which also fills the cache; this file just serves it. The page itself comes from
 * the network when there is one, so an iPad with a download still gets new versions.
 */
const CACHE = "trivia-offline";
const WAIT = 3000; // ms before a slow network counts as none

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

async function page(req) {
  const saved = await caches.match(self.registration.scope, { cacheName: CACHE });
  if (!saved) return fetch(req);
  const slow = new Promise((ok) => setTimeout(() => ok(null), WAIT));
  const live = fetch(req).then((r) => (r.status < 500 ? r : null)).catch(() => null);
  return (await Promise.race([live, slow])) || saved;
}

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.cache === "no-store") return; // app.js looking for a new version of the page
  if (r.method !== "GET" || !r.url.startsWith("http") || r.headers.has("range") || r.destination === "audio") return;
  if (r.mode === "navigate") return e.respondWith(page(r));
  // Everything saved has its version in its address (?v=) or never changes, so the copy wins.
  e.respondWith(caches.match(r.url, { cacheName: CACHE, ignoreVary: true }).then((hit) => hit || fetch(r)));
});
