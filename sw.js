const CACHE='baby-home-log-v2';
const ASSETS=['./','./index.html','./app.js','./style.css','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('baby-home-log-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;e.respondWith(caches.open(CACHE).then(c=>e.request.mode==='navigate'?fetch(e.request).catch(()=>c.match('./index.html')):c.match(e.request).then(r=>r||fetch(e.request))));});
