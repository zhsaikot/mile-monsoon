import { routeMark } from './route.ts'
import { terrainView } from './terrainView'
import { woodland } from './undergrowth'
let understory: ReturnType<typeof woodland>
import { fieldStudies } from './field'
import { hubStock, counterStock } from './shopGoods'
import {
  chapters,
  locate,
  zoneAt,
  gateRoads,
  type Visible,
  type Exposure,
} from './assignments'
let studies: ReturnType<typeof fieldStudies>
import { contactPose, sightline } from './valley'
import { channel, trailX } from './trip'
import { buildTrails } from './trails'
import { contact, spurs, atMouth, trackBed, clamp as limitValue } from './trip'
let trails: ReturnType<typeof buildTrails>
import { makeCabin } from './cabin'
let interior: ReturnType<typeof makeCabin> | undefined,
  reflectionAt = -1
import { life } from './life'
let updateLife: ReturnType<typeof life>
import { mist, shortcuts } from './trip'
import { rivers } from './river'
let water: ReturnType<typeof rivers>,
  seconds = 0
import { scenery, sights } from './sylhet'
let local: ReturnType<typeof scenery>
import { people } from './people'
let animate: ReturnType<typeof people>
import { Follow } from './motion'
const follow = new Follow()
let lastMode = ''
import { buildRover } from './rover'
import { surfaces, texture, grove, texturesReady, atmosphere } from './valley'
let optics: ReturnType<typeof atmosphere>
let dawn: T.Texture
let maps: ReturnType<typeof surfaces>
import { lite, overhead } from './lite'
import type { TrafficSimulation } from './traffic'
let trafficState: TrafficSimulation | undefined
export let lightweight = false
import * as T from 'three'
import {
  fork,
  base,
  road,
  terrain,
  height,
  km,
  routeEnd,
  routeStart,
  watersides,
  stops,
  obstacles,
  daylight,
  rainAt,
  clear,
  clamp,
  type Trip,
} from './trip'
import { opt } from './main'
export const places = [
  ['Pial · Guesthouse', -7, 2],
  ['Nazma Parvin · Fuel & supplies', 7, 8],
  ['Anila · Tea house', -7, routeMark(389)],
  ['Viewpoint bench', -9, routeMark(398)],
  ['Najmush Sakib · Post runner', 7, routeMark(395)],
  ['Rana Shanto · Jaintapur Bazar', -7, routeMark(1120)],
  ['Afran Sheikh Sujan · Workshop', 7, routeMark(1126)],
  ['Jaflong bench', -9, routeMark(1470)],
  ['Bichanakandi Camp', -7, routeMark(1770)],
].map(([label, x, d]) => ({
  label: String(label),
  x: road(+d) + Number(x),
  d: +d,
}))
places.push(...sights)
const chunks: { start: number; end: number; parts: T.Object3D[] }[] = []
const rear = new T.PerspectiveCamera(33, 2, 0.08, 570)
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(61, 1, 0.06, 570)
const sun = new T.DirectionalLight(0xffe0a0, 2.25),
  skyLight = new T.HemisphereLight(0xfff6e3, 0x81906d, 1.45)
const fog = new T.FogExp2(0xc7dfd4, 0.008)
const car = new T.Group(),
  body = new T.Group(),
  kit = new T.Group(),
  wheels: T.Group[] = [],
  brakes: T.Mesh[] = [],
  lamps: T.SpotLight[] = [],
  wipers: T.Mesh[] = []
let renderer: T.WebGLRenderer,
  sky: T.Mesh,
  rain: T.Points,
  previous = '',
  seed = 4221
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const wood = 0x764528,
  dark = 0x1e2828,
  cream = 0xffe4ae,
  red = 0xd44b23,
  orange = 0xe96820
const cube = new T.BoxGeometry(),
  round = new T.DodecahedronGeometry(1),
  pole = new T.CylinderGeometry(1, 1, 1, 12),
  cone = new T.ConeGeometry(1, 1, 8)
