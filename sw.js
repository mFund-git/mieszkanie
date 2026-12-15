// Tylko powiadomienia. Niczego nie zapamietuje, zeby nowe wersje aplikacji pojawialy sie od razu.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
 e.waitUntil(self.registration.showNotification(d.title||'Mieszkanie',{body:d.body||'',icon:'klucz-192.png',tag:d.tag||undefined,lang:'pl',data:{tab:String(d.tab||'')}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const tab=e.notification.data?.tab||'';
 e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true}),c=l.find(c=>c.url.startsWith(self.registration.scope));
 if(c){c.postMessage({tab});try{return await c.focus()}catch{}}
 return self.clients.openWindow('./?t='+encodeURIComponent(tab))})())});
