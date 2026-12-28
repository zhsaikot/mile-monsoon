// Disposable real WebGL2 regression: seed prior completion, then use actual shutter
// to earn the ninth assignment and move the story boundary.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--disable-gpu-sandbox']})
const url=process.env.URL||'http://127.0.0.1:5183/'
try{
 const p=await browser.newPage({viewport:{width:480,height:300},hasTouch:true})
 p.setDefaultTimeout(210000)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error') console.log(m.text())})
 await p.addInitScript(()=>localStorage.options=JSON.stringify({quality:'Low',motion:true,sound:false}))
 await p.goto(url+'?3d')
 await p.waitForSelector('#actions')
 const before=await p.evaluate(async()=>{
   const {launch}=await import('/src/game.ts'),{fresh,road}=await import('/src/trip.ts'),{boundary,gateRoads}=await import('/src/assignments.ts')
   const {write}=await import('/src/save.ts')
   const t=fresh();t.time=650
   const dummy=document.createElement('canvas');dummy.width=32;dummy.height=32
   const pair=dummy.toDataURL('image/jpeg')
   t.roll=Array.from({length:8},(_,i)=>({id:'ridge-fixture-'+i,zone:Math.floor(i/3),task:i%3,day:1,time:400,x:0,d:0,hash:'fixture-'+i,lite:false,settings:{auto:true,lens:'Standard',zoom:1,focus:9,aperture:5.6,speed:250,iso:200,ev:0,balance:5400,filter:'Natural',heading:0,tilt:0}}))
   t.d=2014.5;t.x=road(t.d);t.a=Math.atan(road(t.d+1)-road(t.d));t.distance=t.d
   window.qaTrip=t
   await write(t,Object.fromEntries(t.roll.map(f=>[f.id,{original:pair,print:pair}])));await launch(t)
   return {boundary:boundary(t),roads:gateRoads(t),webgl2:!!document.querySelector('#world canvas').getContext('webgl2')}
 })
 assert.equal(before.webgl2,true);assert.equal(before.boundary,2015);assert.equal(before.roads.length,3)
 await p.waitForSelector('#storyGate.at-limit')
 console.log('Actual 3D Ridge gate, all three separate routes:',before)
 const pos=await p.evaluate(async()=>{
   const {chapters,locate}=await import('/src/assignments.ts'),{road,terrain,km}=await import('/src/trip.ts')
   const t=window.qaTrip,s=locate(chapters[2][2],t),delta=s.x-road(s.d)
   const px=s.x-Math.sign(delta)*9,pd=s.d
   Object.assign(t,{mode:'walk',x:road(km[2]),d:km[2],px,pd,pa:Math.atan2(s.x-px,s.d-pd),v:0})
   return {title:s.title,angle:Math.atan2(s.y-terrain(px,pd)-1.63,Math.abs(px-s.x))}
 })
 await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
 await p.keyboard.press('c')
 await p.waitForSelector('#finder')
 await p.evaluate(angle=>{
   const n=Math.round(Math.abs(angle+.085)/.08)
   for(let i=0;i<n;i++)window.dispatchEvent(new KeyboardEvent('keydown',{key:angle>-.085?'ArrowUp':'ArrowDown'}))
 },pos.angle)
 await p.locator('#shutter').tap()
 await p.waitForSelector('#finder',{state:'detached'})
 const after=await p.evaluate(async()=>{
   const {boundary,gateRoads}=await import('/src/assignments.ts')
   const {read,picture}=await import('/src/save.ts')
   const t=await read(),last=t.roll.at(-1),pair=await picture(last.id)
   return {task:last.task,zone:last.zone,lite:last.lite,roll:t.roll.length,boundary:boundary(t),roads:gateRoads(t),image:pair?.print?.startsWith('data:image/jpeg')}
 })
 console.log('Actual 3D shutter:',pos.title,after)
 assert.equal(after.task,2);assert.equal(after.zone,2);assert.equal(after.lite,false);assert.equal(after.roll,9);assert.equal(after.image,true);assert.ok(after.boundary>2015&&after.roads.every(r=>r.d>2015))
 await p.getByRole('button',{name:'Continue Journey',exact:true}).click()
 // Return to the previous closure using a disposable positioned save, without changing mission progress.
 await p.evaluate(async()=>{
   const {read,write}=await import('/src/save.ts'),{road}=await import('/src/trip.ts')
   const t=await read();Object.assign(t,{mode:'drive',d:2015.5,x:road(2015.5),v:0});await write(t)
 })
 await p.reload()
 await p.getByText('Continue',{exact:true}).first().click()
 await p.waitForSelector('#hudCash')
 assert.equal(await p.locator('#storyGate').isVisible(),false)
 const final=await p.evaluate(async()=>{const {read,picture}=await import('/src/save.ts');const t=await read();return {roll:t.roll.length,photo:!!(await picture(t.roll.at(-1).id))}})
 assert.deepEqual(final,{roll:9,photo:true})
 assert.deepEqual(errors,[])
 console.log('Ridge unlock survives reload and actual image remains present.')
}finally{await browser.close()}