const materials = new Map<number, T.MeshStandardMaterial>()
function shape(
  p: T.Object3D,
  g: T.BufferGeometry,
  c: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  l: number,
) {
  if (!materials.has(c))
    materials.set(c, new T.MeshStandardMaterial({ color: c, roughness: 0.8 }))
  const m = new T.Mesh(g, materials.get(c))
  m.position.set(x, y, z)
  m.scale.set(w, h, l)
  p.add(m)
  m.castShadow = m.receiveShadow = true
  return m
}
function box(
  p: T.Object3D,
  c: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  l: number,
) {
  return shape(p, cube, c, x, y, z, w, h, l)
}
function sign(
  p: T.Object3D,
  name: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  color = '#194339',
) {
  const c = document.createElement('canvas')
  c.width = 512
  c.height = 128
  const ctx = c.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 512, 128)
  ctx.strokeStyle = ctx.fillStyle = '#fff1c6'
  ctx.lineWidth = 5
  ctx.strokeRect(6, 6, 500, 116)
  ctx.textAlign = 'center'
  ctx.font = 'bold 52px sans-serif'
  ctx.fillText(name, 256, 83, 477)
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  const mesh = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }),
  )
  mesh.position.set(x, y, z)
  p.add(mesh)
  return mesh
}
// A physical-looking road closure uses the same story boundary as the
// progressive brake. It is decorative; the existing progression rules remain authoritative.
const storyBarricades: T.Group[] = []
function buildStoryBarricades() {
  for (let n = 0; n < 3; n++) {
    const g = new T.Group()
    g.name = 'story-road-barricade-' + n
    const reflector = 0xffe4a7, hazard = 0xea6028
    for (const side of [-1, 1]) {
      box(g, 0x343c37, side * 4.6, .12, 0, 0.88, .24, 1.18)
      box(g, hazard, side * 4.6, .78, 0, .26, 1.48, .29)
      box(g, 0x352f25, side * 4.6, 1.54, 0, .37, .11, .36)
      const beacon = box(g, 0xffb64b, side * 4.6, 1.69, 0, .30, .25, .30)
      beacon.material = new T.MeshStandardMaterial({color:0xffb64b, emissive:0xff7f19, emissiveIntensity:.8})
    }
    for (const y of [.55, 1.12]) {
      box(g, 0xffe4a7, 0, y, 0, 9.5, .34, .16)
      for (let k = 0; k < 13; k++) {
        const m = box(g, k % 2 ? reflector : hazard, -4.55 + k * .7, y, .09, .64, .28, .03)
        if (k % 2 === 0) m.rotation.z = -.36
      }
    }
    sign(g, 'ROAD CLOSED', 0, 1.78, .10, 3.15, .79, '#a94425')
    g.visible = false
    scene.add(g)
    storyBarricades.push(g)
  }
}
function updateStoryBarricades(t: Trip, focus: number) {
  const roads = gateRoads(t)
  for (let i=0;i<storyBarricades.length;i++) {
    const g = storyBarricades[i], road = roads[i]
    g.visible = Boolean(road && Math.abs(road.d-focus)<125)
    if (g.visible) {
      g.position.set(road.x, road.y, -road.d)
      g.scale.x = road.width / 10
    }
  }
}
import { fleet } from './fleet'
let selectCar: Awaited<ReturnType<typeof fleet>>
async function vehicle() {
  scene.add(car)
  buildRover(
    car,
    body,
    wheels,
    brakes,
    lamps,
    wipers,
    maps.env,
    dawn,
    maps.canopy.map!,
  )
  sign(body, 'MM   042', 0.47, 0.827, 2.344, 0.59, 0.158, '#c98017')
  sign(body, 'T A M A R', -0.087, 2.021, 2.32, 0.67, 0.113, '#142124')
  selectCar = await fleet(
    scene,
    { root: car, body, wheels, brakes },
    lamps,
    maps.env,
  )
}
function strip(
  from: number,
  to: number,
  path: (d: number) => number,
  left: number,
  right: number,
  y: number,
  color: number,
  ground = false,
) {
  const uvs: number[] = [],
    pos: number[] = [],
    idx: number[] = [],
    colors: number[] = []
  const offsets: number[] = [],
    cuts: number[] = []
  const roadbed = color === 0x505455
  const paint = color === 0xeaddb9
  const n = ground
    ? watersides.some((d) => d >= from - 122 && d <= to + 122)
      ? 320
      : 112
    : roadbed
      ? 20
      : 1
  for (let d = from; d <= to; d += 2) {
    const center = ground ? trailX(d) : 0
    for (let i = 0; i <= n; i++) {
      const x = path(d) + left + ((right - left) * i) / n
      if (ground) {
        offsets.push(x - center)
        cuts.push(limitValue((center - road(d) - 13) / 12, 0, 1))
      }
      pos.push(x, (ground ? terrain(x, d) : height(d)) + y, -d)
      const lateral = left + ((right - left) * i) / n
      const scale = ground ? 6 : roadbed || paint ? 4.6 : 3.4
      uvs.push(lateral / scale, d / scale)
      const track = Math.pow(Math.sin(lateral * 1.37), 6)
      const c = new T.Color(
        ground || roadbed
          ? 0xffffff
          : paint
            ? 0xfff4cf
            : color === 0x72452d
              ? 0x8b6957
              : 0xd0bfa6,
      )
      c.multiplyScalar(
        roadbed
          ? 0.89 - 0.18 * track + 0.045 * Math.sin(d * 0.68) + 0.056 * rand()
          : ground
            ? 0.7 + rand() * 0.48
            : 0.91 + rand() * 0.09,
      )
      colors.push(c.r, c.g, c.b)
      if (d === from || !i) continue
      const a = pos.length / 3 - 1
      idx.push(a - n - 2, a - n - 1, a, a, a - 1, a - n - 2)
    }
  }
  const g = new T.BufferGeometry()

  if (ground) g.setAttribute('cutWidth', new T.Float32BufferAttribute(cuts, 1))
  if (ground)
    g.setAttribute('trailOffset', new T.Float32BufferAttribute(offsets, 1))
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
  g.setIndex(idx)
  if (ground)
    groundTiles.push({ start: from, end: to, select: terrainView(g, n) })
  g.computeVertexNormals()
  const m = new T.Mesh(
    g,
    ground
      ? maps.grass
      : roadbed
        ? maps.asphalt
        : paint
          ? maps.stripe
          : path === base
            ? maps.earth
            : maps.verge,
  )
  scene.add(m)
  m.receiveShadow = true
  chunks.push({ start: from, end: to, parts: [m] })
}
const groundTiles: {
  start: number
  end: number
  select: ReturnType<typeof terrainView>
}[] = []
const frustum = new T.Frustum(),
  reflected = new T.Frustum(),
  vp = new T.Matrix4(),
  flip = new T.Matrix4()
