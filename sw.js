const CACHE_NAME = "app-shell-v11";
const APP_SHELL = new URL("./", self.location.href).toString();
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.add(APP_SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", event => { const request = event.request; if (request.method !== "GET" || request.mode !== "navigate") return; const url = new URL(request.url); if (url.origin !== self.location.origin) return; event.respondWith(fetch(request).then(response => { if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(request, copy)); } return response; }).catch(() => caches.match(request).then(cached => cached || caches.match(APP_SHELL)))); });
