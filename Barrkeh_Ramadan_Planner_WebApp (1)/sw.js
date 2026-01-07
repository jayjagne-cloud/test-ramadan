/* Barrkeh Ramadan Planner Service Worker (static offline) */
const CACHE_NAME = "barrkeh-ramadan-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./public/manifest.webmanifest",
  "./public/assets/logo.svg",
  "./src/main.js",
  "./src/router.js",
  "./src/ui.js",
  "./src/state.js",
  "./src/storage/idb.js",
  "./src/storage/model.js",
  "./src/data/banks.js",
  "./src/pages/home.js",
  "./src/pages/day.js",
  "./src/pages/week.js",
  "./src/pages/charity.js",
  "./src/pages/qadr.js",
  "./src/pages/care.js",
  "./src/pages/eid.js",
  "./src/pages/afterEid.js",
  "./src/pages/vault.js",
  "./src/pages/timeline.js",
  "./src/pages/settings.js",
  "./styles/theme.css",
  "./styles/app.css"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : null))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Only handle same-origin
  if (url.origin !== self.location.origin) return;

  // Cache-first for static assets; network-first for html to allow updates
  const isHTML = req.headers.get("accept")?.includes("text/html");
  if (isHTML) {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then((m) => m || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
      return res;
    }))
  );
});
