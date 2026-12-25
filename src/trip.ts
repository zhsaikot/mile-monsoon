export const clamp = (v: number, a: number, b: number) =>
  Math.min(b, Math.max(a, v))
export const stops = [
  'Surma Ghat',
  'Malnicherra Tea',
  'Jaintapur Ridge',
  'Jaintapur Bazar',
  'Jaflong',
  'Bichanakandi Camp',
]
export const km = [0, 390, 660, 1120, 1470, 1770]
export const fork = (d: number) => d > 510 && d < 1020
export const base = (d: number) =>
  14 * Math.sin(d / 76) ** 2 - 22 * Math.sin(d / 125) ** 2
export const road = (d: number) =>
  base(d) + (fork(d) ? 107 * Math.sin((Math.PI * (d - 510)) / 510) ** 2 : 0)
export const height = (d: number) =>
  17 - 17 * Math.cos(d / 234) + 4 * Math.sin(d / 73) ** 2
// Both banks follow the valley, then bend away from the road upstream.
export const reaches = [0, 1470]
export function channel(d: number) {
  const origin = d < 700 ? 0 : 1470,
    offset = Math.abs(d - origin)
  if (offset >= 122) return
  const bend = Math.max(0, offset - 48)
  const near =
    road(d) -
    17.8 -
    1.35 * Math.sin(d * 0.13) -
    0.65 * Math.sin(d * 0.33) -
    0.014 * bend * bend
  const far = near - 39 - 3 * Math.sin(d * 0.092)
  const level = origin === 0 ? -0.98 : 0.55
  return { near, far, level, offset }
}
export function terrain(x: number, d: number) {
  const lateral = road(d) - x
  const normal =
    height(d) +
    Math.min(
      20,
      Math.max(0, Math.min(Math.abs(lateral), Math.abs(x - base(d))) - 17) *
        0.55,
    ) *
      (1 + 0.45 * Math.sin(d * 0.046 + x * 0.057))
  const r = channel(d)
  if (!r || lateral <= 11.25) return normal
  // A sloping beach meets a submerged bed, then rises into the far hills.
  const { near, far, level, offset } = r
  let y: number
  if (x > near)
    y =
      height(d) +
      (level + 0.15 - height(d)) *
        ((lateral - 11.25) / (road(d) - near - 11.25))
  else if (x >= far)
    y = level + 0.15 - Math.min(2.6, (near - x) * 0.68, (x - far) * 0.62)
  else {
    const f = clamp((far - x) / 32, 0, 1)
    y = level + 0.15 + (normal - level - 0.15) * f * (1.45 - 0.45 * f)
  }
  // Let raised ground cover both ends of the water mesh.
  const shoreBlend = clamp((x - near - 7) / 16, 0, 1)
  return (
    y + (normal - y) * Math.max(shoreBlend, clamp((offset - 102) / 10, 0, 1))
  )
}
export function boatPath(origin: number, index: number, seconds: number) {
  const a = seconds * (0.047 + index * 0.006) + index * 2.1
  const d = origin + Math.sin(a) * 15
  const bank = channel(d)!
  const x = bank.near - 16 - index * 9 - 2.4 * Math.cos(a)
  const dx = (channel(d + 0.1)!.near - channel(d - 0.1)!.near) * 5
  return {
    x,
    d,
    y: bank.level + 0.025 + 0.031 * Math.sin(seconds * 1.7 + index),
    angle: Math.atan2(
      dx * 15 * Math.cos(a) + 2.4 * Math.sin(a),
      -15 * Math.cos(a),
    ),
  }
}
export const surface = (x: number, d: number, rain: boolean) =>
  Math.abs(x - road(d)) < 4.6
    ? rain
      ? 'Wet road'
      : 'Asphalt'
    : fork(d) && Math.abs(x - base(d)) < 4
      ? rain && d > 660 && d < 895
        ? 'Mud'
        : 'Gravel'
      : 'Grass'
