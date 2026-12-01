// METE Learning service worker: keeps every file of the app on the device so it works offline.
// Generated at build time (see vite.config.ts): FILES lists the build output, VERSION changes whenever it does.
const VERSION = '__VERSION__'
const FILES = __FILES__
const CACHE = `mete-learning-${VERSION}`

self.addEventListener('install', (event) => {
  // `cache: 'reload'` skips the browser's HTTP cache, so the new version is stored, not a stale copy.
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith('mete-learning-') && key !== CACHE) await caches.delete(key)
      await self.clients.claim()
    })(),
  )
})

// The page asks the waiting new version to take over when the learner taps "Reload".
self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return
  if (req.mode === 'navigate') {
    // Every screen lives in index.html (hash routes): serve the stored copy, the network only as a fallback.
    event.respondWith(
      (async () => (await caches.match('index.html', { cacheName: CACHE, ignoreVary: true })) ?? fetch(req))(),
    )
    return
  }
  event.respondWith((async () => (await caches.match(req, { cacheName: CACHE, ignoreVary: true })) ?? fetch(req))())
})
