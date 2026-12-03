const C='kk-v8';const FILES=['./','index.html','fonts/fonts.css','fonts/cormorant-garamond-latin-500-normal.woff2','fonts/cormorant-garamond-latin-600-normal.woff2','fonts/cormorant-garamond-latin-500-italic.woff2','fonts/inter-latin-400-normal.woff2','fonts/inter-latin-500-normal.woff2','fonts/inter-latin-600-normal.woff2','data.js','art.js','engine.js','app.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','img/ich.jpg','img/rueck.jpg','img/team.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Zuerst Netz (immer neueste Version), ohne Netz aus dem Speicher
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const same=new URL(e.request.url).origin===location.origin;
 e.respondWith(fetch(e.request).then(res=>{if(same){const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy))}return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
