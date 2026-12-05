const C='athar-v15';
const CORE=['./','index.html','quran.json','tafsir.json','hafs.json','manifest.json','icon-192.png','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=='athar-audio').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put('index.html',cp))}return r}).catch(()=>caches.match('index.html').then(h=>h||caches.match('./'))));return}
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{const ok=r&&(r.ok||r.type==='opaque');const u=e.request.url;
  if(ok&&(u.startsWith(self.location.origin)||u.includes('fonts.g'))){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match('index.html'))))});
