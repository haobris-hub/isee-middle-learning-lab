const version='atlas-math-v2.0.0';
const files=['./','./index.html','./app.js','./cards.js','./math.js','./terms.js','./upper.js','./adaptive.js','./manifest.webmanifest','./atlas.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k.startsWith('atlas-math-v')&&k!==version);
 for(const k of old)await caches.delete(k);
 await self.clients.claim();
 // Refresh older installed windows once. Sessions and all checked answers are saved locally.
 if(!old.includes('atlas-math-v1.0.0'))return;
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 await Promise.all(windows.map(async w=>{
   if(!w.url.startsWith(self.registration.scope))return;
   try{await w.navigate(w.url)}catch{}
 }))
})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const cache=await caches.open(version);
 const hit=await cache.match(e.request,{ignoreSearch:true});
 if(hit)return hit;
 try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return await cache.match('./index.html');throw err}
 })())
});
