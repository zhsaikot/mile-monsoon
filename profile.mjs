import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  })
  p.setDefaultTimeout(65000)
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  const tap = (t) => p.getByText(t, { exact: true }).first().tap()
  await p.addInitScript(() => {
    window.pulses = []
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer && Math.abs(this.buffer.duration - 0.19) < 0.001)
        window.pulses.push(Math.max(...this.buffer.getChannelData(0)))
      return start.apply(this, args)
    }
  })
  await p.goto((process.env.URL || 'http://localhost:5182/') + '?lite')
  await p.getByTitle('Enable sound').tap()
  await tap('New Journey')
  await p.getByTitle('Pause').tap()
  await tap('Edit photographer')
  const name = 'মেঘলা <b>Traveller</b>'
  await p.locator('.profileForm input').first().fill(name)
  await p.locator('input[type=file]').setInputFiles('public/people.webp')
  await p.locator('.crop canvas').waitFor()
  await p.locator('.profileForm input[type=range]').fill('2')
  await tap('Save profile')
  await p.getByText(name, { exact: false }).waitFor()
  await tap('Resume')
  await p.keyboard.press('e')
  await p.waitForFunction(() =>
    document
      .querySelector('#hud .portrait')
      ?.style.backgroundImage.includes('data:image/jpeg'),
  )
  await p.getByTitle('Take photo').tap()
  await p.locator('#shutter').tap()
  await p.waitForSelector('#finder', { state: 'detached' })
  assert.equal(await p.evaluate(() => window.pulses.length), 1)
  assert((await p.evaluate(() => window.pulses[0])) > 0)
  await p.getByTitle('Diary').tap()
  await p.getByText(name, { exact: true }).waitFor()
  await p.reload()
  await tap('Free Drive')
  await p.getByTitle('Pause').tap()
  await p.getByText(name, { exact: false }).waitFor()
  await tap('Edit photographer')
  await tap('Reset name and portrait')
  await tap('Save profile')
  await p.getByText('Ziaul Hasan Saikot', { exact: false }).waitFor()
  assert.deepEqual(errors, [])
  console.log(
    'Name, crop, portrait, shutter, diary, reload, Free Drive and reset passed',
  )
} finally {
  await b.close()
}
