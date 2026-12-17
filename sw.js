// Keeps the Leonida map working offline. Version changes with the app's files.
const CACHE = 'leonida-500a10bf0a';
const FILES = ["./", "index.html", "manifest.json", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "traces/ambrosia.svg", "traces/eastvc.svg", "traces/grassrivers.svg", "traces/hamlet.svg", "traces/keys.svg", "traces/north.svg", "traces/northwest.svg", "traces/vicecity.svg", "traces/waningsands.svg", "traces/westcentral.svg"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())) });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('leonida-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    // cached copy first (fast, offline); fetch in the background to refresh fonts
    e.respondWith(caches.open(CACHE).then(c => c.match(r, {ignoreSearch: u.origin === location.origin}).then(hit => {
      const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res }).catch(() => hit);
      return hit || net })));
  }
});
