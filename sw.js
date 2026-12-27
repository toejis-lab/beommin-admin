/* 범민 프렌즈 관리 앱 서비스 워커
   ▸ 네트워크 우선 (항상 최신본), 실패할 때만 저장본
   ▸ Firebase 등 외부 주소는 건드리지 않음
   ▸ 버전은 회원 앱의 store.js 하나로 관리하므로 여기는 고칠 일이 없다 */
const CACHE = 'bfa-1';

self.addEventListener('install', e => { e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
