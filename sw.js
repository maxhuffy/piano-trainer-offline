// Keeps a full copy of the trainer on the phone so it opens with no internet.
const CACHE='sight-reading-d47901da58',FILES=['index.html','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('sight-reading-')&&k!=CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  const want=e.request.mode=='navigate'?'index.html':e.request;
  e.respondWith(caches.open(CACHE).then(c=>c.match(want,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)))});
