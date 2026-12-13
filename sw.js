const VERSION='price-book-v0.1-build-20261213b';
const FILES=['./','./index.html','./style.css','./app.js','./archive.js','./pricing.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('price-book-')&&k!==VERSION)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='activate-update')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;const key=new URL(u.pathname,self.location.origin).href;if(e.request.mode==='navigate'){e.respondWith(caches.open(VERSION).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));return}if(FILES.some(f=>new URL(f,self.registration.scope).href===key)){e.respondWith(caches.open(VERSION).then(c=>c.match(key)).then(r=>r||fetch(e.request)))}});
