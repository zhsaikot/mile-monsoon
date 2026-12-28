import { routeMark } from './route.ts'
import * as T from 'three'

import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  trackBed,
  road,
  base,
  height,
  clamp,
  routeEnd,
  type Trip,
} from './trip'

function rig() {
  const root = new T.Group(),
    body = new T.Group(),
    wheels: T.Group[] = [],
    brakes: T.Mesh[] = []
  root.add(body)
  return { root, body, wheels, brakes }
}
type Rig = ReturnType<typeof rig>
function axle(r: Rig, x: number, y: number, z: number) {
  const w = new T.Group()
  w.position.set(x, y, z)
  w.userData.radius = y
  r.wheels.push(w)
  r.root.add(w)
  return w
}
function details(r: Rig, env: T.Texture) {
  const finish = (color: number, metalness = 0.35, roughness = 0.32) =>
    new T.MeshStandardMaterial({ color, envMap: env, metalness, roughness })
  const black = finish(0x11161a, 0.25, 0.5),
    chrome = finish(0xdce3e5, 0.87, 0.19),
    glass = finish(0x172833, 0.56, 0.13),
    white = new T.MeshBasicMaterial({ color: 0xfff5cf })
  const batches = new Map<T.Material, T.BufferGeometry[]>()
  function add(
    m: T.Material,
    g: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
  ) {
    if (!batches.has(m)) batches.set(m, [])
    batches.get(m)!.push((g.index ? g.toNonIndexed() : g).translate(x, y, z))
  }
  function box(
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    a = 0,
  ) {
    add(m, new RoundedBoxGeometry(w, h, l, 1, 0.035).rotateX(a), x, y, z)
  }
  function ring(
    m: T.Material,
    x: number,
    y: number,
    z: number,
    radius: number,
    width: number,
  ) {
    add(m, new T.TorusGeometry(radius, width, 6, 48), x, y, z)
  }
  function brake(x: number, y: number, z: number, w: number, h: number) {
    const lens = new T.Mesh(
      new RoundedBoxGeometry(w, h, 0.028, 2, 0.012),
      finish(0xac1111, 0.22, 0.18),
    )
    lens.position.set(x, y, z)
    r.brakes.push(lens)
    r.body.add(lens)
  }
  function bake() {
    for (const [m, geos] of batches) {
      const mesh = new T.Mesh(mergeGeometries(geos), m)
      r.body.add(mesh)
    }
    r.root.traverse((o) => {
      if (o instanceof T.Mesh) o.castShadow = o.receiveShadow = true
    })
    return r
  }
  return { add, box, ring, finish, black, chrome, glass, white, brake, bake }
}
function roadWheels(
  r: Rig,
  env: T.Texture,
  span: number,
  z: number,
  radius: number,
) {
  const rubber = new T.MeshStandardMaterial({
    color: 0x16191a,
    roughness: 0.86,
  })
  const alloy = new T.MeshStandardMaterial({
    color: 0xbbc8d4,
    envMap: env,
    metalness: 0.86,
    roughness: 0.21,
  })
  const hub = new T.MeshStandardMaterial({
    color: 0x24282b,
    envMap: env,
    metalness: 0.66,
  })
  const part = new T.Group()
  const cylinder = (m: T.Material, rad: number, w: number, x: number) => {
    const o = new T.Mesh(new T.CylinderGeometry(rad, rad, w, 40), m)
    o.rotation.z = Math.PI / 2
    o.position.x = x
    part.add(o)
  }
  cylinder(rubber, radius, 0.287, 0)
  cylinder(hub, radius * 0.71, 0.295, 0)
  const spokes: T.BufferGeometry[] = []
  for (const s of [-1, 1]) {
    cylinder(alloy, radius * 0.137, 0.028, s * 0.16)
    const rim = new T.Mesh(
      new T.TorusGeometry(radius * 0.662, 0.014, 6, 42).rotateY(Math.PI / 2),
      alloy,
    )
    rim.position.x = 0.15 * s
    part.add(rim)
    for (let i = 0; i < 10; i++)
      for (const a of [-1, 1])
        spokes.push(
          new T.BoxGeometry(0.018, radius * 0.56, 0.013)
            .rotateX(a * 0.141)
            .translate(s * 0.157, radius * 0.36, 0)
            .rotateX((i * Math.PI) / 5),
        )
  }
  part.add(new T.Mesh(mergeGeometries(spokes), alloy))
  for (const x of [-span, span])
    for (const d of [-z, z]) axle(r, x, radius, d).add(part.clone())
}
function gclass(env: T.Texture) {
  const r = rig(),
    { box, ring, black, white, chrome, glass, brake, bake, add } = details(
      r,
      env,
    )
  const paint = new T.MeshPhysicalMaterial({
    color: 0x40494e,
    envMap: env,
    metalness: 0.65,
    roughness: 0.22,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
  })
  paint.name = 'graphite'
  box(black, 0, 0.51, 0, 1.61, 0.28, 4.32)
  box(paint, 0, 0.953, 0.039, 1.783, 0.727, 4.356)
  box(paint, 0, 1.307, -1.502, 1.687, 0.13, 1.402)
  box(paint, 0, 1.366, -1.46, 1.212, 0.06, 1.27)
  box(paint, 0, 1.997, 0.776, 1.827, 0.124, 2.87)
  box(black, 0, 1.926, 0.76, 1.836, 0.045, 2.883)
  box(glass, 0, 1.626, -0.766, 1.716, 0.643, 0.087, -0.425)
  box(glass, 0, 1.624, 2.154, 1.715, 0.626, 0.089)
  box(paint, 0, 1.226, 2.194, 1.797, 0.09, 0.103)
  box(black, 0, 0.567, 2.224, 1.93, 0.206, 0.138)
  box(black, 0, 0.578, -2.2, 1.902, 0.22, 0.186)
  box(black, 0, 0.797, -2.17, 1.874, 0.239, 0.13)
  for (const s of [-1, 1]) {
    box(paint, s * 0.865, 1.644, -0.754, 0.095, 0.685, 0.108, -0.425)
    box(paint, s * 0.856, 1.616, 2.146, 0.103, 0.704, 0.132)
    box(paint, s * 0.827, 1.263, -1.475, 0.203, 0.156, 1.32)
    box(white, s * 0.802, 1.38, -1.946, 0.121, 0.065, 0.222)
    box(black, s * 0.897, 1.009, 0.038, 0.052, 0.079, 4.327)
    box(chrome, s * 0.926, 1.016, 0.038, 0.012, 0.013, 4.32)
    box(black, s * 0.91, 0.593, 0.012, 0.068, 0.11, 1.99)
    box(black, s * 0.952, 1.364, -0.724, 0.252, 0.068, 0.083)
    box(paint, s * 1.025, 1.45, -0.711, 0.218, 0.162, 0.105)
    box(chrome, s * 1.025, 1.454, -0.655, 0.186, 0.134, 0.017)
    for (let i = 0; i < 3; i++) {
      const z = -0.319 + i * 0.975
      box(glass, s * 0.867, 1.592, z, 0.041, 0.633, 0.991)
      box(paint, s * 0.875, 1.619, z + 0.463, 0.065, 0.641, 0.073)
      box(black, s * 0.896, 0.918, z + 0.462, 0.015, 0.694, 0.017)
      if (i < 2) {
        box(black, s * 0.916, 1.18, z + 0.284, 0.079, 0.063, 0.202)
        for (const y of [0.717, 1.156])
          box(paint, s * 0.926, y, z - 0.458, 0.053, 0.065, 0.103)
      }
    }
    for (const z of [-1.46, 1.46]) {
      box(paint, s * 0.902, 0.983, z, 0.229, 0.166, 1.09)
      for (const u of [-1, 1])
        box(
          paint,
          s * 0.915,
          0.777,
          z + 0.527 * u,
          0.214,
          0.134,
          0.49,
          1.29 * u,
        )
    }
  }
  for (const [rad, w, z, m] of [
    [0.414, 0.344, 2.396, chrome],
    [0.398, 0.052, 2.583, paint],
    [0.342, 0.018, 2.614, black],
  ] as const)
    add(
      m,
      new T.CylinderGeometry(rad, rad, w, 60).rotateX(Math.PI / 2),
      0,
      1.21,
      z,
    )
  roadWheels(r, env, 0.871, 1.46, 0.445)
  const rack = new T.Group()
  rack.name = 'rack'
  r.body.add(rack)
  for (let i = 0; i < 7; i++) {
    const rail = new T.Mesh(new T.BoxGeometry(1.67, 0.055, 0.072), black)
    rail.position.set(0, 2.117, -0.38 + i * 0.371)
    rack.add(rail)
  }
  for (const s of [-1, 1]) {
    const rail = new T.Mesh(new T.BoxGeometry(0.075, 0.105, 2.38), chrome)
    rail.position.set(s * 0.79, 2.158, 0.725)
    rack.add(rail)
  }
  const pack = new T.Mesh(
    new RoundedBoxGeometry(1.39, 0.334, 1.68, 3, 0.134),
    black,
  )
  pack.position.set(0, 2.333, 0.774)
  pack.name = 'carrier'
  rack.add(pack)
  rack.visible = false
  function badge(
    label: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    plate = false,
  ) {
    const c = document.createElement('canvas')
    c.width = 512
    c.height = 112
    const ctx = c.getContext('2d')!
    if (plate) {
      ctx.fillStyle = '#10191c'
      ctx.fillRect(0, 0, 512, 112)
    }
    ctx.textAlign = 'center'
    ctx.font = 'italic bold 86px sans-serif'
    ctx.fillStyle = '#f0f2ea'
    ctx.fillText(label, 256, 86, 470)
    const tex = new T.CanvasTexture(c)
    tex.colorSpace = T.SRGBColorSpace
    const face = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: tex, alphaTest: 0.42 }),
    )
    face.position.set(x, y, z)
    if (z < 0) face.rotation.y = Math.PI
    r.body.add(face)
  }
  badge('G 63', 0.583, 1.232, 2.282, 0.233, 0.048)
  badge('AMG', -0.583, 1.232, 2.282, 0.24, 0.047)
  badge('SYL  0063', 0, 0.592, 2.303, 0.461, 0.119, true)
  badge('SYL  0063', 0, 0.772, -2.364, 0.461, 0.119, true)
  // Panamericana grille, brushed spare cover, running boards and side pipes.
  box(black, 0, 1.009, -2.257, 1.047, 0.412, 0.189)
  for (let i = -6; i <= 6; i++)
    box(chrome, i * 0.077, 1.01, -2.363, 0.019, 0.346, 0.02)
  for (const [z, y, size] of [
    [-2.401, 1.01, 0.131],
    [2.65, 1.21, 0.123],
  ]) {
    const disk = new T.Mesh(
      new T.CylinderGeometry(size, size, 0.043, 40),
      black,
    )
    disk.rotation.x = Math.PI / 2
    disk.position.set(0, y, z - Math.sign(z) * 0.027)
    r.body.add(disk)
    ring(chrome, 0, y, z, size, 0.011)
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * Math.PI) / 3
      const ray = new T.Mesh(new T.ConeGeometry(size * 0.13, size, 5), chrome)
      ray.position.set(
        (-Math.sin(a) * size) / 2,
        y + (Math.cos(a) * size) / 2,
        z,
      )
      ray.rotation.z = a
      r.body.add(ray)
    }
  }
  const rim = new T.Mesh(new T.TorusGeometry(0.35, 0.012, 8, 56), chrome)
  rim.rotation.x = -0.086
  rim.position.set(0, 1.21, 2.599)
  r.body.add(rim)
  for (const s of [-1, 1]) {
    box(black, s * 0.686, 1.006, -2.225, 0.341, 0.338, 0.189)
    ring(chrome, s * 0.686, 1.006, -2.323, 0.143, 0.009)
    ring(white, s * 0.686, 1.006, -2.335, 0.12, 0.012)
    box(white, s * 0.686, 1.006, -2.332, 0.178, 0.022, 0.016)
    box(black, s * 0.6, 0.69, -2.27, 0.354, 0.127, 0.068)
    box(chrome, s * 0.6, 0.69, -2.308, 0.324, 0.015, 0.019)
    box(black, s * 0.741, 0.565, 2.345, 0.301, 0.122, 0.035)
    brake(s * 0.741, 0.572, 2.369, 0.261, 0.056)
    box(chrome, s * 0.939, 0.427, 0, 0.144, 0.046, 1.98)
    for (const z of [0.64, 0.805]) {
      const pipe = new T.Mesh(
        new T.CylinderGeometry(0.063, 0.063, 0.22, 22, 1, true),
        chrome,
      )
      pipe.rotation.z = Math.PI / 2
      pipe.position.set(s * 0.91, 0.322, z)
      r.body.add(pipe)
      box(black, s * 0.962, 0.322, z, 0.018, 0.103, 0.103)
    }
  }
  brake(0, 1.97, 2.132, 0.39, 0.032)
  return bake()
}
function wrangler(env: T.Texture) {
  const r = rig(),
    { add, box, ring, black, chrome, glass, white, brake, bake, finish } =
      details(r, env)
  const red = finish(0xe33219, 0.46, 0.21),
    rubber = finish(0x181b1c, 0.03, 0.82),
    roof = finish(0x25292c, 0.16, 0.64)
  box(black, 0, 0.57, 0, 1.65, 0.4, 4.34)
  box(red, 0, 0.951, 0.55, 1.81, 0.71, 3.29)
  box(red, 0, 1.06, -1.58, 1.43, 0.55, 1.1)
  box(red, 0, 1.302, -1.57, 1.49, 0.11, 1.13)
  box(roof, 0, 1.581, 0.79, 1.8, 0.66, 2.83)
  box(roof, 0, 1.942, 0.74, 1.87, 0.12, 2.98)
  box(glass, 0, 1.61, -0.886, 1.67, 0.626, 0.079, -0.49)
  box(glass, 0, 1.596, 2.216, 1.65, 0.53, 0.048)
  box(red, 0, 1.047, -2.15, 1.67, 0.612, 0.12)
  for (let i = -3; i <= 3; i++)
    box(black, i * 0.143, 1.05, -2.217, 0.093, 0.456, 0.046)
  for (const s of [-1, 1]) {
    add(
      black,
      new T.CylinderGeometry(0.207, 0.207, 0.09, 32).rotateX(Math.PI / 2),
      s * 0.637,
      1.09,
      -2.22,
    )
    ring(white, s * 0.637, 1.09, -2.276, 0.152, 0.021)
    box(red, s * 0.861, 1.59, -0.878, 0.09, 0.71, 0.107, -0.49)
    box(black, s * 1.002, 1.439, -0.91, 0.212, 0.219, 0.141)
    box(black, s * 0.936, 0.505, 0.08, 0.226, 0.103, 2.26)
    box(black, s * 0.747, 1.038, 2.225, 0.257, 0.31, 0.113)
    brake(s * 0.747, 1.038, 2.29, 0.202, 0.265)
    for (let i = 0; i < 3; i++) {
      const z = i * 0.906 - 0.126
      box(glass, s * 0.904, 1.59, z, 0.033, 0.531, 0.832)
      if (i === 2) continue
      box(black, s * 0.91, 0.965, z - 0.441, 0.014, 0.656, 0.016)
      box(black, s * 0.923, 1.199, z + 0.245, 0.044, 0.053, 0.207)
      for (const y of [0.76, 1.105])
        box(red, s * 0.929, y, z - 0.44, 0.053, 0.079, 0.117)
    }
    for (const z of [-1.49, 1.49]) {
      box(black, s * 0.927, 0.994, z, 0.383, 0.155, 0.888)
      for (const end of [-1, 1])
        box(
          black,
          s * 0.927,
          0.814,
          z + end * 0.516,
          0.38,
          0.134,
          0.459,
          end * 0.99,
        )
    }
    box(black, 0, 0.61, s * 2.231, 2.07, 0.263, 0.214)
    ring(chrome, s * 0.735, 0.606, -2.344, 0.074, 0.015)
    box(chrome, s * 0.868, 1.008, -1.49, 0.307, 0.051, 0.91)
    box(white, s * 0.747, 1.038, 2.311, 0.129, 0.047, 0.017)
    for (let j = 0; j < 4; j++)
      box(black, s * 0.728, 1.167, -1.283 - j * 0.058, 0.026, 0.11, 0.031)
  }
  const parts = new Map<T.Material, T.BufferGeometry[]>()
  function wheelPart(m: T.Material, g: T.BufferGeometry) {
    if (!parts.has(m)) parts.set(m, [])
    parts.get(m)!.push(g.index ? g.toNonIndexed() : g)
  }
  wheelPart(
    rubber,
    new T.CylinderGeometry(0.441, 0.441, 0.307, 48).rotateX(Math.PI / 2),
  )
  for (let i = 0; i < 36; i++)
    wheelPart(
      roof,
      new T.BoxGeometry(0.057, 0.045, 0.326)
        .translate(0, 0.441, 0)
        .rotateZ((i * Math.PI) / 18),
    )
  for (const s of [-1, 1]) {
    wheelPart(
      chrome,
      new T.CylinderGeometry(0.065, 0.065, 0.021, 16)
        .rotateX(Math.PI / 2)
        .translate(0, 0, s * 0.19),
    )
    wheelPart(
      chrome,
      new T.TorusGeometry(0.274, 0.019, 7, 36).translate(0, 0, s * 0.153),
    )
    for (let i = 0; i < 5; i++)
      wheelPart(
        black,
        new T.BoxGeometry(0.089, 0.265, 0.034)
          .translate(0, 0.13, 0.164 * s)
          .rotateZ((i * 2 * Math.PI) / 5),
      )
  }
  const tire = new T.Group()
  for (const [m, geos] of parts) tire.add(new T.Mesh(mergeGeometries(geos), m))
  for (const x of [-0.928, 0.928])
    for (const z of [-1.49, 1.49]) {
      const spin = tire.clone()
      spin.rotation.y = Math.PI / 2
      axle(r, x, 0.464, z).add(spin)
    }
  tire.position.set(0, 1.19, 2.408)
  r.body.add(tire)
  return bake()
}
function localVehicle(kind: string, env: T.Texture) {
  const r = rig(),
    { box, black, glass, white, finish, chrome, brake, bake } = details(r, env)
  const bus = kind === 'bus',
    bike = kind === 'bike',
    auto = kind === 'cng',
    classic = kind === 'classic'
  const paint = finish(
    bus ? 0xe89928 : auto ? 0x087d48 : classic ? 0x71b9b3 : 0xa62d22,
  )
  if (bike) {
    roadWheels(r, env, 0, 0.69, 0.307)
    r.wheels.splice(2).forEach((w) => r.root.remove(w))
    box(black, 0, 0.52, 0, 0.251, 0.317, 1.479)
    box(paint, 0, 0.764, -0.18, 0.438, 0.317, 0.612)
    box(black, 0, 0.743, 0.359, 0.321, 0.19, 0.68)
    box(white, 0, 0.9, -0.72, 0.194, 0.173, 0.097)
    box(black, 0, 0.949, -0.638, 0.811, 0.044, 0.058)
    box(finish(0x1a5046), 0, 1.142, 0.144, 0.468, 0.657, 0.348, -0.19)
    box(black, 0, 1.635, 0.058, 0.314, 0.36, 0.348)
    for (const s of [-1, 1]) {
      box(black, s * 0.19, 0.587, 0.041, 0.143, 0.679, 0.187)
      box(paint, s * 0.203, 1.144, -0.229, 0.139, 0.131, 0.759, -0.51)
    }
    brake(0, 0.706, 0.739, 0.162, 0.062)
  } else {
    const w = bus ? 2.227 : auto ? 1.36 : 1.818,
      l = bus ? 7.58 : auto ? 2.845 : 4.5,
      h = bus ? 3.156 : auto ? 1.907 : 1.465
    roadWheels(
      r,
      env,
      w / 2 - 0.144,
      l * 0.31,
      bus ? 0.46 : auto ? 0.26 : 0.337,
    )
    if (auto) {
      r.root.remove(r.wheels.splice(2, 1)[0])
      r.wheels[0].position.x = 0
      for (let k = 0; k < 5; k++)
        box(black, 0, 0.684 + k * 0.059, l / 2 + 0.012, 0.584, 0.024, 0.027)
      for (const s of [-1, 1]) {
        box(black, s * 0.63, 0.889, 0, 0.15, 0.682, 1.294)
        box(chrome, s * 0.697, 0.873, 0, 0.039, 0.049, 1.399)
        box(black, s * 0.754, 1.26, -1.307, 0.149, 0.242, 0.06)
      }
    }
    box(paint, 0, h * 0.397, 0, w, h * 0.424, l)
    const roof = classic ? 2.424 : l - 0.114
    box(glass, 0, h * 0.747, 0.091, w - 0.093, h * 0.347, roof)
    box(auto ? black : paint, 0, h * 0.943, 0.091, w, 0.128, roof)
    if (classic)
      for (const s of [-1, 1])
        box(glass, 0, 1.113, 0.091 + s * 1.39, 1.643, 0.721, 0.083, s * 0.688)
    for (const s of [-1, 1]) {
      box(chrome, 0, h * 0.281, (s * l) / 2, w, 0.132, 0.116)
      for (let k = 0; k <= (bus ? 8 : 2); k++)
        box(
          paint,
          s * (w / 2 - 0.041),
          h * 0.751,
          0.091 + roof * (k / (bus ? 8 : 2) - 0.5),
          0.094,
          h * 0.366,
          0.062,
        )
      box(
        white,
        s * w * 0.35,
        h * 0.442,
        -l / 2 - 0.017,
        w * 0.161,
        0.123,
        0.049,
      )
      brake(s * w * 0.354, h * 0.444, l / 2 + 0.026, w * 0.176, 0.102)
      if (bus)
        for (const j of [0, 1, 2])
          box(
            j === 1 ? paint : finish(0x14646a),
            s * w * 0.5,
            1.06 + j * 0.098,
            0,
            0.014,
            0.119,
            l - 0.017,
          )
    }
  }
  return bake()
}

