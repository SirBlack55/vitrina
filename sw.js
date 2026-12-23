// Service worker: guarda la app para que funcione sin conexión.
const CACHE = 'vitrina-v12';
const BG = 'vitrina-bg-1'; // quitafondos (grande): se guarda aparte y no se borra al actualizar la app
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
// Lector de códigos de barras (1 MB): se descarga con la app para poder escanear sin conexión.
const READER = ['./vendor/zxing-3.1.9/reader.mjs', './vendor/zxing-3.1.9/zxing_reader.wasm'];
const addReader = () => caches.open(BG).then(c => Promise.all(READER.map(u => c.match(u).then(hit => hit || c.add(u))))).catch(() => {});

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(addReader).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== BG).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Archivos del quitafondos: no cambian nunca, así que primero la caché.
  if (new URL(req.url).pathname.includes('/vendor/')) {
    e.respondWith(caches.open(BG).then(c => c.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }))));
    return;
  }
  // Resto: red primero (así llegan las actualizaciones), caché si no hay conexión.
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
