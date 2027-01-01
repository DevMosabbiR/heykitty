const C='kittylove-v7-offline';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/index.html','/manifest.webmanifest','/assets/kittylove-favicon-small.png','/assets/kittylove-logo-small.webp'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r;}).catch(()=>caches.match(e.request).then(r=>r||caches.match('/'))));
});
self.addEventListener('push',e=>{let d={title:'KittyLove',body:'You have a new surprise!'};try{d=Object.assign(d,e.data.json());}catch(_){if(e.data)d.body=e.data.text();}
 e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'/assets/kittylove-favicon-small.png',badge:'/assets/kittylove-favicon-small.png',data:{url:d.url||'/'}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow(e.notification.data.url||'/'));});
