// keeps the face/hair models on the phone; the app itself is always fetched fresh when there is a connection
const C="tiruoti-v31";
const SHELL=["./","index.html","manifest.webmanifest","icon-192.png?v=3","icon-512.png?v=3","sl/b1.jpg","sl/s1.jpg","sl/b2.jpg","sl/s2.jpg","sl/b3.jpg","sl/s3.jpg","sl/b4.jpg","sl/s4.jpg","sl/b6.jpg","sl/s6.jpg","sl/b7.jpg","sl/s7.jpg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(SHELL.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})))));});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&!k.startsWith("tiruoti-heavy")).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  const heavy=/\/(mp|models)\//.test(r.url),nav=r.mode==="navigate";
  e.respondWith(heavy?caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res;})))
    :fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok&&!new URL(r.url).search.match(/utm|fbclid/)){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(nav?caches.match("./"):m))));});
