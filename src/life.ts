import { routeMark } from './route.ts'
import * as T from 'three'
import {
  road,
  contact,
  trackBed,
  base,
  height,
  terrain,
  daylight,
  treeDown,
  rainAt,
  pools,
  island,
  wildlife,
  channel,
  type Trip,
} from './trip'
export function life(scene: T.Scene) {
  const groups: { d: number; g: T.Group }[] = []
  const windowLight = new T.MeshStandardMaterial({
    color: 0x433926,
    emissive: 0xffa638,
  })
  const cube = new T.BoxGeometry(),
    sphere = new T.SphereGeometry(1, 10, 7)
  const materials = new Map<number, T.MeshStandardMaterial>()
  function place(d: number, x = road(d), y = terrain(x, d)) {
    const g = new T.Group()
    g.position.set(x, y, -d)
    groups.push({ g, d })
    scene.add(g)
    return g
  }
  function part(
    g: T.Group,
    c: number | T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    geo: T.BufferGeometry = cube,
  ) {
    if (typeof c === 'number' && !materials.has(c))
      materials.set(c, new T.MeshStandardMaterial({ color: c }))
    const m = new T.Mesh(geo, typeof c === 'number' ? materials.get(c)! : c)
    m.position.set(x, y, z)
    m.scale.set(w, h, l)
    g.add(m)
    m.castShadow = m.receiveShadow = true
    return m
  }
  for (const d of [
    49, 58, routeMark(170), routeMark(1140), routeMark(1150), routeMark(1722), routeMark(1900), routeMark(2730), routeMark(3520), routeMark(3532), routeMark(4400), routeMark(5262), routeMark(6100),
    routeMark(6112), routeMark(6955), routeMark(7530),
  ]) {
    const g = place(d, road(d) + 14)
    part(g, d % 3 ? 0xac8b5b : 0x8a7457, 0, 1.34, 0, 5.23, 3.2, 6.95)
    part(g, 0x372b21, -2.63, 1.126, 0, 0.1, 2.31, 1.12)
    for (const s of [-1, 1]) {
      part(g, 0x3d5754, -0.5, 3.35, 2 * s, 6.74, 0.123, 4.49).rotation.x =
        s * 0.352
      part(g, windowLight, -2.65, 1.61, 2 * s, 0.104, 1.13, 1.58)
      for (const a of [-1, 0, 1])
        part(g, 0x352e21, -2.72, 1.61, 2 * s + a * 0.77, 0.068, 1.19, 0.069)
      part(g, 0x4d3921, -3.6, 1.42, 3 * s, 0.13, 3.35, 0.13)
    }
  }
  const fallen = place(routeMark(770), base(routeMark(770)))
  part(fallen, 0x58351e, 0, 0.42, 0, 9, 0.68, 0.71).rotation.y = 0.12
  for (let j = 0; j < 6; j++) {
    part(fallen, 0x533923, j - 2, 0.91, -0.56, 0.17, 1.87, 0.16).rotation.x =
      -0.62
    part(fallen, 0x3c6021, j - 2, 1.34, -1, 0.95, 0.52, 0.81, sphere)
  }
  const puddles = pools.map((d) => {
    const g = place(d, road(d) - 2, height(d) + 0.059)
    const m = part(
      g,
      new T.MeshStandardMaterial({
        color: 0x668087,
        roughness: 0.07,
        metalness: 0.41,
      }),
      0,
      0,
      0,
      1.72,
      0.014,
      4.8,
      sphere,
    )
    m.rotation.x = Math.atan(height(d + 0.5) - height(d - 0.5))
    return g
  })
  const bar = place(island.d, island.x, channel(island.d)!.level)
  for (let k = 0; k < 62; k++) {
    const r = 3.51 * Math.sqrt(k / 62)
    part(
      bar,
      k % 2 ? 0xece6d5 : 0xbdb8a9,
      r * Math.sin(k * 2.4),
      0.36 - r * 0.102,
      r * Math.cos(k * 2.4),
      0.85,
      0.59,
      0.776,
      sphere,
    )
  }
  const perch = place(wildlife.d, wildlife.x, channel(wildlife.d)!.level)
  const bird = part(perch, 0x137fa5, 0, 1.53, 0, 0.157, 0.237, 0.16, sphere)
  part(perch, 0xc85221, 0.087, 1.539, 0, 0.103, 0.136, 0.098, sphere)
  part(perch, 0x0f5165, 0, 1.741, 0, 0.14, 0.134, 0.14, sphere)
  part(perch, 0xe38228, 0.185, 1.747, 0, 0.183, 0.032, 0.036, sphere)
  part(perch, 0x603d29, 0, 0.58, 0, 0.082, 1.67, 0.085)
  for (const d of [routeMark(570), routeMark(2210), routeMark(3870), routeMark(7040)]) {
    const g = place(d, road(d) + 12)
    for (const z of [-1.1, 1.1]) part(g, 0x604227, 0, 0.38, z, 0.26, 0.72, 0.19)
    part(g, 0x996538, 0, 0.72, 0, 0.87, 0.11, 2.55)
    part(g, 0x80502a, 0.42, 1.01, 0, 0.096, 0.55, 2.55)
  }
  const cafe = place(routeMark(5250), road(routeMark(5250)) + 11)
  for (const z of [-3, 0, 3]) {
    part(cafe, 0x593f26, 0, 1.43, z, 0.08, 2.86, 0.08)
    part(
      cafe,
      z ? 0xc44922 : 0xedbe69,
      0,
      2.61,
      z,
      1,
      0.59,
      1,
      new T.ConeGeometry(1.71, 1, 10),
    )
    part(cafe, 0x98642e, 0, 0.84, z, 0.96, 0.084, 0.96, sphere)
    for (const s of [-1, 1]) part(cafe, 0x685033, s, 0.275, z, 0.47, 0.55, 0.46)
  }
  const camps = [routeMark(1770), routeMark(6350)].map((d) => {
    const g = place(d, road(d) + 10)
    const tent = part(
      g,
      0xce7232,
      0,
      1,
      0,
      1,
      1,
      1,
      new T.ConeGeometry(2.3, 2.6, 5),
    )
    const door = part(g, 0x312b27, -1.16, 0.53, 0, 0.11, 1.14, 1.28)
    door.rotation.z = -0.54
    const chair = new T.Group(),
      stove = new T.Group(),
      flame = new T.Group()
    g.add(chair, stove, flame)
    chair.position.set(-0.24, 0, 2.68)
    const back = part(chair, 0x405843, 0.27, 0.889, 0, 0.051, 0.63, 0.696)
    back.rotation.z = -0.17
    part(chair, 0x526649, 0, 0.566, 0, 0.618, 0.043, 0.683)
    for (const s of [-1, 1]) {
      for (const k of [-1, 1])
        part(
          chair,
          0x373737,
          0,
          0.318,
          s * 0.323,
          0.039,
          0.813,
          0.039,
        ).rotation.z = 0.68 * k
      part(chair, 0xbd8d63, 0, 0.711, s * 0.344, 0.684, 0.059, 0.069)
      part(
        chair,
        0x262927,
        0.291,
        0.864,
        s * 0.332,
        0.049,
        0.78,
        0.041,
      ).rotation.z = -0.17
    }
    stove.position.set(-2, 0.23, 2.42)
    part(
      stove,
      0x353831,
      0,
      0,
      0,
      1,
      1,
      1,
      new T.CylinderGeometry(0.322, 0.251, 0.35, 16),
    )
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 6
      part(
        stove,
        0x716658,
        Math.cos(a) * 0.31,
        0.016,
        Math.sin(a) * 0.31,
        0.032,
        0.299,
        0.024,
      )
    }
    for (const s of [-1, 1]) {
      part(stove, 0x434648, s * 0.28, 0.335, 0, 0.028, 0.514, 0.039)
      part(stove, 0x393a39, s * 0.31, 0.626, 0, 0.194, 0.043, 0.046)
    }
    part(
      stove,
      0x8c928e,
      0,
      0.649,
      0,
      1,
      1,
      1,
      new T.CylinderGeometry(0.288, 0.23, 0.226, 22),
    )
    part(stove, 0x4f5557, 0, 0.781, 0, 0.309, 0.058, 0.309, sphere)
    part(stove, 0x171818, 0, 0.864, 0, 0.062, 0.046, 0.062, sphere)
    flame.position.set(-2, 0.508, 2.42)
    const ember = new T.MeshBasicMaterial({ color: 0xffb032 })
    for (let j = 0; j < 8; j++)
      part(
        flame,
        ember,
        0.161 * Math.cos(j * 0.785),
        0.06 * Math.sin(j),
        0.161 * Math.sin(j * 0.785),
        0.094,
        0.194,
        0.09,
        sphere,
      )
    const glow = new T.PointLight(0xff8432, 5, 5)
    glow.position.copy(flame.position)
    g.add(glow)
    return { g, d, tent, door, chair, back, stove, flame, glow }
  })
  const tracks = new T.InstancedMesh(
    new T.PlaneGeometry(0.215, 0.82).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: 0x302921,
      transparent: true,
      opacity: 0.47,
      depthWrite: false,
    }),
    160,
  )
  tracks.count = 0
  tracks.frustumCulled = false
  scene.add(tracks)
  let cursor = 0,
    last = -1
  const dummy = new T.Object3D()
  return (t: Trip, focus: number, time: number) => {
    for (const { g, d } of groups) g.visible = Math.abs(focus - d) < 110
    windowLight.emissiveIntensity = 2.7 * (1 - daylight(t.time))
    fallen.visible &&= treeDown(t)
    puddles.forEach((g) => (g.visible &&= rainAt(t)))
    bird.rotation.z = 0.21 * Math.sin(time * 2)
    for (const c of camps) {
      c.g.visible &&= t.camp === c.d
      c.tent.visible = c.door.visible = t.flags.includes('pitched')
      c.chair.visible = c.back.visible = t.flags.includes('chair')
      c.stove.visible = t.flags.includes('stove')
      c.glow.visible = c.flame.visible = t.flags.includes('fire')
      c.flame.scale.y = 0.94 + 0.193 * Math.sin(time * 14)
      c.glow.intensity = 6 + Math.sin(time * 13)
    }
    if (t.distance < last) {
      tracks.count = cursor = 0
      last = -1
    }
    if (t.distance - last > 0.58 && t.mode === 'drive') {
      last = t.distance
      if (t.mudLevel > 0.04 || rainAt(t) || Math.abs(t.x - road(t.d)) > 4.6) {
        for (const s of [-1, 1]) {
          const x = t.x + 0.84 * s * Math.cos(t.a) - 1.4 * Math.sin(t.a),
            d = t.d - 0.84 * s * Math.sin(t.a) - 1.4 * Math.cos(t.a)
          const roadDist = Math.abs(x - road(d))
          dummy.position.set(
            x,
            contact(x, d, t.ruts) +
              (roadDist < 4.6 ? 0.055 : roadDist < 5.35 ? 0.024 : 0.036),
            -d,
          )
          dummy.rotation.set(
            Math.atan(trackBed(x, d + 0.5) - trackBed(x, d - 0.5)),
            -t.a,
            0,
          )
          dummy.updateMatrix()
          tracks.setMatrixAt(cursor, dummy.matrix)
          cursor = (cursor + 1) % 160
          tracks.count = Math.min(160, tracks.count + 1)
          tracks.instanceMatrix.needsUpdate = true
        }
      }
    }
  }
}
