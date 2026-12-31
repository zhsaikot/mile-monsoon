import { routeMark, legacyMark } from './route.ts'
import type { Frame } from './assignments'
export const clamp = (v: number, a: number, b: number) =>
  Math.min(b, Math.max(a, v))
// Compressed sightseeing itinerary. Distances are along the game map.
export const excursions = [
  {
    d: routeMark(2500),
    name: 'Bholaganj Sada Pathor',
    bn: 'ভোলাগঞ্জ সাদা পাথর',
    flag: 'stones',
    action: 'Sketch the white stones',
    story:
      'Pale boulders line the Dhalai at Bholaganj. Follow the shore north to the blue boat. Paddle between the white limestone bars and look across to the hills.',
    water: 0x169995,
  },
  {
    d: routeMark(3350),
    name: 'Ratargul Swamp Forest',
    bn: 'রাতারগুল জলাবন',
    flag: 'swamp',
    action: 'Log the flooded forest',
    story:
      'During the monsoon, water rises among the trunks of the freshwater swamp forest at Ratargul. The blue boat is south of the lookout. Paddle between the trees and turn in the clearings.',
    water: 0x274e37,
  },
  {
    d: routeMark(4300),
    name: 'Lakkatura Tea Estate',
    bn: 'লাক্কাতুরা চা বাগান',
    flag: 'estate',
    action: 'Draw the tea terraces',
    story:
      'Rows of low tea bushes follow the rolling slopes of Lakkatura. Walk around the tea pavilion to see the rows on both sides of the road.',
    water: 0,
  },
  {
    d: routeMark(5250),
    name: 'Lalakhal',
    bn: 'লালাখাল',
    flag: 'khal',
    action: 'Record the colours of the river',
    story:
      'The Sari River changes colour with the light and sediment. Watch the painted boats beside the blue water at Lalakhal.',
    water: 0x087d9e,
  },
  {
    d: routeMark(6350),
    name: 'Hakaluki Haor',
    bn: 'হাকালুকি হাওর',
    flag: 'haor',
    action: 'Add a birdwatching note',
    story:
      'Hakaluki Haor stretches across Sylhet and Moulvibazar. Look over the fishing nets for a flock of birds, then follow the forest road to Lawachara.',
    water: 0x366969,
  },
  {
    d: routeMark(7000),
    name: 'Sreemangal Tea Hills',
    bn: 'শ্রীমঙ্গল',
    flag: 'hills',
    action: 'Sketch the shade trees',
    story:
      'Pause beneath the shade trees above the tea rows. A footpath on the right leads to a quiet overlook.',
    water: 0,
  },
  {
    d: routeMark(7550),
    name: 'Lawachara Forest Gate',
    bn: 'লাউয়াছড়া',
    flag: 'forest',
    action: 'Record the forest sounds',
    story:
      'At the edge of Lawachara, turn off the engine and listen for the calls in the canopy.',
    water: 0,
  },
]
export const stops = [
  'Surma Ghat',
  'Malnicherra Tea',
  'Jaintapur Ridge',
  'Jaintapur Bazar',
  'Jaflong',
  'Bichanakandi Camp',
  ...excursions.map((e) => e.name),
]
export const km = [0, routeMark(390), routeMark(660), routeMark(1120), routeMark(1470), routeMark(1770), ...excursions.map((e) => e.d)]
export const shortcuts = [
  [routeMark(510), routeMark(1020), 107],
  [routeMark(1920), routeMark(2180), 32],
  [routeMark(2780), routeMark(3070), 34],
  [routeMark(5580), routeMark(5890), 38],
]
export const fork = (d: number) => shortcuts.some(([a, b]) => d > a && d < b)
export function base(d: number) {
  d = legacyMark(d)
  const x = 14 * Math.sin(d / 76) ** 2 - 22 * Math.sin(d / 125) ** 2
  if (d <= 1830) return x
  const u = d - 1830
  return (
    x +
    Math.min(1, u / 260) ** 2 * (24 * Math.sin(u / 139) + 9 * Math.sin(u / 53))
  )
}
export function road(d: number) {
  const path = shortcuts.find(([a, b]) => d > a && d < b)
  return (
    base(d) +
    (path
      ? path[2] * Math.sin((Math.PI * (legacyMark(d) - legacyMark(path[0]))) / (legacyMark(path[1]) - legacyMark(path[0]))) ** 2
      : 0)
  )
}
const ridge = (d: number) =>
  17 - 17 * Math.cos(d / 234) + 4 * Math.sin(d / 73) ** 2
// Give each waterfront a level basin, smoothly graded into the hills.
export function height(d: number) {
  const legacy = legacyMark(d)
  if (legacy < 2200) return ridge(legacy)
  const stop = excursions.find(
    (e) => Math.abs(legacyMark(e.d) - legacy) < (e.d >= routeMark(7000) ? 270 : 300),
  )
  if (!stop) return ridge(legacy)
  const k = clamp(
    (Math.abs(legacy - legacyMark(stop.d)) - 117) / (stop.d >= routeMark(7000) ? 153 : 183),
    0,
    1,
  )
  const plateau = stop.water ? 6 : 25
  return plateau + (ridge(legacy) - plateau) * k * k * (3 - 2 * k)
}
export const teaZone = (d: number) =>
  (d > routeMark(235) && d < routeMark(510)) || Math.abs(d - routeMark(4300)) < 250 || Math.abs(d - routeMark(7000)) < 205
