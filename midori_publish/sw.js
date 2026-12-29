const CACHE='midori-v1';
const BASE=['./','index.html','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// réseau d'abord, cache si hors ligne
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copie=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copie)))}return r}).catch(()=>caches.match(e.request)))});
