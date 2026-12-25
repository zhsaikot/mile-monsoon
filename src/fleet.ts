import * as T from 'three'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { road, height, clamp, type Trip } from './trip'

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
async function gclass(env: T.Texture) {
  const [source, map] = await Promise.all([
    new OBJLoader().loadAsync('./gclass.obj'),
    new T.TextureLoader().loadAsync('./gclass.webp'),
  ])
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 8
  const r = rig(),
    { box, ring, black, white, chrome, brake, bake } = details(r, env)
  const paint = new T.MeshPhysicalMaterial({
    map,
    envMap: env,
    metalness: 0.44,
    roughness: 0.26,
    clearcoat: 0.95,
    clearcoatRoughness: 0.16,
    envMapIntensity: 0.8,
    side: T.DoubleSide,
  })
  // The supplied atlas has baked white sky patches in the windows.
  // Tint those panes in model space, leaving the painted trim and mirrors intact.
  paint.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'varying float paneY;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\npaneY=position.y;',
      )
    shader.fragmentShader =
      'varying float paneY;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `#include <map_fragment>
 if(paneY>1.29 && paneY<1.948) diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.014,.032,.049)+.05*diffuseColor.rgb,smoothstep(.032,.22,diffuseColor.g));`,
      )
  }
  const rubber = new T.MeshStandardMaterial({
    map,
    roughness: 0.66,
    side: T.DoubleSide,
  })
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
  const shells: T.BufferGeometry[] = []
  for (const obj of source.children) {
    if (!(obj instanceof T.Mesh)) continue
    const g = obj.geometry
      .translate(62.75, 0, -39.003)
      .rotateY(-Math.PI / 2)
      .scale(0.045, 0.045, 0.045)
    if (!/^Circle00[12]$/.test(obj.name)) {
      shells.push(g)
      continue
    }
    // The OBJ groups both tires on an axle in a single mesh.
    for (const s of [-1, 1]) {
      const ids: number[] = []
      for (let i = 0; i < g.attributes.position.count; i += 3)
        if (g.attributes.position.getX(i) * s > 0) ids.push(i, i + 1, i + 2)
      const wheel = g.clone()
      wheel.setIndex(ids)
      const geo = wheel.toNonIndexed()
      geo.computeBoundingBox()
      const p = geo.boundingBox!.getCenter(new T.Vector3())
      axle(r, p.x, p.y, p.z).add(new T.Mesh(geo.center(), rubber))
    }
  }
  r.body.add(new T.Mesh(mergeGeometries(shells), paint))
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
    imported('./1990s-sedan.glb', env),
    imported('./kei-truck-with-canopy.glb', env),
  ])
  const shade = original.body.getObjectByName('contactShadow')!
  for (const model of models.slice(1)) {
    model.body.add(shade.clone())
    scene.add(model.root)
    model.root.visible = false
  }
  for (const l of lights) original.root.add(l, l.target)
  // Nearby traffic shares car geometry, but not the driver's brake materials.
  const cars = models.slice(1).map(({ root, wheels, brakes }) => {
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
    return { other, tires }
  })
  return (id: number, t: Trip, focus: number, clock: number, low: boolean) => {
    const active = models[id] || original
    for (const model of models) model.root.visible = model === active
    for (const l of lights)
      if (l.parent !== active.root) active.root.add(l, l.target)
    cars.forEach(({ other, tires }, i) => {
      const dir = i % 2 ? 1 : -1
      const phase = dir * clock * 10 + i * 119 + 46
      const d = phase + Math.round((focus - phase) / 714) * 714
      other.visible =
        d > -16 && d < 6399 && Math.abs(focus - d) < (low ? 85 : 165)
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
