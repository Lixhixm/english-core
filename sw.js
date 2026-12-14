// 오프라인용: 한 번 열어본 파일은 저장해두고, 인터넷이 되면 새 걸로 바꿔둔다.
const C = 'core-v2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'words.js', 'manifest.webmanifest', 'icon-192.png']))); });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(C).then(c => fetch(e.request, { cache: 'no-cache' }).then(r => { c.put(e.request, r.clone()); return r; }).catch(() => c.match(e.request, { ignoreSearch: true }))));
});
