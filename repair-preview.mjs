import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--disable-gpu-sandbox']})
const url=process.env.URL||'http://127.0.0.1:5183/'
fs.mkdirSync('scratch',{recursive:true})
async function setup(w,h,mode='lite',free=false) {
 const p=await browser.newPage({viewport:{width:w,height:h},hasTouch:w<500})
 p.setDefaultTimeout(100000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(mode=>{
   localStorage.options=JSON.stringify({quality:'Low',sound:false,motion:true,fx:0,vehicle:1})
   if(mode==='lite'){
     const get=HTMLCanvasElement.prototype.getContext
     HTMLCanvasElement.prototype.getContext=function(type,...args){
       if(type==='webgl'||type==='webgl2'||type==='experimental-webgl') return null
       return get.call(this,type,...args)
     }
   }
 },mode)
 await p.goto(url+'?'+mode)
 await p.waitForSelector('#actions')
 await p.evaluate(async({free,mode})=>{
   const {launch}=await import('/src/game.ts'),{fresh,road}=await import('/src/trip.ts'),{boundary}=await import('/src/assignments.ts')
   const t=window.player=fresh(free)
   t.time=850
   const d=free||mode==='3d'?34:boundary(t)-3
   Object.assign(t,{d,x:road(d)+(free||mode==='3d'?2.15:-2.15),a:Math.atan(road(d+.5)-road(d-.5)),v:free||mode==='3d'?20:0,condition:free||mode==='3d'?100:43})
   await launch(t)
 },{free,mode})
 assert.equal(await p.evaluate(()=>!!document.querySelector('#world canvas').getContext('2d')),mode==='lite')
 return {p,errors}
}
try{
 for(const [w,h] of [[390,844],[320,568]]){
   const {p,errors}=await setup(w,h)
   const b=p.locator('#roadsideRepair')
   await b.waitFor({state:'visible'})
   assert.match(await b.innerText(),/160 credits/)
   const layout=await b.boundingBox()
   assert.ok(layout.x>=0&&layout.x+layout.width<=w+1&&layout.height>=44)
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),w)
   const clearHit=await b.evaluate(button=>{
     const {x,y,width,height}=button.getBoundingClientRect()
     return button.contains(document.elementFromPoint(x+width/2,y+height/2))
   })
   assert.ok(clearHit,'repair button is not covered by the locked-road guide')
   if(w===320)await p.screenshot({path:'scratch/repair-small-before.png'})
   const before=await p.evaluate(async()=>{
     const {boundary}=await import('/src/assignments.ts')
     const t=window.player
     return {d:t.d,edge:boundary(t),roll:t.roll.length,money:t.money}
   })
   if(w===390)await p.screenshot({path:'scratch/repair-mobile-before.png'})
   await b.click()
   await b.waitFor({state:'hidden'})
   await p.waitForFunction(()=>window.player.condition===100&&window.player.money===2340)
   const after=await p.evaluate(async()=>{
     const {boundary}=await import('/src/assignments.ts')
     const t=window.player
     return {d:t.d,edge:boundary(t),roll:t.roll.length,money:t.money}
   })
   assert.equal(after.edge,before.edge);assert.equal(after.roll,before.roll);assert.ok(Math.abs(after.d-before.d)<.05)
   if(w===390)await p.screenshot({path:'scratch/repair-mobile-after.png'})
   await p.getByRole('button',{name:'Pause',exact:true}).click()
   await p.locator('#pauseRepair').click()
   assert.equal(await p.evaluate(()=>window.player.money),2340)
   await p.getByText('Resume',{exact:true}).click()
   await p.evaluate(()=>Object.assign(window.player,{condition:39,money:159}))
   await b.waitFor({state:'visible'})
   await b.click()
   assert.equal(await p.evaluate(()=>window.player.money),159)
   assert.equal(await p.evaluate(()=>window.player.condition),39)
   await p.evaluate(()=>window.player.money=160)
   await b.click()
   await p.waitForFunction(()=>window.player.condition===100&&window.player.money===0)
   // Explicit save/return through the real menu, then read the stored Story record.
   await p.getByRole('button',{name:'Pause',exact:true}).click()
   await p.getByText('Save & return to title',{exact:true}).click()
   await p.waitForSelector('#actions')
   const saved=await p.evaluate(async()=>{const {read}=await import('/src/save.ts');const t=await read();return {condition:t.condition,money:t.money,roll:t.roll.length}})
   assert.deepEqual(saved,{condition:100,money:0,roll:0})
   console.log(w+'x'+h, 'locked road, one-click, insufficient funds, no duplicate charge, and save',before,after,saved)
   assert.deepEqual(errors,[])
   await p.close()
 }
 const free=await setup(390,844,'lite',true)
 await free.p.locator('#roadsideRepair').waitFor({state:'visible'})
 assert.match(await free.p.locator('#roadsideRepair').innerText(),/Free/)
 assert.equal(await free.p.evaluate(()=>window.player.condition),100)
 await free.p.locator('#roadsideRepair').click()
 await free.p.locator('#roadsideRepair').waitFor({state:'hidden'})
 assert.equal(await free.p.evaluate(()=>window.player.money),2500)
 assert.deepEqual(free.errors,[])
 console.log('Free Drive actual collision cosmetic repair: 100% condition, no cost')
 await free.p.close()
 const main=await setup(960,600,'3d')
 await main.p.locator('#roadsideRepair').waitFor({state:'visible'})
 await main.p.waitForFunction(()=>window.player.condition<100)
 await main.p.screenshot({path:'scratch/repair-3d-before.png'})
 await main.p.locator('#roadsideRepair').click()
 await main.p.locator('#roadsideRepair').waitFor({state:'hidden'})
 assert.equal(await main.p.evaluate(()=>window.player.condition),100)
 assert.equal(await main.p.evaluate(()=>window.player.money),2340)
 await main.p.screenshot({path:'scratch/repair-3d-after.png'})
 assert.deepEqual(main.errors,[])
 console.log('Main 3D actual collision -> one-click repair; 100% condition and 160 credits charged.')
 await main.p.close()
}finally{await browser.close()}