const riverDefaults = {
  surmaDock: 9,
  piyainDock: 1466,
  boatSpeed: 0,
  riverClock: 0,
  stroke: 0,
}
export const fresh = (free = false) => ({
  ...riverDefaults,
  version: 2,
  free,
  seed: Math.floor(Math.random() * 10000),
  x: 0,
  d: 0,
  a: 0,
  v: 0,
  steer: 0,
  px: 0,
  pd: 0,
  pa: 0,
  mode: 'drive',
  low: false,
  lights: false,
  day: 1,
  time: 470,
  money: 2500,
  fuel: 81,
  condition: 100,
  food: 91,
  water: 86,
  phone: 76,
  charging: false,
  bag: ['Water', 'Snack'],
  flags: [] as string[],
  notes: [] as string[],
  distance: 0,
  parcel: 'open',
  tent: false,
})
export type Trip = ReturnType<typeof fresh>
export function restore(raw: string) {
  const data = { ...riverDefaults, ...JSON.parse(raw) }
  if (![1, 2].includes(data?.version)) throw Error()
  if (data.version === 2 && Object.keys(fresh()).some((k) => !(k in data)))
    throw Error()
  const t = { ...fresh(), ...data, version: 2 }
  if (
    !['open', 'active', 'declined', 'delivered'].includes(t.parcel) ||
    t.bag.some(
      (i: string) =>
        ![
          'Snack',
          'Water',
          'Tea',
          'Coffee',
          'Meal',
          'Parcel',
          'Fresh leaves',
          'Seven-layer tea',
          'Satkora curry',
        ].includes(i),
    ) ||
    t.day < 1 ||
    t.time < 0 ||
    t.time >= 1440 ||
    Math.abs(t.v) > 25 ||
    t.pd < -20 ||
    t.pd > 1800 ||
    Math.abs(t.px) > 160
  )
    throw Error()
  for (const [k, v] of Object.entries(fresh())) {
    const a = t[k]
    if (
      (typeof v === 'number' && !Number.isFinite(a)) ||
      typeof v !== typeof a ||
      (Array.isArray(v) &&
        (!Array.isArray(a) || a.some((s: any) => typeof s !== 'string')))
    )
      throw Error()
  }
  if (
    !Number.isSafeInteger(t.day) ||
    !Number.isSafeInteger(t.money) ||
    t.money < 0 ||
    Math.abs(t.x - road(t.d)) > 140 ||
    t.d < -20 ||
    t.d > 1800 ||
    !['drive', 'walk', 'sit', 'boat'].includes(t.mode) ||
    !landingZone(t.surmaDock, 0) ||
    !landingZone(t.piyainDock, 1470) ||
    Math.abs(t.boatSpeed) > 6 ||
    (t.mode === 'boat' && !navigable(t.px, t.pd)) ||
    t.bag.length > 8 ||
    ['food', 'water', 'phone', 'fuel', 'condition'].some(
      (k) => t[k] < 0 || t[k] > 100,
    )
  )
    throw Error()
  // A pre-river save may put the walker in the new channel.
  const bank = channel(t.pd)
  if (t.mode === 'walk' && bank && t.px < bank.near + 1) t.px = road(t.pd) - 6
  return t as Trip
}
export function pay(t: Trip, cost: number, item?: string) {
  if (
    t.money < cost ||
    !Number.isSafeInteger(cost) ||
    cost < 0 ||
    (item && t.bag.length >= 8)
  )
    return false
  t.money -= cost
  if (item) t.bag.push(item)
  return true
}
export function deliver(t: Trip) {
  if (t.parcel !== 'active' || !t.bag.includes('Parcel')) return false
  t.bag.splice(t.bag.indexOf('Parcel'), 1)
  t.money += 350
  t.parcel = 'delivered'
  return true
}
// One real hour per full day, independent of speed and transport.
export function advanceClock(t: Trip, seconds: number) {
  const total = t.time + seconds * 0.4
  const days = Math.floor((total + 1e-8) / 1440)
  t.time = Math.max(0, total - days * 1440)
  t.day += days
}
export function daylight(time: number) {
  const phase = clamp(Math.min(time - 300, 1155 - time) / 90, 0, 1)
  return phase * phase * (3 - 2 * phase)
}
export function rainAt(t: Trip) {
  const d = t.mode === 'drive' ? t.d : t.pd
  if (d > 510 && d < 1040 && (t.day === 1 || (t.seed + t.day) % 3 !== 0))
    return true
  // Two showers per day, varying with the trip seed and day.
  const shift = (t.seed + 37 * t.day) % 105
  return (
    (t.time >= 535 + shift && t.time < 595 + shift) ||
    (t.time >= 944 + shift && t.time < 1034 + shift)
  )
}
export const routeStart = -18,
  routeEnd = 1795
