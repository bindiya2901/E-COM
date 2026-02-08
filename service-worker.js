const CACHE = "codtech-pwa-v1";
const FILES = [
  "/",
  "/index.html",
  "/style.css",
  "/app.js",
  "/images/watch.jpg",
  "/images/headphone.jpg",
  "/images/mouse.jpg"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
