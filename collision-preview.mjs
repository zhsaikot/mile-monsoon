import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const exe=process.env.CHROMIUM || '/usr/bin/chromium'
const browser=await chromium.launch({executablePath:exe,headless:true,args:['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--disable-gpu-sandbox']})
try{
 const mode=process.env.MODE||'3d'
 const p=await browser.newPage({viewport:{width:960,height:600},deviceScaleFactor:1})
 p.setDefaultTimeout(180000)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log('error',e.message)})
 p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log('console',m.text())}})
 await p.addInitScript(()=>{localStorage.options=JSON.stringify({quality:'Low',sound:false,motion:false,vehicle:1})})
 await p.goto('http://127.0.0.1:5183/?'+mode)
 await p.waitForSelector('#actions')
 console.log('menu loaded')
 await p.evaluate(async()=>{
    const {launch}=await import('/src/game.ts'),{fresh,road}=await import('/src/trip.ts')
    window.player=fresh(false)
    Object.assign(window.player,{time:850,d:34,x:road(34)+2.15,a:Math.atan(road(34.5)-road(33.5)),v:20})
    await launch(window.player)
 })
 console.log('game launched',await p.evaluate(async()=>(await import('/src/world.ts')).lightweight))
 if(mode==='3d') assert.equal(await p.evaluate(async()=>(await import('/src/world.ts')).lightweight),false)
 await p.waitForFunction(()=>window.player.condition<100,{},{timeout:180000})
 const final=await p.evaluate(()=>({condition:window.player.condition,v:window.player.v,d:window.player.d}))
 console.log('actual live-tick collision',final)
 assert.ok(final.condition<100); assert.ok(final.condition>=77)
 await p.screenshot({path:'scratch/'+mode+'-actual-impact.png'})
 // Freeze UI and use the exact same renderer with independently simulated decisive contact snapshots.
 await p.keyboard.press('Escape')
 for(const kind of ['pass','scrape','heavy']){
   const data=await p.evaluate(async(kind)=>{
     const { TrafficSimulation }=await import('/src/traffic.ts')
     const {fresh,road,step}=await import('/src/trip.ts')
     const {render,canvas}=await import('/src/world.ts')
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
       render(t,cam,yaw,0,false,true,1/60,false,'',s)
       snaps.push(canvas().toDataURL('image/png').split(',')[1])
     }
     const distance=Math.hypot(t.x-c.x,t.d-c.d)
     if(kind==='heavy'){
       for(let i=0;i<180;i++){
         const old={x:t.x,d:t.d,a:t.a}
         step(t,-1,0,false,1/60,1)
         s.update(t,old,1,1/60)
       }
       render(t,0,2.97,0,false,true,1/60,false,'',s)
       snaps.push(canvas().toDataURL('image/png').split(',')[1])
       render(t,0,1.9,0,false,true,1/60,false,'',s)
       snaps.push(canvas().toDataURL('image/png').split(',')[1])
     }
     return {snaps,impacts,condition:t.condition,damage:s.damage,dist:distance}
   },kind)
   console.log(kind,{impacts:data.impacts,condition:data.condition,damage:data.damage,dist:data.dist})
   if(kind==='pass')assert.equal(data.impacts.length,0)
   else assert.ok(data.impacts.length)
   data.snaps.forEach((snap,i)=>fs.writeFileSync('scratch/'+mode+'-'+kind+'-'+i+'.png',Buffer.from(snap,'base64')))
 }
 console.log('errors',errors)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
