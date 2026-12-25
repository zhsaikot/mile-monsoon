import { readdirSync, writeFileSync } from 'node:fs'
const files = [
  './',
  ...readdirSync('dist', { recursive: true })
    .filter((x) => x.includes('.'))
    .map((x) => './' + x),
]
writeFileSync(
  'dist/sw.js',
  `
const id='mile-${Date.now()}'
self.oninstall=e=>e.waitUntil(caches.open(id).then(c=>c.addAll(${JSON.stringify(files)}.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mile-')&&k!==id).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>e.respondWith(caches.open(id).then(c=>c.match(e.request,{ignoreVary:true,ignoreSearch:e.request.mode==="navigate"})).then(r=>r||fetch(e.request)))
`,
)
