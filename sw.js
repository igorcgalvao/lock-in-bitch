/* Service Worker — Lock in bitch. We're getting hot!
   Estratégia: rede primeiro (sempre pega a versão mais nova quando há internet)
   e cache como reserva (funciona 100% offline depois da primeira visita). */
const CACHE = 'lockin-shell-v4';
const SHELL = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "apple-touch-icon.png",
  "favicon.png",
  "assets/art.webp",
  "assets/art.png",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png",
  "assets/icons/icon-1024.png",
  "assets/icons/favicon-64.png",
  "assets/exercises/abdominal-maquina.webp",
  "assets/exercises/abdominal-supra-declinado.webp",
  "assets/exercises/abducao-quadril.webp",
  "assets/exercises/aducao-quadril.webp",
  "assets/exercises/afundo-smith.webp",
  "assets/exercises/agachamento-goblet.webp",
  "assets/exercises/agachamento-smith.webp",
  "assets/exercises/banco-supino-inclinado.webp",
  "assets/exercises/cadeira-extensora.webp",
  "assets/exercises/crucifixo-maquina.webp",
  "assets/exercises/desenvolvimento-halteres-sentado.webp",
  "assets/exercises/elevacao-lateral-sentado.webp",
  "assets/exercises/levantamento-terra-sumo.webp",
  "assets/exercises/mesa-flexora.webp",
  "assets/exercises/panturrilha-hack.webp",
  "assets/exercises/pulldown-corda.webp",
  "assets/exercises/puxada-aberta-barra-reta.webp",
  "assets/exercises/puxada-neutra-triangulo.webp",
  "assets/exercises/remada-baixa-triangulo.webp",
  "assets/exercises/remada-unilateral-halteres.webp",
  "assets/exercises/rosca-direta-banco-inclinado.webp",
  "assets/exercises/stiff-barra-livre.webp",
  "assets/exercises/stiff-unilateral.webp",
  "assets/exercises/supino-inclinado-halteres.webp",
  "assets/exercises/triceps-polia-corda.webp"
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fromCache(request, isNavigate) {
  return caches.match(request, { ignoreSearch: true }).then(hit => {
    if (hit) return hit;
    if (isNavigate) {
      return caches.match('index.html').then(r => r || caches.match('./'));
    }
    return undefined;
  });
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isNavigate = req.mode === 'navigate';

  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE)
            .then(cache => cache.put(isNavigate ? 'index.html' : req, copy))
            .catch(() => {});
          return res;
        }
        // Resposta de erro (servidor fora do ar, 502 de proxy etc.): tenta o cache
        return fromCache(req, isNavigate).then(cached => cached || res);
      })
      .catch(() => fromCache(req, isNavigate).then(cached => cached || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } })))
  );
});
