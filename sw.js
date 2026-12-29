
const id='mile-1798511576701'
const html="<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <meta\n      name=\"viewport\"\n      content=\"width=device-width,initial-scale=1,user-scalable=no,viewport-fit=cover\"\n    />\n    <title>Mile & Monsoon • The Overland Diaries</title>\n    <meta name=\"theme-color\" content=\"#102523\" />\n    <link rel=\"icon\" href=\"data:,\" />\n    <script type=\"module\" crossorigin src=\"./assets/index-BnE18rxs.js\"></script>\n    <link rel=\"stylesheet\" crossorigin href=\"./assets/index-CRCrZl7E.css\">\n  </head>\n  <body>\n    <div id=\"world\"></div>\n    <div id=\"hud\"></div>\n    <div id=\"menu\">Loading the diaries…</div>\n    <div id=\"toast\"></div>\n  </body>\n</html>\n"
self.oninstall=e=>e.waitUntil((async()=>{
  const cache=await caches.open(id)
  await cache.addAll(["./0.mp3","./1.mp3","./2.mp3","./3.mp3","./4.mp3","./5.mp3","./6.mp3","./7.mp3","./8.mp3","./car0.webp","./car1.webp","./car2.webp","./car3.webp","./car4.webp","./car5.webp","./car6.webp","./car7.webp","./dawn.webp","./earth.webp","./executive-sedan.glb","./grain.png","./iron.webp","./kei-truck-with-canopy.glb","./meadow.webp","./mission-references.webp","./people.webp","./planks.webp","./plants.webp","./reflection.webp","./sport-sedan.glb","./stone.webp","./tarmac-n.webp","./tarmac-r.webp","./tarmac.webp","./trees.webp","./valley.webp","./verge.webp","./assets/barlow-condensed-latin-800-normal-BKzMuPgK.woff2","./assets/barlow-condensed-latin-800-normal-e9GbPXiK.woff","./assets/bn-BLT6AQXr.woff","./assets/game-ByGcl4Tn.js","./assets/game-C4lDd7AN.js","./assets/game-CKl3pTd-.js","./assets/game-DKEUgn_Q.js","./assets/game-DZxI_jWB.js","./assets/ibm-plex-mono-latin-500-normal-DCk7SIos.woff2","./assets/ibm-plex-mono-latin-500-normal-DRBRHyJt.woff","./assets/index-BnE18rxs.js","./assets/index-CRCrZl7E.css","./assets/manrope-latin-700-normal-CFx_F9Gr.woff","./assets/manrope-latin-700-normal-Dm28137k.woff2","./licenses/barlow-condensed.txt","./licenses/bengali.txt","./licenses/ibm-plex-mono.txt","./licenses/lucide.txt","./licenses/manrope.txt","./licenses/mediapipe.txt","./licenses/three.txt","./licenses/vehicles.txt"].map(url=>new Request(url,{cache:'reload'})))
  for(const path of ['./','./index.html','./play.html']){
    await cache.put(path,new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8'}}))
  }
  await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mile-')&&k!==id).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>e.respondWith(caches.open(id).then(async c=>{
 const r=await c.match(e.request,{ignoreVary:true,ignoreSearch:e.request.mode==="navigate"})
 if(r)return r
 const res=await fetch(e.request)
 if(res.ok&&e.request.url.startsWith(self.registration.scope+'mesh/'))await c.put(e.request,res.clone()).catch(()=>{})
 return res
}))
