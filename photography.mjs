// Run against a local Vite dev server. Stage a walker, never mission progress.
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const mode = process.argv[2] || 'lite'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--disable-gpu-sandbox'],
})
try {
  const p = await browser.newPage({
    viewport: {
      width: mode === 'lite' ? 720 : 480,
      height: mode === 'lite' ? 430 : 300,
    },
    hasTouch: true,
  })
  p.setDefaultTimeout(210000)
  const errors = []
  p.on('pageerror', (err) => {
    errors.push(err.message)
    console.error(err.message)
  })
  p.on('console', (msg) => {
    if (msg.text().includes('Shader Error')) errors.push(msg.text())
  })
  await p.addInitScript(
    () =>
      (localStorage.options = JSON.stringify({ quality: 'Low', motion: true })),
  )
  await p.goto((process.env.URL || 'http://localhost:5182/') + '?' + mode)
  await p.waitForSelector('#actions')
  await p.evaluate(async () => {
    const { launch } = await import('/src/game.ts')
    const { fresh } = await import('/src/trip.ts')
    window.player = fresh()
    await launch(window.player)
  })
  for (let i = 0; i < 39; i++) {
    const z = Math.floor(i / 3),
      m = i % 3
    const pos = await p.evaluate(
      async ([z, m]) => {
        const { chapters, locate } = await import('/src/assignments.ts')
        const { road, terrain, km } = await import('/src/trip.ts')
        const t = window.player,
          s = locate(chapters[z][m], t)
        const delta = s.x - road(s.d)
        const px =
          s.kind === 'boat' ? road(s.d) - 9 : s.x - Math.sign(delta) * 9
        const pd = s.d
        Object.assign(t, {
          mode: 'walk',
          x: road(Math.max(-12,s.d-16)),
          d: Math.max(-12,s.d-16),
          px,
          pd,
          pa: Math.atan2(s.x - px, s.d - pd),
        })
        return [
          s.title,
          s.kind,
          Math.atan2(s.y - terrain(px, pd) - 1.63, Math.abs(px - s.x)),
        ]
      },
      [z, m],
    )
    await p.waitForFunction(
      () =>
        !!document.querySelector('[aria-label="Take photo"]') ||
        window.player.mode === 'walk',
    )
    await p.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(() => r(1))),
        ),
    )
    await p.keyboard.press('c')
    await p.waitForSelector('#finder')
    if (mode !== 'lite') {
      await p.evaluate((angle) => {
        const repeats = Math.round(Math.abs(angle + 0.085) / 0.08)
        for (let i = 0; i < repeats; i++)
          window.dispatchEvent(
            new KeyboardEvent('keydown', {
              key: angle > -0.085 ? 'ArrowUp' : 'ArrowDown',
            }),
          )
      }, pos[2])
    }
    await p.locator('#shutter').tap()
    await p.waitForSelector('#finder', { state: 'detached' })
    const data = await p.evaluate(() => [
      window.player.roll.at(-1).task,
      document.querySelector('#toast').innerText,
      window.player.roll.length,
    ])
    console.log(i, pos[0], data)
    if (data[0] !== m) {
      await p.screenshot({ path: 'scratch/failed.jpg' })
      throw Error('Missed ' + pos[0])
    }
    if (m === 2) {
      await p.waitForFunction(
        () =>
          [...document.querySelectorAll('.print img')].filter(
            (img) => img.naturalWidth > 0,
          ).length === 3,
        null,
        { timeout: 10000 },
      )
      if (z === 0 || z === 12)
        await p.screenshot({ path: 'scratch/' + mode + 'card' + z + '.jpg' })
      if (z !== 12)
        await p.getByText('Continue Journey', { exact: true }).click()
    }
  }
  await p.getByText('Watch the journey recap', { exact: true }).click()
  await p.waitForSelector('.recap img')
  await p.getByText('View portfolio', { exact: true }).click()
  assert.equal(await p.locator('.print').count(), 39)
  const stats = await p.evaluate(async () => {
    const { read, picture, write } = await import('/src/save.ts')
    const { fresh } = await import('/src/trip.ts')
    const t = await read()
    const ride = fresh(true)
    ride.d = 12900
    await write(ride)
    const pics = await Promise.all(t.roll.map((f) => picture(f.id)))
    return [
      t.roll.length,
      new Set(t.roll.map((f) => f.hash)).size,
      t.flags.includes('sylhet-photographer'),
      pics.every(
        (pair) =>
          pair.original.startsWith('data:image/jpeg') &&
          pair.print.length > 500,
      ),
      (await read(false, true)).d,
      (await read()).roll.length,
    ]
  })
  assert.deepEqual(stats, [39, 39, true, true, 12900, 39])
  assert.deepEqual(errors, [])
  console.log('Passed', stats)
  if (mode === 'lite') await verifyCrossing()
} finally {
  await browser.close()
}

