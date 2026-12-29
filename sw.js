self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('talitha-v')&&k!=='talitha-v30.1')await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 let u=new URL(e.request.url)
 if(u.origin!==location.origin||e.request.method!=='GET'||e.request.cache==='no-store')return
 let nav=e.request.mode==='navigate'
 const base=new URL('./',self.registration.scope).pathname
 if(nav&&![base,base+'index.html'].includes(u.pathname))return
 e.respondWith((async()=>{
 let c=await caches.open('talitha-v30.1'),cached=await c.match(nav?'./index.html':e.request,{ignoreSearch:true})
 if(cached&&!nav)return cached
 try{return await fetch(e.request)}catch(err){if(cached)return cached;throw err}
 })())
})
