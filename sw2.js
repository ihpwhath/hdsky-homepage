// HIG Liquid Glass Service Worker (hig-shell-v39): 全骨架 cache-first，第二次打开零网络本地读
const SHELL_CACHE = 'hig-shell-v39';
const WALLPAPER_CACHE = 'hig-wallpaper-v2';
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./favicon.svg",
  "./assets/Dialogs-CgGVi9Yq.js",
  "./assets/LazyToaster-C_Mo2hTO.js",
  "./assets/app.css",
  "./assets/app.js",
  "./assets/glass-gather-DjUituJ2.js",
  "./assets/glass-sweep-VKrv-3zL.js",
  "./assets/rolldown-runtime-BLXQ4ufn.js",
  "./assets/runtime-BQVIjNp5.js",
  "./assets/sheet-presentation-C8k6Nd0l.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(SHELL_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('hig-shell-') && k !== SHELL_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/proxy/bing' || url.pathname === '/proxy/ping' || url.pathname === '/cam.html') return;

  if (url.pathname === '/proxy/img') {
    event.respondWith(
      caches.open(WALLPAPER_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const resp = await fetch(request);
        if (resp.ok) cache.put(request, resp.clone());
        return resp;
      })
    );
    return;
  }

  event.respondWith(
    caches.open(SHELL_CACHE).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const resp = await fetch(request);
        if (resp.ok) cache.put(request, resp.clone());
        return resp;
      } catch {
        if (request.mode === 'navigate') {
          const fallback = await cache.match('./index.html');
          if (fallback) return fallback;
        }
        return Response.error();
      }
    })
  );
});
