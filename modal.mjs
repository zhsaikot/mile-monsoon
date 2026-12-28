import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']})
const errors=[]
const url=process.env.URL||'http://127.0.0.1:8776/play.html'
async function panel(p, title) {
  const el=p.locator('#choices')
  await el.waitFor({state:'visible'})
  if(title) assert.match(await el.locator('h2').innerText(),title)
  const info=await el.evaluate(el=>{
    const r=el.getBoundingClientRect(),shade=el.parentElement.getBoundingClientRect(),style=getComputedStyle(el),heading=getComputedStyle(el.querySelector('h2'))
    const clipped=[...el.children].filter(c=>{const b=c.getBoundingClientRect();return b.width>0 && (b.left<r.left-1||b.right>r.right+1)}).map(c=>c.className||c.tagName)
    return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,w:r.width,h:r.height,vw:innerWidth,vh:innerHeight,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth,scrollHeight:el.scrollHeight,clientHeight:el.clientHeight,shade:shade.width,clipped,background:style.backgroundColor,blur:style.backdropFilter,headingAlign:heading.textAlign}
  })
  assert.ok(info.left>=0&&info.right<=info.vw+1&&info.top>=0&&info.bottom<=info.vh+1,JSON.stringify(info))
  assert.ok(info.scrollWidth<=info.clientWidth+2,JSON.stringify(info))
  assert.equal(info.clipped.length,0,JSON.stringify(info))
  assert.equal(info.background,'rgba(13, 35, 31, 0.64)')
  assert.equal(info.blur,'blur(4.5px)')
  assert.equal(info.headingAlign,'center')
  // The old 460px cap must no longer constrain desktop / landscape.
  assert.ok(info.w>=Math.min(620,info.vw-2*Math.max(10,Math.min(24,info.vw*.02)))-2,JSON.stringify(info))
  if(info.scrollHeight>info.clientHeight+5){
    await el.evaluate(el=>el.scrollTop=el.scrollHeight)
    assert.ok(await el.evaluate(el=>el.scrollTop>0),'Long modal must scroll')
    await el.evaluate(el=>el.scrollTop=0)
  }
  return info.w
}
try {
  for(const [w,h] of [[1280,720],[844,390],[640,380],[390,844],[320,568]]){
    const p=await browser.newPage({viewport:{width:w,height:h},hasTouch:w<900})
    p.on('pageerror',e=>errors.push(String(e)))
    await p.goto(url+'?lite')
    await p.evaluate(()=>localStorage.options=JSON.stringify({quality:'Low',sound:false}))
    await p.reload()
    await p.getByRole('button',{name:'Settings',exact:true}).click()
    const settingsWidth=await panel(p,/Settings/i)
    await p.locator('#close').click()
    await p.getByText('New Journey',{exact:true}).first().click()
    await p.waitForSelector('#hudCash',{timeout:90000})
    await p.getByTitle('Pause',{exact:true}).click()
    await panel(p,/Paused/i)
    await p.locator('#close').click()
    await p.getByTitle('Map',{exact:true}).click()
    const mapWidth=await panel(p,/map/i)
    await p.locator('#close').click()
    await p.getByTitle('Diary',{exact:true}).click()
    await panel(p,/Travel journal/i)
    await p.locator('#close').click()
    // All these routes use the same modal shell, with different content.
    if(w===1280||w===320){
      await p.getByTitle('Inventory',{exact:true}).click()
      await panel(p)
      await p.locator('#close').click()
      await p.getByTitle('Explore',{exact:true}).click()
      await panel(p)
      await p.locator('#close').click()
      await p.locator('#brief').click()
      await panel(p,/Surma Ghat/i)
      await p.locator('#close').click()
      await p.keyboard.press('e')
      await p.getByTitle('Take photo',{exact:true}).click()
      await p.getByText('Adjust',{exact:true}).click()
      const adjust=p.locator('#finder aside')
      await adjust.waitFor({state:'visible'})
      const a=await adjust.evaluate(el=>({bg:getComputedStyle(el).backgroundColor,blur:getComputedStyle(el).backdropFilter,r:el.getBoundingClientRect().toJSON(),vw:innerWidth}))
      assert.equal(a.bg,'rgba(13, 35, 31, 0.64)')
      assert.equal(a.blur,'blur(4.5px)')
      assert.ok(a.r.left>=0&&a.r.right<=a.vw)
      await p.getByRole('button',{name:'Close camera'}).click()
    }
    console.log('Modal layout passed:',w,h,'Settings',settingsWidth,'Route map',mapWidth)
    await p.close()
  }
  assert.deepEqual(errors,[])
} finally {await browser.close()}
