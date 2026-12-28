import {routeMark} from './src/route.ts'
import { chromium } from 'playwright'
import { fresh, road, excursions, routeEnd, mooring } from './src/trip.ts'
import assert from 'node:assert/strict'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
try {
  const p = await browser.newPage({
    viewport: { width: 640, height: 380 },
    hasTouch: true,
  })
  let slot = 'current'
  const errors = []
  p.on('request', (r) => {
    if (r.url().endsWith('/5.mp3'))
      errors.push('Retired footstep audio requested')
  })
  p.setDefaultTimeout(7000)
  p.on('console', (m) => {
    if (m.text().includes('Sound unavailable')) errors.push(m.text())
  })
  p.on('requestfailed', (r) => console.log('failed', r.url(), r.failure()))
  p.on('pageerror', (e) => errors.push(String(e)))
  p.on('console', (m) => {
    if (m.type() === 'error') console.log(m.text())
  })
  await p.goto(process.env.URL || 'http://localhost:4173')
  await p.waitForFunction(() => !!navigator.serviceWorker.controller)
  await p.evaluate(
    () => (localStorage.options = JSON.stringify({ quality: 'Low' })),
  )
  await p.context().setOffline(true)
  await p.reload()
  const click = async (s) => p.getByText(s, { exact: true }).first().click()
  await click('Settings')
  const select = p.locator('#vehicle')
  assert.equal(await select.locator('option').count(), 8)
  await select.selectOption('1')
  await p.getByLabel('Next vehicle').click()
  assert.equal(await select.inputValue(), '2')
  await p.getByLabel('Previous vehicle').click()
  await p.locator('.garage img').evaluate((img) => img.decode())
  await p.reload()
  await click('Settings')
  assert.equal(await select.inputValue(), '1')
  await click('Done')
  await p.getByTitle('Enable sound').click()
  await click('New Journey')

  await p.waitForSelector('#prompt')
  assert.match(await p.locator('#prompt').innerText(), /G 63/)
  console.log('Offline vehicle selection and launch passed')
  const cdp = await p.context().newCDPSession(p)
  const touch = (type, touchPoints) =>
    cdp.send('Input.dispatchTouchEvent', { type, touchPoints })

  const hold = async (key, ms) => {
    await p.keyboard.down(key)
    await p.waitForTimeout(ms)
    await p.keyboard.up(key)
  }
  const holdTouch = async (locator, ms) => {
    const box = await locator.boundingBox()
    assert.ok(box)
    await touch('touchStart', [
      { x: box.x + box.width / 2, y: box.y + box.height / 2 },
    ])
    await p.waitForTimeout(ms)
    await touch('touchEnd', [])
  }
  await p.keyboard.press('e')
  await p.keyboard.down('Shift')
  await hold('w', 1800)
  await hold('a', 3650)
  await p.keyboard.up('Shift')
  const prompt = p.locator('#prompt')
  await prompt.filter({ hasText: 'Board boat' }).tap()
  await holdTouch(p.locator('[aria-label=forward]'), 1500)
  await holdTouch(p.getByText('Stop', { exact: true }), 1000)
  await p.keyboard.press('e')
  await p.keyboard.press('Escape')
  const floating = await current()
  assert.equal(floating.mode, 'boat')
  assert.ok(floating.px < -26 && Math.abs(floating.boatSpeed) < 0.1)
  await p.reload()
  await click('Continue')
  await p.waitForSelector('[aria-label=back]', { state: 'attached' })
  await hold('s', 4100)
  await prompt.filter({ hasText: 'Go ashore' }).tap()
  const landed = await current()
  assert.equal(landed.mode, 'walk')
  assert.equal(landed.x, 0)
  assert.equal(landed.d, 0)
  console.log(
    'Offline car exit, walk to Surma, touch rowing, save, reverse and landing passed',
  )
  await p.keyboard.press('m')
  await p.waitForSelector('#map')
  await p.keyboard.press('Escape')
  await p.keyboard.press('Escape')
  await click('Save & return to title')
  await p.waitForSelector('text=Continue')
  // Test legacy side quests on a completed route. photography.mjs earns the real photos.
  function unlocked() {
    const t = fresh()
    t.roll = Array.from({ length: 39 }, (_, i) => ({
      id: 'fixture-' + i,
      zone: Math.floor(i / 3),
      task: i % 3,
      day: 1,
      time: 400,
      x: 0,
      d: 0,
      hash: String(i),
      lite: true,
      settings: {
        auto: true,
        lens: 'Standard',
        zoom: 1,
        focus: 9,
        aperture: 5.6,
        speed: 250,
        iso: 200,
        ev: 0,
        balance: 5400,
        filter: 'Natural',
        heading: 0,
        tilt: 0,
      },
    }))
    return t
  }
  let trip = unlocked()
  async function current() {
    return p.evaluate(
      (key) =>
        new Promise((resolve) => {
          const r = indexedDB.open('mile-monsoon')
          r.onsuccess = () => {
            const g = r.result
              .transaction('trips')
              .objectStore('trips')
              .get(key)
            g.onsuccess = () => resolve(JSON.parse(g.result))
          }
        }),
      slot,
    )
  }
  async function resumeAt(state) {
    slot = state.free ? 'ride' : 'current'
    await p.evaluate(
      async (t) =>
        new Promise((resolve) => {
          const r = indexedDB.open('mile-monsoon')
          r.onsuccess = () => {
            const tx = r.result.transaction('trips', 'readwrite')
            tx.objectStore('trips').put(
              JSON.stringify(t),
              t.free ? 'ride' : 'current',
            )
            tx.oncomplete = () => resolve(1)
          }
        }),
      state,
    )
    await p.reload()
    if (state.free) {
      await click('Free Drive')
      await p.evaluate(() => {
        window.rideStart = performance.now()
      })
      await click('Resume Free Drive')
    } else await click('Continue')
    await p.waitForSelector('#prompt')
  }
  const journalTest = unlocked()
  const explore = () => p.getByTitle('Explore').click()
  const visit = async (d, mode = 'walk', dx = -2, time = 470) => {
    await resumeAt({
      ...journalTest,
      mode,
      d,
      x: road(d),
      pd: d,
      px: road(d) + dx,
      time,
    })
    await explore()
  }
  await visit(routeMark(390), 'drive')
  await click('Local requests · 3 today')
  await click('Fresh tea parcel · ' + routeMark(390) + ' m · +330')
  await click('Collect the tea')
  assert.equal((await current()).stage, 1)
  await resumeAt({ ...(await current()), x: road(routeMark(1120)), d: routeMark(1120) })
  await explore()
  await click('Fresh tea parcel · Deliver at the bazar')
  await click('Deliver at the bazar')
  assert.equal((await current()).money, 2830)
  await visit(routeMark(4300))
  for (const s of [
    'Gather tea leaves',
    'Roll and dry leaves',
    'Steep your own tea',
  ]) {
    await click(s)
    await explore()
  }
  assert.ok((await current()).flags.includes('ownTea'))
  await click('Travel journal')
  await p.waitForSelector('.stamp')

  await p.locator('.stamp').last().click()
  assert.equal((await current()).gps, routeMark(7550))
  await visit(routeMark(6350))
  await click('Boot & camping')
  for (const s of [
    'Unlock lakeside camp · 250',
    'Open boot',
    'Pitch tent',
    'Unfold chair',
    'Set out stove · Buy for 120',
    'Light stove',
    'Sleep until dawn',
  ])
    await click(s)
  const campState = await current()
  assert.equal(campState.day, 2)
  assert.equal(campState.camp, routeMark(6350))
  assert.equal(campState.money, 2130)
  await explore()
  await click('Photograph sunrise')
  await p.locator('#shutter').tap()
  await p.waitForSelector('#finder', { state: 'detached' })
  assert.equal((await current()).roll.length, 40)
  await explore()
  await click('Raise binoculars')
  await explore()
  await click('Identify the white birds')
  await click('Little egret')
  assert.ok((await current()).flags.includes('egret'))
  console.log(
    'Requests, tea, passport, GPS, camp gear, sleep, photography and binoculars passed',
  )
  await resumeAt({
    ...fresh(true),
    time: 1439,
    x: road(routeMark(1795)),
    d: routeMark(1795),
    a: 0.087,
  })
  await hold('w', 3200)
  await p.keyboard.press('Escape')
  const lap = await current()
  // The clock starts on resume, before Playwright sees the prompt. At 24x
  // speed a slow render can advance past 00:01 before the pause is handled.
  const elapsed = await p.evaluate(
    () => (performance.now() - window.rideStart) / 1000,
  )
  console.log('Midnight check', {
    elapsed,
    day: lap.day,
    time: lap.time,
    d: lap.d,
    v: lap.v,
  })
  assert.ok(lap.d > routeMark(1800) && lap.v > 3)
  assert.equal(lap.day, 2)
  assert.ok(lap.time >= 0 && lap.time <= elapsed * 0.4 - 1 + 1 / 60)
  await p.waitForSelector('text=Ziaul Hasan Saikot')
  console.log(
    'Bichanakandi 23:59 save resumed, drove through and reached day 2',
    lap.d,
    lap.v,
  )
  async function loadAt(i, x, d) {
    Object.assign(trip, {
      mode: 'walk',
      pa: 0,
      px: x + road(d),
      pd: d,
      d,
      x: road(d),
    })
    await resumeAt(trip)
    await p.keyboard.press('e')
    const name = [
      'Pial',
      'Nazma Parvin',
      'Anila',
      '',
      'Najmush Sakib',
      'Rana Shanto',
      'Afran Sheikh Sujan',
    ][i]
    if (name) await p.locator('#choices h2').filter({ hasText: name }).waitFor()
    console.log('Interaction', i)
  }
  await resumeAt({ ...fresh(true), x: road(routeEnd), d: routeEnd })
  await prompt.filter({ hasText: 'Turn around' }).tap()
  await hold('w', 1250)
  await p.keyboard.press('Escape')
  assert.ok((await current()).d < routeEnd - 1)
  await loadAt(1, 5, 8)
  await click('Water · 30')
  await p.keyboard.press('Escape')
  await click('Backpack & vehicle')
  await p.waitForSelector('text=2470 credits')
  trip = await current()
  await loadAt(2, -5, routeMark(389))
  await click('Coffee · 65')
  trip = await current()
  await loadAt(3, -7, routeMark(398))
  await click('Sit down')
  await p.keyboard.press('e')
  await click('Sip Coffee')
  trip = await current()
  assert.ok(trip.flags.includes('tea'))
  await p.keyboard.press('e')
  await click('Stand up')
  await loadAt(4, 5, routeMark(395))
  await click('Accept parcel')
  trip = await current()
  await loadAt(5, -5, routeMark(1120))
  await click('Deliver parcel · +350')
  trip = await current()
  assert.equal(trip.money, 2755)
  assert.equal(trip.parcel, 'delivered')
  await loadAt(6, 5, routeMark(1126))
  await click('Charge phone · Free')
  trip = await current()
  assert.ok(trip.flags.includes('charge'))
  await loadAt(8, -6, routeMark(1770))
  await click('Set up camp')
  await p.keyboard.press('e')
  await click('Sleep until morning')
  await p.keyboard.press('Escape')
  await click('Save & return to title')
  await p.reload()
  await click('Continue')
  await p.waitForSelector('text=Day 2')
  assert.equal((await current()).money, 2755)
  trip = await current()
  await loadAt(9, -10, 12)
  await click('Sketch the bridge')
  trip = await current()
  assert.ok(trip.flags.includes('bridge'))
  await loadAt(10, -12, routeMark(402))
  await click('Pick two leaves and a bud')
  trip = await current()
  await loadAt(2, -5, routeMark(389))
  await click('Brew fresh leaves · Free')
  trip = await current()
  assert.ok(trip.bag.includes('Tea'))
  await loadAt(2, -5, routeMark(389))
  await click('Seven-layer tea · 80')
  trip = await current()
  await loadAt(5, -5, routeMark(1120))
  await click('Satkora curry · 145')
  await p.keyboard.press('Escape')
  await click('Wear pinstripe blazer')
  await click('Backpack & vehicle')
  await click('Use Seven-layer tea')
  await click('Use Satkora curry')
  await click('Done')
  trip = await current()
  assert.ok(trip.flags.includes('satkora') && trip.flags.includes('blazer'))
  for (const [j, site] of excursions.entries()) {
    await loadAt(12 + j, -9, site.d)
    await click(site.action)
    trip = await current()
    assert.ok(trip.flags.includes(site.flag))
    if (j === 0) {
      await loadAt(12, -9, site.d)
      await click('Fuel · 220')
      trip = await current()
      assert.equal(trip.fuel, 100)
    }
  }
  for (const d of [2506, 3344].map(routeMark)) {
    const old = {
      ...fresh(true),
      mode: 'walk',
      pd: d,
      d,
      x: road(d),
      px: road(d) - 2,
    }
    await resumeAt({ ...old, dhalaiDock: undefined, ratargulDock: undefined })
    await p.keyboard.down('Shift')
    await hold('a', 3650)
    await p.keyboard.up('Shift')
    await prompt.filter({ hasText: 'Board boat' }).tap()
    await hold('w', 2100)
    await hold('Space', 850)
    await p.keyboard.press('Escape')
    const ride = await current()
    assert.equal(ride.mode, 'boat')
    assert.ok(ride.px < mooring(old).x - 5)
    await click('Resume')
    await hold('s', 4400)
    await prompt.filter({ hasText: 'Go ashore' }).tap()
    const returned = await current()
    assert.equal(returned.mode, 'walk')
    assert.equal(returned.d, d)
    console.log('Boarded, rowed and returned', d)
  }
  await loadAt(11, road(routeMark(1470)) - road(routeMark(1461)) - 11, routeMark(1461))
  await click('Record a river memory')
  trip = await current()
  assert.ok(trip.flags.includes('piyain') && trip.flags.includes('seven'))
  const pad = await p.locator('.stick').boundingBox()
  assert.ok(pad)
  await p.getByText('Run', { exact: true }).tap()
  await touch('touchStart', [
    { x: pad.x + pad.width / 2, y: pad.y + pad.height * 0.85 },
  ])
  await p.waitForTimeout(530)
  await touch('touchEnd', [])
  await p.keyboard.press('v')
  await p.keyboard.press('Escape')
  const moved = await current()
  console.log('Joystick movement', moved.pd - trip.pd, trip.pa, moved.pa)
  assert.ok(moved.pd < trip.pd - 1.6)
  assert.ok(Math.abs(moved.pa - trip.pa - Math.PI) < 0.001)
  await click('Resume')
  const frames = await p.evaluate(async () => {
    const f = []
    let last = performance.now()
    for (let i = 0; i < 25; i++) {
      const now = await new Promise(requestAnimationFrame)
      f.push(now - last)
      last = now
    }
    return f.slice(1).sort((a, b) => a - b)
  })
  console.log('Software rendering p95 ms', frames[22], 'peak', frames[23])
  // The original cached menu calls this exact URL. Recovery must also
  // work after the replacement worker has taken control offline.
  const prior = await current()
  const next = new URL('play.html', p.url())
  next.search = new URL(p.url()).search
  await Promise.all([
    p.waitForEvent('framenavigated', (frame) => frame.url() === next.href),
    p.evaluate(async () => {
      const old = await import('./assets/game-DKEUgn_Q.js')
      old.launch()
    }),
  ])
  await click('Continue')
  await p.waitForSelector('#prompt')
  assert.equal((await current()).money, prior.money)
  console.log('Offline camp, legacy menu recovery and reload passed', errors)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
