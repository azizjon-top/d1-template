// ═══════════════════════════════════════════
//  ReDIzayn Tajikistan — Service Worker v1
//  Минимальный SW для кеширования статики
// ═══════════════════════════════════════════

const CACHE = 'rdz-v2';
const ASSETS = [
  '/',
  '/index.html',
  '/uslugi.html',
  '/portfolio.html',
  '/o-nas.html',
  '/tseny.html',
  '/kontakty.html',
  '/style.css',
  '/app.js',
  '/favicon-32.png',
  '/apple-touch-icon.png',
  '/logo-r.jpg',
  '/logo-full.jpg',
  '/manifest.json',
  '/404.html'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  // Skip non-GET and admin pages from caching
  if (e.request.method !== 'GET') return;
  if (e.request.url.includes('admin')) return;
  if (e.request.url.startsWith('chrome-extension://')) return;

  // Network-first for HTML, cache-first for static
  const isHTML = e.request.headers.get('accept')?.includes('text/html');

  if (isHTML) {
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(e.request).then(r => r || caches.match('/404.html')))
    );
  } else {
    e.respondWith(
      caches.match(e.request).then(r => r || fetch(e.request).then(res => {
        const clone = res.clone();
        if (res.status === 200) {
          caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {});
        }
        return res;
      }))
    );
  }
});
