import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']})
const url=process.env.URL||'http://127.0.0.1:8776/play.html',errors=[]
async function openSettings(p){
  await p.goto(url+'?lite')
  await p.evaluate(()=>localStorage.options=JSON.stringify({quality:'Low',sound:false}))
  await p.reload()
  await p.getByRole('button',{name:'Settings',exact:true}).click()
}
async function switchTab(p,name){
  await p.getByRole('tab',{name,exact:true}).click()
  assert.equal(await p.getByRole('tab',{name,exact:true}).getAttribute('aria-selected'),'true')
  assert.equal(await p.locator('.settings-pane:visible').count(),1)
}
async function checkLayout(p){
  const info=await p.locator('#choices').evaluate(el=>{
    const r=el.getBoundingClientRect(), tabs=el.querySelector('.settings-tabs'), footer=el.querySelector('.settings-footer').getBoundingClientRect(), content=el.querySelector('.settings-content')
    const tw=[...tabs.querySelectorAll('button')].map(b=>b.getBoundingClientRect().toJSON())
    return {w:innerWidth,h:innerHeight,rect:r.toJSON(),scroll:el.scrollWidth,client:el.clientWidth,columns:getComputedStyle(tabs).gridTemplateColumns.split(' ').length,tw,footer:footer.toJSON(),contentScroll:content.scrollWidth,contentClient:content.clientWidth}
  })
  assert.ok(info.rect.left>=0&&info.rect.right<=info.w+1&&info.rect.bottom<=info.h+1&&info.rect.top>=0,JSON.stringify(info))
  assert.ok(info.scroll<=info.client+2,JSON.stringify(info))
  assert.equal(info.columns,info.w<=360?2:3)
  assert.equal(info.tw.length,6)
  assert.ok(info.footer.bottom<=info.rect.bottom+1,JSON.stringify(info))
  assert.ok(info.contentScroll<=info.contentClient+2,JSON.stringify(info))
}
try{
 for(const [w,h] of [[1280,720],[844,390],[640,380],[390,844],[320,568]]){
   const p=await browser.newPage({viewport:{width:w,height:h},hasTouch:w<900})
   p.on('pageerror',e=>errors.push(String(e)))
   await openSettings(p)
   await checkLayout(p)
   assert.equal(await p.getByRole('tab',{name:'Garage'}).getAttribute('aria-selected'),'true')
   await p.getByRole('button',{name:'Next vehicle'}).click()
   assert.equal(await p.locator('#vehicle').inputValue(),'1')
   assert.equal(await p.locator('.trim').isVisible(),true)
   await p.locator('#vehicle').selectOption('0')
   await switchTab(p,'Audio')
   await checkLayout(p)
   if(w===1280){
     await p.locator('#option-engine').fill('73')
     assert.equal(await p.locator('#option-engine').inputValue(),'73')
     await p.locator('#option-engine').dispatchEvent('input')
     assert.equal(await p.evaluate(()=>JSON.parse(localStorage.options).engine),73)
     await p.locator('#option-sound').check()
     assert.equal(await p.evaluate(()=>JSON.parse(localStorage.options).sound),true)
     await p.locator('#option-sound').uncheck()
   }
   await switchTab(p,'Graphics'); await checkLayout(p)
   if(w===1280){
     await p.locator('#option-quality').selectOption('High')
     assert.equal(await p.evaluate(()=>JSON.parse(localStorage.options).quality),'High')
   }
   await switchTab(p,'Gameplay');await checkLayout(p)
   await p.locator('#speedUnit').selectOption('mph')
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.options).speedUnit),'mph')
   await switchTab(p,'Controls');await checkLayout(p)
   if(w===1280){
     const b=p.locator('.binding-tile').first()
     await b.click();await b.press('q')
     assert.equal(await p.evaluate(()=>JSON.parse(localStorage.options).keys.forward),'q')
     await b.click();await b.press('w')
   }
   await switchTab(p,'Saves');await checkLayout(p)
   if(w===1280){
     await p.getByRole('button',{name:/Story saves/}).click()
     await p.getByRole('heading',{name:'Local saves'}).waitFor()
     await p.locator('#close').click()
     assert.equal(await p.getByRole('tab',{name:'Saves'}).getAttribute('aria-selected'),'true')
   }
   await p.getByRole('button',{name:'Done',exact:true}).click()
   await p.getByText('New Journey',{exact:true}).first().click()
   await p.waitForSelector('#hudCash',{timeout:90000})
   await p.getByTitle('Pause',{exact:true}).click()
   assert.equal(await p.locator('.pause-grid button').count(),8)
   const cols=await p.locator('.pause-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length)
   assert.equal(cols,w>=950?3:2)
   await p.getByRole('button',{name:'Settings',exact:true}).click()
   await switchTab(p,'Gameplay')
   assert.equal(await p.locator('#speedUnit').inputValue(),'mph')
   await p.getByRole('button',{name:'Done',exact:true}).click()
   await p.getByRole('button',{name:'Resume',exact:true}).click()
   assert.equal(await p.locator('#choices').count(),0)
   console.log('Settings categories, controls, persistence, pause grid passed',w,h)
   await p.close()
 }
 assert.deepEqual(errors,[])
}finally{await browser.close()}
