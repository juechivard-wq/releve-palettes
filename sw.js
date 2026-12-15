// Généré par build.mjs : ne pas modifier.
const CACHE = 'releve-palettes-79e25bb59c2a';
const FICHIERS = ["./","./app.js","./fonts/Inter-Bold.otf","./fonts/Inter-Regular.otf","./fonts/Inter-SemiBold.otf","./icones/icone-180.png","./icones/icone-192.png","./icones/icone-512-masque.png","./icones/icone-512.png","./index.html","./manifest.webmanifest","./styles.css"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((cles) => Promise.all(cles.filter((k) => k.startsWith('releve-palettes-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'activer') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./') : undefined)).then((r) => r || fetch(e.request)),
  );
});
