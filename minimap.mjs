import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader']})
const url=process.env.URL||'http://127.0.0.1:8776/play.html'
try{
 for(const [w,h,touch] of [[1280,720,false],[844,390,true],[640,380,true],[390,844,true],[320,568,true]]){
  const p=await b.newPage({viewport:{width:w,height:h},hasTouch:touch})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>localStorage.options=JSON.stringify({quality:'Low',sound:false,motion:true}))
  await p.goto(url+'?lite')
  await p.getByText('New Journey',{exact:true}).first().click()
  await p.locator('#minimap').waitFor()
  const check=async()=>p.evaluate(()=>{
   const r=s=>{const el=document.querySelector(s);return el&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden'?el.getBoundingClientRect().toJSON():null}
   return {map:r('#minimap'),canvas:r('#minimapCanvas'),nav:r('.nav'),meters:r('.meters'),left:r('#left'),right:r('#right'),prompt:r('#prompt'),w:innerWidth,h:innerHeight}
  })
  const l=await check()
  const {map:m,canvas:c}=l
  assert.ok(Math.abs(c.width-c.height)<2)
  assert.ok(m.left>=0 && m.bottom<=h && m.right<w/2)
  for(const name of ['nav','meters','left','right','prompt']){
   const r=l[name];if(r&&r.width&&r.height)assert.ok(!(m.left<r.right&&m.right>r.left&&m.top<r.bottom&&m.bottom>r.top),name+' overlaps minimap: '+JSON.stringify(l))
  }
  // Actual canvas changes as the driver moves; tap to see existing route map.
  const bytes=()=>p.locator('#minimapCanvas').evaluate(c=>c.toDataURL())
  const before=await bytes()
  await p.keyboard.down('w');await p.waitForTimeout(900);await p.keyboard.up('w')
  await p.waitForTimeout(200)
  assert.notEqual(await bytes(),before)
  await p.getByRole('button',{name:'Live minimap · Open full route map'}).click()
  await p.locator('#map').waitFor()
  assert.match(await p.locator('#choices').innerText(),/13\.0 km/)
  await p.getByRole('button',{name:'Back to the valley'}).click()
  await p.locator('#brief').click()
  await p.getByRole('button',{name:/Route to Woven baskets search area/}).click()
  await p.waitForFunction(()=>document.querySelector('#minimapDistance')?.textContent.endsWith(' M'))
  const pinned=await bytes()
  await p.keyboard.down('a');await p.keyboard.down('w');await p.waitForTimeout(600);await p.keyboard.up('a');await p.keyboard.up('w')
  assert.notEqual(await bytes(),pinned)
  assert.deepEqual(errors,[])
  if(w===1280||w===390) await p.screenshot({path:'scratch/minimap-'+w+'.png'})
  console.log('Live map layout, movement, GPS search and full map passed',w,h)
  await p.close()
 }
}finally{await b.close()}
