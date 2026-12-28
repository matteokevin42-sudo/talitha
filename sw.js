self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 let u=new URL(e.request.url)
 if(u.origin!==location.origin||e.request.method!=='GET'||e.request.cache==='no-store')return
 let nav=e.request.mode==='navigate'
 if(nav&&!['/','/index.html'].includes(u.pathname))return
 e.respondWith((async()=>{
 let c=await caches.open('talitha-v28'),cached=await c.match(nav?'./index.html':e.request,{ignoreSearch:true})
 if(cached&&!nav)return cached
 try{return await fetch(e.request)}catch(err){if(cached)return cached;throw err}
 })())
})
