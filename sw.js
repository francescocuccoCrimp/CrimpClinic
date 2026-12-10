'use strict';
const CACHE='climbload-shell-2.3.3-calibration';
const SHELL=['./','./index.html','./style.css','./core.js','./app.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./icon-maskable.png','./logo.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('climbload-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){event.respondWith(caches.match('./index.html').then(hit=>hit||fetch(req)));return;}
 if(SHELL.some(p=>new URL(p,self.registration.scope).href===u.href))event.respondWith(caches.open(CACHE).then(c=>c.match(req).then(hit=>hit||fetch(req))));
});
