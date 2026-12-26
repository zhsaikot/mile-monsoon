import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const b = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  args: ['--no-sandbox', '--enable-unsafe-swiftshader'],
})
try {
  const p = await b.newPage({
    viewport: { width: 430, height: 850 },
    hasTouch: true,
  })
  p.setDefaultTimeout(65000)
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('request', (r) => {
    if (r.method() !== 'GET') errors.push('Unexpected request: ' + r.method())
  })
  fs.mkdirSync('scratch', { recursive: true })
  p.on('console', (m) => {
    if (m.text().includes('Shader Error')) console.log(m.text().slice(-600))
  })
  await p.goto(process.env.URL || 'http://localhost:5182/?lite')
  const tap = (t) => p.getByText(t, { exact: true }).first().tap()
  await tap('New Journey')
  await p.getByTitle('Pause').tap()
  await tap('Edit photographer')
  const choose = async (arr) => {
    for (const [i, val] of arr.entries())
      await p.locator('.options select').nth(i).selectOption(val)
  }
  async function snap(n) {
    await p.waitForTimeout(900)
    await p.screenshot({ path: 'scratch/look' + n + '.jpg' })
    const pic = await p
      .locator('.view canvas')
      .evaluate((c) => c.toDataURL('image/jpeg', 0.96))
    fs.writeFileSync(
      'scratch/studio' + n + '.jpg',
      Buffer.from(pic.split(',')[1], 'base64'),
    )
    console.log(n)
  }
  await snap(0)
  await choose(['Side sweep', 'Full beard', 'Round', 'Panjabi'])
  await p.locator('input[type=color]').nth(2).fill('#a23b26')
  await p.locator('input[type=color]').nth(3).fill('#203044')
  await snap(1)
  await tap('Face')
  await snap(2)
  await choose(['Curls', 'Clean shave', 'No frames'])
  await snap(3)
  const photo = await p.evaluate(async () => {
    const i = new Image()
    i.src = './people.webp'
    await i.decode()
    const c = document.createElement('canvas')
    c.width = c.height = 440
    c.getContext('2d').drawImage(i, 0, 0, 440, 440, 0, 0, 440, 440)
    return c.toDataURL('image/jpeg')
  })
  await p
    .locator('input[type=file]')
    .setInputFiles({
      name: 'sample.jpg',
      mimeType: 'image/jpeg',
      buffer: Buffer.from(photo.split(',')[1], 'base64'),
    })
  await p
    .locator('.profileForm output')
    .filter({ hasText: /matched|unavailable/ })
    .waitFor()
  console.log(await p.locator('.profileForm output').innerText())
  await choose(['Side sweep', 'Natural', 'Square'])
  await snap(4)
  await tap('Save profile')
  await p.reload()
  const data = await p.evaluate(() =>
    JSON.parse(localStorage['mm.photographer']),
  )
  assert.equal(data.points.length, 16)
  assert.equal(data.outfit, 'Panjabi')
  assert.equal(data.shirt, '#a23b26')
  assert.equal(data.pants, '#203044')
  assert.equal(data.glasses, 'Square')
  assert.equal(data.hair, 'Side sweep')
  assert.equal(data.beard, 'Natural')
  await tap('Free Drive')
  await p.getByTitle('Pause').tap()
  await tap('Edit photographer')
  await snap(5)
  assert.equal(
    await p.locator('.options select').nth(3).inputValue(),
    'Panjabi',
  )
  assert.deepEqual(errors, [])
  console.log('Appearance, fitting, reload and Free Drive passed')
} finally {
  await b.close()
}
