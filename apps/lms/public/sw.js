/* Kodfuture Atölye: asgari ve güvenli service worker.
   Yalnızca /offline sayfası önbelleğe alınır; sayfa gezintileri ağ öncelikli, ağ yoksa /offline.
   API, Supabase, YouTube, Pyodide ve diğer istekler hiç önbelleğe alınmaz. */
const SURUM = "kf-atolye-v1";
const OFFLINE_URL = "/offline";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(SURUM)
      .then((cache) => cache.add(new Request(OFFLINE_URL, { cache: "reload" })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((adlar) => Promise.all(adlar.filter((a) => a !== SURUM).map((a) => caches.delete(a))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.mode !== "navigate" || req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req).catch(() => caches.open(SURUM).then((c) => c.match(OFFLINE_URL)).then((r) => r || Response.error())),
  );
});