async function verifyCrossing() {
  const p = await browser.newPage({
    viewport: { width: 800, height: 460 },
    hasTouch: true,
  })
  p.setDefaultTimeout(95000)
  p.on('pageerror', (e) => console.log('ERR', e.message))
  await p.goto((process.env.URL || 'http://localhost:5182/') + '?lite')
  const click = async (s) => p.getByText(s, { exact: true }).first().click()
  await click('New Journey')
  await p.waitForSelector('#brief',{state:'attached'})
  // A real forward input against the first locked road, in both directions after unlock.
  async function crossing(from, forward) {
    await p.evaluate(async (from) => {
      const { read, write } = await import('/src/save.ts'),
        { road } = await import('/src/trip.ts')
      const t = await read()
      Object.assign(t, { mode: 'walk', px: road(from), pd: from, pa: 0 })
      await write(t)
    }, from)
    await p.reload()
    await click('Continue')
    await p.waitForSelector('#brief',{state:'attached'})
    const key = forward ? 'w' : 's'
    await p.keyboard.down(key)
    await p.waitForTimeout(1350)
    await p.keyboard.up(key)
    await p.keyboard.press('Escape')
    await p.waitForSelector('#choices')
    const d = await p.evaluate(
      async () => (await (await import('/src/save.ts')).read()).pd,
    )
    console.log('Crossing', from, d)
    return d
  }
  const edge = await crossing(419.6, true)
  assert(edge > 419.6 && edge <= 420)
  for (const i of [-1, 0, 0, 1, 2]) {
    await p.evaluate(async (i) => {
      const { read, write } = await import('/src/save.ts')
      const t = await read(),
        { chapters } = await import('/src/assignments.ts')
      const s = chapters[0][Math.max(0, i)]
      const {road} = await import('/src/trip.ts')
      t.mode = 'walk'
      t.px = s.x - Math.sign(s.x-road(s.d))*9
      t.pd = s.d
      t.pa = i < 0 ? Math.atan2(t.px-s.x,0) : Math.atan2(s.x - t.px, s.d - t.pd)
      await write(t)
    }, i)
    await p.reload()
    await click('Continue')
    await p.waitForSelector('#brief',{state:'attached'})
    await p.keyboard.press('c')
    await p.waitForSelector('#finder')

    await p.locator('#shutter').tap()
    await p.waitForSelector('#finder', { state: 'detached' })
    const list = await p.evaluate(async () =>
      (await (await import('/src/save.ts')).read()).roll.map((f) => f.task),
    )
    console.log(i, list, await p.locator('#toast').innerText())
  }
  await p
    .getByText('Continue Journey', { exact: true })
    .waitFor({ timeout: 3000 })
  await p.waitForFunction(
    () =>
      [...document.querySelectorAll('.print img')].filter(
        (a) => a.naturalWidth > 0,
      ).length === 3,
    null,
    { timeout: 8000 },
  )

  await click('Continue Journey')
  await p.reload()
  await click('Continue')
  await p.waitForSelector('#prompt',{state:'attached'})
  const t = await p.evaluate(
    async () => await (await import('/src/save.ts')).read(),
  )
  assert.deepEqual(
    t.roll.map((f) => f.task),
    [-1, 0, -1, 1, 2],
  )
  assert.equal(t.gps, 840)
  assert((await crossing(419.6, true)) > 420)
  assert((await crossing(420.4, false)) < 420)

  console.log('SURMA OK')
}