export const obstacles: number[][] = []
export function clear(x: number, d: number, r: number) {
  return (
    d >= routeStart &&
    d <= routeEnd &&
    Math.min(Math.abs(x - road(d)), Math.abs(x - base(d))) <= 15 &&
    !(channel(d) && x < road(d) - 11.25 - (r < 1 ? 2 : 0)) &&
    !obstacles.some(
      ([cx, cd, w, l]) => Math.abs(x - cx) < w + r && Math.abs(d - cd) < l + r,
    )
  )
}
export function recover(t: Trip) {
  if (!t.free && t.fuel > 0) t.money -= Math.min(50, t.money)
  t.fuel = Math.max(t.fuel, 20)
  t.mode = 'drive'
  t.v = t.steer = 0
  const path =
    Math.abs(t.x - road(t.d)) < Math.abs(t.x - base(t.d)) ? road : base
  t.x = path(t.d)
  t.a = Math.atan(path(t.d + 1) - t.x)
}
export function step(
  t: Trip,
  throttle: number,
  turn: number,
  brake: boolean,
  h = 1 / 60,
) {
  const free = t.free,
    drive = t.mode === 'drive',
    rain = rainAt(t)
  advanceClock(t, h)
  t.phone = clamp(
    t.phone + h * (t.charging && drive ? 1 : free ? 0 : -0.043),
    0,
    100,
  )
  if (!free) {
    t.food = Math.max(0, t.food - h * 0.084)
    t.water = Math.max(0, t.water - h * 0.11)
  }
  const nextClock = t.riverClock + h
  if (t.mode !== 'boat' || trafficClear(t.px, t.pd, nextClock))
    t.riverClock = nextClock
  if (t.mode === 'boat') sail(t, throttle, turn, brake, h)
  if (!drive) return
  const s = surface(t.x, t.d, rain),
    mud = s === 'Mud',
    rough = s === 'Grass' || mud
  const grip = mud ? 0.48 : s === 'Wet road' ? 0.81 : s === 'Asphalt' ? 1 : 0.72
  const limit =
    Math.min(t.low ? 9 : rough ? 13 : 24, mud ? (t.low ? 9 : 5) : 26) *
    (0.65 + t.condition * 0.0035)
  const driveForce =
    throttle * t.v < 0 ? 10 : !t.fuel ? 0 : (t.low ? 8 : 5) * grip
  const grade = (height(t.d + 1) - height(t.d - 1)) * 0.5 * Math.cos(t.a)
  t.v += h * (throttle * driveForce - grade * 8 - t.v * Math.abs(t.v) * 0.006)
  t.v =
    Math.sign(t.v) *
    Math.max(
      0,
      Math.abs(t.v) -
        h *
          (brake
            ? 17
            : !throttle && Math.abs(t.v) < 0.5
              ? 2
              : rough
                ? 1.4
                : 0.48),
    )
  t.v = clamp(t.v, -7, Math.max(limit, Math.abs(t.v) - h * 5))
  if (t.v > limit) t.v = Math.max(limit, t.v - h * 7)
  t.steer += (turn - t.steer) * h * 6
  t.a +=
    h * t.steer * grip * Math.sign(t.v) * Math.min(1.25, Math.abs(t.v) * 0.34)
  const ds = t.v * h,
    x = t.x + ds * Math.sin(t.a),
    d = t.d + ds * Math.cos(t.a)
  // Join the two ends of the route, carrying momentum into the next lap.
  // Recenter on asphalt so a shoulder exit cannot place us inside a building.
  if ((d > routeEnd && d > t.d) || (d < routeStart && d < t.d)) {
    t.d = d > routeEnd ? routeStart + 1 : routeEnd - 1
    t.x = road(t.d)
    t.a = Math.atan(road(t.d + 1) - t.x) + (Math.cos(t.a) < 0 ? Math.PI : 0)
    t.steer = 0
  } else if (!clear(x, d, 2.05)) {
    if (!free && Math.abs(t.v) > 6) t.condition = Math.max(0, t.condition - 4)
    t.v = 0
    return
  } else {
    t.x = x
    t.d = d
  }
  t.distance += Math.abs(ds)

  if (!free)
    t.fuel = Math.max(
      0,
      t.fuel - Math.abs(ds) * (mud ? 0.069 : t.low ? 0.044 : 0.026),
    )
}

