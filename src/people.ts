import * as T from 'three'
import { type Trip, height, craftPose, riverOrigin } from './trip'
import { floorAt } from './motion'
import { texture } from './valley'
const cloth = [
  0x172a41, 0x742837, 0xffeddb, 0xeee1b6, 0xc51a36, 0x19284b, 0x67b7a6,
  0x363841,
]
export const cast = [0, 1, 2, -1, 3, 4, 5, -1, -1]
const sphere = new T.SphereGeometry(1, 18, 14),
  cache = new Map<number, T.MeshStandardMaterial>()
function material(color: number) {
  if (!cache.has(color))
    cache.set(color, new T.MeshStandardMaterial({ color, roughness: 0.79 }))
  return cache.get(color)!
}
function joint(parent: T.Object3D, x: number, y: number, z: number) {
  const group = new T.Group()
  parent.add(group)
  group.position.set(x, y, z)
  return group
}
function mesh(
  parent: T.Object3D,
  geo: T.BufferGeometry,
  color: number | T.Material,
  x: number,
  y: number,
  z: number,
) {
  const m = new T.Mesh(geo, typeof color === 'number' ? material(color) : color)
  m.position.set(x, y, z)
  m.castShadow = m.receiveShadow = true
  parent.add(m)
  return m
}
function oval(
  parent: T.Object3D,
  color: number,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  l: number,
) {
  const m = mesh(parent, sphere, color, x, y, z)
  m.scale.set(w, h, l)
  return m
}
function section(parent: T.Object3D, color: number, profile: number[][]) {
  const points = profile.map(([y, w]) => new T.Vector2(w, y))
  const geo = new T.LatheGeometry(points, 24)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const [, w, z, offset = 0] = profile[i % profile.length]
    pos.setZ(i, (pos.getZ(i) * z) / (w || 1) + offset)
  }
  geo.computeVertexNormals()
  return mesh(parent, geo, color, 0, 0, 0)
}
function seam(p: T.Object3D, color: number, r: number, ...coords: number[][]) {
  const curve = new T.CatmullRomCurve3(
    coords.map(([x, y, z]) => new T.Vector3(x, y, z)),
  )
  return mesh(p, new T.TubeGeometry(curve, 12, r, 6, false), color, 0, 0, 0)
}
function head(p: T.Object3D, id: number, sheet: T.Texture, skin: number) {
  const g = joint(p, 0, 0.681, 0.016)
  const hair = id === 1 ? 0x612231 : 0x151315
  oval(g, skin, 0, 0.024, -0.015, 0.108, 0.134, 0.109)
  oval(g, hair, 0, 0.05, -0.046, 0.116, 0.128, 0.107)
  const vertices: number[] = [],
    uv: number[] = [],
    idx: number[] = []
  const cx = [0.502, 0.505, 0.513, 0.497, 0.505, 0.52, 0.505, 0.51][id]
  const top = [0.04, 0.043, 0.05, 0.055, 0.034, 0.036, 0.031, 0.05][id]
  const bottom = [0.708, 0.674, 0.663, 0.692, 0.659, 0.707, 0.689, 0.691][id]
  const width = [0.21, 0.2, 0.193, 0.198, 0.192, 0.209, 0.2, 0.192][id]
  // Wrap the illustrated brow, nose, cheeks and jaw around the front of the skull.
  for (let i = 0; i <= 24; i++) {
    const f = i / 24,
      y = 0.167 - 0.285 * f
    const scale = Math.sqrt(Math.max(0.01, 1 - (f * 2 - 1) ** 2))
    for (let j = 0; j <= 32; j++) {
      const a = (j / 32 - 0.5) * Math.PI,
        u = Math.sin(a) * Math.pow(scale, 0.76)
      const nose = 0.03 * Math.exp(-u * u * 36 - (f - 0.605) ** 2 * 140)
      const z =
        0.111 * Math.cos(a) * Math.pow(scale, 0.64) + 0.014 + cause(f) + nose
      vertices.push(u * 0.109, y, z)
      uv.push(
        ((id % 4) + cx + u * width) / 4,
        1 - (Math.floor(id / 4) + top + f * (bottom - top)) / 2,
      )
      const k = i * 33 + j
      if (i && j) idx.push(k - 34, k - 1, k, k - 34, k, k - 33)
    }
  }
  function cause(f: number) {
    return f > 0.68 ? 0.04 * (f - 0.68) : 0
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  mesh(
    g,
    geo,
    new T.MeshStandardMaterial({
      map: sheet,
      side: T.DoubleSide,
      roughness: 1,
      emissiveMap: sheet,
      emissive: 0x999999,
    }),
    0,
    0,
    0,
  )
  for (const s of [-1, 1]) {
    oval(g, skin, 0.106 * s, 0.005, 0.003, 0.018, 0.036, 0.023)
    oval(g, hair, s * 0.099, 0.081, -0.023, 0.018, 0.065, 0.065)
    if (id === 6 || id === 7)
      seam(
        g,
        0x181419,
        0.004,
        [s * 0.085, 0.024, 0.096],
        [s * 0.11, 0.023, 0.054],
        [s * 0.116, 0.028, -0.022],
      )
    if (id === 1 || id === 2)
      oval(g, hair, s * 0.116, -0.075, -0.014, 0.055, 0.228, 0.098)
  }
  if (id === 1 || id === 2) oval(g, hair, 0, -0.096, -0.093, 0.147, 0.25, 0.074)
  for (let j = 0; j < 9; j++)
    oval(
      g,
      hair,
      (j - 4) * 0.021,
      0.151 - 0.0025 * (j - 4) ** 2,
      -0.014,
      0.037,
      0.037 + (id === 0 || id === 4 ? 0.019 : 0),
      0.089,
    )
  return g
}
function person(id: number, atlas: T.Texture) {
  const root = new T.Group(),
    hips = joint(root, 0, 0.91, 0),
    torso = joint(hips, 0, 0, 0)
  const shirt = cloth[id],
    skin = [
      0xb97550, 0x9e6240, 0xc88461, 0xb8794d, 0xa76946, 0x9b6245, 0x965a3f,
      0x965a3f,
    ][id]
  const suit = id === 0 || id === 7,
    long = id >= 1 && id <= 4,
    female = id === 1 || id === 2
  const trouser = long ? 0xebe0cc : 0x1d293c
  section(torso, shirt, [
    [long ? -0.23 : -0.077, 0.205, 0.155],
    [0, 0.202, 0.155],
    [0.13, 0.163, 0.103],
    [0.32, 0.195, 0.122],
    [0.432, 0.219, 0.109],
    [0.48, 0.17, 0.098],
    [0.523, 0.082, 0.072],
    [0.526, 0.001, 0.001],
  ])
  oval(torso, skin, 0, 0.543, 0, 0.068, 0.089, 0.07)
  const skull = head(torso, id, atlas, skin)
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.37, 24),
    new T.MeshBasicMaterial({
      color: 0x161712,
      transparent: true,
      opacity: 0.31,
      depthWrite: false,
    }),
  )
  shadow.rotation.x = -Math.PI / 2
  shadow.position.y = 0.024
  shadow.scale.y = 0.72
  root.add(shadow)
  if (id === 6) {
    for (const side of [-1, 1]) {
      seam(
        torso,
        0x543722,
        0.019,
        [side * 0.159, 0.17, 0.066],
        [side * 0.158, 0.383, 0.099],
        [side * 0.132, 0.501, 0.016],
        [side * 0.129, 0.434, -0.12],
        [side * 0.126, 0.22, -0.148],
      )
    }
    oval(torso, 0x573b29, 0, 0.265, -0.149, 0.166, 0.215, 0.088)
    oval(torso, 0xaa692d, 0, 0.231, -0.177, 0.157, 0.178, 0.087)
    oval(torso, 0x7b4627, 0, 0.18, -0.228, 0.118, 0.084, 0.057)
    seam(
      torso,
      0x513521,
      0.01,
      [-0.133, 0.34, -0.204],
      [0, 0.31, -0.257],
      [0.133, 0.34, -0.204],
    )
  }
  const legs: { thigh: T.Group; shin: T.Group }[] = [],
    arms: { shoulder: T.Group; elbow: T.Group }[] = []
  for (const s of [-1, 1]) {
    const thigh = joint(hips, 0.096 * s, 0, 0)
    section(thigh, trouser, [
      [-0.424, 0.065, 0.074],
      [-0.35, 0.072, 0.077],
      [-0.1, 0.085, 0.093],
      [0.015, 0.076, 0.078],
      [0.04, 0.068, 0.07],
    ])
    const shin = joint(thigh, 0, -0.413, 0)
    section(shin, trouser, [
      [-0.418, 0.059, 0.063],
      [-0.39, 0.065, 0.06],
      [-0.16, 0.067, 0.075],
      [-0.04, 0.062, 0.068],
      [0.036, 0.063, 0.069],
    ])
    oval(shin, 0x201f20, 0, -0.433, 0.037, 0.069, 0.058, 0.139)
    oval(
      shin,
      id === 6 ? 0xe2d6bb : 0x131212,
      0,
      -0.47,
      0.04,
      0.071,
      0.023,
      0.14,
    )
    legs.push({ thigh, shin })
    const shoulder = joint(torso, 0.208 * s, 0.394, 0)
    shoulder.rotation.z = s * 0.134
    oval(shoulder, shirt, 0, 0, 0, 0.073, 0.084, 0.089)
    section(shoulder, id === 6 ? skin : shirt, [
      [-0.306, 0.051, 0.055],
      [-0.1, 0.071, 0.076],
      [0.02, 0.071, 0.082],
    ])
    if (id === 6)
      section(shoulder, shirt, [
        [-0.176, 0.077, 0.081],
        [-0.09, 0.08, 0.089],
        [0.035, 0.069, 0.08],
      ])
    const elbow = joint(shoulder, 0, -0.29, 0)
    section(elbow, id === 6 ? skin : shirt, [
      [-0.271, 0.038, 0.042],
      [-0.215, 0.041, 0.051],
      [-0.066, 0.059, 0.062],
      [0.027, 0.051, 0.055],
    ])
    oval(elbow, skin, 0, -0.305, 0.008, 0.038, 0.081, 0.049)
    oval(elbow, skin, -s * 0.03, -0.285, 0.038, 0.016, 0.043, 0.019)
    if (s === 1) oval(elbow, 0x202020, 0, -0.228, 0, 0.046, 0.024, 0.061)
    arms.push({ shoulder, elbow })
    if (suit) {
      seam(
        torso,
        0x535763,
        0.021,
        [s * 0.085, 0.501, 0.071],
        [s * 0.115, 0.383, 0.1],
        [0, 0.176, 0.111],
      )
    }
  }
  if (suit) {
    const shirtfront = new T.BufferGeometry()
    shirtfront.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [
          -0.089, 0.503, 0.089, 0, 0.188, 0.123, 0.089, 0.503, 0.089, 0, 0.435,
          0.119,
        ],
        3,
      ),
    )
    shirtfront.setIndex([0, 1, 3, 3, 1, 2])
    shirtfront.computeVertexNormals()
    mesh(torso, shirtfront, 0xfff7ec, 0, 0, 0)
  }
  if (long || id === 5) {
    const trim =
      id === 2 ? 0xf99a96 : id === 1 ? 0xd69a59 : id === 3 ? 0xcc995d : 0x29202c
    seam(
      torso,
      trim,
      0.012,
      [0, 0.49, 0.095],
      [0, 0.32, 0.124],
      [0, 0.185, 0.117],
    )
    for (let i = 0; i < 5; i++)
      oval(torso, 0xd2ad67, 0, 0.453 - i * 0.054, 0.133, 0.007, 0.007, 0.006)
  }
  if (female) {
    const wrap = id === 2 ? 0xf9a8a3 : 0x6a2a32
    seam(
      torso,
      wrap,
      0.055,
      [-0.19, 0.43, 0.023],
      [0, 0.366, 0.135],
      [0.19, 0.451, 0.04],
      [0.144, 0.212, 0.115],
      [0.11, -0.18, 0.147],
    )
  }
  root.scale.setScalar(female ? 0.94 : 1)
  if (id === 5) root.scale.x = 1.13
  return {
    root,
    pose(phase: number, stride: number, sitting: boolean, look: number) {
      hips.position.y = sitting
        ? 0.685
        : 0.91 + Math.sin(phase * 2) * 0.018 * stride
      torso.rotation.y = Math.cos(phase) * stride * 0.075
      torso.rotation.x = sitting ? 0.13 : stride * 0.064
      skull.rotation.y = look
      legs.forEach(({ thigh, shin }, i) => {
        const swing = Math.sin(phase + i * Math.PI) * stride
        thigh.rotation.x = sitting ? -1.57 : -swing * 0.55
        shin.rotation.x = sitting
          ? 1.54
          : Math.max(0, Math.cos(phase + i * Math.PI)) * stride * 0.65
        arms[i].shoulder.rotation.x = sitting ? -0.58 : swing * 0.45
        arms[i].elbow.rotation.x = sitting ? -0.81 : -0.18 - 0.35 * stride
      })
    },
  }
}
export function people(scene: T.Scene, places: { x: number; d: number }[]) {
  const sheet = texture('./people.webp')
  const heroes = [person(6, sheet), person(7, sheet)]
  const npcs = cast.map((id, i) => {
    if (id < 0) return
    const npc = person(id, sheet),
      p = places[i]
    scene.add(npc.root)
    npc.root.position.set(p.x, height(p.d) + 0.04, -p.d)
    return npc
  })
  heroes.forEach((h) => scene.add(h.root))
  let phase = 0,
    dir = 0,
    amount = 0,
    x = 0,
    d = 0,
    visible = false
  return (t: Trip, dt: number, seconds: number) => {
    const onFoot = t.mode !== 'drive',
      sit = t.mode === 'sit'
    const dx = t.px - x,
      dd = t.pd - d,
      dist = Math.hypot(dx, dd)
    if (!visible || dist > 1) {
      dir = t.pa
      amount = 0
    } else if (dist > 0.0001 && onFoot) {
      const delta = Math.atan2(dx, dd) - dir
      dir +=
        Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-dt * 19))
      phase += dist * 3.94
    }
    amount +=
      (Math.min(1, dist / Math.max(0.001, dt) / 2.5) - amount) *
      (1 - Math.exp(-dt * 17))
    visible = onFoot
    x = t.px
    d = t.pd
    heroes.forEach((h, i) => {
      h.root.visible = onFoot && i === Number(t.flags.includes('blazer'))
      if (!h.root.visible) return
      if (t.mode === 'boat') {
        const boat = craftPose(t, riverOrigin(d), 2, seconds)
        h.root.position.set(x, boat.y + 0.014, -d)
        h.root.rotation.y = boat.angle
        h.pose(0, 0, true, 0)
        return
      }
      h.root.position.set(x, floorAt(x, d), -d)
      if (sit) {
        const seat = [places[3], places[7], places[8]].find(
          (p) => Math.hypot(p.x - x, p.d - d) < 4,
        )
        if (seat) h.root.position.set(seat.x, height(seat.d), -seat.d)
      }
      h.root.rotation.y = Math.PI - (sit ? -Math.PI / 2 : dir)
      h.pose(phase, amount, sit, 0)
    })
    npcs.forEach((n, i) => {
      if (!n) return
      const p = places[i],
        dx = (visible ? x : t.x) - p.x,
        dd = (visible ? d : t.d) - p.d
      n.root.visible = Math.abs(dd) < 58
      if (!n.root.visible) return
      const theta =
        Math.hypot(dx, dd) < 6 ? Math.atan2(dx, -dd) : Math.sign(-p.x) * 1.18
      const delta = theta - n.root.rotation.y
      n.root.rotation.y +=
        Math.atan2(Math.sin(delta), Math.cos(delta)) * (1 - Math.exp(-dt * 6))
      n.pose(0, 0, false, 0.11 * Math.sin(t.time * 0.38 + i))
    })
  }
}
