const root=new URL('./',self.location.href).href;
self.addEventListener('install',event=>event.waitUntil(caches.open('nj-stock-launch-v1').then(c=>c.add(root))));
self.addEventListener('fetch',event=>{if(event.request.mode==='navigate'&&event.request.url.startsWith(root))event.respondWith(fetch(event.request).catch(()=>caches.match(root)));});