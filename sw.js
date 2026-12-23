// service worker: بيخلي التطبيق يتثبت، وبيفتح من الكاش لو النت قطع.
// بيانات الجسر مش بتتخزن — لازم تكون حيّة.
const CACHE = 'afs-production-v5';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);
    // أي قراءة من الجسر أو من أي نطاق تاني: شبكة بس.
    if (url.origin !== self.location.origin) return;
    if (event.request.method !== 'GET') return;

    event.respondWith(
        fetch(event.request)
            .then((response) => {
                const copy = response.clone();
                caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
                return response;
            })
            .catch(() => caches.match(event.request).then((hit) => hit || caches.match('./index.html')))
    );
});
