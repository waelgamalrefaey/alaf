const V='alaf-3.0-d36f42',SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
/* التحديث لا يلمس IndexedDB: العمليات المنتظرة تفضل */
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='alaf-fonts').map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open('alaf-fonts').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));
 if(u.origin===location.origin)e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))});
