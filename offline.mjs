import { mkdirSync } from 'node:fs'
mkdirSync('scratch', { recursive: true })
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
try {
  for (const mobile of [true, false]) {
    const p = await b.newPage({
      hasTouch: mobile,
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 900, height: 580 },
    })
    p.setDefaultTimeout(14000)
    const errors = []
    p.on('pageerror', (e) => {
      console.error(e)
      errors.push(e)
    })
    p.on('requestfailed', (r) => console.log('failed', r.url().slice(0, 90)))
    await p.context().setOffline(true)
    await p.route('https://game.test/**', (r) =>
      r.fulfill({ path: 'Mile-and-Monsoon.html', contentType: 'text/html' }),
    )
    await p.goto('https://game.test/' + (mobile ? '' : '?3d'))
    await p.getByText('New Journey').click()
    await p.waitForSelector('#prompt')
    console.log('start', mobile, await p.locator('body').innerText())
    if (mobile) {
      const cdp = await p.context().newCDPSession(p)
      const r = await p.locator('[aria-label=forward]').boundingBox()
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x: r.x + 10, y: r.y + 12 }],
      })
      await p.waitForTimeout(1300)
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchEnd',
        touchPoints: [],
      })
    } else {
      await p.keyboard.down('w')
      await p.waitForTimeout(2300)
      await p.keyboard.up('w')
    }
    await p.waitForFunction(
      () => Number(document.querySelector('#driveSpeed')?.textContent) > 0,
    )
    console.log('moving', await p.locator('.meters').innerText())
    await p.screenshot({ path: 'scratch/drive' + mobile + '.jpg' })
    assert.equal(errors.length, 0)
    await p.context().close()
  }
} finally {
  await b.close()
}
