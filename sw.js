const C='zaitouna-v6';
const FB='https://www.gstatic.com/firebasejs/';
const FILES=['./','index.html','rep.html','manifest.json','rep-manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET')return;
 const own=u.startsWith(self.registration.scope),lib=u.startsWith(FB);if(!own&&!lib)return;
 const net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r});
 e.respondWith(lib?caches.match(e.request).then(m=>m||net()):net().catch(()=>caches.match(e.request,{ignoreSearch:true})))});
