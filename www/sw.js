/* 中国行 · China Travel — offline cache */
const CACHE = "hello-china-v198";
const IMAGE_CACHE = "hello-china-images-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/css/style.css",
  "./assets/js/config.js",
  "./assets/js/app.js",
  "./assets/js/art.js",
  "./assets/js/data/i18n.js",
  "./assets/js/data/phrases.js",
  "./assets/js/data/cities.js",
  "./assets/js/data/cities-extra.js",
  "./assets/js/data/cities-extra2.js",
  "./assets/js/data/cities-extra3.js",
  "./assets/js/data/cities-extra4.js",
  "./assets/js/data/cities-extra5.js",
  "./assets/js/data/cities-extra6.js",
  "./assets/js/data/cities-extra7.js",
  "./assets/js/data/cities-extra8.js",
  "./assets/js/data/cities-extra9.js",
  "./assets/js/data/cities-extra10.js",
  "./assets/js/data/cities-extra11.js",
  "./assets/js/data/cities-extra12.js",
  "./assets/js/data/cities-extra13.js",
  "./assets/js/data/cities-extra14.js",
  "./assets/js/data/cities-extra15.js",
  "./assets/js/data/cities-extra16.js",
  "./assets/js/data/cities-extra17.js",
  "./assets/js/data/cities-extra18.js",
  "./assets/js/data/cities-extra19.js",
  "./assets/js/data/cities-extra20.js",
  "./assets/js/data/cities-extra21.js",
  "./assets/js/data/cities-extra22.js",
  "./assets/js/data/cities-extra23.js",
  "./assets/js/data/cities-extra24.js",
  "./assets/js/data/cities-extra25.js",
  "./assets/js/data/cities-extra26.js",
  "./assets/js/data/cities-extra27.js",
  "./assets/js/data/cities-extra28.js",
  "./assets/js/data/cities-extra29.js",
  "./assets/js/data/cities-extra30.js",
  "./assets/js/data/cities-extra31.js",
  "./assets/js/data/cities-extra32.js",
  "./assets/js/data/cities-extra33.js",
  "./assets/js/data/cities-extra34.js",
  "./assets/js/data/cities-extra35.js",
  "./assets/js/data/cities-extra36.js",
  "./assets/js/data/cities-extra37.js",
  "./assets/js/data/cities-extra38.js",
  "./assets/js/data/cities-extra39.js",
  "./assets/js/data/cities-extra40.js",
  "./assets/js/data/cities-extra41.js",
  "./assets/js/data/cities-extra42.js",
  "./assets/js/data/cities-extra43.js",
  "./assets/js/data/cities-extra44.js",
  "./assets/js/data/cities-extra45.js",
  "./assets/js/data/cities-extra46.js",
  "./assets/js/data/cities-extra47.js",
  "./assets/js/data/cities-extra48.js",
  "./assets/js/data/cities-extra49.js",
  "./assets/js/data/cities-extra50.js",
  "./assets/js/data/cities-extra51.js",
  "./assets/js/data/cities-extra52.js",
  "./assets/js/data/cities-extra53.js",
  "./assets/js/data/cities-extra54.js",
  "./assets/js/data/cities-extra55.js",
  "./assets/js/data/cities-extra56.js",
  "./assets/js/data/cities-extra57.js",
  "./assets/js/data/cities-extra58.js",
  "./assets/js/data/cities-extra59.js",
  "./assets/js/data/cities-extra60.js",
  "./assets/js/data/cities-extra61.js",
  "./assets/js/data/cities-extra62.js",
  "./assets/js/data/cities-extra63.js",
  "./assets/js/data/cities-extra64.js",
  "./assets/js/data/cities-extra65.js",
  "./assets/js/data/cities-extra66.js",
  "./assets/js/data/cities-extra67.js",
  "./assets/js/data/cities-extra68.js",
  "./assets/js/data/cities-extra69.js",
  "./assets/js/data/cities-extra70.js",
  "./assets/js/data/cities-extra71.js",
  "./assets/js/data/cities-extra72.js",
  "./assets/js/data/cities-extra73.js",
  "./assets/js/data/cities-extra74.js",
  "./assets/js/data/cities-extra75.js",
  "./assets/js/data/cities-extra76.js",
  "./assets/js/data/cities-extra77.js",
  "./assets/js/data/cities-extra78.js",
  "./assets/js/data/cities-extra79.js",
  "./assets/js/data/cities-extra80.js",
  "./assets/js/data/cities-extra81.js",
  "./assets/js/data/cities-extra82.js",
  "./assets/js/data/cities-extra83.js",
  "./assets/js/data/cities-extra84.js",
  "./assets/js/data/cities-extra85.js",
  "./assets/js/data/cities-extra86.js",
  "./assets/js/data/cities-extra87.js",
  "./assets/js/data/cities-extra88.js",
  "./assets/js/data/cities-extra89.js",
  "./assets/js/data/cities-extra90.js",
  "./assets/js/data/cities-extra91.js",
  "./assets/js/data/cities-extra92.js",
  "./assets/js/data/cities-extra93.js",
  "./assets/js/data/cities-extra94.js",
  "./assets/js/data/city-foods.js",
  "./assets/js/data/city-photos.js",
  "./assets/js/data/city-photos-extra.js",
  "./assets/js/data/city-photos-extra2.js",
  "./assets/js/data/city-photos-extra3.js",
  "./assets/js/data/preload.js",
  "./assets/img/icon-192.png",
  "./assets/img/icon-512.png",
  "./assets/img/apple-touch-icon.png",
  "./assets/img/favicon-64.png",
  "./assets/img/china-map.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // API responses must never be served from the cache.
  const scope = self.location.pathname.replace(/\/sw\.js$/, "");
  if (url.pathname.startsWith(scope + "/api/") || url.pathname.startsWith("/api/")) return;

  if (url.pathname.includes("/uploads/")) {
    event.respondWith((async () => {
      const cache = await caches.open(IMAGE_CACHE);
      const hit = await cache.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res && res.ok) {
        await cache.put(req, res.clone());
        const keys = await cache.keys();
        if (keys.length > 800) await cache.delete(keys[0]);
      }
      return res;
    })());
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
