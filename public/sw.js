/* Keeps the site opening without a signal. Server calls always go to the network. */
const V='gym-32',F=['./','theme.js','style.css','core.js','data.js','buddy.js','diary.js','lift.js','first.js','quick.js','app.js','icon-192.png','img/mark.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/api/'))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
/* Notifications arrive empty. The text comes from the site, for the person who is logged in here. */
self.addEventListener('push',e=>e.waitUntil((async()=>{let n=null;try{n=(await(await fetch('/api/pushed',{method:'POST',headers:{'content-type':'application/json'},body:'{}'})).json()).ok}catch{}
 await self.registration.showNotification(n?.title||'Something new for you',{body:n?.body||'',icon:'icon-192.png',badge:'badge.png',tag:n?.href||'new',data:n?.href||'inbox'});await self.navigator.setAppBadge?.().catch(()=>{})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL('./#'+e.notification.data,location.href).href;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>new URL(x.url).origin==location.origin);return c?c.focus().then(()=>c.navigate(u)):clients.openWindow(u)}))});