function selectGround(eye: T.Camera, focus: number, range: number) {
  eye.updateMatrixWorld()
  vp.multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse)
  frustum.setFromProjectionMatrix(vp)
  // A planar water reflection uses the same view with world Y mirrored.
  const river = watersides.find((d) => Math.abs(focus - d) < 220)
  if (river !== undefined) {
    flip.makeScale(1, -1, 1).setPosition(0, 2 * channel(river)!.level, 0)
    reflected.setFromProjectionMatrix(vp.multiply(flip))
  }
  for (const { start, end, select } of groundTiles) {
    if (start >= focus + range || end <= focus - range) continue
    select(
      frustum,
      river === undefined ? null : reflected,
      Math.max(0, Math.floor((focus - range - start) / 2)),
      Math.min((end - start) / 2, Math.ceil((focus + range - start) / 2)),
    )
  }
}
function landscape() {
  for (let j = -200; j < routeEnd + 200; j += 200) {
    strip(j, j + 200, () => 45, -210, 210, -0.15, 0x739442, true)
    if (j > routeEnd) continue
    const a = Math.max(routeStart - 4, j),
      b = Math.min(routeEnd + 4, j + 200)
    strip(a, b, road, -5.35, 5.35, 0.01, 0xb89c73)
    strip(a, b, road, -4.6, 4.6, 0.04, 0x505455)
    for (const s of [-4.2, 4.2]) strip(a, b, road, s, s + 0.1, 0.06, 0xeaddb9)
  }
  trails = buildTrails(scene, maps)
  for (const d of km.filter((d) => d !== routeMark(660)))
    strip(d - 14, d + 18, road, -11, 11, 0, 0xc3a379)
  water = rivers(scene, maps.verge, opt.quality === 'Low')
  for (let j = -100; j < routeEnd + 100; j += 100) {
    const start = scene.children.length
    const batches = new Map<T.BufferGeometry, T.InstancedMesh>(),
      dummy = new T.Object3D()
    function add(
      g: T.BufferGeometry,
      col: number,
      x: number,
      y: number,
      d: number,
      w: number,
      h: number,
      l: number,
      rot = 0,
      tilt = 0,
    ) {
      if (!batches.has(g)) {
        const mesh = new T.InstancedMesh(
          g,
          g === round ? maps.stone : new T.MeshStandardMaterial(),
          j >= routeMark(3600) && j < routeMark(4000) ? 650 : 350,
        )
        mesh.count = 0
        mesh.castShadow = mesh.receiveShadow = true
        scene.add(mesh)
        batches.set(g, mesh)
      }
      const m = batches.get(g)!
      dummy.position.set(x, y, -d)
      dummy.scale.set(w, h, l)
      dummy.rotation.set(0, rot, tilt)
      dummy.updateMatrix()
      m.setMatrixAt(m.count, dummy.matrix)
      m.setColorAt(m.count++, new T.Color(col))
    }
    grove(scene, j, maps, rand)
    // Harvest fields between the flooded forest and the tea country.
    if (j >= routeMark(3600) && j < routeMark(4000)) {
      for (let d = j; d < j + 100; d += 2) {
        for (let k = 0; k < 4; k++) {
          const x = road(d) - 12 - k * 8
          add(
            cube,
            [0xb4b649, 0x97af37, 0xccb34c, 0x8da439][
              (k + Math.floor(d / 36)) % 4
            ],
            x,
            height(d) - 0.09,
            d,
            8.2,
            0.65,
            2.05,
          )
          add(cube, 0x706227, x + 3.91, height(d), d, 0.31, 0.74, 2.12)
        }
      }
    }
    // Weathered roadside fencing and delineators frame the tea estate and the river.
    for (let d = j; d < j + 100; d += 4) {
      if (!(
        (d > 16 && d < 87) ||
        (d > routeMark(245) && d < routeMark(366)) ||
        (d > routeMark(1380) && d < routeMark(1450))
      ))
        continue
      const x = road(d) - 5.74,
        y = height(d)
      add(cube, 0x5f4939, x, y + 0.49, d, 0.122, 1.13, 0.13)
      const dx = road(d + 4) - road(d),
        dy = height(d + 4) - y
      for (const offset of [0.45, 0.89]) {
        add(
          cube,
          0x89684b,
          x + dx * 0.5,
          y + dy * 0.5 + offset,
          d + 2,
          0.082,
          0.139,
          Math.hypot(dx, 4) + 0.1,
          -Math.atan2(dx, 4),
        )
      }
    }

    for (let d = j; d < j + 100; d += 2) {
      const x = road(d),
        y = height(d),
        a = Math.atan(road(d + 1) - x)
      if (d >= routeStart && d <= routeEnd && d % 10 === 0)
        add(cube, 0xffdb83, x, y + 0.075, d, 0.13, 0.02, 3, -a)
      for (const s of [-1, 1]) {
        if (s > 0 && atMouth(d)) continue
        if (
          d % 14 === 0 &&
          (!fork(d) || s === 1) &&
          km.every((k) => Math.abs(d - k) > 18)
        ) {
          add(cube, cream, x + s * 5.2, y + 0.4, d, 0.17, 1, 0.17)
          add(cube, dark, x + s * 5.2, y + 0.72, d, 0.18, 0.22, 0.18)
        }
        if (rand() < 0.61 && km.every((k) => Math.abs(k - d) > 15)) {
          const xx = x + s * (6.2 + rand() * 4)
          add(
            round,
            0xffffff,
            xx,
            y - 0.21,
            d,
            0.6 + rand(),
            0.32 + rand() * 0.66,
            0.69 + rand(),
            rand() * 3,
          )
        }
      }
    }
    chunks.push({ start: j, end: j + 100, parts: scene.children.slice(start) })
  }
  for (const [i, p] of spurs.entries()) {
    for (const [d, dir] of [
      [p.start, 1],
      [p.end, -1],
    ]) {
      const z = d + dir * 10,
        x = road(z) + 6.7
      box(scene, wood, x, height(z) + 1.06, -z, 0.15, 2.5, 0.15)
      sign(
        scene,
        'T' + (i + 1) + '   ' + p.name,
        x,
        height(z) + 2.1,
        -z,
        4,
        0.84,
      ).rotation.y = dir === 1 ? 0 : Math.PI
    }
  }
  const hill = new T.SphereGeometry(1, 22, 15)
  for (let i = 0; i < (routeEnd + 200) / 33; i++) {
    const x = (i % 2 ? 1 : -1) * (125 + rand() * 75)
    if (i * 33 > routeMark(6100) && x < 0) continue
    shape(
      scene,
      hill,
      0x396e62,
      Math.sign(x) * (Math.abs(x) + (x > 0 ? 143 : 50)),
      -58,
      -i * 33,
      75,
      80 + rand() * 28,
      112,
    )
  }
}
function hubs() {
  for (const [i, { x, d, label }] of places.slice(0, 9).entries()) {
    const y = height(d),
      s = Math.sign(x - road(d)),
      g = new T.Group()
    g.position.set(x, y, -d)
    scene.add(g)
    if (i === 3 || i === 7 || i === 8) {
      for (const z of [-0.9, 0.9]) box(g, wood, 0, 0.24, z, 0.47, 0.55, 0.14)
      for (const xx of [-0.24, 0, 0.24])
        box(g, 0xa46832, xx, 0.57, 0, 0.21, 0.1, 2.38)
      box(g, wood, 0.32, 0.92, 0, 0.08, 0.48, 2.38)
      obstacles.push([x, d, 0.38, 1.2])
      if (i === 8) {
        scene.add(kit)
        kit.position.set(x - 2, y, -d - 4)
        for (const z of [-0.24, 0.24])
          box(kit, wood, 2.6, 0.25, z, 0.62, 0.54, 0.08)
        box(kit, 0xa35b29, 2.6, 0.55, 0, 0.72, 0.11, 0.7)
        box(kit, 0xa35b29, 2.9, 0.89, 0, 0.11, 0.72, 0.7)
        shape(kit, cone, 0xff9635, 0, 1, 0, 2.3, 2.3, 2.3)
        box(kit, dark, 0, 0.54, 1.42, 0.83, 1, 0.28)
        const glow = new T.PointLight(0xff9736, 12, 7)
        glow.position.set(1, 1, 2)
        kit.add(glow)
        box(kit, 0xffce76, 1, 0.53, 2, 0.3, 0.6, 0.3)
      }
    } else {
      const c = [0xdf995a, 0xa54c2c, 0x61978b, 0, 0xa45232, 0xe9b762, 0x689998][
        i
      ]
      const cabin = box(g, c, s * 5, 1.63, 0, 4, 3.7, 7)
      cabin.material = new T.MeshStandardMaterial({
        map: maps.planks,
        color: 0xffd6a7,
      })
      for (const n of [-1, 1]) {
        box(g, wood, s * 5, 1.8, n * 3.52, 3.98, 0.19, 0.09)
        box(g, wood, s * 5, 0.35, n * 3.52, 3.98, 0.19, 0.09)
        for (const off of [-1, 1])
          box(g, wood, s * 5 + off * 1.9, 1.65, n * 3.52, 0.14, 3.42, 0.13)
      }
      obstacles.push([x + s * 5, d, 2, 3.5])
      for (const side of [-1, 1]) {
        box(g, 0x314d4a, s * 2.97, 1.74, side * 2, 0.12, 1.5, 1.56)
        for (const z of [-0.7, 0, 0.7])
          box(g, cream, s * 2.89, 1.74, 2 * side + z, 0.1, 1.6, 0.07)
        box(g, wood, s * 1.6, 1.6, side * 3, 0.16, 3.7, 0.16)
        const roof = box(
          g,
          i % 2 ? 0xa34527 : 0x345351,
          s * 4,
          3.82,
          side * 2,
          6.5,
          0.18,
          4.65,
        )
        roof.material = roof.material.clone()
        roof.material.map = maps.iron
        roof.material.metalness = 0.3
        roof.rotation.x = side * 0.34
      }
      box(g, wood, s * 2.91, 1.14, 0, 0.2, 2.45, 1.35)
      box(g, wood, s * 1.24, 0.49, 0, 0.8, 0.92, 4)
      obstacles.push([x + s * 1.24, d, 0.42, 2])
      for (let k = 0; k < 11; k++)
        box(
          g,
          k % 2 ? cream : red,
          s * 0.88,
          2.94,
          k * 0.58 - 2.9,
          1.64,
          0.13,
          0.59,
        ).rotation.z = s * 0.24
      sign(g, label.split(' · ')[1], s * 0.91, 2.38, 0, 4, 0.92).rotation.y =
        (-s * Math.PI) / 2
      const kind = hubStock[i]
      if (kind) {
        const stock = counterStock(kind)
        stock.position.set(s * 1.24, .95, 0)
        stock.rotation.y = s > 0 ? Math.PI : 0
        g.add(stock)
      }
      obstacles.push([x, d, 0.34, 0.32])
    }
    // Align the small proprietor placard with the shopfront instead of
    // letting it intersect the large category sign.
    const shop = Boolean(hubStock[i])
    sign(
      g,
      label.split(' · ')[0],
      shop ? s * .88 : 0,
      shop ? 1.76 : 2.11,
      shop ? 0 : .6,
      label.split(' · ')[0].length > 9 ? 2.1 : 1.15,
      shop ? .25 : .29,
      '#133b32',
    ).rotation.y = shop ? (-s * Math.PI) / 2 : 0
  }
  for (const [i, d] of km.entries()) {
    const x = road(d - 21) + 5.8
    box(scene, wood, x, height(d - 21) + 1, 21 - d, 0.13, 2.7, 0.13)
    sign(scene, stops[i], x, height(d - 21) + 2.27, 21 - d, 4, 0.89)
  }
  sign(
    scene,
    '↖ RIDGE  •  MUD     |     PAVED ↗',
    road(routeMark(526)) + 0.5,
    height(routeMark(526)) + 4,
    -routeMark(526),
    9,
    1.4,
  )
  for (const s of [-1, 1])
    box(scene, wood, road(routeMark(526)) + s * 5, height(routeMark(526)) + 2, -routeMark(526), 0.17, 4.8, 0.17)
}
const v = new T.Vector3(),
  aim = new T.Vector3(),
  target = new T.Vector3(),
  look = new T.Vector3()
