// Keeps a copy of The Eye on the phone, so it opens with no signal. It only ever touches The Eye's own files.
const SHELF = 'the-eye-1', PAGE = './the-eye.html';
const FILES = [PAGE, './eye.webmanifest', './eye-icons/eye-180.png', './eye-icons/eye-192.png', './eye-icons/eye-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(SHELF).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('the-eye-') && n !== SHELF).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !/\/(the-eye\.html|eye\.webmanifest|eye-icons\/[\w-]+\.png)$/.test(u.pathname)) return;
  const clean = u.origin + u.pathname;   // never keep the ?coin= part
  // The newest one if there's signal. If it takes too long, or there's none, the copy on the phone.
  const saved = caches.match(clean), fresh = fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(SHELF).then((c) => c.put(clean, copy))); } return r; });
  e.respondWith(Promise.race([fresh, new Promise((_, no) => setTimeout(no, 5000))]).catch(async () => (await saved) || fresh));
});
