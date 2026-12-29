import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const b = await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium', args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--disable-gpu-sandbox']})
try{
 const p=await b.newPage({viewport:{width:1280,height:720}})
 const mode=process.env.MODE||'3d'
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 p.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.log(m.text())}})
 await p.addInitScript(()=>localStorage.options=JSON.stringify({quality:'Low',sound:false,motion:true}))
 await p.goto((process.env.URL||'http://127.0.0.1:5182/')+'?'+mode)
 await p.waitForSelector('#actions')
 await p.evaluate(async()=>{
   const {launch}=await import('/src/game.ts'),{fresh}=await import('/src/trip.ts')
   window.player=fresh(true); window.player.time=720;await launch(window.player)
 })
 const results=await p.evaluate(async()=>{
   const {counterStock,citrusStock,hubStock,bazarStock}=await import('/src/shopGoods.ts')
   return [...Object.values(hubStock),...bazarStock].map(k=>{
     const m=counterStock(k);const g=m.geometry;g.computeBoundingBox()
     const res=[k,g.getAttribute('position').count,g.boundingBox.min.toArray(),g.boundingBox.max.toArray()]
     assertFinite(g.getAttribute('position').array)
     g.dispose();m.material.dispose();return res
   })
   function assertFinite(arr){for(const n of arr)if(!Number.isFinite(n))throw Error('Nonfinite product geometry')}
 })
 console.log('Batched stock models',results)
 const cases=await p.evaluate(async()=>{
   const {places}=await import('/src/world.ts'),{road,km}=await import('/src/trip.ts'),{chapters}=await import('/src/assignments.ts')
   const a=[0,1,2,4,5,6].map(i=>{
     const pl=places[i],side=Math.sign(pl.x-road(pl.d))
     return {name:['guesthouse','supplies','tea','','post','lunch','workshop'][i],x:pl.x+side*1.24,d:pl.d,side,y:1.18,range:3.3}
   })
   for(let i=0;i<4;i++){
     const d=km[3]-(7+i*4.1)
     a.push({name:['fruit','vegetables','spices','grocery'][i],x:road(d)-9.6,d,side:-1,y:1.36,range:3.25})
   }
   const s=chapters[3][2];a.push({name:'satkora',x:s.x,d:s.d,side:-1,y:.55,range:3.2})
   return a
 })
 for(const c of cases.filter(c=>mode==='3d'&&(!process.env.FILTER||process.env.FILTER.split(',').includes(c.name)))){
   const data=await p.evaluate(async(c)=>{
     const {render,compose,canvas,lightweight}=await import('/src/world.ts')
     const {terrain,road}=await import('/src/trip.ts')
     if(lightweight)throw Error('Expected actual 3D')
     const t=window.player, px=c.x-c.side*c.range, pd=c.d-.5, angle=Math.atan2(c.x-px,c.d-pd)
     Object.assign(t,{mode:'walk',x:road(c.d-8),d:c.d-8,px,pd,pa:angle,v:0,time:720})
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
     const tilt=Math.atan2(terrain(c.x,c.d)+c.y-terrain(px,pd)-1.63,Math.hypot(c.x-px,c.d-pd))
     compose(t,{heading:angle,tilt,zoom:1,lens:'Standard'})
     return canvas().toDataURL('image/png').split(',')[1]
   },c)
   fs.writeFileSync('scratch/shop-'+c.name+'.png',Buffer.from(data,'base64'))
   console.log('Rendered actual 3D',c.name)
 }
 // Verify the affected tasks through the real camera's pixel-comparison
 // and story evaluator, in a disposable player, with prior zones staged.
 for(const [z,m] of [[0,2],[3,1],[3,2]]){
   const outcome=await p.evaluate(async([z,m])=>{
     const {compose,lightweight}=await import('/src/world.ts')
     const {chapters,locate,assess}=await import('/src/assignments.ts')
     const {road,terrain}=await import('/src/trip.ts')
     const t=window.player,s=locate(chapters[z][m],t)
     const px=s.x-Math.sign(s.x-road(s.d))*9,pd=s.d,heading=Math.atan2(s.x-px,s.d-pd)
     t.free=false
     t.roll=Array.from({length:z*3},(_,i)=>({zone:Math.floor(i/3),task:i%3,hash:'fixture-'+i}))
     Object.assign(t,{mode:'walk',x:road(Math.max(-12,s.d-16)),d:Math.max(-12,s.d-16),px,pd,pa:heading})
     await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
     const tilt=lightweight?0:Math.atan2(s.y-terrain(px,pd)-1.63,Math.abs(px-s.x))
     const hits=compose(t,{heading,tilt,zoom:1,lens:'Standard'},true)
     return {title:s.title,hits,result:assess(t,z,hits,'unique-'+s.key)}
   },[z,m])
   console.log(mode,'photo assessment',outcome);assert.equal(outcome.result.task,m)
 }
 assert.deepEqual(errors,[])
}finally{await b.close()}
