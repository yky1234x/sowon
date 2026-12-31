self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 const en=(d.url||'').includes('/en/');e.waitUntil(self.registration.showNotification(d.title||'새해 소원 나무',{body:d.body||'',icon:en?'img/icon-g192.png':'img/icon-192.png',badge:'img/badge.png',data:{url:d.url||self.registration.scope},tag:'wish'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data.url,self.registration.scope);if(!u.href.startsWith(self.registration.scope))return;
 e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>{const w=l.find(c=>c.url.split('#')[0]==u.href);return w?w.focus():self.clients.openWindow(u.href)}))});
