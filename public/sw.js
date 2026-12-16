const CACHE_NAME = 'lex-pwa-v1';
const APP_SHELL_URL = new URL('./', self.registration.scope).href;
const STATIC_URLS = [
  new URL('./manifest.webmanifest', self.registration.scope).href,
  new URL('./icons/icon-192.png', self.registration.scope).href,
  new URL('./icons/icon-512.png', self.registration.scope).href,
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const response = await fetch(APP_SHELL_URL, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Could not cache the Lex app shell: ${response.status}`);

    const html = await response.clone().text();
    const referencedAssets = Array.from(
      html.matchAll(/(?:src|href)=["']([^"']+)["']/g),
      ([, path]) => new URL(path, APP_SHELL_URL),
    )
      .filter((url) => url.origin === self.location.origin
        && /\.(?:css|js|png|svg|webmanifest)$/i.test(url.pathname))
      .map((url) => url.href);
    const cache = await caches.open(CACHE_NAME);
    await cache.put(APP_SHELL_URL, response);
    await cache.addAll([...new Set([...STATIC_URLS, ...referencedAssets])]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(
      cacheNames
        .filter((name) => name.startsWith('lex-pwa-') && name !== CACHE_NAME)
        .map((name) => caches.delete(name)),
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request)
      .then(async (response) => {
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(APP_SHELL_URL, response.clone());
        }
        return response;
      })
      .catch(async () => (await caches.match(APP_SHELL_URL)) || Response.error()));
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
