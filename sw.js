const CACHE = 'm3u-player-shell-v14';
const HLS_CDN_PREFIX = 'https://cdn.jsdelivr.net/npm/hls.js@';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './index.html', './manifest.json'])));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const reqUrl = e.request.url;

  // 고정 버전 hls.js CDN: 캐시 먼저 응답하고 뒤에서 최신본으로 갱신 (stale-while-revalidate)
  if (reqUrl.startsWith(HLS_CDN_PREFIX)) {
    const cachePromise = caches.open(CACHE);
    const netPromise = fetch(e.request).then((res) => {
      if (res && (res.ok || res.type === 'opaque')) {
        cachePromise.then((c) => c.put(e.request, res.clone())).catch(() => {});
      }
      return res;
    }).catch(() => null);
    e.waitUntil(netPromise.catch(() => {}));
    e.respondWith(
      cachePromise.then((c) => c.match(e.request))
        .then((cached) => cached || netPromise)
        .then((res) => res || Response.error())
    );
    return;
  }

  if (!reqUrl.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => caches.match(e.request)));
});
