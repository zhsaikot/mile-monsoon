import { chromium } from 'playwright'
import { fresh, road } from './src/trip.ts'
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
  const errors = []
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
  await click('New Journey')

  await p.waitForSelector('#prompt')
  console.log('Offline launch')
  await p.keyboard.press('e')
  await p
    .waitForSelector('text=Cash 2500', { state: 'attached', timeout: 3000 })
    .catch(() => {})
  await p.keyboard.press('e')
  await p.keyboard.press('m')
  await p.waitForSelector('#map')
  await p.keyboard.press('Escape')
  await p.keyboard.press('Escape')
  await click('Save & return to title')
  await p.waitForSelector('text=Continue')
  let trip = fresh()
  async function current() {
    return p.evaluate(
      () =>
        new Promise((resolve) => {
          const r = indexedDB.open('mile-monsoon')
          r.onsuccess = () => {
            const g = r.result
              .transaction('trips')
              .objectStore('trips')
              .get('current')
            g.onsuccess = () => resolve(JSON.parse(g.result))
          }
        }),
    )
  }
  async function loadAt(i, x, d) {
    Object.assign(trip, { mode: 'walk', px: x + road(d), pd: d, d, x: road(d) })
    await p.evaluate(
      async (t) =>
        new Promise((resolve) => {
          const r = indexedDB.open('mile-monsoon')
          r.onsuccess = () => {
            const tx = r.result.transaction('trips', 'readwrite')
            tx.objectStore('trips').put(JSON.stringify(t), 'current')
            tx.oncomplete = () => resolve(1)
          }
        }),
      trip,
    )
    await p.reload()
    await click('Continue')
    await p.waitForSelector('#prompt')
    await p.keyboard.press('e')
    console.log('Interaction', i)
  }
  await loadAt(1, 5, 8)
  await click('Water · 30')
  await p.keyboard.press('Escape')
  await click('Backpack & vehicle')
  await p.waitForSelector('text=2470 credits')
  trip = await current()
  await loadAt(2, -5, 389)
  await click('Coffee · 65')
  trip = await current()
  await loadAt(3, -7, 398)
  await click('Sit down')
  await p.keyboard.press('e')
  await click('Sip Coffee')
  trip = await current()
  assert.ok(trip.flags.includes('tea'))
  await p.keyboard.press('e')
  await click('Stand up')
  await loadAt(4, 5, 395)
  await click('Accept parcel')
  trip = await current()
  await loadAt(5, -5, 1120)
  await click('Deliver parcel · +350')
  trip = await current()
  assert.equal(trip.money, 2755)
  assert.equal(trip.parcel, 'delivered')
  await loadAt(6, 5, 1126)
  await click('Charge phone · Free')
  trip = await current()
  assert.ok(trip.flags.includes('charge'))
  await loadAt(8, -6, 1770)
  await click('Set up camp')
  await p.keyboard.press('e')
  await click('Sleep until morning')
  await p.keyboard.press('Escape')
  await click('Save & return to title')
  await p.reload()
  await click('Continue')
  await p.waitForSelector('text=Day 2')
  assert.equal((await current()).money, 2755)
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
  console.log('Offline camp and reload passed', errors)
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
