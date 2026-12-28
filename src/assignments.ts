import { km, road, base, fork, spurAt, trailX, trackBed, terrain, channel, mooring, type Trip } from './trip.ts'
export type Exposure = {
  lens: string
  zoom: number
  auto: boolean
  focus: number
  aperture: number
  speed: number
  iso: number
  ev: number
  balance: number
  filter: string
  heading: number
  tilt: number
}
export type Frame = {
  id: string
  zone: number
  task: number
  day: number
  time: number
  x: number
  d: number
  settings: Exposure
  hash: string
  lite: boolean
}
export type Subject = {
  title: string
  kind: string
  hint: string
  x: number
  d: number
  y: number
  radius: number
  min: number
  max: number
  key: string
}
export const chapters: Subject[][] = []
// Keep the actual bridge, arch, market and moored boats in their original
// locations. Spread the other subjects along each zone's scenic road so
// players travel between several photo stops rather than one tiny cluster.
const photoStops = [
  [95,22,210],[-135,140,-14],[-130,0,135],
  [115,-13,-135],[-85,85,-4],[-130,140,-12],
  [-85,85,6],[90,-30,-105],[-135,140,-9],
  [60,-85,6],[-85,85,175],[140,-135,12],
  [-180,-75,32],
]

function chapter(
  rows: [
    string,
    string,
    string,
    number,
    number,
    number,
    number,
    number?,
    number?,
  ][],
) {
  const zone = chapters.length
  chapters.push(
    rows.map(
      (
        [title, kind, hint, lateral, offset, high, radius, min = 2, max = 23],
        i,
      ) => {
        const d = km[zone] + (photoStops[zone]?.[i] ?? offset),
          x = road(d) + lateral
        return {
          title,
          kind,
          hint: hint + (Math.abs(d-km[zone]) > 45 ? ' Search about ' + Math.round(Math.abs(d-km[zone])/10)*10 + ' m ' + (d < km[zone] ? 'south' : 'north') + ' of the zone marker.' : ''),
          x,
          d,
          y: terrain(x, d) + high,
          radius,
          min,
          max,
          key: zone + '-' + i,
        }
      },
    ),
  )
}
chapter([
  [
    'Little egret',
    'egret',
    'Look along the western bank further north of the red bridge. Keep at least 5 m away.',
    -13,
    38,
    0.68,
    0.63,
    5,
    24,
  ],
  [
    'Keane Bridge',
    'bridge',
    'Stand by the ghat and look up toward the red steel across the river.',
    -18,
    22,
    5.8,
    5.8,
    6,
    46,
  ],
  [
    'Woven baskets',
    'baskets',
    'Follow the road north from the fuel stop to the roadside cane baskets on the east verge.',
    6.8,
    17,
    0.55,
    0.98,
  ],
])
// Nature, landscape / landmark, then a trace of local life. Offsets are
// relative to the game's existing road stations, not real-world GPS points.
chapter([
  [
    'Two leaves and a bud',
    'tea',
    'Look for fresh tips on the east verge well before the tea house.',
    6.5,
    -31,
    0.9,
    1,
  ],
  [
    'Tea terraces',
    'rows',
    'Drive north beyond the bench and frame the low tea rows on the west slope.',
    -10,
    32,
    1,
    3.5,
    5,
    34,
  ],
  [
    'Garden kettle',
    'kettle',
    'Check the tea table south of Anila’s stall.',
    -6.4,
    -14,
    0.96,
    0.79,
  ],
])
chapter([
  [
    'Hill orchids',
    'orchid',
    'Pink flowers grow on the east shoulder well before the brick arch.',
    6.7,
    -36,
    0.8,
    0.95,
  ],
  [
    'Jaintia brick arch',
    'arch',
    'From the paved ridge, look west at the weathered gateway.',
    -11.9,
    0,
    2,
    2.6,
    4,
    36,
  ],
  [
    'Cairn on the bend',
    'cairn',
    'Drive further uphill past the arch and search the left edge of the road.',
    -6.7,
    29,
    0.8,
    0.9,
  ],
])
chapter([
  [
    'Market myna',
    'myna',
    'Look up at the perch on the east side of the road well north of the bazar. Stay 5 m back.',
    6.6,
    30,
    1.7,
    0.64,
    5,
  ],
  [
    'Striped stalls',
    'market',
    'Approach from the south. Look across the road at the awnings.',
    -9.6,
    -13,
    1.65,
    3.2,
    4,
    32,
  ],
  [
    'Satkora harvest',
    'baskets',
    'Find the citrus baskets on the west verge of the southern market approach.',
    -6.5,
    19,
    0.47,
    0.96,
  ],
])
chapter([
  [
    'River kingfisher',
    'king',
    'Scan the reeds south of the Piyain landing from at least 5 m away.',
    -12,
    -27,
    1.6,
    0.62,
    5,
  ],
  [
    'Piyain stone bar',
    'stones',
    'Frame the grey river stones and water from the north bank.',
    -14,
    27,
    0.55,
    2.45,
    4,
    28,
  ],
  [
    'Boat at Jaflong',
    'boat',
    'Photograph the blue boat from shore. If you sailed, look where you landed.',
    -19,
    -4,
    0.6,
    2.6,
    4,
    32,
  ],
])
chapter([
  [
    'Camp ferns',
    'fern',
    'Look for unfurling fronds east of the road on the approach to camp.',
    6.6,
    -24,
    0.75,
    1,
  ],
  [
    'Boulder garden',
    'slab',
    'Drive north beyond the campsite and look west for the stack of granite.',
    -10,
    27,
    1.25,
    2.4,
    4,
    32,
  ],
  [
    'Lantern rest',
    'lantern',
    'Follow the near edge of camp south to the lantern rack.',
    -6.6,
    -12,
    1.4,
    0.86,
  ],
])
chapter([
  [
    'White limestone',
    'white',
    'Search west for pale river stones south of the landing.',
    -13,
    -26,
    0.5,
    1.48,
  ],
  [
    'Dhalai shallows',
    'shallows',
    'Include the white islets and river beyond the northern bend.',
    -17,
    29,
    0.45,
    3.35,
    5,
    34,
  ],
  [
    'Blue ferry',
    'boat',
    'Stay on the bank and frame the moored blue boat.',
    -20,
    6,
    0.65,
    2.6,
    4,
    32,
  ],
])
chapter([
  [
    'Wetland egret',
    'egret',
    'Look north of the dock on the wet bank. Leave 5 m of space.',
    -13,
    24,
    0.63,
    0.64,
    5,
  ],
  [
    'Flooded grove',
    'grove',
    'Look across the water toward the pair of flooded trunks south of the landing.',
    -21,
    -30,
    2.8,
    3.65,
    5,
    35,
  ],
  [
    'Fisher’s bamboo traps',
    'traps',
    'Search for woven traps by the west verge south of the lookout.',
    -9,
    43,
    0.72,
    1.1,
  ],
])
chapter([
  [
    'Young tea shoots',
    'tea',
    'Inspect the bushes on the west verge south of the pavilion.',
    -6.45,
    -23,
    0.84,
    1,
  ],
  [
    'Garden panorama',
    'rows',
    'Look across the right slope beyond the estate sign.',
    9.1,
    30,
    0.89,
    3.3,
    5,
    32,
  ],
  [
    'Picking baskets',
    'picker',
    'Look near the eastern path just before the pavilion.',
    6.7,
    -9,
    0.8,
    1.12,
  ],
])
chapter([
  [
    'Bankside lilies',
    'lilies',
    'Look at the shallow water north of the café.',
    -18,
    26,
    0.18,
    1.6,
    3,
    26,
  ],
  [
    'Sari river bend',
    'reeds',
    'Find the tall reeds framing turquoise water south of the stone steps.',
    -15,
    -35,
    1.25,
    2.5,
    4,
    30,
  ],
  [
    'Lalakhal boat',
    'boat',
    'Frame your blue boat from the riverbank.',
    -19,
    6,
    0.65,
    2.6,
    4,
    32,
  ],
])
chapter([
  [
    'Little egret',
    'egret',
    'Look south of the jetty for the white wader. Stay at least 5 m away.',
    -13,
    -28,
    0.65,
    0.64,
    5,
  ],
  [
    'Haor horizon',
    'reeds',
    'Frame the reed beds against open water north of the landing.',
    -15,
    35,
    1.17,
    2.5,
    4,
    34,
  ],
  [
    'Fishing village nets',
    'net',
    'Drive north from the lookout and find drying nets on the east roadside.',
    7,
    15,
    1.4,
    2.15,
    3,
    28,
  ],
])
chapter([
  [
    'Shade tree blossom',
    'orchid',
    'Look by the western tea rows to the north.',
    -6.45,
    26,
    0.83,
    0.95,
  ],
  [
    'Rolling tea rows',
    'rows',
    'Stand back from the east slope south of the sign.',
    9.5,
    -37,
    0.92,
    3.5,
    5,
    32,
  ],
  [
    'Seven-layer tea',
    'glass',
    'Look for the tea glasses at the start of the eastern footpath.',
    6.6,
    12,
    1,
    0.74,
  ],
])
chapter([
  [
    'Forest drongo',
    'drongo',
    'Watch the western perch well before the gate from at least 5 m away.',
    -6.75,
    -32,
    1.8,
    0.7,
    5,
  ],
  [
    'Forest canopy',
    'canopy',
    'Look up into the arching trees on the east side on the approach to the gate.',
    8.4,
    19,
    3.85,
    4.25,
    5,
    36,
  ],
  [
    'Trail lanterns',
    'lantern',
    'Find the last lanterns on the west side before the end of the road.',
    -6.65,
    32,
    1.52,
    1.1,
  ],
])

