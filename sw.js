/* Service worker: salva l'app nel telefono per l'uso offline.
   Cambia VERSION a ogni pubblicazione: il telefono scarica la nuova versione e propone di aggiornare. */
const VERSION = "sz-2026-12-17-1";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/app.css",
  "js/store.js",
  "js/audio.js",
  "js/ui.js",
  "js/art.js",
  "js/blocks.js",
  "js/widgets.js",
  "js/app.js",
  "content/tracks.js",
  "content/ableton.js",
  "content/glossary.js",
  "fonts/anton.woff",
  "fonts/dmsans.woff",
  "fonts/mono.woff",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); });

// cache-first: l'app si apre subito anche senza rete; i file nuovi arrivano con il prossimo VERSION
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => (req.mode === "navigate" ? caches.match("index.html") : Response.error()));
    })
  );
});
