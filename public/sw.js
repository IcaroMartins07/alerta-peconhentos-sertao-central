/* O guia HTML é autossuficiente: funciona sem fontes, imagens ou APIs externas. */
const CACHE = "alerta-guia-2026-10-14-v3";
const GUIDE = "/guia-offline.html";
const PDF = "/guia-emergencia.pdf";
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll([GUIDE, PDF]))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("alerta-guia-") && key !== CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  if (
    event.request.method === "GET" &&
    new URL(event.request.url).origin === self.location.origin &&
    new URL(event.request.url).pathname === PDF
  ) {
    event.respondWith(
      caches.match(PDF).then((cached) => cached || fetch(event.request)),
    );
    return;
  }
  if (event.request.method !== "GET" || event.request.mode !== "navigate")
    return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (new URL(event.request.url).pathname === GUIDE && response.ok) {
          const copy = response.clone();
          event.waitUntil(
            caches.open(CACHE).then((cache) => cache.put(GUIDE, copy)),
          );
        }
        return response;
      })
      .catch(
        async () =>
          (await caches.match(GUIDE)) ||
          new Response(
            "Sem conexão. Após uma picada, procure atendimento. SAMU 192. CIATox Ceará (85) 3255-5050.",
            { headers: { "Content-Type": "text/plain; charset=utf-8" } },
          ),
      ),
  );
});