export function locate(s: Subject, t: Trip) {
  if (s.kind !== 'boat') return s
  const m = mooring(t, km[Number(s.key.split('-')[0])])
  return { ...s, x: m.x, d: m.d, y: channel(m.d)!.level + 0.62 }
}
export function zoneAt(d: number) {
  return km.reduce(
    (a, b, i) => (Math.abs(d - b) < Math.abs(d - km[a]) ? i : a),
    0,
  )
}
export const earned = (t: Trip, z: number) =>
  t.roll
    .filter((f) => f.zone === z && f.task >= 0)
    .sort((a, b) => a.task - b.task)
export function frontier(t: Trip) {
  if (t.free) return km.length
  // restore and assess enforce unique, sequential assignments.
  return Math.floor(t.roll.reduce((n, f) => n + Number(f.task >= 0), 0) / 3)
}
export function boundary(t: Trip) {
  const z = frontier(t)
  return z >= km.length - 1 ? Infinity : (km[z] + km[z + 1]) / 2
}
// The stop line is unchanged; the visual fence sits a car-length ahead
// so a parked 4x4 never intersects it. Cover alternate road/trail crossings.
export function gateRoads(t: Trip) {
  const edge = boundary(t)
  if (!Number.isFinite(edge)) return []
  const d = edge + 3.8
  const roads = [{ x: road(d), d, width: 10, y: trackBed(road(d), d) }]
  const add = (x: number, width: number) => {
    if (roads.every(r => Math.abs(r.x - x) > (r.width + width) / 2))
      roads.push({ x, d, width, y: trackBed(x, d) })
  }
  if (fork(d)) add(base(d), 8.8)
  if (spurAt(d)) add(trailX(d), 6.5)
  return roads
}


export type Visible = {
  index: number
  dist: number
  center: number
  size: number
  pixels: number
}
export function assess(t: Trip, z: number, hits: Visible[], hash: string) {
  const reject = (message: string) => ({ task: -1, message })
  if (t.free) return reject('Free Drive · Saved to gallery')
  if (z !== frontier(t)) return reject('Saved · Visit your open assignment')
  if (t.mode === 'drive' || Math.abs(t.px - road(t.pd)) > 46)
    return reject('Saved · Explore the area on foot')
  const best = hits
    .filter(
      (h) =>
        h.center < 0.72 && h.size > 0.018 && h.size < 1.15 && h.pixels >= 22,
    )
    .sort((a, b) => a.center - b.center)[0]
  if (!best) return reject('Saved · Frame a visible subject nearer the centre')
  const subject = chapters[z][best.index]
  if (best.dist < subject.min)
    return reject('Saved · Step back at least ' + subject.min + ' m')
  if (best.dist > subject.max) return reject('Saved · Explore closer')
  if (earned(t, z).some((f) => f.task === best.index || f.hash === hash))
    return reject('Saved · Already photographed')
  return { task: best.index, message: '✓ ' + subject.title }
}
