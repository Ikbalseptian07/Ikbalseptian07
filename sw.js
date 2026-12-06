// RPP AI - service worker: cache app shell supaya bisa dibuka offline setelah muat pertama.
// Hanya didaftarkan saat disajikan lewat http(s); file:// dan single-file build tidak memakai ini.
// Perbaikan: app shell diambil dari jaringan dulu (cache-first membuat update app.js tidak pernah masuk).
const CACHE = "rpp-ai-v2";
const SHELL = [
  "index.html",
  "styles.css",
  "app.js",
  "manifest.json",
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

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  let sameOrigin = false;
  try { sameOrigin = new URL(e.request.url).origin === self.location.origin; } catch (err) { sameOrigin = false; }

  if (sameOrigin) {
    /* app shell: jaringan dulu supaya app.js/styles.css terbaru langsung terpakai, cache jadi cadangan offline */
    e.respondWith(
      fetch(e.request).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(hit => {
        if (hit) return hit;
        /* fallback HTML hanya untuk navigasi halaman, bukan untuk CSS/JS */
        if (e.request.mode === "navigate") return caches.match("index.html").then(h2 => h2 || Response.error());
        return Response.error();
      }))
    );
    return;
  }

  /* aset lintas-asal (font): cache dulu, jaringan kalau belum ada */
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      if (res && (res.status === 200 || res.type === "opaque")) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      }
      return res;
    }).catch(() => Response.error())))
  );
});
