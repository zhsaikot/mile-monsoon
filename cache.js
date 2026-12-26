import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const html = readFileSync('dist/index.html', 'utf8')
// Old workers match navigations ignoring query strings. This new path also
// works before the browser has had a chance to replace its old worker.
writeFileSync('dist/play.html', html)
// A cached title screen can request these retired modules long after deploy.
// Return a tiny ES module instead of a 404. Leave IndexedDB and user choices
// untouched, and never automatically start a new trip on an existing save.
const redirect = `const url = new URL('play.html', location.href)
url.search = location.search
location.replace(url.href)
`
for (const hash of [
  'DKEUgn_Q',
  'CKl3pTd-',
  'ByGcl4Tn',
  'C4lDd7AN',
  'DZxI_jWB',
]) {
  writeFileSync(
    'dist/assets/game-' + hash + '.js',
    'export function launch() {\n' + redirect + '}\n',
  )
}
const files = readdirSync('dist', { recursive: true })
  .filter(
    (x) =>
      !x.startsWith('mesh/') &&
      x.includes('.') &&
      !x.endsWith('.html') &&
      x !== 'sw.js',
  )
  .map((x) => './' + x)

// Cache the HTML from this exact release, even if the CDN is still serving
// an earlier index. Only activate after all of its dependencies are ready.
writeFileSync(
  'dist/sw.js',
  `
const id='mile-${Date.now()}'
const html=${JSON.stringify(html)}
self.oninstall=e=>e.waitUntil((async()=>{
  const cache=await caches.open(id)
  await cache.addAll(${JSON.stringify(files)}.map(url=>new Request(url,{cache:'reload'})))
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
`,
)