// Both banks follow the valley, then bend away from the road upstream.
export const watersides = [
  0,
  routeMark(1470),
  ...excursions.filter((e) => e.water).map((e) => e.d),
]
export const reaches = watersides
export function channel(d: number) {
  const origin = watersides.find((o) => Math.abs(o - d) < 122)
  if (origin === undefined) return
  const offset = Math.abs(d - origin)

  const bend = Math.max(0, offset - 48)
  const near =
    road(d) -
    17.8 -
    1.35 * Math.sin(legacyMark(d) * 0.13) -
    0.65 * Math.sin(legacyMark(d) * 0.33) -
    0.014 * bend * bend
  const far =
    near -
    (origin === routeMark(6350) ? 104 : origin === routeMark(3350) ? 72 : origin === routeMark(5250) ? 55 : 39) -
    3 * Math.sin(legacyMark(d) * 0.092)
  const level = origin === 0 ? -0.98 : origin === routeMark(1470) ? 0.55 : 5.1
  return { near, far, level, offset }
}
export function terrain(x: number, d: number) {
  const lateral = road(d) - x
  const field =
    d >= routeMark(3600) && d <= routeMark(4000) && lateral > 0
      ? Math.min(1, (routeMark(4000) - d) / 30, (d - routeMark(3600)) / 30)
      : 0
  const normal =
    height(d) +
    Math.min(
      20,
      Math.max(0, Math.min(Math.abs(lateral), Math.abs(x - base(d))) - 17) *
        0.55,
    ) *
      (1 + 0.45 * Math.sin(d * 0.046 + x * 0.057)) *
      (1 - field * clamp((49 - lateral) / 8, 0, 1)) *
      (1 -
        clamp((155 - Math.abs(d - routeMark(6350))) / 50, 0, 1) *
          clamp((lateral - 18) / 25, 0, 1) *
          0.94)
  if (lateral < -12 && spurAt(d)) {
    const dist = Math.abs(x - trailX(d))
    const shoulder = smooth((dist - 6) / 22)
    const shelf =
      trailHeight(d) + shoulder * (8 + 7 * Math.sin(d / 32 + x / 26))
    return (
      normal +
      (shelf - normal) *
        smooth((-lateral - 12) / 5) *
        (1 - smooth((dist - 31) / 26))
    )
  }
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
  const x =
    bank.near - (origin === routeMark(3350) ? 50 : 16) - index * 9 - 2.4 * Math.cos(a)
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
// East ridge routes. The western banks and shortcut roads stay independent.
export const spurs = [
  {
    start: routeMark(146),
    end: routeMark(1506),
    rise: 38,
    d: routeMark(1406),
    name: 'Jaflong ford',
    kind: 'Stone',
    depth: 0.31,
  },
  {
    start: routeMark(1540),
    end: routeMark(2220),
    rise: 42,
    d: routeMark(1706),
    name: 'Bichanakandi cascade',
    kind: 'Moss',
    depth: 0.11,
  },
  {
    start: routeMark(2260),
    end: routeMark(3090),
    rise: 33,
    d: routeMark(2436),
    name: 'Dhalai limestone',
    kind: 'Sand',
    depth: 0.16,
  },
  {
    start: routeMark(3130),
    end: routeMark(3880),
    rise: 24,
    d: routeMark(3286),
    name: 'Ratargul roots',
    kind: 'Mud',
    depth: 0.09,
  },
  {
    start: routeMark(3920),
    end: routeMark(5490),
    rise: 47,
    d: routeMark(4236),
    name: 'Lakkatura tea lanes',
    kind: 'Earth',
    depth: 0,
  },
  {
    start: routeMark(5940),
    end: routeMark(7490),
    rise: 30,
    d: routeMark(6286),
    name: 'Hakaluki floodplain',
    kind: 'Silt',
    depth: 0,
  },
]
export const spurAt = (d: number) =>
  spurs.find((p) => d >= p.start && d <= p.end)
const smooth = (v: number) => {
  const u = clamp(v, 0, 1)
  return u * u * (3 - 2 * u)
}
export function trailX(d: number) {
  const p = spurAt(d)
  if (!p) return road(d)
  const legacy = legacyMark(d)
  const run = legacy - legacyMark(p.start)
  const bend =
    17 * Math.sin(run / 32) + 8 * Math.sin(legacy / 15) + 4 * Math.sin(legacy / 9)
  const f = smooth(Math.min(d - p.start, p.end - d) / 165)
  return road(d) + (87 + bend * f) * f
}
// Stations are measured along the valley. Each climb has a short rock face
// and a longer descent on the far side. The crest trees are reachable from below.
export const climbs = [
  { at: routeMark(508), rise: 5.6, loose: true },
  { at: routeMark(1870), rise: 2.85, loose: false },
  { at: routeMark(2744), rise: 3.35, loose: false },
  { at: routeMark(3455), rise: 2.7, loose: false },
  { at: routeMark(4734), rise: 6.1, loose: true },
  { at: routeMark(6686), rise: 5.3, loose: true },
]
export function climbAt(x: number, d: number) {
  if (x < road(d) + 20) return
  return climbs.find(
    (c) => Math.abs(c.at - d) < 23 && Math.abs(x - trailX(d)) < 5,
  )
}
function ledge(d: number) {
  const c = climbs.find((c) => d > c.at - 6 && d < c.at + 68)
  if (!c) return 0
  const z = d - c.at
  return c.rise * (smooth((z + 6) / 12) - smooth((z - 14) / 54))
}
// Signed height for projecting exposed rock, eroded bowls and their raised lips
// onto the same surface that supports the tyres.
export function obstacleHeight(u: number, d: number) {
  const p = spurAt(d)
  if (
    !p ||
    Math.min(d - p.start, p.end - d) < 48 ||
    Math.abs(d - p.d) < 19 ||
    Math.abs(u) > 3.25
  )
    return 0
  const section = Math.floor((d - p.start) / 34)
  const z = d - p.start - 34 * section
  const phase = section - 2
  const side = section % 2 ? 1 : -1
  // Shift the two wheel lines independently from one outcrop to the next.
  const drift = Math.sin(phase * 3.81) * 0.38
  const stagger = Math.sin(phase * 2.61) * 1.72
  const scale = 0.84 + 0.15 * Math.sin(section * 7.13 + p.d)
  const face = (x: number, y: number, w: number, l: number) => {
    const r =
      ((u - x - drift) / w) ** 2 + ((z - y - stagger * Math.sign(x)) / l) ** 2
    return r >= 1 ? 0 : 1 - smooth(Math.max(0, (r - 0.15) / 0.85))
  }
  const rock =
    face(0.91 * side, 6, 1.06, 1.64) * 0.5 +
    face(1.83 * side, 6.9, 0.88, 1.25) * 0.34 +
    face(-1.16 * side, 10.5, 0.89, 1.31) * 0.37 +
    face(-2.34 * side, 11, 1.1, 1.66) * 0.68 +
    face(2.5 * side, 26, 1.26, 1.92) * 0.77
  const bowl = face(0.75 * side, 19, 1.19, 1.8)
  const rim = face(0.75 * side, 19, 1.64, 2.24)
  const wash = face(-0.93 * side, 29, 1.23, 1.66)
  return (
    scale *
    smooth((Math.abs(d - p.d) - 19) / 3) *
    smooth((Math.min(d - p.start, p.end - d) - 48) / 3) *
    (rock * (0.96 + 0.072 * Math.sin(8 * u + 4 * d)) +
      0.13 * rim -
      0.56 * bowl -
      0.34 * wash)
  )
}
export function trailHeight(d: number) {
  const p = spurAt(d)
  if (!p) return height(d)
  const legacy = legacyMark(d)
  const span = Math.min(d - p.start, p.end - d)
  const f = smooth((span - 42) / 211)
  return (
    height(d) +
    ledge(d) +
    f * (p.rise + 4 * Math.sin(legacy / 49) + 1.6 * Math.sin(legacy / 19))
  )
}
export function trackBed(x: number, d: number) {
  if (x <= road(d) + 12) return height(d)
  return terrain(x, d)
}
export function trailLength(p: (typeof spurs)[number]) {
  let length = 0
  for (let d = p.start; d < p.end; d++)
    length += Math.hypot(
      1,
      trailX(d + 1) - trailX(d),
      trailHeight(d + 1) - trailHeight(d),
    )
  return Math.round(length)
}
export const atMouth = (d: number) => {
  const p = spurAt(d)
  return !!p && Math.min(d - p.start, p.end - d) < 55
}
export function onTrail(x: number, d: number) {
  const delta = x - road(d)
  return delta >= 4.6
    ? !!spurAt(d) && Math.abs(x - trailX(d)) < 3.25
    : delta <= -4.6 && fork(d) && Math.abs(x - base(d)) < 4
}
export function ford(d: number, wet: boolean) {
  const p = spurAt(d)
  if (!p) return 0
  const reach = p.kind === 'Silt' ? 14 : 7
  return (
    (p.kind === 'Silt' ? (wet ? 0.39 : 0) : p.depth * (wet ? 1.38 : 1)) *
    clamp((reach - Math.abs(d - p.d)) / 3, 0, 1)
  )
}
export function depthAt(x: number, d: number, wet: boolean) {
  if (wet && poolAt(x, d)) return 0.065
  if (!onTrail(x, d)) return 0
  const lateral = Math.abs(x - trailX(d))
  return (
    ford(d + 0.48 * Math.sin(3 * x + d), wet) *
    clamp((2.39 + 0.16 * Math.sin(d * 2.4) - lateral) / 0.64, 0, 1)
  )
}
export function surface(x: number, d: number, rain: boolean) {
  if (Math.abs(x - road(d)) < 4.6) return rain ? 'Wet road' : 'Asphalt'
  if (!onTrail(x, d)) return 'Grass'
  const kind = x > road(d) ? spurAt(d)?.kind : undefined
  if (kind === 'Silt') return rain ? 'Mud' : 'Silt'
  if (kind === 'Moss' || kind === 'Stone')
    return kind === 'Moss' && Math.sin(d * 1.7 + x) > 0.05
      ? 'Moss'
      : rain || ford(d, false) > 0
        ? 'Wet stone'
        : 'Stone'
  if (kind === 'Sand') return Math.abs(x - trailX(d)) < 1.22 ? 'Sand' : 'Stone'
  if (kind === 'Mud' || (rain && d > routeMark(660) && d < routeMark(895))) return 'Mud'
  if (kind === 'Earth') return rain ? 'Mud' : 'Earth'
  return 'Gravel'
}
// Centimetre-scale wheel grooves are stored in a bounded, serializable trail grid.
export function rutKey(x: number, d: number) {
  const east = x > road(d)
  return (
    Math.round(d * 2) * 64 +
    (east ? 48 : 16) +
    Math.round((x - (east ? trailX(d) : base(d))) * 4)
  )
}
const grooves = new WeakMap<number[], Map<number, number>>()
export function grooveMap(keys: number[]) {
  let m = grooves.get(keys)
  if (!m) {
    m = new Map()
    for (const k of keys) m.set(k, (m.get(k) || 0) + 1)
    grooves.set(keys, m)
  }
  return m
}
function dig(t: Trip, x: number, d: number) {
  if (!onTrail(x, d)) return
  const k = rutKey(x, d),
    m = grooveMap(t.ruts)
  if ((m.get(k) || 0) >= 4) return
  if (t.ruts.length >= 500) {
    const old = t.ruts.shift()!,
      count = m.get(old)!
    if (count === 1) m.delete(old)
    else m.set(old, count - 1)
  }
  t.ruts.push(k)
  m.set(k, (m.get(k) || 0) + 1)
}
export function relief(x: number, d: number) {
  if (!onTrail(x, d)) return 0
  const p = x > road(d) ? spurAt(d) : undefined,
    a = x - (p ? trailX(d) : base(d)),
    l = Math.abs(a)
  const edge =
    clamp((Math.abs(x - road(d)) - 5.36) * 1.4, 0, 1) *
    clamp(((p ? 3.25 : 4) - l) * 2, 0, 1)
  const cut = Math.exp(-(((l - 0.85) / 0.21) ** 2))
  const rock = p?.kind === 'Stone' || p?.kind === 'Moss' || p?.kind === 'Sand'
  const roots =
    p?.kind === 'Mud' ? 0.081 * Math.max(0, Math.sin(2 * d + 1.4 * a)) ** 8 : 0
  const tea =
    p?.kind === 'Earth'
      ? 0.23 * (1 + Math.sin(d * 0.36)) * (0.6 + 0.34 * Math.sin(a))
      : 0
  const r =
    Math.sin(a * 3 + d * 1.7) * Math.cos(d * 0.88 - a) +
    0.33 * Math.sin(a * 7 - d * 3)
  const feature = p ? obstacleHeight(a, d) : 0
  return (
    edge *
    (feature +
      (1 - Math.min(0.8, Math.abs(feature) * 2)) *
        (roots + tea * 0.65 + (rock ? 0.077 : 0.039) * r - 0.048 * cut))
  )
}
export function contact(x: number, d: number, keys: number[]) {
  if (!onTrail(x, d)) return trackBed(x, d)
  return (
    trackBed(x, d) +
    relief(x, d) -
    0.012 * (grooveMap(keys).get(rutKey(x, d)) || 0)
  )
}
export const anchors = [
  ...shortcuts,
  ...spurs.map((p) => [p.start, p.end, 0]),
].flatMap(([a, b, west]) => {
  const result: { x: number; d: number }[] = []
  for (let d = a + 16; d < b - 7; d += 19) {
    if (spurAt(d)?.kind === 'Silt' && Math.abs(d - routeMark(6286)) < 14) continue
    if (!west && climbs.some((c) => c.loose && Math.abs(d - c.at) < 16))
      continue
    const x = west ? base(d) - 4.34 : trailX(d) - 3.66
    if (Math.abs(x - road(d)) > 7) result.push({ x, d })
  }
  return result
})
// Add two bank trees beyond the seasonal high water line.
for (const d of [routeMark(6270), routeMark(6302)]) anchors.push({ x: trailX(d) - 3.66, d })
for (const c of climbs)
  if (c.loose) {
    const d = c.at + 13
    anchors.push({ x: trailX(d) - 3.7, d })
  }
export function findAnchor(t: Trip) {
  const climb = climbAt(t.x, t.d)
  if (
    climb?.loose &&
    t.d < climb.at + 7 &&
    t.d > climb.at - 9 &&
    Math.cos(t.a) > 0
  ) {
    const index = anchors.findIndex((a) => a.d === climb.at + 13)
    if (
      index >= 0 &&
      Math.hypot(anchors[index].x - t.x, anchors[index].d - t.d) < 24
    )
      return index
  }
  let best = -1,
    score = Infinity
  anchors.forEach(({ x, d }, i) => {
    const gap = Math.hypot(x - t.x, d - t.d)
    const behind = (x - t.x) * Math.sin(t.a) + (d - t.d) * Math.cos(t.a) < 0
    if (gap > 3 && gap < 24 && gap + (behind ? 12 : 0) < score) {
      best = i
      score = gap + (behind ? 12 : 0)
    }
  })
  return best
}
export function cycleRange(t: Trip) {
  if (t.crawl) {
    t.low = false
    t.crawl = false
  } else if (t.low) t.crawl = true
  else t.low = true
}
export function tractionAt(x: number, d: number, wet: boolean) {
  const s = surface(x, d, wet)
  return {
    Asphalt: 1,
    'Wet road': 0.81,
    Grass: 0.72,
    Gravel: 0.72,
    Mud: 0.48,
    Moss: wet ? 0.32 : 0.46,
    Stone: 0.83,
    'Wet stone': 0.59,
    Sand: 0.56,
    Silt: 0.61,
    Earth: 0.75,
  }[s]
}
const riverDefaults = {
  job: -1,
  stage: 0,
  jobDay: 0,
  gps: -1,
  camp: 0,
  mudLevel: 0,
  crawl: false,
  locked: false,
  psi: 32,
  wear: 0,
  slip: 0,
  winch: -1,
  ruts: [] as number[],
  photos: [] as string[],
  roll: [] as Frame[],
  surmaDock: 9,
  piyainDock: routeMark(1466),
  dhalaiDock: routeMark(2506),
  ratargulDock: routeMark(3344),
  lalaDock: routeMark(5256),
  haorDock: routeMark(6356),
  boatSpeed: 0,
  riverClock: 0,
  stroke: 0,
}
export const fresh = (free = false) => ({
  ...riverDefaults,
  roll: [] as Frame[],
  ruts: [] as number[],
  version: 3,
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
function validFrame(f: Frame) {
  return (
    !!f &&
    /^[a-z0-9-]{8,64}$/.test(f.id) &&
    typeof f.hash === 'string' &&
    Number.isInteger(f.zone) &&
    f.zone >= 0 &&
    f.zone < km.length &&
    Number.isInteger(f.task) &&
    f.task >= -1 &&
    f.task <= 2 &&
    [f.x, f.d, f.day, f.time].every(Number.isFinite) &&
    !!f.settings &&
    ['lens', 'filter'].every(
      (k) => typeof (f.settings as any)[k] === 'string',
    ) &&
    [
      f.settings.zoom,
      f.settings.focus,
      f.settings.aperture,
      f.settings.speed,
      f.settings.iso,
      f.settings.ev,
      f.settings.balance,
      f.settings.heading,
      f.settings.tilt,
    ].every(Number.isFinite)
  )
}
export function restore(raw: string) {
  const parsed = JSON.parse(raw)
  if (![1, 2, 3].includes(parsed?.version)) throw Error()
  const data = { ...riverDefaults, ...parsed }
  // Keep both save slots, photos, money and earned assignments. Older saves
  // use the authored coordinates, so migrate exactly once, including docks.
  if (parsed.version < 3) {
    for (const [x, d] of [['x','d'], ['px','pd']] as const) {
      if (Number.isFinite(data[d]) && Number.isFinite(data[x])) {
        const old = data[d], next = routeMark(old)
        const legacy = spurs.find(p => old >= legacyMark(p.start) && old <= legacyMark(p.end))
        if (legacy) {
          const start=legacyMark(legacy.start), end=legacyMark(legacy.end)
          const run=old-start
          const fade=smooth(Math.min(run,end-old)/165)
          const bend=17*Math.sin(run/32)+8*Math.sin(old/15)+4*Math.sin(old/9)
          const oldTrail=road(next)+(87+bend*fade)*fade
          if (Math.abs(data[x]-oldTrail)<6 && Math.abs(data[x]-road(next))>6)
            data[x]+=trailX(next)-oldTrail
        }
        data[d] = next
      }
    }
    for (const k of ['gps','camp','surmaDock','piyainDock','dhalaiDock','ratargulDock','lalaDock','haorDock'])
      if (Number.isFinite(parsed[k]) && parsed[k] >= 0) data[k] = routeMark(parsed[k])
    if (Array.isArray(data.roll)) data.roll = data.roll.map((f: Frame) =>
      f && Number.isFinite(f.d) ? {...f, d: routeMark(f.d)} : f)
    // Rut keys encode longitudinal centimetres. Preserve lateral bins.
    if (Array.isArray(data.ruts)) data.ruts = data.ruts.map((k: number) =>
      Number.isSafeInteger(k) ? Math.round(routeMark(Math.floor(k / 64) / 2)*2)*64 + k % 64 : k)
    if (Array.isArray(data.flags)) data.flags = data.flags.map((flag: string) =>
      typeof flag === 'string' && /^lookout\d+$/.test(flag) ? 'lookout' + routeMark(Number(flag.slice(7))) : flag)
    data.winch = -1
  }
  if (parsed.version >= 2 && Object.keys(fresh()).some((k) => !(k in data))) throw Error()
  const t = { ...fresh(), ...data, version: 3 }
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
    t.pd > routeEnd ||
    (Math.abs(t.px) > 160 && Math.abs(t.px - trailX(t.pd)) > 36)
  )
    throw Error()
  for (const [k, v] of Object.entries(fresh())) {
    const a = t[k]
    if (
      (typeof v === 'number' && !Number.isFinite(a)) ||
      typeof v !== typeof a ||
      (Array.isArray(v) &&
        (!Array.isArray(a) ||
          (k === 'roll'
            ? a.some((f: Frame) => !validFrame(f))
            : k === 'ruts'
              ? a.length > 500 ||
                a.some(
                  (n: number) =>
                    !Number.isSafeInteger(n) || n < 0 || n > Math.ceil(routeEnd * 128 + 256),
                )
              : a.some((s: any) => typeof s !== 'string'))))
    )
      throw Error()
  }
  const ids = new Set<string>(),
    assignments = new Set<string>(),
    hashes = new Set<string>()
  for (const f of t.roll) {
    if (ids.has(f.id)) throw Error()
    ids.add(f.id)
    if (f.task < 0) continue
    const key = f.zone + ':' + f.task,
      hash = f.zone + ':' + f.hash
    if (
      t.free ||
      assignments.has(key) ||
      hashes.has(hash) ||
      f.zone !== Math.floor(assignments.size / 3)
    )
      throw Error()
    assignments.add(key)
    hashes.add(hash)
  }
  if (
    t.mode === 'boat' &&
    Math.hypot(t.px - island.x, t.pd - island.d) < 8.4 &&
    landingZone(t.dhalaiDock, routeMark(2500))
  ) {
    t.pd = t.dhalaiDock
    t.px = limits(t.pd).right
    t.boatSpeed = 0
  }
  // Move a boat saved inside newly grown roots back to its last landing.
  if (
    t.mode === 'boat' &&
    Math.abs(t.pd - routeMark(3350)) <= 76 &&
    trunkAt(t.px, t.pd, clearance) &&
    Number.isFinite(t.ratargulDock) &&
    landingZone(t.ratargulDock, routeMark(3350))
  ) {
    t.pd = t.ratargulDock
    t.px = limits(t.pd).right
    t.boatSpeed = 0
  }
  if (
    t.psi < 18 ||
    t.psi > 36 ||
    t.wear < 0 ||
    t.wear > 100 ||
    t.slip < 0 ||
    t.slip > 1 ||
    (t.crawl && !t.low) ||
    t.mudLevel < 0 ||
    t.mudLevel > 1 ||
    !Number.isSafeInteger(t.jobDay) ||
    t.jobDay < 0 ||
    t.jobDay > t.day ||
    !Number.isInteger(t.job) ||
    t.job < -1 ||
    t.job > 5 ||
    ![0, 1].includes(t.stage) ||
    ![0, routeMark(1770), routeMark(6350)].includes(t.camp) ||
    t.gps < -1 ||
    t.gps > routeMark(7600) ||
    t.photos.length > 12 ||
    t.photos.some(
      (v: string) =>
        !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v) ||
        v.length > 140000,
    ) ||
    !Number.isSafeInteger(t.day) ||
    !Number.isSafeInteger(t.money) ||
    t.money < 0 ||
    Math.abs(t.x - road(t.d)) > 140 ||
    t.d < -20 ||
    t.d > routeEnd ||
    !['drive', 'walk', 'sit', 'boat'].includes(t.mode) ||
    !landingZone(t.surmaDock, 0) ||
    !landingZone(t.piyainDock, routeMark(1470)) ||
    !landingZone(t.dhalaiDock, routeMark(2500)) ||
    !landingZone(t.ratargulDock, routeMark(3350)) ||
    !landingZone(t.lalaDock, routeMark(5250)) ||
    !landingZone(t.haorDock, routeMark(6350)) ||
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
  t.winch = -1
  t.slip = 0
  t.ruts = [...t.ruts]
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

// Garage and roadside service share one price and one atomic outcome.
// The plan, position, fuel, photos and Story gates are never changed.
export const repairCost = 160
export function repairVehicle(t: Trip, cosmeticDamage = false) {
  if (t.condition >= 100 && !cosmeticDamage) return 'healthy' as const
  if (!t.free && !pay(t, repairCost)) return 'insufficient' as const
  t.condition = 100
  return 'repaired' as const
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
  if (d > routeMark(510) && d < routeMark(1040) && (t.day === 1 || (t.seed + t.day) % 3 !== 0))
    return true
  // Two showers per day, varying with the trip seed and day.
  const shift = (t.seed + 37 * t.day) % 105
  return (
    (t.time >= 535 + shift && t.time < 595 + shift) ||
    (t.time >= 944 + shift && t.time < 1034 + shift)
  )
}
export const routeStart = -18,
  routeEnd = routeMark(7600)
export function facingEnd(t: Trip) {
  return (
    t.mode === 'drive' &&
    (Math.cos(t.a) > 0 ? t.d > routeEnd - 24 : t.d < routeStart + 14)
  )
}
export function turnAround(t: Trip) {
  if (!facingEnd(t) || Math.abs(t.v) > 0.65) return false
  t.a =
    Math.atan(road(t.d + 1) - road(t.d)) + (t.d > routeEnd - 24 ? Math.PI : 0)
  t.v = t.steer = 0
  return true
}
// The same trunks block walkers, camera arms and tyres. A local query
// visits at most four bins, independently of total forest size.
const trunks = new Map<number, { x: number; d: number; r: number }[]>()
export function clearTrunks() {
  trunks.clear()
}
export function registerTrunk(x: number, d: number, r: number) {
  const id = Math.floor(x / 8) + 1024 * Math.floor(d / 8)
  if (!trunks.has(id)) trunks.set(id, [])
  trunks.get(id)!.push({ x, d, r: Math.min(1, r) })
}
export function hitsTrunk(x: number, d: number, r: number, oldX = x, oldD = d) {
  const reach = r + 1
  for (
    let j = Math.floor((d - reach) / 8);
    j <= Math.floor((d + reach) / 8);
    j++
  ) {
    for (
      let i = Math.floor((x - reach) / 8);
      i <= Math.floor((x + reach) / 8);
      i++
    ) {
      const bin = trunks.get(j * 1024 + i)
      if (!bin) continue
      for (const tree of bin) {
        const dist = (x - tree.x) ** 2 + (d - tree.d) ** 2
        if (
          dist < (tree.r + r) ** 2 &&
          dist <= (oldX - tree.x) ** 2 + (oldD - tree.d) ** 2
        )
          return true
      }
    }
  }
  return false
}
export const obstacles: number[][] = []
export function clear(x: number, d: number, r: number, oldX = x, oldD = d) {
  return (
    d >= routeStart &&
    d <= routeEnd &&
    (Math.min(Math.abs(x - road(d)), Math.abs(x - base(d))) <= 15 ||
      (!!spurAt(d) && Math.abs(x - trailX(d)) <= 4.85)) &&
    !(channel(d) && x < road(d) - 11.25 - (r < 1 ? 2 : 0)) &&
    !hitsTrunk(x, d, Math.min(1.15, r), oldX, oldD) &&
    !anchors.some(
      (a) =>
        Math.abs(a.d - d) < 1.1 &&
        Math.hypot(a.x - x, a.d - d) < (r > 1 ? 1.1 : 0.4),
    ) &&
    !obstacles.some(
      ([cx, cd, w, l]) => Math.abs(x - cx) < w + r && Math.abs(d - cd) < l + r,
    )
  )
}
export function recover(t: Trip) {
  t.winch = -1
  t.slip = 0
  if (!t.free && t.fuel > 0) t.money -= Math.min(50, t.money)
  t.fuel = Math.max(t.fuel, 20)
  t.mode = 'drive'
  t.v = t.steer = 0
  const path =
    spurAt(t.d) && Math.abs(t.x - trailX(t.d)) < 6
      ? trailX
      : Math.abs(t.x - road(t.d)) < Math.abs(t.x - base(t.d))
        ? road
        : base
  t.x = path(t.d)
  t.a = Math.atan(path(t.d + 1) - t.x)
}
export const wading = [0.52, 0.55, 0.58, 0.21, 0.24, 0.22, 0.33, 0.26]
export function step(
  t: Trip,
  throttle: number,
  turn: number,
  brake: boolean,
  h = 1 / 60,
  vehicle = 0,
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
  if (!drive) {
    t.winch = -1
    t.slip = 0
    return
  }
  const s = surface(t.x, t.d, rain),
    mud = s === 'Mud',
    rough = s !== 'Asphalt' && s !== 'Wet road' && s !== 'Gravel'
  const [power, turnRate, traction, stopping, consumption] =
    handling[vehicle] || handling[0]
  const depth = depthAt(t.x, t.d, rain),
    trail = onTrail(t.x, t.d)
  const fordLimit = wading[vehicle] ?? 0.3
  const flooded = depth > fordLimit
  const off = rough || s === 'Gravel'
  const ca = Math.cos(t.a),
    sa = Math.sin(t.a)
  let grip = tractionAt(t.x, t.d, rain)
  if (off) {
    let sum = 0
    for (const z of [-1.32, 1.32]) {
      const left = tractionAt(
        t.x + sa * z - 0.83 * ca,
        t.d + ca * z + 0.83 * sa,
        rain,
      )
      const right = tractionAt(
        t.x + sa * z + 0.83 * ca,
        t.d + ca * z - 0.83 * sa,
        rain,
      )
      sum += t.locked
        ? Math.max(left, right)
        : 0.65 * Math.min(left, right) + 0.175 * (left + right)
    }
    grip =
      (0.35 * grip + 0.325 * sum) *
      traction *
      (t.locked ? 1.09 : 1) *
      (1 + (32 - t.psi) * (mud || s === 'Sand' ? 0.018 : 0.008))
  } else grip *= 1 - (32 - t.psi) * 0.005
  grip *=
    (1 - 0.003 * t.wear) * (depth > 0 ? 1 - Math.min(0.62, depth * 1.35) : 1)
  const climb = trail ? climbAt(t.x, t.d) : undefined
  const scree = climb?.loose && Math.abs(t.d - climb.at) < 6
  const pulling = throttle !== 0 && t.fuel > 0 && !brake && t.v * throttle >= 0
  t.slip =
    pulling && !flooded && off
      ? clamp(
          (0.84 - grip * (scree ? 0.34 : 1)) *
            (t.crawl ? 0.09 : t.low ? 0.38 : 1.2),
          0,
          0.85,
        )
      : 0
  const limit =
    Math.min(
      t.crawl ? 2.2 : t.low ? 9 : rough ? 13 : 24,
      mud ? (t.low ? 9 : 5) : 26,
      depth > 0.09 ? 6 : 26,
      climb ? (climb.loose ? 3.4 : 5) : 26,
    ) *
    (0.65 + t.condition * 0.0035)
  const driveForce =
    throttle * t.v < 0
      ? 10
      : !t.fuel || flooded
        ? 0
        : (t.low ? 8 : 5) * grip * power
  // Average both wheel tracks over the wheelbase. A rock under a single
  // wheel affects the body without acting like a wall across the whole axle.
  let grade =
    (trackBed(t.x + sa, t.d + ca) - trackBed(t.x - sa, t.d - ca)) * 0.5
  if (trail) {
    for (const side of [-0.84, 0.84]) {
      const wx = t.x + side * ca,
        wd = t.d - side * sa
      grade +=
        (relief(wx + sa * 1.35, wd + ca * 1.35) -
          relief(wx - sa * 1.35, wd - ca * 1.35)) /
        5.4
    }
  }
  const anchor = anchors[t.winch]
  if (anchor) {
    const dx = anchor.x - t.x,
      dd = anchor.d - t.d,
      gap = Math.hypot(dx, dd)
    const crest = climb?.loose && anchor.d === climb.at + 13
    const pull = Math.min(gap - 2.8, h * 1.55)
    if (brake || gap > 25 || pull <= 0) {
      t.winch = -1
      t.v = 0
      return
    }
    const d = t.d + (pull * dd) / gap
    // The front wheels follow the cut in the ledge while the cable is loaded.
    const x = crest
      ? trailX(d) + (t.x - trailX(t.d)) * Math.exp(-h * 1.7)
      : t.x + (pull * dx) / gap
    if (crest) {
      t.a = Math.atan(trailX(d + 0.5) - trailX(d - 0.5))
      t.steer = 0
      if (d >= climb.at + 8) t.winch = -1
    }
    if (
      !clear(x, d, 2.05, t.x, t.d) ||
      (treeDown(t) && Math.abs(d - routeMark(770)) < 5 && Math.abs(x - base(d)) < 4.5)
    ) {
      t.winch = -1
      return
    }
    t.x = x
    t.d = d
    t.v = 0
    t.distance += pull
    t.slip = 0
    if (gap <= 2.8 + pull + 0.001) t.winch = -1
    return
  }
  t.v +=
    h *
    (throttle *
      driveForce *
      (scree && throttle * grade > 0 ? (rain ? 0.27 : 0.38) : 1) -
      grade * 8 -
      t.v * Math.abs(t.v) * (0.006 + depth * 0.05) -
      t.v * depth * 2)
  t.v =
    Math.sign(t.v) *
    Math.max(
      0,
      Math.abs(t.v) -
        h *
          (brake
            ? 17 * stopping * (off ? Math.min(1, 0.46 + grip * 0.56) : 1)
            : !throttle && Math.abs(t.v) < 0.5
              ? 2
              : rough
                ? 1.4
                : 0.48),
    )
  // Hill hold at standstill also lets the driver latch the cable.
  if (
    climb &&
    Math.abs(t.v) < 0.18 &&
    (brake || !throttle || t.v * throttle <= 0)
  )
    t.v = 0
  t.v = clamp(t.v, -7, Math.max(limit, Math.abs(t.v) - h * 5))
  if (t.v > limit) t.v = Math.max(limit, t.v - h * 7)
  t.steer += (turn - t.steer) * h * 6
  t.a +=
    h *
    t.steer *
    grip *
    turnRate *
    (t.locked ? 0.79 : 1) *
    Math.sign(t.v) *
    Math.min(1.25, Math.abs(t.v) * 0.34)
  const ds = t.v * h,
    x = t.x + ds * Math.sin(t.a),
    d = t.d + ds * Math.cos(t.a)
  if ((d > routeEnd && d > t.d) || (d < routeStart && d < t.d)) {
    t.v = 0
    return
  }
  if (
    treeDown(t) &&
    Math.abs(d - routeMark(770)) < 5 &&
    Math.abs(x - base(d)) < 4.5 &&
    Math.abs(d - routeMark(770)) < Math.abs(t.d - routeMark(770))
  ) {
    t.v = 0
    return
  }
  if (!clear(x, d, 2.05, t.x, t.d)) {
    if (!free && Math.abs(t.v) > 6) t.condition = Math.max(0, t.condition - 4)
    t.v = 0
    return
  } else {
    t.x = x
    t.d = d
  }
  if (
    trail &&
    (mud || s === 'Sand' || s === 'Silt') &&
    (Math.floor(t.distance * 3) !==
      Math.floor((t.distance + Math.abs(ds)) * 3) ||
      t.slip > 0.32)
  ) {
    for (const side of [-1, 1])
      dig(t, x + ca * 0.84 * side - sa * 1.35, d - sa * 0.84 * side - ca * 1.35)
  }
  t.wear = clamp(
    t.wear +
      Math.abs(ds) *
        (off ? 0.007 : 0.00085) *
        (1 + Math.abs(t.psi - 32) * 0.031) +
      t.slip * h * 0.24,
    0,
    100,
  )
  t.distance += Math.abs(ds)
  t.mudLevel = clamp(
    t.mudLevel +
      Math.abs(ds) *
        (mud ? 0.012 : depth > 0.1 ? -0.009 : off ? 0.002 : rain ? -0.001 : 0),
    0,
    1,
  )
  if (
    t.job === 5 &&
    t.stage &&
    Math.abs(d - routeMark(2050)) < 25 &&
    Math.abs(x - base(d)) < 3
  )
    stamp(t, 'survey')
  if (fork(d) && Math.abs(x - base(d)) < 3 && Math.abs(x - road(d)) > 16)
    stamp(t, 'track' + shortcuts.findIndex(([a, b]) => d > a && d < b))

  if (!free)
    t.fuel = Math.max(
      0,
      t.fuel -
        consumption * Math.abs(ds) * (mud ? 0.055 : t.low ? 0.035 : 0.021),
    )
}

// Boat coordinates share the walking pose. The parked 4x4 keeps its own pose.
export const riverOrigin = (d: number) =>
  reaches.reduce((a, b) => (Math.abs(d - b) < Math.abs(d - a) ? b : a))
const dockKeys = {
  0: 'surmaDock',
  [routeMark(1470)]: 'piyainDock',
  [routeMark(2500)]: 'dhalaiDock',
  [routeMark(3350)]: 'ratargulDock',
  [routeMark(5250)]: 'lalaDock',
  [routeMark(6350)]: 'haorDock',
} as const
const dockKey = (origin: number) => dockKeys[origin as keyof typeof dockKeys]

// The canopy, roots, camera, collision checks and overhead map use the same
// trunks. Leave crossing gaps at the launch and long, winding lanes in between.
export const swampTrees = Array.from({ length: 30 }, (_, i) => {
  const row = Math.floor(i / 10),
    slot = i % 10
  const d = routeMark(3344) + (slot - 4.5) * 14 + Math.sin(i * 4.72) * 1.55
  const x = channel(d)!.near - 14 - row * 12.6 - 1.34 * Math.cos(i * 7.22)
  return { x, d, h: 10 + 3.2 * Math.cos(i * 2.1) ** 2 }
})
// Offset secondary trunks along the channel, leaving cross-cuts between
// groves. Keep both the mooring strip and the two ferry tracks open.
for (const [i, tree] of [...swampTrees].entries()) {
  for (const dir of [-1, 1]) {
    const d = tree.d + dir * (2.1 + 1.55 * Math.sin(i * 23) ** 2)
    if (Math.abs(d - routeMark(3344)) < 5.6 || Math.abs(d - routeMark(3359)) < 5.4) continue
    const x = tree.x + 1.22 * Math.sin(i * 5.13 + dir)
    if (channel(d)!.near - x < 11 || channel(d)!.near - x > 41) continue
    swampTrees.push({ x, d, h: 7.6 + 2.8 * Math.cos(i + dir) ** 2 })
  }
}
for (let i = 0; i < 65; i++) {
  const d = routeMark(3254) + i * 3 + Math.sin(i * 12.1)
  const { far, near } = channel(d)!
  swampTrees.push({
    x: far + 1.6 + 2.1 * Math.sin(i * 2.1) ** 2,
    d,
    h: 11 + 3 * Math.sin(i),
  })
  if (
    Math.abs(d - routeMark(3350)) > 79 ||
    (Math.abs(d - routeMark(3350)) > 27 && Math.abs(d - routeMark(3350)) < 70)
  ) {
    swampTrees.push({
      x: near - 13 - 21 * Math.cos(i) ** 2,
      d,
      h: 9 + 3 * Math.cos(i),
    })
  }
}
export function trunkAt(x: number, d: number, r: number) {
  if (Math.abs(d - routeMark(3350)) > 82) return
  return swampTrees.find(
    (tree) => (tree.x - x) ** 2 + (tree.d - d) ** 2 < r * r,
  )
}
const clearance = 4.72
function landingZone(d: number, origin: number) {
  return (
    Math.abs(d - origin) <= 64 &&
    d <= routeEnd - 1 &&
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
  if (d < -17 || d > routeEnd || Math.abs(d - riverOrigin(d)) > 76) return false
  const { left, right } = limits(d)
  if (
    Math.abs(d - island.d) < 10 &&
    Math.hypot(x - island.x, d - island.d) < 8.4
  )
    return false
  if (x < left || x > right || trunkAt(x, d, clearance)) return false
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
  const d = t[dockKey(origin)]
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
  let d = clamp(
    t.pd,
    Math.max(-16, origin - 64),
    Math.min(routeEnd - 1, origin + 64),
  )
  if (!landingZone(d, origin)) d = d < 22 ? 13 : 31
  return { d, x: limits(d).right }
}
export function nearLanding(t: Trip) {
  if (t.mode !== 'boat' || !landingZone(t.pd, riverOrigin(t.pd))) return false
  return t.px >= limits(t.pd).right - 1.9
}
export function land(t: Trip) {
  if (!nearLanding(t) || Math.abs(t.boatSpeed) > 0.85) return false
  t[dockKey(riverOrigin(t.pd))] = t.pd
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
  // Slide a glancing stroke along the root instead of pinning the hull.
  const tree = trunkAt(x, t.pd + dd, clearance)
  if (tree) {
    const nx = t.px - tree.x,
      nd = t.pd - tree.d
    const inward = (dx * nx + dd * nd) / (nx * nx + nd * nd)
    const sx = dx - nx * inward,
      sd = dd - nd * inward
    if (can(t.px + sx, t.pd + sd)) {
      t.px += sx
      t.pd += sd
    }
    t.boatSpeed *= Math.exp(-h * 6)
    return
  }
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

// Engine pull, steering response, loose-surface grip, braking, fuel use.
const handling = [
  [1, 1, 1, 1, 1],
  [1.42, 0.95, 1.17, 1.13, 1.19],
  [1.09, 1.12, 1.27, 1, 0.99],
  [1.56, 1.21, 0.67, 1.24, 1.08],
  [1.18, 0.96, 0.77, 1.08, 0.91],
  [0.94, 1.08, 0.81, 0.93, 0.81],
  [0.85, 1.18, 0.96, 0.92, 0.71],
  [0.78, 1.07, 1.1, 0.9, 0.95],
]
export const island = { x: channel(routeMark(2543))!.near - 19, d: routeMark(2543) }
export const wildlife = { x: channel(routeMark(3344))!.near - 31, d: routeMark(3344) }
export const fuelStops = [8, routeMark(1126), routeMark(1770), ...excursions.map((e) => e.d)]
export const pools = [routeMark(570), routeMark(890), routeMark(1378), routeMark(2130), routeMark(3212), routeMark(5740)]
export const poolAt = (x: number, d: number) =>
  pools.some((p) => Math.abs(p - d) < 5 && Math.abs(x - road(d) + 2) < 1.9)
export const treeDown = (t: Trip) =>
  t.day % 2 === 0 && rainAt(t) && !t.flags.includes('clear' + t.day)
export const mist = (t: Trip) => clamp(1 - Math.abs(t.time - 357) / 85, 0, 1)
export function stamp(t: Trip, k: string) {
  if (!t.flags.includes(k)) t.flags.push(k)
}
export const jobs = [
  {
    name: 'Fresh tea parcel',
    from: routeMark(390),
    to: routeMark(1120),
    action: 'Collect the tea',
    finish: 'Deliver at the bazar',
    reward: 330,
  },
  {
    name: 'Shop supplies',
    from: 8,
    to: routeMark(1770),
    action: 'Load groceries',
    finish: 'Drop supplies at camp',
    reward: 440,
  },
  {
    name: 'A lift to Jaflong',
    from: routeMark(1120),
    to: routeMark(1470),
    action: 'Welcome the traveller',
    finish: 'Drop off at Jaflong',
    reward: 240,
  },
  {
    name: 'Mud rescue',
    from: routeMark(713),
    to: routeMark(713),
    action: 'Hook up the tow rope',
    finish: 'Pull in low range',
    reward: 410,
  },
  {
    name: 'Roadside tyre change',
    from: routeMark(2430),
    to: routeMark(2430),
    action: 'Jack up the car',
    finish: 'Fit the spare wheel',
    reward: 290,
  },
  {
    name: 'Scout a detour',
    from: routeMark(1880),
    to: routeMark(2210),
    action: 'Start the survey',
    finish: 'Report on the dirt road',
    reward: 380,
  },
]
export const offers = (t: Trip) =>
  [
    [0, 2, 4],
    [1, 3, 5],
    [2, 3, 0],
    [5, 1, 4],
    [3, 4, 2],
    [1, 5, 0],
  ][(t.day - 1) % 6]
export function accept(t: Trip, i: number) {
  if (
    t.job !== -1 ||
    !offers(t).includes(i) ||
    t.flags.includes('paid' + t.day + '-' + i)
  )
    return false
  t.job = i
  t.stage = 0
  t.jobDay = t.day
  t.gps = jobs[i].from
  t.flags = t.flags.filter((f) => f !== 'survey')
  return true
}
export function work(t: Trip) {
  const task = jobs[t.job]
  if (!task) return 'Choose a job first'
  const d = t.stage ? task.to : task.from
  if (
    t.mode !== 'drive' ||
    Math.abs(t.v) > 0.65 ||
    Math.hypot(t.x - (t.job === 3 ? base : road)(d), t.d - d) > 15
  )
    return 'Park within 15 m of the marker'
  if (!t.stage) {
    t.stage = 1
    t.gps = task.to
    return task.action + ' ✓'
  }
  if (t.job === 3 && !t.low) return 'Select low range with L or 4H'
  if (t.job === 5 && !t.flags.includes('survey'))
    return 'Drive the gravel shortcut at ' + routeMark(2050) + ' m'
  const key = 'paid' + t.jobDay + '-' + t.job
  if (t.flags.includes(key)) return 'Already paid'
  stamp(t, key)
  t.money += task.reward
  t.job = -1
  t.stage = 0
  t.gps = -1
  return 'Earned ' + task.reward + ' credits'
}
export function villagers(t: Trip, focus: number) {
  const residents: {
    x: number
    d: number
    role: string
    phase: number
    facing: number
  }[] = []
  const hour = t.time / 60
  for (const center of [routeMark(390), routeMark(1120), routeMark(4300), routeMark(5250), routeMark(7000)]) {
    if (Math.abs(focus - center) > 70) continue
    const market = center === routeMark(1120),
      cafe = center === routeMark(5250)
    if (hour < (market ? 7 : 6) || hour > (market ? 21 : cafe ? 20 : 17.5))
      continue
    const lunch = hour >= 12 && hour < 14
    for (let i = 0; i < (lunch ? 2 : market ? 5 : 4); i++) {
      const phase = t.riverClock * 0.19 + i * 1.79
      const d =
        center +
        (market ? -7 - i * 3 : cafe ? -10 - i * 1.95 : 3 * i - 6) +
        (market ? 1 : cafe ? 0.51 : 2.3) * Math.sin(phase)
      const x =
        road(d) +
        (market
          ? -7.26 - 0.61 * Math.cos(phase)
          : cafe
            ? 10 + i * 0.71
            : 12 + i * 1.52)
      residents.push({
        x,
        d,
        phase,
        role: market ? 'shop' : cafe || lunch ? 'rest' : 'pick',
        facing: market ? -1.57 : Math.cos(phase) > 0 ? Math.PI : 0,
      })
    }
  }
  return residents
}