async function imported(url: string, env: T.Texture) {
  const r = rig()
  const { scene } = await new GLTFLoader().loadAsync(url)
  scene.rotation.y = Math.PI
  scene.position.z = -new T.Box3()
    .setFromObject(scene, true)
    .getCenter(new T.Vector3()).z
  r.body.add(scene)
  scene.updateMatrixWorld(true)
  const hubs: T.Object3D[] = []
  scene.traverse((o) => {
    if (/wheel_[fr]/i.test(o.name)) hubs.push(o)
    if (!(o instanceof T.Mesh)) return
    o.castShadow = o.receiveShadow = true
    const m = o.material
    if (/Lamp_Red|LED_Red/.test(m.name)) {
      o.material = m.clone()
      o.material.emissiveIntensity = 1
      r.brakes.push(o)
    }
    if (/paint|glass|body|window/i.test(m.name)) {
      m.envMap = env
      m.envMapIntensity = 0.82
      if (/glass|window/i.test(m.name)) {
        m.color.set(0x203039)
        m.opacity = 0.9
        m.roughness = 0.15
      }
    }
  })
  for (const hub of hubs) {
    const p = new T.Box3().setFromObject(hub, true).getCenter(new T.Vector3())
    axle(r, p.x, p.y, p.z).attach(hub)
  }
  if (!r.brakes.length) {
    const { brake } = details(r, env)
    for (const s of [-1, 1]) {
      brake(0.55 * s, 0.711, 2.277, 0.243, 0.062)
      r.brakes.at(-1)!.rotation.y = 0.17 * s
    }
  }
  return r
}