export async function setup() {
  if (renderer || lightweight) return texturesReady()
  const element = document.createElement('canvas')
  const context = location.search.includes('lite')
    ? null
    : element.getContext('webgl2', {
        antialias: opt.quality !== 'Low',
        preserveDrawingBuffer: true,
      })
  const ext = context?.getExtension('WEBGL_debug_renderer_info')
  const software =
    ext &&
    /swiftshader|llvmpipe/i.test(
      context?.getParameter(ext.UNMASKED_RENDERER_WEBGL),
    )
  if (!context || (software && !location.search.includes('3d'))) {
    lightweight = true
    document.querySelector('#world')!.replaceChildren(lite)
    places.slice(0, 9).forEach(({ x, d }, i) => {
      const s = Math.sign(x - road(d))
      if ([3, 7, 8].includes(i)) obstacles.push([x, d, 0.38, 1.2])
      else
        obstacles.push(
          [x + s * 5, d, 2, 3.5],
          [x + s * 1.24, d, 0.42, 2],
          [x, d, 0.34, 0.32],
        )
    })
    return
  }
  renderer = new T.WebGLRenderer({
    canvas: element,
    context,
    antialias: opt.quality !== 'Low',
    preserveDrawingBuffer: true,
  })
  document.querySelector('#world')!.append(renderer.domElement)
  await document.fonts.load('700 20px Sylhet', 'সিলেট').catch(() => {})
  maps = surfaces(scene)
  optics = atmosphere(scene, camera)
  dawn = texture('./dawn.webp')
  renderer.shadowMap.type = T.PCFShadowMap
  scene.add(sun, sun.target, skyLight)
  scene.fog = fog
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(opt.quality === 'High' ? 2048 : 1024)
  sun.shadow.bias = -0.00024
  sun.shadow.radius = 2
  sun.shadow.normalBias = 0.04
  Object.assign(sun.shadow.camera, {
    left: -32,
    right: 32,
    top: 32,
    bottom: -32,
    near: 0.5,
    far: 145,
  })
  sky = new T.Mesh(
    new T.SphereGeometry(470, 48, 24),
    new T.ShaderMaterial({
      side: T.BackSide,
      uniforms: {
        horizon: { value: fog.color },
        upper: { value: new T.Color(0xffffff) },
        skyMap: { value: dawn },
      },
      vertexShader:
        'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 p;uniform sampler2D skyMap;uniform vec3 horizon,upper;void main(){

 vec3 n=normalize(p);
 float u=atan(n.x,-n.z)/3.14159265+.567;
 vec2 st=vec2(1.-abs(mod(u,2.)-1.),clamp(.119+asin(n.y)*.83,.008,.99));
 vec3 c=texture2D(skyMap,st).rgb*upper;
 c=mix(horizon,c,smoothstep(-.06,.112,n.y));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
    }),
  )
  sky.renderOrder = 1000
  scene.add(sky)
  const points = Array.from({ length: 3600 }, () => rand() * 36 - 18)
  rain = new T.Points(
    new T.BufferGeometry().setAttribute(
      'position',
      new T.Float32BufferAttribute(points, 3),
    ),
    new T.PointsMaterial({
      color: 0xe3f4ff,
      size: 0.075,
      transparent: true,
      opacity: 0.7,
    }),
  )
  scene.add(rain)
  landscape()
  understory = woodland(scene)
  hubs()
  updateLife = life(scene)
  animate = people(scene, places)
  local = scenery(scene, maps.stone.map)
  studies = fieldStudies(scene)
  buildStoryBarricades()
  await Promise.all([vehicle(), texturesReady()])
}
const solarTint = new T.Color()
let lastWeather = '',
  frame = 0,
  adaptive = 1
