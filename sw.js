// Papelada: guarda o site e as bibliotecas para funcionar sem internet
const CACHE = 'papelada-v2';
const PRE = [
  './', './index.html', './icone.svg', './manifest.webmanifest',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js',
  'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js'
];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRE)).catch(() => { })); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const guarda = (req, res) => { if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(req, c)); } return res; };
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) { e.respondWith(fetch(req).then(r => guarda(req, r)).catch(() => caches.match(req, { ignoreSearch: true }))); return; }
  if (u.hostname === 'cdn.jsdelivr.net') e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => guarda(req, r))));
});
