// Cambia VERSION cada vez que se actualicen los datos para que los móviles descarguen la nueva versión.
const VERSION = "infvlc-2026-12-09-situaciones";
const ARCHIVOS = ["./", "index.html", "dgt.js", "datos.js", "claves.js", "situaciones.js", "manifest.webmanifest", "plv-cdc-180.png", "plv-cdc-192.png", "plv-cdc-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Red primero (para recibir actualizaciones); si no hay cobertura, lo guardado.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    // cache "no-cache": siempre pregunta al servidor si hay versión nueva (GitHub Pages deja copias 10 minutos en la caché del navegador)
    fetch(new Request(e.request.url, { cache: "no-cache", credentials: "same-origin" })).then(r => { const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("index.html")))
  );
});
