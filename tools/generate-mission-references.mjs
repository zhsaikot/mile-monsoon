// Start Vite on port 5174 first, then run:
// CHROMIUM=/path/to/chromium node tools/generate-mission-references.mjs
import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'
const browser = await chromium.launch({executablePath:process.env.CHROMIUM || undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--disable-gpu-sandbox']})
try {
  const p = await browser.newPage()
  p.on('pageerror',e=>console.error(e.message))
  await p.goto(process.env.REFERENCE_URL || 'http://127.0.0.1:5174/tools/mission-references.html')
  await p.waitForFunction(()=>Boolean(window.missionAtlas),null,{timeout:180000})
  const {image,subjects}=await p.evaluate(()=>({image:window.missionAtlas,subjects:window.missionSubjects}))
  if(subjects.length!==39 || new Set(subjects.map(s=>s.key)).size!==39) throw Error('Expected 39 distinct subject tiles')
  writeFileSync('public/mission-references.webp',Buffer.from(image.split(',')[1],'base64'))
  console.log('Rendered',subjects.length,'original mission models:',subjects.map(s=>s.title).join(', '))
} finally {await browser.close()}
