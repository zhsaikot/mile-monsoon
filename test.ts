import assert from 'node:assert/strict'
import {
  road,
  base,
  step,
  fresh,
  restore,
  recover,
  pay,
  deliver,
  surface,
} from './src/trip.ts'
for (const path of [road, base]) {
  const t = fresh(),
    seen = new Set()
  let error = 0
  for (let i = 0; i < 24000 && t.d < 1770; i++) {
    t.low = path === base && t.d > 615 && t.d < 920
    const heading = Math.atan2(path(t.d + 9) - t.x, 9)
    step(
      t,
      t.v < 15 ? 1 : 0,
      Math.max(-1, Math.min(1, (heading - t.a) * 2)),
      false,
    )
    error = Math.max(error, Math.abs(path(t.d) - t.x))
    seen.add(surface(t.x, t.d, t.d > 510 && t.d < 1040))
  }
  console.log(
    path.name,
    Math.round(t.distance),
    'm, fuel',
    Math.round(t.fuel),
    '%, max offset',
    error.toFixed(2),
    seen,
  )
  assert.ok(t.d >= 1770 && error < 4 && t.fuel > 0)
  for (let i = 0; i < 150; i++) step(t, 0, 0, true)
  assert.ok(t.v === 0)
  for (let i = 0; i < 50; i++) step(t, -1, 0, false)
  assert.ok(t.v < 0)
}
const t = fresh()
t.phone = t.fuel = 0
t.time = 1439
step(t, 1, 0, false)
assert.ok(t.v === 0)
recover(t)
assert.equal(t.fuel, 20)
assert.equal(pay(t, 3000), false)
assert.equal(pay(t, 10, 'Water'), true)
t.parcel = 'active'
pay(t, 0, 'Parcel')
assert.ok(deliver(t))
assert.ok(!deliver(t))
assert.equal(t.money, 2840)
assert.deepEqual(t, restore(JSON.stringify(t)))
assert.throws(() => restore('{'))
assert.throws(() => restore('{"version":2,"money":-5}'))
assert.equal(restore('{"version":1}').version, 2)