export function scaleResolution(scale: number) {
  if (adaptive === scale) return
  adaptive = scale
  previous = ''
}
function forestRange() {
  return opt.quality === 'Low' ? 145 : opt.quality === 'Medium' ? 214 : 405
}
export function render(
  t: Trip,
  cam: number,
  yaw: number,
  pitch: number,
  braking: boolean,
  snap = false,
  dt = 1 / 60,
  binocular = false,
  route = '',
  traffic?: TrafficSimulation,
) {
  trafficState = traffic
  if (lightweight) return overhead(t, places, cam, yaw, braking, binocular, undefined, traffic)
  seconds += dt
  animate(t, dt, seconds)
  const focus = t.mode === 'drive' ? t.d : t.pd
  studies(focus)
  updateStoryBarricades(t, focus)
  updateLife(t, focus, seconds)
  local(focus, t.time, seconds, t)
  const range = rainAt(t) ? 135 : forestRange()
  for (const { start, end, parts } of chunks)
    for (const m of parts) {
      const limit =
        m instanceof T.Mesh && m.material === maps.understory
          ? opt.quality === 'Low'
            ? 55
            : 120
          : range
      m.visible = start < focus + limit && end > focus - limit
    }
  const q = opt.quality,
    key = [innerWidth, innerHeight, q].join()
  if (previous !== key) {
    previous = key
    camera.aspect = innerWidth / innerHeight
    camera.fov = camera.aspect < 1 ? 62 : 54
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(
      adaptive *
        Math.min(
          devicePixelRatio,
          q === 'High' ? 1.7 : q === 'Low' ? 0.7 : 0.92,
        ),
    )
    renderer.setSize(innerWidth, innerHeight)
    renderer.shadowMap.enabled = q !== 'Low'
  }
  const seated = t.mode === 'drive' && cam === 2
  const fov = seated
    ? camera.aspect < 1
      ? 90
      : 72
    : binocular
      ? 23
      : camera.aspect < 1
        ? 62
        : 54
  if (camera.fov !== fov) {
    camera.fov = fov
    camera.updateProjectionMatrix()
  }
  const wet = rainAt(t),
    light = daylight(t.time),
    night = light < 0.45
  maps.forest.weather.value.set(opt.motion ? 0 : seconds, wet ? 1 : 0, light)
  understory(t, focus, opt.motion ? 0 : seconds, light, wet, q === 'Low')
  trails(t, focus, wet, seconds, dt)
  maps.earth.envMapIntensity = wet ? 0.67 : 0.29
  maps.stone.roughness = wet ? 0.61 : 0.86
  maps.stone.envMapIntensity = wet ? 0.38 : 0.16
  maps.stone.color.set(wet ? 0xb4aba0 : 0xeee4d4)
  const mood = q + wet + Math.floor(t.time * 2)
  if (lastWeather !== mood) {
    lastWeather = mood
    const warmth = Math.min(1, 4 * light * (1 - light))
    const shade = (
      target: T.Color,
      dark: number,
      day: number,
      gold: number,
    ) => {
      target.set(dark).lerp(solarTint.set(day), light)
      if (!wet) target.lerp(solarTint.set(gold), warmth * 0.73)
    }
    shade(
      fog.color,
      wet ? 0x263449 : 0x384663,
      wet ? 0x819699 : 0xffdfb1,
      0xffad71,
    )
    shade(maps.canopy.color, 0x3c4d6a, wet ? 0xb3c3c1 : 0xffffff, 0xffbd8a)
    maps.understory.color.copy(maps.canopy.color)
    fog.density = (wet ? 0.017 : q === 'Low' ? 0.013 : 0.007) + mist(t) * 0.022
    shade(
      (sky.material as T.ShaderMaterial).uniforms.upper.value,
      0x15233b,
      wet ? 0x6588a0 : 0xfff9f2,
      0xff844e,
    )
    maps.asphalt.roughness = wet ? 0.37 : 0.76
    maps.asphalt.envMapIntensity = wet ? 0.91 : 0.37
    shade(sun.color, 0x98b5f3, 0xffd19a, 0xff9146)
    sun.intensity = 0.12 + light * (wet ? 0.37 : 3.24)
    skyLight.color.set(0xc9defe)
    skyLight.groundColor.set(0x796853)
    skyLight.intensity = 0.46 + light * 0.97
  }
  const wooded = Math.min(
    1,
    Math.max(
      0,
      (Math.abs((t.mode === 'drive' ? t.x : t.px) - road(focus)) - 14) / 38,
    ),
  )
  fog.density =
    (wet ? 0.017 : q === 'Low' ? 0.013 : 0.007) +
    mist(t) * 0.022 +
    wooded * 0.003
  maps.grass.color.set(wet ? 0x688645 : 0x94bc5c)
  maps.grass.roughness = wet ? 0.55 : 1
  water(focus, t.time, seconds, fog.color, t)
  rain.visible = wet
  kit.visible = t.tent
  sun.target.position.set(
    t.mode === 'drive' ? t.x : t.px,
    trackBed(t.mode === 'drive' ? t.x : t.px, focus),
    -focus,
  )
  sun.position
    .copy(sun.target.position)
    .add(
      v.set(
        42 * Math.cos(((t.time - 360) * Math.PI) / 720),
        17 + light * 21,
        -45,
      ),
    )
  const a = t.a,
    s = Math.sin(a),
    c = Math.cos(a),
    y = trackBed(t.x, t.d) + 0.07
  const {
    root: car,
    body,
    wheels,
    brakes,
  } = selectCar(opt.vehicle, t, focus, opt.quality === 'Low', opt, traffic)
  contactPose.value.set(t.x, t.d, c, s)
  car.position.set(t.x, y, -t.d)
  car.rotation.y = -a
  const slope = Math.atan(
    (trackBed(t.x + s, t.d + c) - trackBed(t.x - s, t.d - c)) / 2,
  )
  // Sample each tyre in world coordinates. Fit the sprung body to the contact plane.
  let mean = 0,
    pitchForce = 0,
    rollForce = 0,
    lengthSq = 0,
    widthSq = 0
  const spring =
    snap || opt.motion ? 1 : -Math.expm1(-dt * (opt.vehicle === 1 ? 7 : 10))
  wheels.forEach((g) => {
    const { x, z } = g.position
    const d = t.d - s * x - c * z
    const wx = t.x + c * x - s * z
    // The tyre rolls onto a lip before its hub reaches the top.
    let groundY = contact(wx, d, t.ruts)
    if (t.x > road(t.d) + 5) {
      for (const span of [-0.26, 0.26]) {
        groundY = Math.max(
          groundY,
          contact(wx + s * span, d + c * span, t.ruts) - 0.094,
        )
      }
    }
    const delta = groundY - trackBed(t.x, t.d)
    mean += delta
    pitchForce -= delta * z
    rollForce += delta * x
    lengthSq += z * z
    widthSq += x * x
    const radius = g.userData.radius ?? 0.457
    const target =
      radius + 0.06 + delta + trackBed(t.x, t.d) - y - (32 - t.psi) * 0.0011
    g.position.y +=
      (target - g.position.y) * (snap || opt.motion ? 1 : -Math.expm1(-dt * 45))
    g.rotation.order = 'YXZ'
    g.rotation.y = z > 0 ? 0 : -t.steer * 0.42
    g.rotation.x -= ((t.v + (Math.sign(t.v) || 1) * t.slip * 5) * dt) / radius
  })
  const compression = limitValue(mean / Math.max(1, wheels.length), -0.22, 0.58)
  body.position.y += (compression - body.position.y) * spring
  body.rotation.x +=
    (Math.atan(pitchForce / Math.max(0.1, lengthSq)) +
      (braking && t.v > 1 ? -0.035 : 0) -
      body.rotation.x) *
    spring
  body.rotation.z +=
    (limitValue(Math.atan(rollForce / Math.max(0.1, widthSq)), -0.46, 0.46) +
      t.steer * t.v * 0.001 -
      body.rotation.z) *
    spring
  brakes.forEach((m) =>
    (m.material as T.MeshStandardMaterial).emissive.set(
      braking ? 0xff2800 : 0x9e0800,
    ),
  )
  lamps.forEach((l) => {
    l.intensity = t.lights || night ? 188 : wet ? 66 : 0
    l.angle = wet ? 0.53 : 0.45
    l.target.position.y = -0.52 + body.rotation.x * 10
  })
  wipers.forEach(
    (w) => (
      (w.visible = cam !== 1),
      (w.rotation.z = wet ? 0.85 + 0.8 * Math.sin(frame * 0.13) : 0)
    ),
  )
  const drive = t.mode === 'drive',
    angle =
      (drive ? t.a : t.pa) +
      yaw +
      (drive && cam === 0 && !opt.motion
        ? 0.285 * Math.max(0, 1 - t.distance / 26) ** 2
        : 0),
    dx = Math.sin(angle),
    dz = -Math.cos(angle)
  body.visible =
    !drive || cam === 0 || cam >= 3 || (cam === 1 && Math.abs(yaw) < 0.65)
  wheels.forEach((w) => (w.visible = body.visible))
  const state = t.mode + (drive ? cam : '')
  if (drive && cam >= 3) {
    const side = cam === 3 ? -1 : 1
    camera.position
      .set(side * 1.62, 0.85 + body.position.y - 0.81 * Math.tan(slope), 0.81)
      .applyQuaternion(car.quaternion)
      .add(car.position)
    aim
      .set(side * 1.08, 0.39 + body.position.y + 1.62 * Math.tan(slope), -1.62)
      .applyQuaternion(car.quaternion)
      .add(car.position)
  } else if (!drive || cam === 0) {
    const seat =
      t.mode === 'sit'
        ? [places[3], places[7], places[8]].find(
            (p) => Math.hypot(p.x - t.px, p.d - t.pd) < 4,
          )
        : undefined
    const target = seat ? { ...t, px: seat.x, pd: seat.d } : t
    const arm = follow.update(
      target,
      angle,
      pitch,
      t.mode === 'boat'
        ? 9.4
        : drive
          ? 8.3 + Math.max(0, 1 - camera.aspect) * 5
          : 4.1,
      dt,
      snap || lastMode !== state || opt.motion,
    )
    camera.position.set(arm.x, arm.y, -arm.d)
    if (t.mode === 'boat' && Math.abs(t.pd - routeMark(3350)) < 80)
      camera.position.y = Math.min(camera.position.y, 7.94)
    if (t.mode === 'boat' && Math.abs(arm.d - 22) < 4)
      camera.position.y = Math.min(camera.position.y, 2.6)
    aim.set(
      drive ? t.x : target.px,
      arm.aimY + (drive ? 0.88 : 0),
      drive ? -t.d : -target.pd,
    )
  } else {
    const off = cam === 1 ? 1.31 : 0.36
    camera.position.set(
      t.x + s * off,
      y + (cam === 1 ? 1.798 + slope * off : 1.89),
      -t.d - c * off,
    )
    aim.copy(camera.position).add(v.set(dx, pitch - 0.06 + slope, dz))
  }
  if (seated) {
    if (interior?.id !== opt.vehicle) {
      interior?.dispose()
      interior = makeCabin(opt.vehicle)
      reflectionAt = -1
    }
    const { eye, mirror, seatX, seatY } = interior
    eye.fov = fov
    eye.aspect = camera.aspect
    eye.updateProjectionMatrix()
    eye.rotation.set(pitch - 0.19, -yaw, 0, 'YXZ')
    const turn = (1 - Math.cos(yaw)) * 0.5
    eye.position.set(-Math.min(0.29, seatX) * turn, 0, -0.065 * turn)
    camera.position
      .set(seatX, seatY + body.position.y, -0.14)
      .add(eye.position)
      .applyQuaternion(car.quaternion)
      .add(car.position)
    camera.quaternion
      .copy(car.quaternion)
      .multiply(
        opt.motion
          ? new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), slope)
          : body.quaternion,
      )
      .multiply(eye.quaternion)
    if (snap || state !== lastMode || seconds - reflectionAt > 0.09) {
      reflectionAt = seconds
      rear.position.copy(car.position)
      rear.position.y += seatY
      rear.rotation.set(0, Math.PI - t.a, 0)
      rear.aspect = mirror.width / mirror.height
      rear.updateProjectionMatrix()
      sky.position.copy(rear.position)
      sightline.value.w = 0
      maps.forest.update(
        rear,
        focus,
        Math.min(145, range),
        sightline.value,
        sun,
      )
      renderer.setRenderTarget(mirror)
      selectGround(rear, focus, range)
      renderer.render(scene, rear)
      renderer.setRenderTarget(null)
    }
  } else camera.lookAt(aim)
  if (drive && !opt.motion && traffic && traffic.shake > .01) {
    const q = traffic.shake * .085
    camera.position.x += Math.sin(seconds * 65) * q
    camera.position.y += Math.cos(seconds * 49) * q * .63
    camera.rotateZ(Math.sin(seconds * 51) * q * .2)
  }
  sightline.value.set(t.x, y + 1.42, -t.d, drive && cam === 0 ? 1 : 0)
  maps.forest.update(camera, focus, range, sightline.value, sun)
  lastMode = state
  sky.position.copy(camera.position)
  rain.position.copy(camera.position)
  rain.position.y -= (frame++ * 0.36) % 12
  optics(wet, night)
  selectGround(camera, focus, range)
  renderer.render(scene, camera)
  if (seated) interior!.draw(renderer, t, light, wet, seconds, opt.paint, route)
}
export const canvas = () => (lightweight ? lite : renderer.domElement)

