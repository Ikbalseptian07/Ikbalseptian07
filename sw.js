// RPP AI - service worker: cache app shell supaya bisa dibuka offline setelah muat pertama.
// Hanya didaftarkan saat disajikan lewat http(s); file:// dan single-file build tidak memakai ini.
const CACHE = "rpp-ai-v3";
const SHELL = [
  "index.html",
  "styles.css",
  "app.js",
  "manifest.json",
  "favicon.png",
  "apple-touch-icon.png",
  "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()).catch(() => {})
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* app shell: jaringan dulu supaya app.js/styles.css terbaru langsung terpakai,
   cache jadi cadangan saat offline (cache-first dulu membuat update tidak pernah masuk) */
async function shellFirst(request) {
  try {
    const res = await fetch(request);
    if (res && res.status === 200) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(request, copy)).catch(() => {});
    }
    return res;
  } catch (err) {
    const hit = await caches.match(request, { ignoreSearch: true });
    if (hit) return hit;
    /* fallback HTML hanya untuk navigasi halaman, bukan untuk CSS/JS */
    if (request.mode === "navigate") {
      const shell = await caches.match("index.html");
      if (shell) return shell;
    }
    return Response.error();
  }
}

/* aset lintas-asal (font): cache dulu, jaringan kalau belum ada */
async function cacheFirst(request) {
  const hit = await caches.match(request, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const res = await fetch(request);
    if (res && (res.status === 200 || res.type === "opaque")) {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(request, copy)).catch(() => {});
    }
    return res;
  } catch (err) {
    return Response.error();
  }
}

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  let sameOrigin = false;
  try { sameOrigin = new URL(e.request.url).origin === self.location.origin; } catch (err) { sameOrigin = false; }
  e.respondWith(sameOrigin ? shellFirst(e.request) : cacheFirst(e.request));
});
