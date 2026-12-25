import { lite, overhead } from './lite'
export let lightweight = false
import * as T from 'three'
import {
  fork,
  base,
  road,
  terrain,
  height,
  km,
  stops,
  obstacles,
  rainAt,
  clear,
  clamp,
  type Trip,
} from './trip'
import { opt } from './main'
export const places = [
  ['Rafi · Guesthouse', -7, 2],
  ['Mina · Fuel & supplies', 7, 8],
  ['Lali · Tea house', -7, 389],
  ['Viewpoint bench', -9, 398],
  ['Nila · Post runner', 7, 395],
  ['Hasan · Hill Market', -7, 1120],
  ['Salim · Workshop', 7, 1126],
  ['Bluebank bench', -9, 1470],
  ['Lantern Camp', -7, 1770],
].map(([label, x, d]) => ({
  label: String(label),
  x: road(+d) + Number(x),
  d: +d,
}))
const chunks: { start: number; end: number; parts: T.Object3D[] }[] = []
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
function vehicle() {
  scene.add(car)
  car.add(body)
  box(body, dark, 0, 0.55, 0, 1.91, 0.28, 4.4)
  box(body, orange, 0, 0.99, 0, 2, 0.8, 4.26)
  box(body, 0x243b40, 0, 1.76, 0.46, 1.91, 0.82, 3.24)
  box(body, cream, 0, 2.19, 0.46, 2.02, 0.13, 3.39)
  box(body, orange, 0, 1.41, -1.62, 1.94, 0.09, 1.08)
  box(body, dark, 0, 2.32, 0.44, 1.85, 0.08, 2.97)
  for (const s of [-1, 1]) {
    for (const z of [-1.13, -0.04, 1.08, 2.05])
      box(body, orange, 0.95 * s, 1.76, z, 0.1, 0.81, 0.1)
    for (const z of [-0.2, 0.86])
      box(body, dark, 1.01 * s, 1.28, z, 0.04, 0.065, 0.24)
    box(body, dark, s * 1.12, 1.68, -0.97, 0.28, 0.21, 0.15)
    box(body, dark, s * 0.9, 2.49, 0.46, 0.055, 0.055, 3)
    for (let i = 0; i < 6; i++)
      box(body, dark, s * 0.9, 2.41, -1 + i * 0.58, 0.045, 0.2, 0.045)
    for (const z of [-2.18, 2.18]) box(body, dark, 0, 0.55, z, 2.14, 0.21, 0.18)
    for (const z of [-1.39, 1.39]) {
      const g = new T.Group()
      car.add(g)
      g.position.set(s * 0.99, 0.455, z)
      wheels.push(g)
      for (const [radius, c, dx] of [
        [0.465, 0x191c1b, 0],
        [0.29, 0x625c4c, 0.03],
        [0.21, dark, 0.05],
        [0.1, 0xb5af97, 0.06],
      ])
        shape(g, pole, c, s * dx, 0, 0, radius, 0.39, radius).rotation.z =
          Math.PI / 2
      for (let i = 0; i < 20; i++) {
        const a = (i * Math.PI) / 10
        box(
          g,
          0x292b28,
          0,
          0.46 * Math.sin(a),
          0.46 * Math.cos(a),
          0.41,
          0.095,
          0.044,
        ).rotation.x = -a
      }
      box(body, dark, s * 1.01, 0.99, z, 0.23, 0.12, 1.15)
      box(body, dark, s * 0.93, 0.27, z + 0.47, 0.36, 0.47, 0.055)
    }
    box(body, dark, s * 0.849, 0.99, 2.15, 0.24, 0.61, 0.12)
    const m = box(body, 0xcf2513, s * 0.85, 1, 2.22, 0.19, 0.31, 0.04)
    m.material = m.material.clone()
    brakes.push(m)
    box(body, 0xffac35, s * 0.85, 1.22, 2.22, 0.19, 0.1, 0.04)
    box(body, cream, s * 0.72, 1.12, -2.15, 0.34, 0.21, 0.07)
    const light = new T.SpotLight(0xffe7a8, 0, 55, 0.46, 0.62, 1.5)
    light.position.set(s * 0.75, 1.2, -2.25)
    light.target.position.set(s * 2, 0, -17)
    body.add(light, light.target)
    lamps.push(light)
    wipers.push(box(body, dark, s * 0.42, 1.57, -1.18, 0.7, 0.026, 0.02))
    box(body, 0x777143, s * 0.41, 2.57, 0.78, 0.77, 0.46, 1.49)
    for (const z of [0.3, 1.26])
      box(body, 0x302c22, s * 0.41, 2.57, z, 0.795, 0.482, 0.055)
  }
  box(body, 0x9c5025, 0, 2.52, -0.59, 1.37, 0.35, 0.54)
  for (let i = 0; i < 3; i++)
    box(body, dark, 0, 2.32 + i * 0.093, 1.92, 1.83, 0.04, 0.05)
  for (const [r, c, z] of [
    [0.51, 0x171b1c, 2.34],
    [0.305, 0x918776, 2.37],
    [0.236, dark, 2.4],
    [0.105, 0xb29b74, 2.42],
  ])
    shape(body, pole, c, -0.16, 1.23, z, r, 0.35, r).rotation.x = Math.PI / 2
  for (let i = 0; i < 26; i++) {
    const a = (i * Math.PI) / 13
    box(
      body,
      0x252825,
      -0.16 + 0.5 * Math.cos(a),
      1.23 + 0.5 * Math.sin(a),
      2.34,
      0.055,
      0.095,
      0.37,
    ).rotation.z = a
  }
  for (const x of [0.51, 0.79]) box(body, dark, x, 1.71, 2.27, 0.04, 1.42, 0.05)
  for (let i = 0; i < 6; i++)
    box(body, dark, 0.65, 1.1 + i * 0.245, 2.27, 0.29, 0.04, 0.05)
  sign(body, 'MM  •  042', 0.48, 0.8, 2.24, 0.55, 0.16, '#c47a18')
  sign(body, 'T A M A R', -0.12, 2.012, 2.09, 0.83, 0.14, '#1b2928')
  for (const s of [-1, 1]) {
    box(body, 0x323832, s * 0.88, 2.35, 0.5, 0.045, 0.04, 2.8)
    box(body, 0x303635, s * 0.55, 2.8, 0.78, 0.05, 0.04, 1.52)
    box(body, 0xf47c21, s * 0.976, 1.39, 0.45, 0.08, 0.06, 3.3)
  }
  const shadow = new T.Mesh(
    new T.CircleGeometry(1, 24),
    new T.MeshBasicMaterial({
      color: 0x15100e,
      transparent: true,
      opacity: 0.44,
    }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.scale.set(1.42, 2.66, 1)
  shadow.position.y = 0.11
  body.add(shadow)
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
  const pos: number[] = [],
    idx: number[] = [],
    colors: number[] = []
  const n = ground ? 70 : 1
  for (let d = from; d <= to; d += 2) {
    for (let i = 0; i <= n; i++) {
      const x = path(d) + left + ((right - left) * i) / n
      pos.push(x, (ground ? terrain(x, d) : height(d)) + y, -d)
      const c = new T.Color(color).multiplyScalar(0.87 + rand() * 0.21)
      colors.push(c.r, c.g, c.b)
      if (d === from || !i) continue
      const a = pos.length / 3 - 1
      idx.push(a - n - 2, a - n - 1, a, a, a - 1, a - n - 2)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  const m = new T.Mesh(
    g,
    new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }),
  )
  scene.add(m)
  m.receiveShadow = true
  chunks.push({ start: from, end: to, parts: [m] })
}
function landscape() {
  for (let j = -200; j < 2000; j += 200) {
    strip(j, j + 200, () => 45, -210, 210, -0.15, 0x739442, true)
    strip(j, j + 200, road, -5.35, 5.35, 0.01, 0xb89c73)
    strip(j, j + 200, road, -4.6, 4.6, 0.04, 0x505455)
    for (const s of [-4.2, 4.2])
      strip(j, j + 200, road, s, s + 0.1, 0.06, 0xeaddb9)
  }
  for (const [a, b, c] of [
    [510, 660, 0x92765b],
    [660, 896, 0x72452d],
    [896, 1020, 0x92765b],
  ])
    strip(a, b, base, -4, 4, 0.025, c)
  for (const d of [0, 390, 1120, 1470, 1770])
    strip(d - 14, d + 18, road, -11, 11, 0, 0xc3a379)
  for (const d of [0, 1470]) {
    const river = box(
      scene,
      0x549d9b,
      road(d) - 34,
      height(d) + 0.25,
      -d,
      41,
      0.24,
      96,
    )
    river.material = river.material.clone()
    river.material.roughness = 0.18
    for (let i = 0; i < 105; i++)
      box(
        scene,
        0xb4d5b4,
        road(d) - 14 - rand() * 35,
        height(d) + 0.385,
        -d + rand() * 65 - 32,
        0.4 + rand() * 3,
        0.018,
        0.06,
      )
  }
  for (let j = -100; j < 1900; j += 100) {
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
        const mesh = new T.InstancedMesh(g, new T.MeshStandardMaterial(), 3200)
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
    for (let d = j; d < j + 100; d += 2) {
      const x = road(d),
        y = height(d),
        a = Math.atan(road(d + 1) - x)
      if (d % 10 === 0) add(cube, 0xffdb83, x, y + 0.075, d, 0.13, 0.02, 3, -a)
      for (const s of [-1, 1]) {
        if (
          d % 14 === 0 &&
          (!fork(d) || s === 1) &&
          km.every((k) => Math.abs(d - k) > 18)
        ) {
          add(cube, cream, x + s * 5.2, y + 0.4, d, 0.17, 1, 0.17)
          add(cube, dark, x + s * 5.2, y + 0.72, d, 0.18, 0.22, 0.18)
        }
        if (d > 535 && d < 1000 && Math.abs(x - base(d)) > 10) {
          add(
            cube,
            0x593b29,
            base(d) + s * 1,
            y + 0.047,
            d,
            0.58,
            0.02,
            2.2,
            base(d) - base(d + 1),
          )
          if (rand() < 0.22)
            add(round, 0x9f9580, base(d) + s * 3, y, d, 0.38, 0.29, 0.52)
        }
        for (let i = 0; i < 5; i++) {
          const xx = x + s * (5.6 + rand() * 7)
          if (
            Math.abs(xx - base(d)) < 5 ||
            km.some((k) => Math.abs(k - d) < 18)
          )
            continue
          add(
            cone,
            rand() < 0.4 ? 0xc2b551 : 0x73882a,
            xx,
            y,
            d + rand(),
            0.16,
            0.44 + rand() * 0.72,
            0.16,
            0,
            rand() - 0.5,
          )
        }
        if (d > 230 && d < 510)
          for (let k = 0; k < 10; k++) {
            const xx = x + s * (12 + k * 3.1)
            add(
              round,
              k % 2 ? 0x71952c : 0x83a834,
              xx,
              terrain(xx, d) + 0.1,
              d,
              1.46,
              0.88,
              1.54,
            )
          }
      }
    }
    for (let d = j; d < j + 100; d += 1.7) {
      if (km.some((k) => Math.abs(k - d) < 20)) continue
      for (const s of [-1, 1]) {
        const x = road(d) + s * (7.6 + rand() * 5)
        if (Math.abs(x - base(d)) < 6) continue
        const r = rand() * 1.5 + 0.5
        add(
          round,
          rand() < 0.5 ? 0x46722c : 0x688e33,
          x,
          height(d) + 0.1,
          d,
          r,
          r * 0.8,
          r,
          rand() * 3,
        )
        if (rand() < 0.35)
          add(round, 0x867658, x - s * 1.7, height(d), d, 0.8, 0.46, 0.61)
      }
    }
    for (let i = 0; i < 180; i++) {
      const d = j + rand() * 100,
        x = road(d) + (rand() - 0.5) * 220,
        dist = Math.min(Math.abs(x - road(d)), Math.abs(x - base(d)))
      if (
        dist < 15 ||
        (d > 230 && d < 510 && dist < 47) ||
        (x < road(d) && [0, 1470].some((k) => Math.abs(k - d) < 50))
      )
        continue
      const y = terrain(x, d) - 1,
        h = 5 + rand() * 13
      add(pole, 0x58402b, x, y + h * 0.46, d, 0.27, h, 0.27)
      if (i % 5 === 0) {
        for (let k = 0; k < 9; k++) {
          const a = k * 0.7
          add(
            round,
            k % 2 ? 0x486c25 : 0x67922f,
            x + 2 * Math.cos(a),
            y + h,
            d - 2 * Math.sin(a),
            3.1,
            0.32,
            0.78,
            -a,
            rand() * 0.9 - 0.55,
          )
        }
      } else
        for (let k = 0; k < 4; k++)
          add(
            round,
            [0x204b30, 0x325d2a, 0x4b782e, 0x648932][k],
            x + rand() * 4 - 2,
            y + h * 0.67 + k * h * 0.12,
            d + rand() * 4 - 2,
            2 + h * 0.18,
            h * 0.24,
            2 + h * 0.18,
            rand() * 4,
          )
    }
    chunks.push({ start: j, end: j + 100, parts: scene.children.slice(start) })
  }
  for (let i = 0; i < 60; i++) {
    const x = (i % 2 ? 1 : -1) * (125 + rand() * 75)
    shape(scene, round, 0x396e62, x, -50, -i * 33, 98, 100 + rand() * 110, 135)
  }
}
function hubs() {
  for (const [i, { x, d, label }] of places.entries()) {
    const y = height(d),
      s = Math.sign(x - road(d)),
      g = new T.Group()
    g.position.set(x, y, -d)
    scene.add(g)
    if (i === 3 || i === 7 || i === 8) {
      for (const z of [-0.9, 0.9]) box(g, wood, 0, 0.24, z, 0.47, 0.55, 0.14)
      for (const xx of [-0.24, 0, 0.24])
        box(g, 0xa46832, xx, 0.57, 0, 0.21, 0.1, 2.38)
      box(g, wood, -0.32, 0.92, 0, 0.08, 0.48, 2.38)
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
      box(g, c, s * 5, 1.63, 0, 4, 3.7, 7)
      obstacles.push([x + s * 5, d, 2, 3.5])
      for (const side of [-1, 1]) {
        box(g, 0x314d4a, s * 2.97, 1.74, side * 2, 0.12, 1.5, 1.56)
        for (const z of [-0.7, 0, 0.7])
          box(g, cream, s * 2.89, 1.74, 2 * side + z, 0.1, 1.6, 0.07)
        box(g, wood, s * 1.6, 1.6, side * 3, 0.16, 3.7, 0.16)
        box(
          g,
          i % 2 ? 0xa34527 : 0x345351,
          s * 4,
          3.82,
          side * 2,
          6.5,
          0.18,
          4.65,
        ).rotation.x = side * 0.34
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
      for (let k = 0; k < 15; k++)
        shape(
          g,
          round,
          k % 3 ? orange : 0x91aa38,
          s * 1.22,
          1,
          k * 0.25 - 1.7,
          0.145,
          0.16,
          0.15,
        )
      const skin = 0x985932
      for (const a of [-1, 1]) {
        box(g, dark, 0.14 * a, 0.36, 0, 0.21, 0.74, 0.27)
        box(g, skin, 0.33 * a, 1, 0, 0.14, 0.64, 0.16)
      }
      box(
        g,
        [cream, red, 0xff9c12, 0, 0x298789, 0x913732, 0x324965][i],
        0,
        1,
        0,
        0.57,
        0.76,
        0.37,
      )
      shape(g, round, skin, 0, 1.58, 0, 0.253, 0.305, 0.235)
      shape(g, round, dark, 0, 1.77, 0, 0.28, 0.18, 0.26)
      for (const a of [-1, 1])
        box(g, dark, a * 0.092, 1.6, 0.211, 0.043, 0.04, 0.035)
      obstacles.push([x, d, 0.34, 0.32])
    }
    sign(g, label.split(' · ')[0], 0, 3.87, 0, 3, 0.73, '#133b32')
  }
  for (const [i, d] of km.entries()) {
    const x = road(d - 21) + 5.8
    box(scene, wood, x, height(d - 21) + 1, 21 - d, 0.13, 2.7, 0.13)
    sign(scene, stops[i], x, height(d - 21) + 2.27, 21 - d, 4, 0.89)
  }
  sign(
    scene,
    '↖ CEDAR  •  MUD     |     PAVED ↗',
    road(526) + 0.5,
    height(526) + 4,
    -526,
    9,
    1.4,
  )
  for (const s of [-1, 1])
    box(scene, wood, road(526) + s * 5, height(526) + 2, -526, 0.17, 4.8, 0.17)
}
const v = new T.Vector3(),
  aim = new T.Vector3(),
  target = new T.Vector3(),
  look = new T.Vector3()
export function setup() {
  if (renderer || lightweight) return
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
    places.forEach(({ x, d }, i) => {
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
  scene.add(sun, sun.target, skyLight)
  scene.fog = fog
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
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
        upper: { value: new T.Color(0x529ec4) },
      },
      vertexShader:
        'varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 p;uniform vec3 horizon,upper;void main(){
 vec3 n=normalize(p);float r=distance(n,normalize(vec3(.37,.23,-1.)));
 vec3 c=mix(horizon,upper,smoothstep(0.,.58,n.y));
 c+=vec3(1.,.72,.34)*(max(0.,1.-r*2.)*.4+1.-smoothstep(.048,.05,r));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
    }),
  )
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
  hubs()
  vehicle()
}
let lastWeather = '',
  frame = 0,
  adaptive = 1
export function scaleResolution(scale: number) {
  adaptive = scale
  previous = ''
}
export function render(
  t: Trip,
  cam: number,
  yaw: number,
  pitch: number,
  braking: boolean,
  snap = false,
) {
  if (lightweight) return overhead(t, places, cam, yaw, braking)
  const focus = t.mode === 'drive' ? t.d : t.pd
  const range =
    opt.quality === 'Low' ? 145 : opt.quality === 'Medium' ? 260 : 405
  for (const { start, end, parts } of chunks)
    for (const m of parts)
      m.visible = start < focus + range && end > focus - range
  const q = opt.quality,
    key = [innerWidth, innerHeight, q].join()
  if (previous !== key) {
    previous = key
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(
      adaptive *
        Math.min(devicePixelRatio, q === 'High' ? 1.7 : q === 'Low' ? 0.7 : 1),
    )
    renderer.setSize(innerWidth, innerHeight)
    renderer.shadowMap.enabled = q !== 'Low'
  }
  const wet = rainAt(t),
    dusk = t.time >= 1000,
    night = t.time >= 1150
  const mood = q + (wet ? 'rain' : night ? 'night' : dusk ? 'dusk' : 'day')
  if (lastWeather !== mood) {
    lastWeather = mood
    fog.color.set(
      wet ? 0x9cb4b4 : night ? 0x384663 : dusk ? 0xffbd7c : 0xcce3dc,
    )
    fog.density = wet ? 0.017 : q === 'Low' ? 0.013 : 0.007
    ;(sky.material as T.ShaderMaterial).uniforms.upper.value.set(
      wet ? 0x465861 : night ? 0x101731 : dusk ? 0x736796 : 0x428db9,
    )
    sun.intensity = wet ? 0.52 : night ? 0.17 : 2.18
    skyLight.intensity = night ? 0.52 : 1.53
  }
  rain.visible = wet
  kit.visible = t.tent
  sun.target.position.set(t.x, height(t.d), -t.d)
  sun.position.copy(sun.target.position).add(v.set(38, 47, -26))
  const a = t.a,
    s = Math.sin(a),
    c = Math.cos(a),
    y = height(t.d) + 0.07
  car.position.set(t.x, y, -t.d)
  car.rotation.y = -a
  const slope = Math.atan((height(t.d + 1) - height(t.d - 1)) / 2)
  const bump =
    wet &&
    Math.abs(t.x - base(t.d)) < 4 &&
    Math.abs(t.x - road(t.d)) > 5 &&
    !opt.motion
      ? Math.sin(t.distance * 3) * 0.034
      : 0
  body.position.y += (bump - body.position.y) * 0.24
  body.rotation.x +=
    (slope * c + (braking && t.v > 1 ? -0.035 : 0) - body.rotation.x) * 0.29
  body.rotation.z = -s * slope + t.steer * t.v * 0.002
  wheels.forEach((g, i) => {
    const d = t.d - s * g.position.x - c * g.position.z
    g.position.y = height(d) + 0.54 - y + bump * (i % 2 ? 1 : -1)
    g.rotation.order = 'YXZ'
    g.rotation.y = i % 2 ? 0 : -t.steer * 0.42
    g.rotation.x = -t.distance / 0.46
  })
  brakes.forEach((m) =>
    (m.material as T.MeshStandardMaterial).emissive.set(
      braking ? 0xff2200 : 0x500000,
    ),
  )
  lamps.forEach((l) => (l.intensity = t.lights || night ? 180 : 0))
  wipers.forEach(
    (w) => (w.rotation.z = wet ? 0.85 + 0.8 * Math.sin(frame * 0.13) : 0),
  )
  const drive = t.mode === 'drive',
    angle = (drive ? t.a : t.pa) + yaw,
    dx = Math.sin(angle),
    dz = -Math.cos(angle)
  body.visible = !drive || cam === 0
  wheels.forEach((w) => (w.visible = body.visible))
  if (drive && cam === 0) {
    let r = 7.6
    while (r > 2 && !clear(t.x - dx * r, t.d + dz * r, 0.25)) r -= 0.35
    target.set(t.x - dx * r, y + 3.9 - pitch * 3, -t.d - dz * r)
    look.set(t.x + dx * 5, y + 1.14 + pitch * 3, -t.d + dz * 5)
  } else {
    const off = cam === 1 ? 1.3 : 0.36
    if (drive)
      target.set(t.x + s * off, y + (cam === 1 ? 1.59 : 1.89), -t.d - c * off)
    else
      target.set(t.px, height(t.pd) + (t.mode === 'sit' ? 1.14 : 1.69), -t.pd)
    look.copy(target).add(v.set(dx, pitch - 0.06 + (drive ? slope * c : 0), dz))
  }
  const f = snap || opt.motion ? 1 : drive && cam === 0 ? 0.16 : 0.45
  camera.position.lerp(target, f)
  aim.lerp(look, f)
  camera.lookAt(aim)
  sky.position.copy(camera.position)
  rain.position.copy(camera.position)
  rain.position.y -= (frame++ * 0.36) % 12
  renderer.render(scene, camera)
}
export const canvas = () => (lightweight ? lite : renderer.domElement)
