self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>new Response('Offline',{headers:{'content-type':'text/plain'}})))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
self.addEventListener('push',e=>{let d={};try{d=e.data.json().data||{}}catch(x){}e.waitUntil(self.registration.showNotification(d.title||'MessMate',{body:d.body||'',tag:d.id,icon:'icon-192.png',badge:'icon-192.png'}))});
