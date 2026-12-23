// Papelada: guarda o site e as bibliotecas para funcionar sem internet,
// e liga o "isolamento de origem" que o LibreOffice (WebAssembly com threads) precisa.
// O GitHub Pages não deixa configurar esses cabeçalhos, então o service worker os coloca.
// COEP "credentialless" (Chrome, Edge, Firefox) libera bibliotecas de outros sites sem exigir nada delas;
// navegadores que não entendem (Safari) só ignoram, e lá o conversor rápido continua sendo usado.
const CACHE = 'papelada-v4';
const CACHE_LO = 'papelada-libreoffice-v1'; // ~50 MB, guardado uma vez
const PRE = [
  './', './index.html', './icone.svg', './manifest.webmanifest', './office-thread.js',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js',
  'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js'
];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRE)).catch(() => { })); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== CACHE_LO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const guarda = (req, res, nome = CACHE) => { if (res && res.ok) { const c = res.clone(); caches.open(nome).then(x => x.put(req, c)); } return res; };
function isolado(res) {
  const h = new Headers(res.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'credentialless');
  h.delete('Content-Encoding'); h.delete('Content-Length');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET' || (req.cache === 'only-if-cached' && req.mode !== 'same-origin')) return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    e.respondWith(fetch(req).then(r => guarda(req, r)).catch(() => caches.match(req, { ignoreSearch: true })).then(r => r ? isolado(r) : r));
    return;
  }
  if (u.hostname === 'cdn.zetaoffice.net') { // LibreOffice: sempre em modo CORS (o importScripts da thread recusa resposta opaca)
    e.respondWith(caches.open(CACHE_LO).then(c => c.match(req.url).then(m => m || fetch(req.url, { mode: 'cors', credentials: 'omit' }).then(r => { if (r.ok) c.put(req.url, r.clone()); return r; }))));
    return;
  }
  if (u.hostname === 'cdn.jsdelivr.net') e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => guarda(req, r))));
});
