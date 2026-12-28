import {routeMark,legacyMark} from './src/route.ts'
import assert from 'node:assert/strict'
import {
  road,
  board,
  canBoard,
  land,
  mooring,
  navigable,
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
  for (let i = 0; i < 60000 && t.d < routeMark(1770); i++) {
    t.low = path === base && t.d > routeMark(615) && t.d < routeMark(920)
    const heading = Math.atan2(path(t.d + 9) - t.x, 9)
    step(
      t,
      t.v < 15 ? 1 : 0,
      Math.max(-1, Math.min(1, (heading - t.a) * 2)),
      false,
    )
    if (t.d > routeMark(1120)-2 && t.d < routeMark(1120)+2 && t.fuel < 60) { assert.ok(pay(t,220)); t.fuel=100 }
    error = Math.max(error, Math.abs(path(t.d) - t.x))
    seen.add(surface(t.x, t.d, t.d > routeMark(510) && t.d < routeMark(1040)))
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
  assert.ok(t.d >= routeMark(1770) && error < 4 && t.fuel > 0)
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
assert.equal(restore('{"version":1}').version, 3)

import { Engine } from './src/powertrain.ts'
for (const fps of [30, 60, 120]) {
  const e = new Engine()
  const advance = (v: number, pedal: number, brake = false, low = false) =>
    e.update(v, pedal, brake, low, true, 1 / fps)
  assert.equal(advance(0, 0).rpm, 840)
  for (let i = 0; i < fps; i++) advance(5, 1)
  const pull = advance(5, 1)
  const coast = advance(5, 0)
  const braking = advance(5, -1)
  assert.ok(
    pull.rpm > 1900 && pull.load > coast.load && coast.load > braking.load,
  )
  assert.ok(braking.stopping && advance(5, 1, true).stopping)
  advance(7.5, 1)
  assert.equal(e.gear, 1)
  for (let i = 0; i < fps; i++) advance(i % 2 ? 7 : 7.5, 1)
  assert.equal(e.gear, 1)
  for (let i = 0; i < fps; i++) advance(0, 0, true)
  assert.ok(Math.abs(e.rpm - 840) < 1)
  assert.equal(advance(-2, -1).load, 1)
  assert.ok(advance(-2, 1).stopping)
  advance(9, 1, false, true)
  assert.equal(e.gear, 0)
}
console.log('Engine response, shift hysteresis, reverse and braking passed')

// Match the dashboard to audible upshifts, then brake through all four gears.
for (const fps of [30, 60, 120]) {
  const motor = new Engine()
  const gears = new Set<string>()
  for (let i = 0; i <= fps * 5; i++) {
    const v = (4 * i) / fps
    motor.update(v, 1, false, false, true, 1 / fps)
    const label = motor.display(v, false)
    if (v > 0.2) gears.add(label)
    if (v === 5) assert.equal(label, 'D1')
    if (v === 8) assert.equal(label, 'D2')
  }
  assert.deepEqual([...gears], ['D1', 'D2', 'D3', 'D4'])
  for (let i = 0; i <= fps * 2; i++) {
    const prior = motor.rpm
    motor.update(
      Math.max(0, 20 - (17 * i) / fps),
      0,
      true,
      false,
      true,
      1 / fps,
    )
    assert.ok(motor.rpm <= prior)
  }
  assert.ok(Math.abs(motor.rpm - 840) < 1)
  assert.equal(motor.display(0, false), 'P')
  assert.equal(motor.display(-2, false), 'R')
  assert.equal(motor.display(3, true), '4L')
}

import { channel, boatPath, reaches, terrain, height } from './src/trip.ts'
for (const origin of reaches) {
  for (let d = origin - 102; d <= origin + 102; d += 0.5) {
    const r = channel(d)!
    assert.ok(r.near < road(d) - 15 && r.level < height(d))
    assert.ok(terrain(road(d) - 11, d) === height(d))
    assert.ok(terrain(r.near + 1, d) - 0.15 > r.level)
    assert.ok(terrain(r.near - 2, d) < r.level)
    assert.ok(terrain(r.far - 1, d) - 0.15 > r.level)
  }
  for (let i = 0; i < 2; i++)
    for (let t = 0; t <= 145; t += 0.25) {
      const pose = boatPath(origin, i, t)
      for (const end of [-3.65, 0, 3.65]) {
        const x = pose.x + end * Math.sin(pose.angle)
        const d = pose.d - end * Math.cos(pose.angle)
        const r = channel(d)!
        assert.ok(x < r.near - 1 && x > r.far + 1 && terrain(x, d) < r.level)
        assert.ok(Math.abs(pose.y - r.level) < 0.06)
      }
    }
}
console.log('River banks and twelve ambient boat paths passed')

for (const d of [9, 1466, 2506, 3344, 5256, 6356].map(routeMark)) {
  const t = fresh()
  const parked = [t.x, t.d, t.fuel, t.money]
  t.mode = 'walk'
  t.pd = d
  assert.equal(board(t), false)
  const dock = mooring(t)
  t.px = dock.shore
  assert.ok(board(t))
  assert.ok(navigable(t.px, t.pd))
  for (let i = 0; i < 150; i++) step(t, 1, 0, false)
  assert.ok(t.px < dock.x - 5)
  assert.ok(!land(t))
  const saved = restore(JSON.stringify(t))
  assert.deepEqual(saved, t)
  for (let i = 0; i < 360; i++) step(saved, -1, 0, false)
  assert.ok(land(saved))
  assert.ok(canBoard(saved))
  assert.deepEqual([saved.x, saved.d, saved.fuel, saved.money], parked)
  assert.ok(board(saved))
  for (let i = 0; i < 72; i++) step(saved, 0, -1, true)
  assert.ok(Math.abs(saved.pa + Math.PI) < 0.03)
  for (let i = 0; i < 70; i++) step(saved, 1, 0, false)
  assert.ok(saved.pd < d - 1)
  assert.ok(!land(saved))
  for (let i = 0; i < 70; i++) step(saved, 0, 0, true)
  assert.ok(land(saved))
  assert.equal(mooring(restore(JSON.stringify(saved))).d, saved.pd)
}
assert.ok(!navigable(-27.7, 22))
assert.equal(
  restore(JSON.stringify({ ...fresh(), surmaDock: undefined })).surmaDock,
  9,
)
console.log(
  'Board, steer, stop, save, return and re-board passed on all six waterways',
)

import {
  advanceClock,
  daylight,
  rainAt,
  routeEnd,
  routeStart,
  excursions,
  turnAround,
} from './src/trip.ts'
const clockTrip = fresh(true)
clockTrip.time = 1439
clockTrip.d = routeMark(1795)
clockTrip.x = road(routeMark(1795))
clockTrip.a = 0.087
for (let i = 0; i < 150; i++) step(clockTrip, 1, 0, false)
assert.equal(clockTrip.day, 2)
assert.ok(clockTrip.time < 1e-6 && clockTrip.d > routeMark(1800) && clockTrip.v > 0)
assert.equal(daylight(clockTrip.time), 0)
assert.equal(daylight(720), 1)
for (const mode of ['walk', 'sit', 'drive']) {
  const c = fresh(true)
  c.mode = mode
  for (let i = 0; i < 108000; i++) step(c, 0, 0, true)
  assert.ok(Math.abs(c.time - 1190) < 1e-6)
  advanceClock(c, 1800)
  assert.equal(c.day, 2)
  assert.ok(Math.abs(c.time - 470) < 1e-6)
}
const back = fresh()
back.d = routeStart
back.x = road(back.d)
back.a = Math.PI
step(back, 1, 0, false)
assert.equal(back.d, routeStart)
assert.ok(turnAround(back))
step(back, 1, 0, false)
assert.ok(back.d > routeStart && back.d < 0)
back.time = 1439.9
assert.deepEqual(restore(JSON.stringify(back)), back)
back.time = 1440
assert.throws(() => restore(JSON.stringify(back)))
const weather = fresh(true)
assert.ok(!rainAt(weather))
weather.time = 540 + ((weather.seed + 37) % 105)
assert.ok(rainAt(weather))
console.log('Both route ends, midnight, 30/60 minutes and weather passed')

// Resume a pre-extension save, drive the whole new road and return without a warp.
const tour = restore(
  JSON.stringify({
    ...fresh(),
    d: routeMark(1795),
    x: road(routeMark(1795)),
    a: 0.087,
    fuel: 30,
    lalaDock: undefined,
    haorDock: undefined,
  }),
)
for (const direction of [1, -1]) {
  const seen = new Set<string>()
  for (let frame = 0; frame < 80000; frame++) {
    const was = tour.d
    const aim = Math.atan2(road(was + direction * 9) - tour.x, 9 * direction)
    const delta = aim - tour.a
    step(
      tour,
      tour.v < 16 ? 1 : 0,
      Math.max(
        -1,
        Math.min(1, Math.atan2(Math.sin(delta), Math.cos(delta)) * 2),
      ),
      false,
    )
    assert.ok(
      Math.abs(tour.d - was) < 0.5 && Math.abs(road(tour.d) - tour.x) < 3,
    )
    for (const e of excursions)
      if (Math.abs(tour.d - e.d) < 1 && !seen.has(e.flag)) {
        assert.ok(tour.fuel > 0)
        assert.deepEqual(restore(JSON.stringify(tour)), tour)
        if (tour.fuel < 55) {
          assert.ok(pay(tour, 220))
          tour.fuel = 100
        }
        seen.add(e.flag)
      }
    if (direction > 0 ? tour.d > routeEnd - 1 && tour.v === 0 : tour.d <= routeMark(1770))
      break
  }
  assert.equal(seen.size, excursions.length)
  if (direction > 0) assert.ok(turnAround(tour))
  else assert.ok(tour.d <= routeMark(1770))
  console.log('Sightseeing drive', tour.d, seen, tour.fuel)
}

import { swampTrees } from './src/trip.ts'
const forest = restore(
  JSON.stringify({
    ...fresh(),
    mode: 'walk',
    pd: routeMark(3344),
    ratargulDock: undefined,
    dhalaiDock: undefined,
  }),
)
assert.equal(forest.dhalaiDock, routeMark(2506))
forest.px = mooring(forest).shore
assert.ok(board(forest))
const row = (ticks: number, pedal: number, turn = 0) => {
  for (let j = 0; j < ticks; j++) {
    step(forest, pedal, turn, !pedal)
    assert.ok(navigable(forest.px, forest.pd))
  }
}
// Cross the first pair of trunks, turn north in the gap, then row back east.
row(202, 1)
row(60, 0)
row(72, 0, 1)
row(188, 1)
row(60, 0)
assert.ok(forest.pd > routeMark(3356))
row(72, 0, 1)
row(210, 1)
row(65, 0)
assert.ok(land(forest))
assert.equal(forest.ratargulDock, forest.pd)
assert.equal(forest.dhalaiDock, routeMark(2506))
assert.ok(board(forest))
for (const tree of swampTrees) assert.ok(!navigable(tree.x, tree.d))
// A head-on collision can be backed out of without a reset.
const trunk = swampTrees[4]
forest.pd = trunk.d
forest.px = trunk.x + 6
forest.pa = -Math.PI / 2
row(130, 1)
assert.ok(forest.px - trunk.x >= 4.7 && forest.px - trunk.x < 4.9)
row(90, -1)
assert.ok(forest.px - trunk.x > 6)
console.log(
  'Ratargul turning, alternate landing and reversing from a trunk passed',
)
assert.ok(swampTrees.length >= 150)
const grown = swampTrees[31]
const migrated = restore(
  JSON.stringify({ ...forest, px: grown.x, pd: grown.d }),
)
assert.equal(migrated.mode, 'boat')
assert.ok(navigable(migrated.px, migrated.pd))
for (let i = 0; i < 2; i++)
  for (let sec = 0; sec < 160; sec += 0.5) {
    const b = boatPath(routeMark(3350), i, sec)
    assert.ok(
      swampTrees.every((tree) => Math.hypot(b.x - tree.x, b.d - tree.d) > 4),
    )
  }
import {
  jobs,
  accept,
  offers,
  work,
  treeDown,
  island,
  shortcuts,
  villagers,
} from './src/trip.ts'
for (const [index, j] of jobs.entries()) {
  const trip = fresh()
  trip.day = (index % 2) + 1
  assert.equal(new Set(offers(trip)).size, 3)
  assert.ok(accept(trip, index))
  assert.ok(!accept(trip, index))
  const path = index === 3 ? base : road
  trip.x = path(j.from)
  trip.d = j.from
  work(trip)
  assert.equal(trip.stage, 1)
  const saved = restore(JSON.stringify(trip))
  if (index === 5) {
    saved.x = base(routeMark(2050))
    saved.d = routeMark(2050)
    step(saved, 1, 0, false)
    assert.ok(saved.flags.includes('survey'))
  }
  saved.x = path(j.to)
  saved.d = j.to
  saved.low = true
  const before = saved.money
  work(saved)
  work(saved)
  assert.equal(saved.money, before + j.reward)
  assert.equal(saved.job, -1)
  assert.ok(!accept(saved, index))
}
assert.equal(shortcuts.length, 4)
assert.ok(!navigable(island.x, island.d))
const trouble = fresh()
Object.assign(trouble, { day: 2, seed: 0, x: base(routeMark(770)), d: routeMark(770) })
assert.ok(treeDown(trouble))
trouble.flags.push('clear2')
assert.ok(!treeDown(trouble))
assert.ok(villagers(trouble, routeMark(1120)).length > 0)
trouble.time = 5
assert.equal(villagers(trouble, routeMark(1120)).length, 0)
const speeds = new Set()
for (let id = 0; id < 8; id++) {
  const t = fresh()
  for (let j = 0; j < 100; j++) step(t, 1, 0, false, 1 / 60, id)
  speeds.add(t.v)
}
assert.equal(speeds.size, 8)
console.log(
  'All six jobs, payment, eight driving profiles, wildlife route and day routines passed',
)
import { wildlife } from './src/trip.ts'
for (const [target, d, range] of [
  [wildlife, routeMark(3344), 8],
  [island, routeMark(2506), 13],
] as const) {
  const t = { ...fresh(true), mode: 'walk', pd: d }
  t.px = mooring(t).shore
  assert.ok(board(t))
  const gap = () => Math.hypot(target.x - t.px, target.d - t.pd)
  for (let j = 0; j < 1000 && gap() > range - 1; j++) {
    const delta = Math.atan2(target.x - t.px, target.d - t.pd) - t.pa
    step(t, 1, Math.max(-1, Math.min(1, delta * 3)), false)
  }
  assert.ok(gap() < range)
}
for (let i = 0; i < 200; i++) {
  trouble.time = 640
  trouble.riverClock = i
  const shoppers = villagers(trouble, routeMark(1120))
  shoppers
    .slice(1)
    .forEach((p, j) => assert.ok(Math.abs(p.d - shoppers[j].d) > 0.9))
}

import { bankSignal } from './src/v8.ts'
{
  const e = new Engine(1)
  assert.equal(e.rpm, 700)
  let shifts = 0
  for (let i = 0; i < 300; i++) {
    const gear = e.gear,
      prev = e.rpm
    const state = e.update(i * 0.08, 1, false, false, true, 1 / 60)
    if (gear !== e.gear) {
      shifts++
      assert.ok(state.load < 0.6 && state.rpm < prev)
    }
  }
  assert.equal(shifts, 3)
  for (let i = 240; i >= -60; i--) {
    const prev = e.rpm
    e.update(Math.max(0, i / 10), 0, true, false, true, 1 / 60)
    assert.ok(e.rpm <= prev)
  }
  assert.ok(Math.abs(e.rpm - 700) < 0.01)
  const a = bankSignal(0),
    b = bankSignal(1)
  assert.equal(a.length, 192000)
  assert.ok(a.every((x) => Math.abs(x) <= 1))
  assert.ok(Math.abs(a[0] - a.at(-1)!) < 0.1)
  assert.ok(a.some((x, i) => Math.abs(x - b[i]) > 0.3))
  console.log('G 63 idle, throttle cuts, braking and stereo exhaust passed')
}

import { motors } from './src/powertrain.ts'
import { garage } from './src/garage.ts'
assert.equal(motors.length, garage.length)
const responses = new Set<string>()
for (const [id, tune] of motors.entries()) {
  const e = new Engine(id)
  assert.equal(e.rpm, tune.idle)
  const rpm = []
  for (let i = 0; i < 300; i++) {
    const previous = e.gear
    const state = e.update(i * 0.08, 1, false, false, true, 1 / 60)
    assert.ok(state.rpm >= tune.idle && Number.isFinite(state.rpm))
    if (e.gear !== previous) assert.ok(state.load < 0.6)
    rpm.push(Math.round(state.rpm))
  }
  assert.ok(e.gear >= 2)
  responses.add(rpm.join())
  for (let i = 240; i >= -70; i--) {
    const prev = e.rpm
    e.update(Math.max(0, i * 0.1), 0, true, false, true, 1 / 60)
    assert.ok(e.rpm <= prev)
  }
  assert.ok(Math.abs(e.rpm - tune.idle) < 1)
  assert.equal(e.display(-1, false), 'R')
}
assert.equal(responses.size, garage.length)
console.log('Distinct RPM curves, shifts and braking across the fleet passed')

import {
  spurs,
  climbAt,
  climbs,
  obstacleHeight,
  trailHeight,
  trailX,
  depthAt,
  findAnchor,
  cycleRange,
  contact,
  rutKey,
  wading,
} from './src/trip.ts'
for (const { d, name, start, end } of spurs) {
  for (const wet of [false, true]) {
    const t = Object.assign(fresh(true), {
      d: start,
      x: road(start),
      time: wet ? 555 : 475,
      seed: 80,
      low: true,
      locked: true,
      psi: 24,
      a: Math.atan(trailX(start + 1) - trailX(start)),
    })
    let max = 0,
      pulls = 0,
      deep = 0
    for (let i = 0; i < 100000 && t.d < end; i++) {
      t.time = wet ? 555 : 475
      const climb = climbAt(t.x, t.d)
      if (
        climb?.loose &&
        Math.abs(climb.at - t.d) < 6 &&
        t.v < 0.1 &&
        t.winch < 0
      ) {
        t.winch = findAnchor(t)
        assert.ok(t.winch >= 0)
        pulls++
      }
      const heading = Math.atan2(trailX(t.d + 3) - t.x, 3)
      step(
        t,
        t.winch >= 0 ? 0 : t.v < 4.9 ? 1 : 0,
        Math.max(-1, Math.min(1, (heading - t.a) * 3.8)),
        false,
        1 / 60,
        1,
      )
      max = Math.max(max, Math.abs(t.x - trailX(t.d)))
      deep = Math.max(deep, depthAt(t.x, t.d, wet))
    }
    assert.equal(
      pulls,
      climbs.some((c) => c.at > start && c.at < end && c.loose) ? 1 : 0,
    )
    assert.ok(t.d >= end && max < 1.65, name + ' ' + t.d + ' offset ' + max)
    assert.ok(t.wear > 0)
    if (d === routeMark(6286)) assert.equal(deep > 0, wet)
    if (d === routeMark(3286)) {
      assert.ok(t.ruts.length > 0 && t.ruts.length <= 500)
      const saved = restore(JSON.stringify(t))
      assert.deepEqual(t.ruts, saved.ruts)
      const key = saved.ruts[44],
        z = Math.floor(key / 64) / 2,
        x = trailX(z) + ((key % 64) - 48) / 4
      assert.equal(rutKey(x, z), key)
      assert.ok(contact(x, z, saved.ruts) < contact(x, z, []))
    }
  }
}
for (const { start } of spurs) {
  const z = start + 68
  assert.ok(
    obstacleHeight(-0.91, z + 6) > 0.29 &&
      obstacleHeight(-0.75, z + 19) < -0.27,
  )
  const left = contact(trailX(z + 6) - 0.84, z + 6, []),
    right = contact(trailX(z + 6) + 0.84, z + 6, [])
  assert.ok(left - right > 0.19)
}
for (const c of climbs.filter((c) => c.loose)) {
  const d = c.at
  assert.ok((trailHeight(d + 1) - trailHeight(d - 1)) * 0.5 > 0.52)
  const t = Object.assign(fresh(true), {
    x: trailX(d),
    d,
    low: true,
    locked: true,
    psi: 24,
    seed: 80,
    time: 555,
    a: Math.atan(trailX(d + 1) - trailX(d)),
  })
  for (let k = 0; k < 180; k++) step(t, 1, 0, false, 1 / 60, 1)
  assert.ok(Math.abs(t.d - d) < 0.1 && t.slip > 0)
  t.winch = findAnchor(t)
  step(t, 0, 0, true, 1 / 60, 1)
  assert.equal(t.winch, -1)
}
for (const d of [routeMark(1406), routeMark(6286)]) {
  const t = Object.assign(fresh(true), { x: trailX(d), d, time: 555, seed: 80 })
  assert.ok(depthAt(t.x, t.d, true) > wading[3])
  t.winch = findAnchor(t)
  assert.ok(t.winch >= 0)
  step(t, 0, 0, true, 1 / 60, 3)
  assert.equal(t.winch, -1)
  t.winch = findAnchor(t)
  for (let i = 0; i < 900 && t.winch >= 0; i++) step(t, 0, 0, false, 1 / 60, 3)
  assert.equal(t.winch, -1)
  assert.ok(depthAt(t.x, t.d, true) < wading[3])
  step(t, 1, 0, false, 1 / 60, 3)
  assert.ok(t.v > 0)
}
{
  const t = Object.assign(fresh(), { x: base(routeMark(700)), d: routeMark(700) })
  cycleRange(t)
  assert.ok(t.low)
  cycleRange(t)
  assert.ok(t.crawl)
  for (let i = 0; i < 180; i++) step(t, 1, 0, false, 1 / 60, 2)
  assert.ok(t.v > 0 && t.v <= 2.21)
  cycleRange(t)
  assert.ok(!t.low && !t.crawl)
  const legacy: any = fresh()
  for (const k of ['crawl', 'locked', 'ruts', 'psi', 'wear', 'slip', 'winch'])
    delete legacy[k]
  assert.equal(restore(JSON.stringify(legacy)).psi, 32)
  assert.throws(() => restore(JSON.stringify({ ...legacy, ruts: [null] })))
}
console.log(
  'Six dry and wet trail drives, rut persistence, winching, Crawl and old saves passed',
)

import * as THREE from 'three'
import { createForest } from './src/forest.ts'
{
  const scene = new THREE.Scene()
  const forest = createForest(scene, new THREE.Texture())
  const eye = new THREE.PerspectiveCamera(65, 1, 0.1, 500)
  const sun = new THREE.DirectionalLight()
  const target = new THREE.Vector4(0, 2, -16, 0)
  const batches = scene.children as THREE.InstancedMesh[]
  function trees() {
    forest.update(eye, 0, 260, target, sun)
    return batches.filter((m) => m.visible)
  }
  eye.position.set(0, 2, 0)
  forest.add(0, 0, 0, 9, 9, 13, 0, 1)
  forest.add(2, 0, 0, -60, 11, 15, 1, 1)
  assert.equal(trees().length, 1)
  const nearTree = trees()[0]
  target.w = 1
  assert.equal(trees().length, 0, 'hide the obstructing tree as a unit')
  target.w = 0
  eye.rotation.y = Math.PI
  assert.ok(trees().some((m) => m !== nearTree), 'rear-facing view')
  eye.rotation.y = 0
  eye.position.z = 160
  const distant = trees()
  assert.equal(distant.length, 2)
  assert.ok(distant[0].geometry.index!.count < nearTree.geometry.index!.count)
  for (const m of batches) {
    m.geometry.computeBoundingBox()
    const size = m.geometry.boundingBox!.getSize(new THREE.Vector3())
    assert.ok(Math.min(size.x, size.z) > 0.45, '3D crown at every detail level')
  }
  console.log('3D crown depth, camera clearance, rear view and forest LOD passed')
}

import { clearTrunks, hitsTrunk, registerTrunk } from './src/trip.ts'
{
  clearTrunks()
  registerTrunk(-0.1, 7.95, 0.4)
  assert.ok(hitsTrunk(0.1, 8.03, 0.23))
  assert.ok(hitsTrunk(1, 8, 1.15))
  assert.ok(!hitsTrunk(1, 8, 0.23))
  assert.ok(!hitsTrunk(0.1, 8, 0.23, -0.1, 7.95), 'escape old overlapping save')
  clearTrunks()
  const scene = new THREE.Scene()
  const forest = createForest(scene, new THREE.Texture(), registerTrunk)
  forest.add(0, 0, 0, 18, 9, 13, 0, 1)
  const eye = new THREE.PerspectiveCamera(65, 1, 0.1, 500)
  forest.update(eye, 0, 260, new THREE.Vector4(0, 0, 0, 0), new THREE.DirectionalLight())
  const masks = scene.children.filter(m => m.visible).map(m =>
    (m as THREE.InstancedMesh).geometry.getAttribute('fade').getX(0))
  assert.deepEqual(masks, [0.5, -0.5])
  assert.ok(hitsTrunk(0, 18, 0.2))
  clearTrunks()
  console.log('Walking, driving, save escape and complementary forest transitions passed')
}

import { terrainView } from './src/terrainView.ts'
{
  const g = new THREE.PlaneGeometry(32, 10, 32, 10)
  const original = g.index!.array.slice()
  const select = terrainView(g, 32)
  const frustumAt = (x: number) => {
    const eye = new THREE.OrthographicCamera(-4, 4, 6, -6, 0.1, 20)
    eye.position.set(x, 0, 10)
    eye.updateMatrixWorld()
    return new THREE.Frustum().setFromProjectionMatrix(
      new THREE.Matrix4().multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse),
    )
  }
  const left = frustumAt(-8), right = frustumAt(8)
  select(left, null, 0, 10)
  assert.equal(g.drawRange.count, original.length / 2)
  const version = g.index!.version
  select(left, null, 0, 10)
  assert.equal(g.index!.version, version)
  select(left, right, 0, 10)
  assert.deepEqual(g.index!.array.slice().sort(), original.sort())
  select(right, null, 1, 4)
  assert.equal(g.drawRange.count, 3 * 16 * 6)
  console.log('Terrain culling, cached indices, reflection coverage and range passed')
}

// The extended road preserves all stop identities and an old save's
// assignments, money, photos, GPS, and independent mode.
{
  const { km, routeEnd, road, restore, fresh } = await import('./src/trip.ts')
  const { chapters, boundary, zoneAt } = await import('./src/assignments.ts')
  assert.equal(routeEnd,13000)
  assert.equal(km.length,13)
  for(let i=1;i<km.length;i++) assert.ok(km[i]-km[i-1]>=720)
  for(const [i,subjects] of chapters.entries()){
    const ds=subjects.map(s=>s.d).sort((a,b)=>a-b)
    assert.ok(ds[2]-ds[0]>=140,'Photo route not spread: '+i)
    assert.ok(subjects.every(s=>zoneAt(s.d)===i))
  }
  const old={...fresh(),version:2,d:660,x:road(routeMark(660)),mode:'drive',gps:1120,
    camp:1770,piyainDock:1466,dhalaiDock:2506,ratargulDock:3344,lalaDock:5256,haorDock:6356,
    flags:['lookout570','visit2'],money:987,fuel:65,distance:660,
    roll:[{id:'legacy-proof-1',zone:0,task:0,day:1,time:480,d:38,x:-13,hash:'legacy-hash',
      lite:false,settings:{lens:'Standard',zoom:1,auto:true,focus:8,aperture:5.6,speed:250,iso:200,ev:0,balance:5400,filter:'Natural',heading:0,tilt:0}}]}
  const migrated=restore(JSON.stringify(old))
  assert.equal(migrated.d,1560)
  assert.equal(migrated.gps,2470)
  assert.equal(migrated.camp,4020)
  assert.equal(migrated.money,987)
  assert.equal(migrated.fuel,65)
  assert.equal(migrated.distance,660)
  assert.equal(migrated.roll[0].id,old.roll[0].id)
  assert.equal(migrated.roll[0].task,0)
  assert.ok(migrated.flags.includes('lookout'+routeMark(570)))
  assert.equal(migrated.ratargulDock,routeMark(3344))
  assert.deepEqual(restore(JSON.stringify(migrated)),migrated)
  const free=restore(JSON.stringify({...old,free:true,roll:[],d:7500,x:road(routeMark(7500))}))
  assert.equal(free.free,true)
  assert.equal(free.d,12900)
  assert.equal(boundary(free),Infinity)
  console.log('Expanded 13 km route, distributed photo stops and non-destructive legacy save migration passed')
}
