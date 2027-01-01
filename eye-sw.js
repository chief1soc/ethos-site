// Keeps a copy of The Eye on the phone, so it opens with no signal. It only ever touches The Eye's own files.
const SHELF = 'the-eye-3', PAGE = './the-eye.html';
const FILES = [PAGE, './eye.webmanifest', './eye-icons/eye-180.png', './eye-icons/eye-192.png', './eye-icons/eye-512.png', './eye-library/audio/lullabies/list.js'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(SHELF).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('the-eye-') && n !== SHELF).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; const clean = u.origin + u.pathname;   // never keep the ?coin= part
  const keep = (r) => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(SHELF).then((c) => c.put(clean, copy))); } return r; };
  // A book or a picture you've opened once stays on the phone. They don't change.
  if (/\/eye-library\/(books\/\d+\.js|art\/(thumbs|large)\/[\w-]+\.jpg)$/.test(u.pathname)) { e.respondWith(caches.match(clean).then((had) => had || fetch(e.request).then(keep))); return; }
  if (!/\/(the-eye\.html|eye\.webmanifest|eye-icons\/[\w-]+\.png|eye-library\/audio\/lullabies\/list\.js)$/.test(u.pathname)) return;
  // The newest one if there's signal. If it takes too long, or there's none, the copy on the phone.
  const saved = caches.match(clean), fresh = fetch(e.request).then(keep);
  e.respondWith(Promise.race([fresh, new Promise((_, no) => setTimeout(no, 5000))]).catch(async () => (await saved) || fresh));
});
