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
  const x = bank.near - 9 - index * 10 - 2.4 * Math.cos(a)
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
export const fresh = (free = false) => ({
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
  const data = JSON.parse(raw)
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
    t.time > 1439 ||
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
    !Number.isSafeInteger(t.money) ||
    t.money < 0 ||
    Math.abs(t.x - road(t.d)) > 140 ||
    t.d < -20 ||
    t.d > 1800 ||
    !['drive', 'walk', 'sit'].includes(t.mode) ||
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
export const rainAt = (t: Trip) =>
  (t.mode === 'drive' ? t.d : t.pd) > 510 &&
  (t.mode === 'drive' ? t.d : t.pd) < 1040 &&
  (t.day === 1 || (t.seed + t.day) % 3 !== 0)
export const obstacles: number[][] = []
export function clear(x: number, d: number, r: number) {
  return (
    d >= -18 &&
    d <= 1795 &&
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
  t.time = Math.min(1439, t.time + h * 1.65)
  t.phone = clamp(
    t.phone + h * (t.charging && drive ? 1 : free ? 0 : -0.043),
    0,
    100,
  )
  if (!free) {
    t.food = Math.max(0, t.food - h * 0.084)
    t.water = Math.max(0, t.water - h * 0.11)
  }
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
  if (!clear(x, d, 2.05)) {
    if (!free && Math.abs(t.v) > 6) t.condition = Math.max(0, t.condition - 4)
    t.v = 0
    return
  }
  t.x = x
  t.d = d
  t.distance += Math.abs(ds)
  t.time = Math.min(1439, t.time + Math.abs(ds) * 0.18)
  if (!free)
    t.fuel = Math.max(
      0,
      t.fuel - Math.abs(ds) * (mud ? 0.069 : t.low ? 0.044 : 0.026),
    )
}
