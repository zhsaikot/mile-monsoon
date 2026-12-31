import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const exe=process.env.CHROMIUM || '/usr/bin/chromium'
const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--disable-gpu-sandbox']})
try{
 const mode=process.env.MODE||'3d'
 const p=await browser.newPage({viewport:mode==='lite'?{width:390,height:844}:{width:960,height:600},deviceScaleFactor:1})
 p.setDefaultTimeout(180000)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log('error',e.message)})
 p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log('console',m.text())}})
 await p.addInitScript(mode=>{
   localStorage.options=JSON.stringify({quality:'Low',sound:false,motion:mode==='lite',fx:0,vehicle:1})
   if(mode==='lite'){
     const get=HTMLCanvasElement.prototype.getContext
     HTMLCanvasElement.prototype.getContext=function(type,...args){
       if(type==='webgl'||type==='webgl2'||type==='experimental-webgl') return null
       return get.call(this,type,...args)
     }
   }
 },mode)
 await p.goto('http://127.0.0.1:5183/?'+mode)
 await p.waitForSelector('#actions')
 console.log('menu loaded')
 await p.evaluate(async()=>{
    const {launch}=await import('/src/game.ts'),{fresh,road}=await import('/src/trip.ts')
    window.player=fresh(false)
    Object.assign(window.player,{time:850,d:34,x:road(34)+2.15,a:Math.atan(road(34.5)-road(33.5)),v:20})
    await launch(window.player)
 })
 const isLite=await p.evaluate(()=>!!document.querySelector('#world canvas')?.getContext('2d'))
 console.log('game launched; Lite?',isLite)
 assert.equal(isLite,mode==='lite')
 await p.waitForFunction(()=>window.player.condition<100,{},{timeout:180000})
 const final=await p.evaluate(()=>({condition:window.player.condition,v:window.player.v,d:window.player.d}))
 console.log('actual live-tick collision',final)
 assert.ok(final.condition<100); assert.ok(final.condition>=77)
 await p.screenshot({path:'scratch/'+mode+'-actual-impact.png'})
 if(mode==='lite'){
   await p.evaluate(async()=>{
     const {chapters,locate}=await import('/src/assignments.ts'), {road}=await import('/src/trip.ts')
     const t=window.player,s=locate(chapters[0][2],t),px=s.x-Math.sign(s.x-road(s.d))*9,pd=s.d
     Object.assign(t,{mode:'walk',x:road(Math.max(-12,s.d-16)),d:Math.max(-12,s.d-16),px,pd,pa:Math.atan2(s.x-px,s.d-pd),v:0})
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
   })
   await p.keyboard.press('c')
   await p.waitForSelector('#finder')
   await p.locator('#shutter').click()
   await p.waitForSelector('#finder',{state:'detached'})
   const photo=await p.evaluate(()=>({task:window.player.roll.at(-1)?.task,condition:window.player.condition}))
   console.log('reduced motion, muted FX: post-impact photo',photo)
   assert.equal(photo.task,2)
 }
 // Freeze UI and use the exact same renderer with independently simulated decisive contact snapshots.
 await p.keyboard.press('Escape')
 for(const kind of ['pass','scrape','heavy']){
   const data=await p.evaluate(async({kind,mode})=>{
     const { TrafficSimulation }=await import('/src/traffic.ts')
     const {fresh,road,step}=await import('/src/trip.ts')
     const {render,canvas,places}=await import('/src/world.ts')
     const {overhead,lite}=await import('/src/lite.ts')
     const draw=(t,cam,yaw,s)=>{
       if(mode==='lite'){
         overhead(t,places,cam,yaw,false,false,undefined,s)
         return lite.toDataURL('image/png').split(',')[1]
       }
       render(t,cam,yaw,0,false,true,1/60,false,'',s)
       return canvas().toDataURL('image/png').split(',')[1]
     }
     const s=new TrafficSimulation(),t=fresh(kind==='pass')
     t.time=850;t.d=120;t.a=Math.atan(road(t.d+.5)-road(t.d-.5));t.x=road(t.d)+(kind==='pass'?-2.15:2.15)
     t.v=kind==='heavy'?20:kind==='scrape'?2:10
     s.reset(t,1)
     for(const c of s.cars){c.d=450+c.id*4;c.x=road(c.d)-c.dir*2.15;c.speed=0}
     const c=s.cars[0]
     c.d=t.d+(kind==='heavy'?10:kind==='scrape'?5.2:10);c.x=road(c.d)+2.15;c.dir=-1;c.a=Math.atan(road(c.d+.5)-road(c.d-.5))+Math.PI;c.speed=kind==='scrape'?0:9
     const impacts=[]
     for(let i=0;i<100;i++){
       const old={x:t.x,d:t.d,a:t.a}
       const heading=Math.atan2(road(t.d+8)+(kind==='pass'?-2.15:2.15)-t.x,8)
       step(t,kind==='heavy'?1:kind==='scrape'?.15:0,Math.max(-1,Math.min(1,(heading-t.a)*2)),false,1/60,1)
       const e=s.update(t,old,1,1/60)
       impacts.push(...e)
       if(e.length || kind==='pass'&&Math.abs(t.d-c.d)<2)break
     }
     const snaps=[]
     for(const [cam,yaw] of [[0,0],[0,1.15],[0,2.75]]){
       snaps.push(draw(t,cam,yaw,s))
     }
     const distance=Math.hypot(t.x-c.x,t.d-c.d)
     if(kind==='heavy'){
       for(let i=0;i<180;i++){
         const old={x:t.x,d:t.d,a:t.a}
         step(t,-1,0,false,1/60,1)
         s.update(t,old,1,1/60)
       }
       snaps.push(draw(t,0,2.97,s))
       snaps.push(draw(t,0,1.9,s))
     }
     return {snaps,impacts,condition:t.condition,damage:s.damage,dist:distance}
   },{kind,mode})
   console.log(kind,{impacts:data.impacts,condition:data.condition,damage:data.damage,dist:data.dist})
   if(kind==='pass')assert.equal(data.impacts.length,0)
   else assert.ok(data.impacts.length)
   data.snaps.forEach((snap,i)=>fs.writeFileSync('scratch/'+mode+'-'+kind+'-'+i+'.png',Buffer.from(snap,'base64')))
 }
 console.log('errors',errors)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