// Boat coordinates share the walking pose. The parked 4x4 keeps its own pose.
export const riverOrigin = (d: number) => (d < 700 ? 0 : 1470)
function landingZone(d: number, origin: number) {
  return (
    Math.abs(d - origin) <= 64 &&
    d >= -16 &&
    (origin !== 0 || Math.abs(d - 22) > 8)
  )
}
// Allow a full pivot at the bank, including the ends of the 7.3 m hull.
function limits(d: number) {
  let left = -Infinity,
    right = Infinity
  for (let j = -4; j <= 4; j++) {
    const r = channel(d + j)!
    const margin = Math.sqrt(17 - j * j) + 0.35
    left = Math.max(left, r.far + margin)
    right = Math.min(right, r.near - margin)
  }
  return { left, right }
}
export function navigable(x: number, d: number) {
  if (d < -17 || Math.abs(d - riverOrigin(d)) > 76) return false
  const { left, right } = limits(d)
  if (x < left || x > right) return false
  // Under Keane Bridge only the open spans are navigable.
  return (
    Math.abs(d - 22) > 7.1 ||
    [-12.7, -27.7, -42.7].every((p) => Math.abs(p - x) > 4.65)
  )
}
function trafficClear(x: number, d: number, clock: number) {
  for (let i = 0; i < 2; i++) {
    const other = boatPath(riverOrigin(d), i, clock)
    const dx = x - other.x,
      dz = other.d - d
    const s = Math.sin(other.angle),
      c = Math.cos(other.angle)
    const along = clamp(dx * s + dz * c, -3.15, 3.15)
    if (Math.hypot(dx - along * s, dz - along * c) < 4.75) return false
  }
  return true
}
export function mooring(t: Trip, origin = riverOrigin(t.pd)) {
  const d = origin === 0 ? t.surmaDock : t.piyainDock
  return { d, x: limits(d).right, shore: channel(d)!.near + 2.1 }
}
export function craftPose(
  t: Trip,
  origin: number,
  index: number,
  seconds: number,
) {
  if (index !== 2) return boatPath(origin, index, t.riverClock)
  const afloat = t.mode === 'boat' && riverOrigin(t.pd) === origin
  const { x, d } = afloat ? { x: t.px, d: t.pd } : mooring(t, origin)
  return {
    x,
    d,
    angle: afloat ? Math.PI - t.pa : -Math.PI / 2,
    y: channel(d)!.level + 0.025 + 0.026 * Math.sin(1.7 * seconds + index),
  }
}
export function canBoard(t: Trip) {
  if (t.mode !== 'walk') return false
  const m = mooring(t)
  return Math.hypot(t.px - m.shore, t.pd - m.d) < 3.2
}
export function board(t: Trip) {
  if (!canBoard(t)) return false
  const m = mooring(t)
  t.px = m.x
  t.pd = m.d
  t.pa = -Math.PI / 2
  t.boatSpeed = 0
  t.mode = 'boat'
  return true
}
export function landingTarget(t: Trip) {
  const origin = riverOrigin(t.pd)
  let d = clamp(t.pd, Math.max(-16, origin - 64), origin + 64)
  if (!landingZone(d, origin)) d = d < 22 ? 13 : 31
  return { d, x: limits(d).right }
}
export function nearLanding(t: Trip) {
  if (t.mode !== 'boat' || !landingZone(t.pd, riverOrigin(t.pd))) return false
  return t.px >= limits(t.pd).right - 1.9
}
export function land(t: Trip) {
  if (!nearLanding(t) || Math.abs(t.boatSpeed) > 0.85) return false
  if (riverOrigin(t.pd) === 0) t.surmaDock = t.pd
  else t.piyainDock = t.pd
  t.mode = 'walk'
  t.boatSpeed = 0
  t.px = mooring(t).shore
  t.pa = Math.PI / 2
  return true
}
function sail(
  t: Trip,
  throttle: number,
  turn: number,
  brake: boolean,
  h: number,
) {
  t.pa += turn * h * 1.31
  const target = brake ? 0 : throttle * (throttle > 0 ? 5.4 : 3.1)
  t.boatSpeed +=
    (target - t.boatSpeed) *
    -Math.expm1(-h * (brake ? 6 : throttle ? 1.65 : 1.04))
  if (Math.abs(t.boatSpeed) < 0.02) t.boatSpeed = 0
  const dx = Math.sin(t.pa) * t.boatSpeed * h,
    dd = Math.cos(t.pa) * t.boatSpeed * h
  const can = (x: number, d: number) =>
    navigable(x, d) && trafficClear(x, d, t.riverClock)
  const { left, right } = limits(t.pd + dd)
  const x = clamp(t.px + dx, left, right)
  if (
    (x === t.px + dx || Math.abs(dd) > Math.abs(dx) * 0.25) &&
    can(x, t.pd + dd)
  ) {
    t.px = x
    t.pd += dd
  } else if (Math.abs(dd) > Math.abs(dx) * 0.25 && can(t.px, t.pd + dd))
    t.pd += dd
  else if (Math.abs(dx) > Math.abs(dd) * 0.25 && can(t.px + dx, t.pd))
    t.px += dx
  else t.boatSpeed = 0
  t.stroke += h * t.boatSpeed * 1.01
}