// A separate eye-level camera leaves the vehicle rigs and mirror untouched.
// Compare the frozen frame with each candidate removed. Occluded subjects
// produce no changed pixels, even when their coordinates are inside the frustum.
const lens = new T.PerspectiveCamera(55, 1, 0.055, 570)
export function compose(t: Trip, e: Exposure, verify = false) {
  const source = canvas(),
    aspect = source.width / source.height
  const fov =
    (2 *
      Math.atan(
        Math.tan(
          ((e.lens === 'Wide' ? 76 : e.lens === 'Tele' ? 24 : 52) * Math.PI) /
            360,
        ) / e.zoom,
      ) *
      180) /
    Math.PI
  const view = { fov, heading: e.heading, tilt: e.tilt }
  const hidden: T.Object3D[] = []
  const draw = (omit?: string) => {
    if (lightweight)
      return overhead(t, places, 0, 0, false, false, { ...view, omit }, trafficState)
    const o = omit ? scene.getObjectByName('study-' + omit) : null
    if (o) o.visible = false
    selectGround(lens, t.pd, rainAt(t) ? 135 : forestRange())
    renderer.render(scene, lens)
    if (o) o.visible = true
  }
  if (!lightweight) {
    lens.aspect = aspect
    lens.fov = fov
    lens.updateProjectionMatrix()
    const y =
      t.mode === 'boat'
        ? channel(t.pd)!.level + 1.56
        : terrain(t.px, t.pd) + (t.mode === 'sit' ? 1.22 : 1.63)
    lens.position.set(t.px, y, -t.pd)
    lens.rotation.set(e.tilt, -e.heading, 0, 'YXZ')
    lens.updateMatrixWorld()
    scene.traverseVisible((o) => {
      if (o.userData.privatePortrait) hidden.push(o)
    })
    hidden.forEach((o) => (o.visible = false))
    sightline.value.w = 0
    maps.forest.update(lens, t.pd, forestRange(), sightline.value, sun)
  }
  const hits: Visible[] = []
  try {
    draw()

    const cmp = document.createElement('canvas')
    cmp.width = 420
    cmp.height = Math.round(420 / aspect)
    const ct = cmp.getContext('2d', { willReadFrequently: true })!
    function pixels() {
      ct.drawImage(source, 0, 0, cmp.width, cmp.height)
      return ct.getImageData(0, 0, cmp.width, cmp.height).data
    }
    const original = verify ? pixels() : null
    for (const [index, item] of (chapters[zoneAt(t.pd)] ?? []).entries()) {
      const s = locate(item, t)
      if (s.kind === 'boat' && t.mode === 'boat') continue
      const dx = s.x - t.px,
        dd = s.d - t.pd,
        dist = Math.hypot(dx, dd)
      if (dist > s.max + 6) continue
      let x, y, size
      if (lightweight) {
        const z =
          (55 / fov) * Math.min(source.width / 32, source.height / 29) * 1.32
        x =
          (2 * z * (dx * Math.cos(e.heading) - dd * Math.sin(e.heading))) /
          source.width
        y =
          (2 *
            z *
            (9 +
              e.tilt * 12 -
              dx * Math.sin(e.heading) -
              dd * Math.cos(e.heading))) /
          source.height
        size = (s.radius * z) / source.height
      } else {
        const o = scene.getObjectByName('study-' + s.key)
        if (!o?.visible) continue
        const point = new T.Vector3(s.x, s.y, -s.d).project(lens)
        if (point.z > 1 || point.z < 0) continue
        x = point.x
        y = -point.y
        size =
          s.radius / Math.max(dist, 1) / (2 * Math.tan((fov * Math.PI) / 360))
      }
      const center = Math.max(Math.abs(x), Math.abs(y))
      if (center > 0.75) continue
      if (!original) {
        hits.push({ index, dist, center, size, pixels: 0 })
        continue
      }
      draw(s.key)
      const other = pixels()
      let changed = 0
      const cx = ((x + 1) * cmp.width) / 2,
        cy = ((y + 1) * cmp.height) / 2,
        r = Math.max(8, size * cmp.height * 1.55)
      for (
        let j = Math.max(0, Math.floor(cy - r));
        j < Math.min(cmp.height, cy + r);
        j++
      )
        for (
          let i = Math.max(0, Math.floor(cx - r));
          i < Math.min(cmp.width, cx + r);
          i++
        ) {
          const k = (i + j * cmp.width) * 4
          if (
            Math.abs(original[k] - other[k]) +
              Math.abs(original[k + 1] - other[k + 1]) +
              Math.abs(original[k + 2] - other[k + 2]) >
            40
          )
            changed++
        }
      hits.push({ index, dist, center, size, pixels: changed })
    }
    if (verify) draw()
    return hits
  } finally {
    hidden.forEach((o) => (o.visible = true))
  }
}

// Render a brief external shot before switching to the optical view.
// The character and kit are hidden by compose() in the final photograph.
const portraitLens = new T.PerspectiveCamera(37, 1, 0.03, 570)
export function raiseCamera(t: Trip, raise: number) {
  if (lightweight) return
  const actor = animate(t, 0, seconds, raise)
  const eye = portraitLens
  eye.aspect = canvas().width / canvas().height
  eye.updateProjectionMatrix()
  const scale = Math.max(1, 0.79 / eye.aspect)
  const y = t.mode === 'walk' ? 1.15 + 0.21 * raise : 1.04 + 0.08 * raise
  const offset = new T.Vector3(
    -0.84 * scale,
    y + 0.18,
    (1.96 - raise * 1.01) * scale,
  ).applyQuaternion(actor.quaternion)
  eye.position.copy(actor.position).add(offset)
  eye.lookAt(
    actor.position.x,
    actor.position.y + y + 0.1 * raise,
    actor.position.z,
  )
  maps.forest.update(eye, t.pd, forestRange(), sightline.value, sun)
  selectGround(eye, t.pd, rainAt(t) ? 135 : forestRange())
  renderer.render(scene, eye)
}
