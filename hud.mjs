import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { fresh } from './src/trip.ts'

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
      cash: box('#hudCash'),
      fuel: box('#hudFuel'),
      meters: box('.meters'),
      w: innerWidth,
      h: innerHeight,
    }
  })
  assert.ok(boxes.nav.right <= boxes.right.left + 1, JSON.stringify(boxes))
  assert.ok(boxes.status.top >= boxes.cluster.bottom - 1, JSON.stringify(boxes))
  assert.ok(boxes.status.right <= boxes.w && boxes.status.left >= boxes.right.left - 1, JSON.stringify(boxes))
  assert.ok(boxes.cash.right <= boxes.fuel.left || boxes.cash.bottom <= boxes.fuel.top, JSON.stringify(boxes))
  assert.ok(boxes.nav.left >= 0 && boxes.nav.right <= boxes.w)
  if (boxes.brief)
    assert.ok(boxes.brief.bottom < boxes.meters.top + 1, JSON.stringify(boxes))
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
    await p.close()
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