export async function fleet(
  scene: T.Scene,
  original: Rig,
  lights: T.SpotLight[],
  env: T.Texture,
) {
  const models = await Promise.all([
    original,
    gclass(env),
    wrangler(env),
    imported('./sport-sedan.glb', env),
    imported('./executive-sedan.glb', env),
    localVehicle('classic', env),
    imported('./kei-truck-with-canopy.glb', env),
    localVehicle('cng', env),
    localVehicle('bus', env),
    localVehicle('bike', env),
  ])
  const shade = original.body.getObjectByName('contactShadow')!
  for (const model of models.slice(1)) {
    model.body.add(shade.clone())
    scene.add(model.root)
    model.root.visible = false
  }
  for (const l of lights) original.root.add(l, l.target)
  // Nearby traffic shares car geometry, but not the driver's brake materials.
  const cars = [...models.slice(1), localVehicle('cng', env)]
    .slice(0, 10)
    .map(({ root, wheels, brakes }, index) => {
      const other = root.clone()
      scene.add(other)
      const tires = wheels.map((w) => other.children[root.children.indexOf(w)])
      const lenses = brakes.map((m) => m.material)
      other.traverse((m) => {
        if (m instanceof T.Mesh && lenses.includes(m.material)) {
          m.material = m.material.clone()
          m.material.emissive.set(0x950800)
        }
      })
      // At longer distances use one batched silhouette, without the interior or chrome.
      const far = new T.Group()
      const bus = index === 7,
        bike = index === 8
      const color = [
        0x40494e, 0xc53924, 0x727780, 0x204268, 0x7bc5c2, 0x5484ac, 0x087d48,
        0xe89928, 0x391d1d, 0x087d48,
      ][index]
      const h = bus ? 3.13 : bike ? 1.49 : index < 2 ? 1.99 : 1.54
      const w = bus ? 2.23 : bike ? 0.51 : 1.72
      const l = bus
        ? 7.58
        : bike
          ? 1.66
          : index === 6 || index === 9
            ? 2.85
            : 4.48
      const proxy = new T.Mesh(
        mergeGeometries([
          new T.BoxGeometry(w, h * 0.52, l).translate(0, h * 0.39, 0),
          new T.BoxGeometry(
            w * 0.95,
            h * 0.41,
            l * (bus ? 0.94 : 0.72),
          ).translate(0, h * 0.78, 0),
        ]),
        new T.MeshLambertMaterial({ color }),
      )
      far.add(proxy)
      const lod = new T.LOD()
      lod.addLevel(other, 0)
      lod.addLevel(far, 74)
      scene.add(lod)
      return { other: lod, tires }
    })
  const rescue = localVehicle('classic', env)
  scene.add(rescue.root)
  const flagship = models[1]
  const paints: T.MeshStandardMaterial[] = []
  flagship.body.traverse((m) => {
    if (m instanceof T.Mesh && m.material.name === 'graphite') {
      m.material = m.material.clone()
      paints.push(m.material)
    }
  })
  const rims = flagship.wheels.map((w) => {
    const ring = new T.Mesh(
      new T.TorusGeometry(0.283, 0.024, 6, 40),
      new T.MeshStandardMaterial({
        color: 0xc59352,
        metalness: 0.76,
        roughness: 0.24,
        envMap: env,
      }),
    )
    ring.rotation.y = Math.PI / 2
    ring.position.x = Math.sign(w.position.x) * 0.174
    w.add(ring)
    return ring
  })
  // Traffic shares the original finishes. Clone only the driver's opaque
  // materials on first use so the dirt stays attached to the moving vehicle.
  const dirty = new WeakSet<Rig>(),
    soil = { value: 0 },
    ground = { value: 0 },
    wear = { value: 0 }
  function coat(model: Rig) {
    if (dirty.has(model)) return
    dirty.add(model)
    const finishes = new Map<T.Material, T.Material>()
    model.root.traverse((o) => {
      if (
        !(o instanceof T.Mesh) ||
        Array.isArray(o.material) ||
        !(o.material instanceof T.MeshStandardMaterial) ||
        o.material.transparent ||
        model.brakes.includes(o)
      )
        return
      const src = o.material
      let m = finishes.get(src)
      if (!m) {
        m = paints.includes(src) ? src : src.clone()
        finishes.set(src, m!)
        m!.onBeforeCompile = (shader) => {
          Object.assign(shader.uniforms, { soil, ground, wear })
          shader.vertexShader =
            'varying vec3 localDirt;varying float fromGround;uniform float ground;\n' +
            shader.vertexShader.replace(
              '#include <project_vertex>',
              `#include <project_vertex>
       localDirt=position;fromGround=(modelMatrix*vec4(transformed,1.)).y-ground;`,
            )
          shader.fragmentShader =
            'varying vec3 localDirt;varying float fromGround;uniform float soil,wear;\n' +
            shader.fragmentShader.replace(
              '#include <roughnessmap_fragment>',
              `#include <roughnessmap_fragment>
       float spots=fract(sin(dot(floor(localDirt*64.),vec3(71.7,91.2,15.8)))*1273.3);
       float mud=soil*(1.-smoothstep(.15,1.05+spots*.48,fromGround))*(.25+.75*spots);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.143,.076,.037),mud);
       roughnessFactor=mix(roughnessFactor,.97,mud);
       diffuseColor.rgb+=vec3(.026)*wear*(1.-smoothstep(.2,.48,fromGround));`,
            )
        }
      }
      o.material = m!
    })
  }
  return (
    id: number,
    t: Trip,
    focus: number,
    clock: number,
    low: boolean,
    custom = { paint: '#40494e', gold: false, rack: false, carrier: false },
  ) => {
    if (id === 1) {
      for (const m of paints)
        m.color.set(custom.paint).lerp(new T.Color(0x665139), t.mudLevel * 0.42)
      for (const r of rims) r.visible = custom.gold
      flagship.body.getObjectByName('rack')!.visible =
        custom.rack || custom.carrier
      flagship.body.getObjectByName('carrier')!.visible = custom.carrier
    }
    const trouble = t.job === 3 ? routeMark(713) : routeMark(2430)
    rescue.root.visible =
      (t.job === 3 || t.job === 4) && Math.abs(focus - trouble) < 100
    if (rescue.root.visible) {
      rescue.root.position.set(
        (t.job === 3 ? base : road)(trouble) + 5.3,
        height(trouble) + (t.stage ? 0.21 : t.job === 3 ? -0.16 : 0.03),
        -trouble,
      )
      rescue.root.rotation.z = t.stage ? 0.105 : -0.047
      rescue.wheels[0].scale.y = t.job === 4 ? 0.58 : 1
    }
    const active = models[id] || original
    coat(active)
    soil.value = t.mudLevel
    wear.value = t.wear / 100
    ground.value = trackBed(t.x, t.d)
    for (const model of models) model.root.visible = model === active
    for (const l of lights)
      if (l.parent !== active.root) active.root.add(l, l.target)
    cars.forEach(({ other, tires }, i) => {
      const dir = i % 2 ? 1 : -1
      const phase = dir * clock * 10 + i * 76 + 46
      const d = phase + Math.round((focus - phase) / 760) * 760
      other.visible =
        d > -16 && d < routeEnd && Math.abs(focus - d) < (low ? 85 : 165)
      if (!other.visible) return
      const lane = -dir * 2.15
      let offset = lane
      for (const [px, pd] of [
        [t.x, t.d],
        ...(t.mode === 'walk' ? [[t.px, t.pd]] : []),
      ]) {
        const delta = px - road(pd) - lane
        if (Math.abs(delta) < 2.55) {
          const shift = clamp((28 - Math.abs(d - pd)) / 21, 0, 1)
          offset +=
            (delta > 0 ? -1 : 1) *
            (2.55 - Math.abs(delta)) *
            shift *
            shift *
            (3 - 2 * shift)
        }
      }
      other.position.set(road(d) + offset, height(d) + 0.06, -d)
      other.rotation.set(
        dir * Math.atan(height(d + 0.5) - height(d - 0.5)),
        (dir < 0 ? Math.PI : 0) - Math.atan(road(d + 0.5) - road(d - 0.5)),
        0,
        'YXZ',
      )
      for (const wheel of tires)
        wheel.rotation.x = (-clock * 10) / wheel.userData.radius
    })
    return active
  }
}
