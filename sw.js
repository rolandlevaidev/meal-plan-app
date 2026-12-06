// Serve the app shell and data from the same precached version.
// Bump CACHE whenever any file changes so old caches are evicted on activate.
const CACHE = 'mealplan-v8';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/main.js',
  './js/data.js',
  './js/state.js',
  './js/calc.js',
  './js/prompt.js',
  './js/dom.js',
  './js/views/list.js',
  './js/views/today.js',
  './js/views/settings.js',
  './data/aisles.json',
  './data/products.json',
  './data/meals.json',
  './icons/icon-180.png',
  './icons/icon-512.png',
];
const shellUrls = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  const requests = ASSETS.map(path => new Request(new URL(path, self.registration.scope), { cache: 'reload' }));
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(requests)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('mealplan-v') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const url = new URL(req.url);
  url.search = '';
  if (!shellUrls.has(url.href)) return;
  event.respondWith(
    caches.open(CACHE).then(async cache => (await cache.match(url.href)) ?? fetch(req)),
  );
});
