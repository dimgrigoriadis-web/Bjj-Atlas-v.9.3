const CACHE = 'bjj-atlas-v9-3';
const CORE = ['./','./index.html','./manifest.json','./icon-512.png','./icon-maskable-512.png','./yt.html'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('bjj-atlas-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));});
// Navigation checks the server for a new build, with the cached copy as fallback.
// YouTube remains online; local position icons are already embedded in index.html.
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if(request.method !== 'GET' || url.origin !== self.location.origin)return;
  if(request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {if(response.ok){const copy = response.clone();event.waitUntil(caches.open(CACHE).then(cache => cache.put('./index.html',copy)));}return response;}).catch(() => caches.match('./index.html')));
  } else event.respondWith(caches.match(request).then(hit => hit || fetch(request)));
});
