const CACHE="astra-shell-v2";
const RUNTIME="astra-runtime-v1";
const SHELL=["./","./index.html","./style.css","./app.js","./manifest.webmanifest","./astra.svg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(![CACHE,RUNTIME].includes(k))await caches.delete(k);await self.clients.claim();})()));
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET")return;
  const url=new URL(req.url);
  if(url.origin===location.origin){
    e.respondWith(caches.match(req).then(r=>r||fetch(req)));
    return;
  }
  if(url.hostname==="esm.run"||url.hostname.endsWith(".esm.sh")){
    e.respondWith((async()=>{
      const cache=await caches.open(RUNTIME);
      const cached=await cache.match(req);
      if(cached)return cached;
      const response=await fetch(req);
      if(response.ok && response.type!=="opaque") await cache.put(req,response.clone());
      return response;
    })());
  }
});