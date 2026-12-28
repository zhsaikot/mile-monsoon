import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { fresh, road } from './src/trip.ts'

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: [
    '--no-sandbox',
    '--enable-unsafe-swiftshader',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
  ],
})
const base = process.env.URL || 'http://localhost:8765/play.html'
const errors = []
const click = (p, label) => p.getByText(label, { exact: true }).first().click()
const label = (p, id) => p.locator(id).innerText()
const visible = async (p, cash, fuel) => {
  await p.waitForSelector('#hudCash', { timeout: 90000 })
  assert.equal(await label(p, '#hudCash'), cash)
  assert.equal(await label(p, '#hudFuel'), fuel)
  assert.equal(await p.locator('.trip-resource svg').count(), 2)
}
async function page(width, height, touch = false, mode = 'lite') {
  const p = await browser.newPage({
    viewport: { width, height },
    hasTouch: touch,
  })
  p.on('pageerror', (e) => errors.push(String(e)))
  p.on('console', (m) => {
    if (m.type() === 'error') console.log(m.text())
  })
  await p.goto(base + '?' + mode)
  await p.evaluate(
    () =>
      (localStorage.options = JSON.stringify({ quality: 'Low', sound: false })),
  )
  await p.reload()
  return p
}
async function seed(p, t) {
  await p.evaluate(
    (t) =>
      new Promise((resolve, reject) => {
        const r = indexedDB.open('mile-monsoon', 1)
        r.onsuccess = () => {
          const tx = r.result.transaction('trips', 'readwrite')
          tx.objectStore('trips').put(
            JSON.stringify(t),
            t.free ? 'ride' : 'current',
          )
          tx.oncomplete = () => {
            r.result.close()
            resolve()
          }
          tx.onerror = () => reject(tx.error)
        }
        r.onerror = () => reject(r.error)
      }),
    t,
  )
  await p.reload()
  if (t.free) {
    await click(p, 'Free Drive')
    await click(p, 'Resume Free Drive')
  } else await click(p, 'Continue')
}
async function layout(p) {
  const boxes = await p.evaluate(() => {
    const box = (s) =>
      document.querySelector(s)?.getBoundingClientRect().toJSON()
    return {
      nav: box('.nav'),
      cluster: box('.cluster'),
      right: box('.right-hud'),
      status: box('.trip-status'),
      brief: box('.assignment'),
      glass: (()=>{const s=getComputedStyle(document.querySelector('.nav'),'::before');return {mask:s.maskImage,blur:s.backdropFilter,hit:s.pointerEvents}})(),
      route: box('#routeInfo'),
      transparent: ['.nav', '.assignment', '.meters.driving-meter'].map(sel => {
        const style = getComputedStyle(document.querySelector(sel))
        return [style.backgroundColor, style.backgroundImage, style.backdropFilter, style.borderTopWidth]
      }),
      steps: [...document.querySelectorAll('.mission-step')].map(el=>el.getBoundingClientRect().toJSON()),
      cash: box('#hudCash'),
      fuel: box('#hudFuel'),
      meters: box('.meters'),
      prompt: box('.prompt'),
      left: box('#left'),
      rightTouch: box('#right'),
      w: innerWidth,
      h: innerHeight,
    }
  })
  assert.ok(boxes.nav.right <= boxes.right.left + 1, JSON.stringify(boxes))
  assert.ok(boxes.status.top >= boxes.cluster.bottom - 1, JSON.stringify(boxes))
  assert.ok(boxes.status.right <= boxes.w && boxes.status.left >= boxes.right.left - 1, JSON.stringify(boxes))
  assert.ok(boxes.cash.right <= boxes.fuel.left || boxes.cash.bottom <= boxes.fuel.top, JSON.stringify(boxes))
  assert.ok(boxes.nav.left >= 0 && boxes.nav.right <= boxes.w)
  const overlap = (a, b) => a.width && a.height && b.width && b.height &&
    a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
  for (const key of ['brief', 'status', 'prompt', 'left', 'rightTouch']) {
    if (boxes[key]) assert.ok(!overlap(boxes.meters, boxes[key]),key+' overlaps speedometer: '+JSON.stringify(boxes))
  }
  for (const style of boxes.transparent) assert.deepEqual(style, ['rgba(0, 0, 0, 0)', 'none', 'none', '0px'])
  assert.ok(boxes.glass.mask.includes('linear-gradient'))
  assert.equal(boxes.glass.blur,'blur(2.5px)')
  assert.equal(boxes.glass.hit,'none')
  assert.equal(boxes.steps.length, 3)
  assert.ok(boxes.brief.top >= boxes.route.bottom)
  for (let i=1;i<boxes.steps.length;i++) assert.ok(boxes.steps[i].top >= boxes.steps[i-1].bottom)
  assert.ok(!overlap(boxes.brief, boxes.prompt), 'missions overlap prompt: '+JSON.stringify(boxes))
  assert.ok(!overlap(boxes.brief, boxes.left), 'missions overlap touch controls: '+JSON.stringify(boxes))
  assert.ok(boxes.meters.right <= boxes.w && boxes.meters.left >= 0 && boxes.meters.top >= 0)
}
try {
  if (process.env.SCREENSHOT) {
    const p = await page(1280, 720, false, process.env.RENDER || '3d')
    await click(p, 'New Journey')
    await visible(p, '2,500', '81%')
    await p.waitForTimeout(1200)
    await p.screenshot({ path: process.env.SCREENSHOT, timeout: 60000 })
    console.log('HUD screenshot captured', process.env.RENDER || '3d')
    await p.close()
  } else {
    const p = await page(1280, 720)
    await click(p, 'New Journey')
    await visible(p, '2,500', '81%')
    await layout(p)
    assert.equal(await p.locator('.mission-header').innerText(),'Photography tasks\n0/3')
    assert.match(await p.locator('.mission-step').first().innerText(), /Little egret/)
    assert.equal(await p.locator('.mission-reference').count(),3)
    assert.equal(await p.locator('.mission-check').count(),3)
    assert.equal(await p.locator('.mission-step[data-completed="true"]').count(),0)
    const atlas = await p.locator('.mission-reference').first().evaluate(async el=>{
      const css=getComputedStyle(el).backgroundImage
      const img=new Image()
      img.src=css.slice(5,-2)
      await img.decode()
      return [img.naturalWidth,img.naturalHeight]
    })
    assert.deepEqual(atlas,[480,1456])
    assert.deepEqual(await p.locator('.mission-reference').evaluateAll(els=>els.map(el=>getComputedStyle(el).backgroundPosition)),['0% 0%','50% 0%','100% 0%'])
    await p.locator('#brief').click()
    await p.waitForSelector('.shade')
    await p.locator('#close').click()
    assert.equal(await p.locator('.mission-step[data-completed="true"]').count(),0)
    assert.equal(await label(p,'#driveSpeed'),'0')
    assert.equal(await label(p,'#driveGear'),'P')
    assert.equal(await label(p,'#driveUnit'),'KM/H')
    assert.equal(await label(p,'#driveThrottle'),'0%')
    assert.ok(Number((await label(p,'#driveRpm')).replaceAll(',','')) > 0)
    await p.getByTitle('Explore').click()
    await click(p, 'Glovebox & fuel')
    await click(p, 'Fill tank · 220')
    await click(p, 'Close glovebox')
    await visible(p, '2,280', '100%')
    await p.keyboard.press('e')
    await visible(p, '2,280', '100%')
    await p.waitForFunction(() =>
      document.querySelector('.meters')?.textContent.includes('Phone'),
    )
    assert.equal(await p.locator('#driveSpeed').count(),0)
    await p.close()
    const drive = await page(1280,720)
    await click(drive,'New Journey')
    await drive.waitForSelector('#driveSpeed')
    await drive.keyboard.down('w')
    await drive.waitForFunction(()=>document.querySelector('#driveThrottle')?.textContent==='100%' && Number(document.querySelector('#driveSpeed')?.textContent)>0)
    await drive.waitForFunction(()=>document.querySelector('#driveGear')?.textContent.startsWith('D'))
    assert.ok(parseFloat(await drive.locator('#driveSpeedArc').evaluate(el=>el.style.strokeDasharray))>0)
    await drive.keyboard.up('w')
    await drive.waitForFunction(()=>document.querySelector('#driveThrottle')?.textContent==='0%')
    await drive.keyboard.down(' ')
    await drive.waitForFunction(()=>document.querySelector('#driveGear')?.textContent==='P')
    await drive.keyboard.up(' ')
    await drive.keyboard.down('s')
    await drive.waitForFunction(()=>document.querySelector('#driveGear')?.textContent==='R')
    await drive.keyboard.up('s')
    await drive.keyboard.down(' ')
    await drive.waitForFunction(()=>document.querySelector('#driveGear')?.textContent==='P')
    await drive.keyboard.up(' ')
    await drive.getByTitle('Pause').click()
    await click(drive,'Settings')
    await drive.getByRole('tab',{name:'Gameplay'}).click()
    await drive.locator('#speedUnit').selectOption('mph')
    assert.equal(await drive.evaluate(()=>JSON.parse(localStorage.options).speedUnit),'mph')
    await click(drive,'Done')
    await drive.keyboard.press('Escape')
    await drive.waitForFunction(()=>document.querySelector('#driveUnit')?.textContent==='MPH')
    await drive.close()
    console.log('Speedometer, forward throttle, reverse, parking and persistent MPH selection passed.')
    const completed = await page(1280,720)
    const t=fresh()
    t.roll=[{id:'test-photo-0001',zone:0,task:1,day:1,time:480,x:0,d:12,hash:'test-hash',lite:true,settings:{lens:'50mm',zoom:1,auto:true,focus:12,aperture:5.6,speed:125,iso:100,ev:0,balance:5500,filter:'Natural',heading:0,tilt:0}}]
    await seed(completed,t)
    await completed.waitForSelector('.mission-step.completed')
    assert.equal(await completed.locator('.mission-header').innerText(),'Photography tasks\n1/3')
    assert.equal(await completed.locator('.mission-step.completed .mission-title').innerText(),'Keane Bridge')
    assert.equal(await completed.locator('.mission-step.completed .mission-check').innerText(),'✓')
    await completed.close()
    console.log('Saved mission completion correctly sets only its own checkbox.')
    const gate = await page(844, 390, true)
    const d = 414
    await seed(gate, { ...t, d, x: road(d), a: Math.atan(road(d + 1) - road(d)) })
    const warning = gate.locator('#storyGate')
    await warning.waitFor()
    assert.match(await warning.textContent(), /6 M.*2 more photos.*Surma Ghat.*Malnicherra Tea/)
    assert.equal(await warning.locator('.gate-task').count(),3)
    assert.equal(await warning.locator('.gate-task.completed .mission-title').innerText(),'Keane Bridge')
    assert.equal(await gate.locator('#brief').isVisible(),false)
    const checkGateLayout=async (p)=>{
      const layout=await p.evaluate(()=>{
        const b=s=>document.querySelector(s)?.getBoundingClientRect().toJSON()
        const el=document.querySelector('#storyGate')
        return {gate:b('#storyGate'),heading:b('.gate-heading'),meters:b('.meters'),left:b('#left'),right:b('#right'),w:innerWidth,h:innerHeight,background:getComputedStyle(el).backgroundColor,blur:getComputedStyle(el).backdropFilter}
      })
      const {gate:g,w,h}=layout
      assert.ok(Math.abs(g.x+g.width/2-w/2)<2,'Gate not centered: '+JSON.stringify(layout))
      assert.ok(g.top>=0 && g.bottom<=h,'Gate clipped: '+JSON.stringify(layout))
      assert.ok(layout.heading.left>=g.left && layout.heading.right<=g.right,'Heading overflow: '+JSON.stringify(layout))
      assert.ok(layout.blur.includes('blur'))
      const alpha=Number(layout.background.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([.\d]+)\)/)?.[1])
      assert.ok(alpha>.35 && alpha<.78,'Expected mid-opacity glass: '+layout.background)
      for(const key of ['left','right','meters']){
        const b=layout[key]
        if(b?.width && b?.height) assert.ok(!(g.left<b.right && g.right>b.left && g.top<b.bottom && g.bottom>b.top), 'Gate overlaps '+key+': '+JSON.stringify(layout))
      }
    }
    await checkGateLayout(gate)
    await gate.keyboard.down('w')
    await gate.waitForSelector('#storyGate.at-limit', {timeout:10000})
    // The warning appears within 1 m, before the final physics stop.
    // Wait for the actual speed to reach zero instead of a wall-clock sleep.
    await gate.waitForFunction(()=>document.querySelector('#driveSpeed')?.textContent==='0',null,{timeout:30000})
    await gate.keyboard.up('w')
    assert.equal(await label(gate, '#driveSpeed'), '0')
    assert.match(await warning.innerText(),/ZONE LOCKED/)
    assert.equal(await warning.locator('.mission-reference').count(),3)
    await checkGateLayout(gate)
    await gate.keyboard.down('s')
    await gate.waitForSelector('#storyGate:not(.at-limit)', {timeout:25000})
    await gate.keyboard.up('s')
    await warning.click()
    await gate.getByText('Show search area', {exact:true}).waitFor()
    await gate.close()
    for (const [w,h] of [[640,380],[390,844],[320,568]]) {
      const p=await page(w,h,true)
      await seed(p,{...fresh(),d:419.5,x:road(419.5),a:Math.atan(road(420.5)-road(419.5))})
      await p.waitForSelector('#storyGate.at-limit')
      await checkGateLayout(p)
      await p.close()
      console.log('Centered gate layout passed',w,h)
    }
    const unlocked=await page(1280,720)
    await seed(unlocked,{...t,d:420,x:road(420),roll:[0,1,2].map(i=>({...t.roll[0],id:'test-photo-000'+i,task:i,hash:'test-hash-'+i}))})
    await unlocked.waitForSelector('#hudCash')
    assert.equal(await unlocked.locator('#storyGate').isVisible(),false)
    await unlocked.close()
    console.log('Story warning, automatic stop, reversing, mission hints and unlock passed.')
    const low = await page(1280, 720)
    await seed(low, { ...fresh(), money: 12000, fuel: 12.2 })
    await visible(low, '12,000', '13%')
    assert.equal(
      await low.locator('#hudFuelCard').getAttribute('data-level'),
      'low',
    )
    await low.close()
    const empty = await page(1280, 720)
    await seed(empty, { ...fresh(true), money: 0, fuel: 0 })
    await visible(empty, '0', '0%')
    assert.equal(await empty.locator('.mission-step').count(),0)
    assert.equal(await empty.locator('#storyGate').count(),0)
    assert.equal(
      await empty.locator('#hudFuelCard').getAttribute('data-level'),
      'low',
    )
    await empty.close()
    console.log(
      'Story, refuel spending, walk, restored low/zero fuel, free ride passed.',
    )
    for (const [w, h] of [
      [640, 380],
      [390, 844],
      [320, 568],
      [844, 390],
    ]) {
      const p = await page(w, h, true)
      await click(p, 'New Journey')
      await visible(p, '2,500', '81%')
      await layout(p)
      assert.equal(await label(p,'#driveUnit'),'KM/H')
      if (process.env.MOBILE_SHOT && w === 844)
        await p.screenshot({ path: process.env.MOBILE_SHOT })
      await p.close()
      console.log('HUD layout passed', w, h)
    }
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
