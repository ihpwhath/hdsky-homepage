// HIG Liquid Glass 新版 Service Worker：骨架 cache-first，第二次本地读
const SHELL_CACHE = 'hig-shell-v33'
const WALLPAPER_CACHE = 'hig-wallpaper-v1'
const WALLPAPER_KEY = 'cached_wallpaper_url'
const SHELL_ASSETS = [
  './', './index.html', './assets/app.js', './assets/app.css', './assets/announce.js',
  './favicon.svg', './assets/donate-qr.png', './assets/contact-qr.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL_ASSETS)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('hig-shell-') && k !== SHELL_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()))
})
self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  if (url.pathname === '/proxy/bing' || url.pathname === '/proxy/ping') return
  if (url.pathname === '/proxy/img') {
    event.respondWith(caches.open(WALLPAPER_CACHE).then(async (cache) => {
      const cached = await cache.match(request)
      if (cached) return cached
      const resp = await fetch(request)
      if (resp.ok) { cache.put(request, resp.clone()); cache.put(WALLPAPER_KEY, resp.clone()) }
      return resp
    }))
    return
  }
  // 骨架 cache-first：第二次打开零网络读本地
  event.respondWith(caches.open(SHELL_CACHE).then(async (cache) => {
    const cached = await cache.match(request, { ignoreSearch: true })
    if (cached) return cached
    try {
      const resp = await fetch(request)
      if (resp.ok) cache.put(request, resp.clone())
      return resp
    } catch {
      if (request.mode === 'navigate') {
        const fallback = await cache.match('./index.html')
        if (fallback) return fallback
      }
      return Response.error()
    }
  }))
})
