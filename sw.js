/* Service worker CAP Cuisine : permet la consultation hors ligne. */
const VERSION = 'cap-cuisine-v2';
const PRECACHE = `${VERSION}-precache`;
const RUNTIME = `${VERSION}-runtime`;

const URLS = [
  './',
  'index.html',
  'cours.html',
  'quiz.html',
  'fiches.html',
  'hygiene.html',
  'style.css',
  'cours.js',
  'cours-data.js',
  'cours-cshcr.js',
  'cours-gestion.js',
  'cours-psr.js',
  'cours-schemas.js',
  'cours-sciences.js',
  'cours-techno.js',
  'fiches.js',
  'hygiene.js',
  'hygiene-data.js',
  'memo-pates.js',
  'quiz-app.js',
  'quizzes-grands.js',
  'quizzes-psr.js',
  'quizzes-seq-gestion.js',
  'quizzes-seq-sciences.js',
  'quizzes-seq-techno.js',
  'icons/icon.svg',
  'icons/icon-maskable.svg',
  'manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PRECACHE)
      .then((cache) => cache.addAll(URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== PRECACHE && k !== RUNTIME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Ne jamais intercepter le compteur de visites.
  if (url.hostname.includes('goatcounter')) return;

  // Pages HTML : réseau d'abord, cache en secours (hors ligne).
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(RUNTIME).then((cache) => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('index.html')))
    );
    return;
  }

  // Fiches chiffrées (protege/) : leur nom ne change pas quand elles sont mises à jour.
  // Réseau d'abord pour toujours avoir la dernière version, copie en cache pour le hors ligne.
  if (url.origin === self.location.origin && url.pathname.includes('/protege/')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(RUNTIME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Même origine (css, js, images, polices locales) : cache d'abord.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((hit) =>
        hit || fetch(req).then((res) => {
          const copy = res.clone();
          caches.open(RUNTIME).then((cache) => cache.put(req, copy));
          return res;
        })
      )
    );
    return;
  }

  // Hors origine (polices Google, images distantes) : réseau puis cache.
  event.respondWith(
    caches.match(req).then((hit) =>
      hit || fetch(req).then((res) => {
        if (res.ok || res.type === 'opaque') {
          const copy = res.clone();
          caches.open(RUNTIME).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => hit)
    )
  );
});
