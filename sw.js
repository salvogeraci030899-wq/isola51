// Sayland: tiene in cache il gioco e la libreria 3D, così si apre anche offline
const CACHE = 'isola51-v53';
const CORE = ['./', './index.html', './manifest.webmanifest', './icons/sayland-180.png', './icons/sayland-192.png', './icons/sayland-512.png',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  // il modello di Zeta (circa 1 GB) lo tiene già WebLLM nella sua cache: qui non passa
  if (req.method !== 'GET' || /api\.anthropic\.com|huggingface\.co|hf\.co|githubusercontent\.com/.test(req.url)) return;
  // pagina: prima la rete (per avere gli aggiornamenti), poi la cache
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // resto: prima la cache, poi la rete
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok && (req.url.startsWith(self.location.origin) || req.url.includes('cdn.jsdelivr.net') || req.url.includes('fonts.g'))) {
      const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy));
    }
    return r;
  })));
});
