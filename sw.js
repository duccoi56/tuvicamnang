// Service Worker — Tự động xóa cache cũ & hỗ trợ Offline-First (bao gồm CDN giao diện)
const APP_VERSION = '2026.12.28.11';
const CACHE_NAME = 'tu-vi-cam-nang-' + APP_VERSION;
const CDN_CACHE_NAME = 'tu-vi-cam-nang-cdn-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './data.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];
const TRUSTED_CDN_HOSTS = [
  'cdn.tailwindcss.com',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME && k !== CDN_CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data.type === 'CLEAR_ALL_CACHES') {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    );
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Stale-While-Revalidate cho CDN tin cậy (Tailwind, Lucide, Google Fonts) để PWA chạy ngoại tuyến đủ giao diện
  if (url.origin !== self.location.origin) {
    if (!TRUSTED_CDN_HOSTS.includes(url.hostname)) return;
    event.respondWith(
      caches.open(CDN_CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          const net = fetch(req).then((res) => {
            if (res && (res.ok || res.type === 'opaque')) {
              cache.put(req, res.clone()).catch(() => {});
            }
            return res;
          }).catch(() => cached || new Response('', { status: 503, statusText: 'Offline CDN' }));
          return cached || net;
        })
      )
    );
    return;
  }

  // Network-First cho HTML (đảm bảo luôn nhận bản mới ngay khi có mạng)
  if (req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/')) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Stale-While-Revalidate cho data.js, ảnh 2K, icon & tài nguyên tĩnh nội bộ (chuẩn hóa khóa cache bỏ query ?v=)
  const cleanUrl = new URL(url.pathname, self.location.origin).toString();
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(cleanUrl, { ignoreSearch: true }).then((cached) => {
        const networkFetch = fetch(req).then((res) => {
          if (res && res.ok) {
            cache.put(cleanUrl, res.clone()).catch(() => {});
          }
          return res;
        }).catch(() => cached || new Response('', { status: 503, statusText: 'Offline' }));
        return cached || networkFetch;
      })
    )
  );
});
