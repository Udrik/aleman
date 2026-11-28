/* Service worker: permite usar la app sin conexión cuando se instala desde GitHub Pages u otro hosting. */
const CACHE = "deutsch-taeglich-v2";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest", "./img/icon.svg", "./css/app.css",
  "./js/data/vocab-a1.js", "./js/data/vocab-a2.js", "./js/data/vocab-b1.js", "./js/data/grammar.js",
  "./js/data/texts.js", "./js/data/resources.js", "./js/fsrs.js", "./js/store.js", "./js/speech.js",
  "./js/deck.js", "./js/app.js", "./js/study.js", "./js/lessons.js", "./js/speak.js", "./js/practice.js", "./js/data/pron.js", "./js/data/texts2.js", "./js/data/vocab-b1b.js"
];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
