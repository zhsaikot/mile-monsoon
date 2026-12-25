import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  height,
  road,
  craftPose,
  mooring,
  type Trip,
  channel,
  terrain,
  obstacles,
  km,
} from './trip'

export const bengali = [
  'সুরমা নদী',
  'মালনীছড়া চা বাগান',
  'জৈন্তাপুর',
  'জৈন্তাপুর বাজার',
  'জাফলং',
  'বিছানাকান্দি',
]
export const sights = [
  {
    label: 'Keane Bridge · সুরমা',
    x: -10,
    d: 12,
    story:
      'Red steel crosses the Surma at Keane Bridge. Beside it stands the riverside clock tower of Ali Amjad. Look up at the dial to check the time.',
    action: 'Sketch the bridge',
    flag: 'bridge',
  },
  {
    label: 'Malnicherra · চা বাগান',
    x: road(402) - 12,
    d: 402,
    story:
      'Pick the tender tip with two young leaves. Anila will brew a cup of garden tea for you.',
    action: 'Pick two leaves and a bud',
    flag: 'leaves',
  },
  {
    label: 'Jaflong · পিয়াইন নদী',
    x: road(1470) - 11,
    d: 1461,
    story:
      'The Piyain runs down from the Khasi Hills. Watch the boats drift past the smooth stones on its banks.',
    action: 'Record a river memory',
    flag: 'piyain',
  },
]
export function scenery(scene: T.Scene, stone: T.Texture | null) {
  const metal = 0xb83621,
    black = 0x1f2727,
    cream = 0xffe3a1,
    wood = 0x713d22,
    green = 0x05865c
  const sections: { group: T.Group; d: number }[] = []
  let group = new T.Group()
  const batches = new Map<number, T.BufferGeometry[]>()
  function start(d: number) {
    group = new T.Group()
    group.position.set(road(d), height(d), -d)
    scene.add(group)
    sections.push({ group, d })
  }
  function part(
    g: T.BufferGeometry,
    color: number,
    x: number,
    y: number,
    z: number,
    ax = 0,
    ay = 0,
    az = 0,
  ) {
    if (g.index) g = g.toNonIndexed()
    g.rotateX(ax)
    g.rotateY(ay)
    g.rotateZ(az)
    g.translate(x, y, z)
    if (!batches.has(color)) batches.set(color, [])
    batches.get(color)!.push(g)
  }
  function box(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    a = 0,
  ) {
    part(new T.BoxGeometry(w, h, l), c, x, y, z, 0, 0, a)
  }
  function flush() {
    for (const [color, geo] of batches) {
      const mesh = new T.Mesh(
        mergeGeometries(geo),
        new T.MeshStandardMaterial({
          color,
          map: [0x948c80, 0x585d58, 0xc5bba7, 0x72746e].includes(color)
            ? stone
            : null,
          roughness: 0.63,
        }),
      )
      mesh.castShadow = mesh.receiveShadow = true
      group.add(mesh)
    }
    batches.clear()
  }
  function sign(
    label: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    angle = 0,
  ) {
    const canvas = document.createElement('canvas')
    canvas.width = 768
    canvas.height = 176
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#075548'
    ctx.fillRect(0, 0, 768, 176)
    ctx.strokeStyle = ctx.fillStyle = '#fff4cc'
    ctx.lineWidth = 6
    ctx.strokeRect(9, 9, 750, 158)
    ctx.textAlign = 'center'
    ctx.font = '700 78px Sylhet, sans-serif'
    ctx.fillText(label, 384, 115, 700)
    const atlas = new T.CanvasTexture(canvas)
    atlas.colorSpace = T.SRGBColorSpace
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: atlas }),
    )
    group.add(m)
    m.position.set(x, y, z)
    m.rotation.y = angle
  }
  for (let i = 0; i < km.length; i++) {
    start(km[i] - 21)
    sign(bengali[i], 5.8, 3.12, 0, 4, 0.89)
  }
  start(0)
  // A shortened truss span along the Surma riverfront
  box(black, -35, 3.36, -22, 46, 0.53, 5.7)
  for (let k = 0; k < 3; k++) {
    const center = -19.5 - k * 15
    box(0x867461, center + 6.8, -0.8, -22, 1.55, 8.32, 6)
    for (const z of [-24.55, -19.45]) {
      box(metal, center, 3.74, z, 15, 0.43, 0.31)
      box(metal, center, 8.46, z, 9, 0.35, 0.32)
      box(metal, center, 4.7, z, 15, 0.13, 0.15)
      for (const s of [-1, 1])
        box(metal, center + s * 6, 6.1, z, 5.62, 0.32, 0.31, -s * 1.01)
      for (let j = -1; j <= 1; j++) {
        box(
          metal,
          center + 3 * j,
          6.1,
          z,
          5.4,
          0.17,
          0.2,
          j === 0 ? 1.01 : -1.01,
        )
        box(metal, center + 3 * j + 1.5, 6.1, z, 0.18, 4.7, 0.21)
      }
    }
    for (let z = -4; z <= 4; z += 2)
      box(metal, center + z, 8.49, -22, 0.24, 0.2, 5.32)
  }
  // Ali Amjad's clock, with hands driven by game time.
  const tx = -10.4,
    tz = -17
  box(0x913e29, tx, 3.49, tz, 2.5, 7, 2.5)
  for (const dx of [-1.18, 1.18])
    for (const dz of [-1.18, 1.18])
      box(cream, tx + dx, 3.68, tz + dz, 0.16, 7.35, 0.16)
  for (const y of [0.28, 0.67, 5.29, 5.56, 7.47, 10.49, 10.86])
    box(cream, tx, y, tz, 2.91, 0.22, 2.91)
  box(0x8f3220, tx, 8.64, tz, 2.55, 3.79, 2.55)
  part(
    new T.ConeGeometry(2.17, 2.64, 4),
    0x413b34,
    tx,
    12.23,
    tz,
    0,
    Math.PI / 4,
  )
  box(cream, tx, 13.7, tz, 0.06, 1.1, 0.06)
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    for (const u of [-0.67, 0, 0.67])
      box(
        black,
        tx + 1.26 * Math.sin(a) + u * Math.cos(a),
        3.55,
        tz + 1.26 * Math.cos(a) - u * Math.sin(a),
        i % 2 ? 0.04 : 0.37,
        2.56,
        i % 2 ? 0.37 : 0.04,
      )
  }
  obstacles.push([tx, -tz, 1.43, 1.43])
  const hands: T.Group[] = []
  for (let i = 0; i < 4; i++) {
    const dial = new T.Group()
    dial.rotation.y = (i * Math.PI) / 2
    dial.position.set(tx, 9, tz)
    group.add(dial)
    const disk = new T.Mesh(
      new T.CircleGeometry(1.1, 48),
      new T.MeshBasicMaterial({ color: cream }),
    )
    disk.position.z = 1.295
    dial.add(disk)
    for (let j = 0; j < 12; j++) {
      const tick = new T.Mesh(
        new T.BoxGeometry(0.056, 0.182, 0.013),
        new T.MeshBasicMaterial({ color: black }),
      )
      tick.rotation.z = (-Math.PI * j) / 6
      tick.position.set(
        0.91 * Math.sin(-tick.rotation.z),
        0.91 * Math.cos(tick.rotation.z),
        1.32,
      )
      dial.add(tick)
    }
    for (const h of [0.54, 0.79]) {
      const pivot = new T.Group(),
        bar = new T.Mesh(
          new T.BoxGeometry(0.066, h, 0.032),
          new T.MeshBasicMaterial({ color: black }),
        )
      pivot.position.z = 1.36
      bar.position.y = h / 2
      pivot.add(bar)
      dial.add(pivot)
      hands.push(pivot)
    }
  }
  sign('কীন ব্রিজ • সিলেট', -10, 1.82, -12, 3.3, 0.83, 0.6)
  box(wood, -10, 0.78, -12, 0.12, 1.65, 0.12)
  flush()
  const boats: T.Group[] = []
  const landings: T.Group[] = []
  const oars: T.Group[] = []
  for (const d of [0, 1470]) {
    start(d)
    if (d === 1470) {
      for (let i = 0; i < 260; i++) {
        const dd = d + Math.sin(i * 31.44) * 23
        const x = channel(dd)!.near + Math.sin(i * 4.61) * 1.63 + 0.32
        const r = 0.13 + 0.49 * Math.sin(i * 43.53) ** 4
        const y = Math.max(terrain(x, dd) - 0.21, channel(dd)!.level - r * 0.38)
        part(
          new T.IcosahedronGeometry(r, 1).scale(1.28, 0.8, 0.91),
          [0x948c80, 0x585d58, 0xc5bba7, 0x72746e][i % 4],
          x - road(d),
          y - height(d),
          d - dd,
          0,
          i,
          i * 0.16,
        )
      }
      sign('জাফলং • পিয়াইন', -11, 1.84, 9, 3, 0.78, Math.PI / 2)
      box(wood, -11, 0.78, 9, 0.12, 1.65, 0.12)
    }
    flush()
    // A small timber landing marks the currently moored blue boat.
    start(d)
    landings.push(group)
    for (let j = 0; j < 10; j++)
      box(
        j % 2 ? 0x865331 : 0x9c633e,
        -0.85 + j * 0.23,
        0.34,
        0,
        0.216,
        0.13,
        1.65,
      )
    for (const z of [-0.77, 0.77]) {
      box(wood, -0.82, -0.23, z, 0.12, 2.24, 0.12)
      box(0xffbc43, -0.82, 0.84, z, 0.15, 0.16, 0.15)
    }
    box(wood, 0.7, 1.45, -0.78, 0.09, 2.26, 0.1)
    sign('নৌকা • BOAT', 0.7, 2.28, -0.78, 2.25, 0.56, 1.31)
    flush()
    for (let i = 0; i < 3; i++) {
      start(d)
      boats.push(group)
      // Tapered wooden hull, raised ends and painted gunwales.
      const hullColor = [metal, green, 0x23567b][i]
      for (const side of [-1, 1]) {
        for (let band = 0; band < 3; band++) {
          const geo = new T.PlaneGeometry(1, 1, 32, 1)
          const pos = geo.attributes.position
          for (let j = 0; j <= 32; j++) {
            const u = (j - 16) / 16
            for (let k = 0; k <= 1; k++) {
              const step = band + k
              const width = [0.54, 0.75, 0.85, 0.88][step] * (1 - u * u)
              const rise = [-0.28, 0.12, 0.38, 0.434][step] + 0.52 * u ** 4
              pos.setXYZ(j + k * 33, side * width, rise, u * 3.65)
            }
          }
          geo.computeVertexNormals()
          const m = new T.Mesh(
            geo,
            new T.MeshStandardMaterial({
              color: [wood, hullColor, 0xcc9b59][band],
              side: T.DoubleSide,
            }),
          )
          m.castShadow = true
          group.add(m)
        }
      }
      for (let j = -6; j <= 6; j++)
        box(
          wood,
          0,
          0.155 + 0.44 * (j / 8) ** 4,
          j * 0.42,
          1.5 * (1 - (j / 8) ** 2),
          0.1,
          0.4,
        )
      for (const z of [-1.69, 1.94]) box(0xb58951, 0, 0.33, z, 1.22, 0.09, 0.33)
      if (i !== 2) {
        for (const z of [-0.98, -0.26, 0.46, 1.18, 1.9]) {
          part(
            new T.TorusGeometry(0.82, 0.029, 6, 20, Math.PI),
            wood,
            0,
            0.38,
            z,
          )
        }
        part(
          new T.CylinderGeometry(
            0.796,
            0.796,
            2.84,
            24,
            1,
            true,
            -Math.PI / 2,
            Math.PI,
          ),
          i === 0 ? 0xb68b58 : 0x366879,
          0,
          0.38,
          0.46,
          -Math.PI / 2,
        )
      }
      if (i === 2) {
        box(0xc08b4b, 0, 0.505, 0, 1.68, 0.105, 0.47)
        for (const side of [-1, 1]) {
          const arm = new T.Group()
          arm.position.set(side * 0.27, 0.73, 0.41)
          group.add(arm)
          oars.push(arm)
          for (const [x, w, h, l, color] of [
            [1.02, 2.25, 0.046, 0.046, 0xca975a],
            [2.22, 0.72, 0.11, 0.21, 0x774122],
          ]) {
            const plank = new T.Mesh(
              new T.BoxGeometry(w, h, l),
              new T.MeshStandardMaterial({ color }),
            )
            plank.position.x = side * x
            arm.add(plank)
          }
        }
        flush()
        continue
      }
      box(black, 0, 0.85, -1.76, 0.043, 1.6, 0.05)
      box(green, 0.399, 1.42, -1.76, 0.76, 0.45, 0.036)
      part(new T.CircleGeometry(0.14, 24), 0xe52e24, 0.385, 1.42, -1.735)
      part(
        new T.CircleGeometry(0.14, 24),
        0xe52e24,
        0.385,
        1.42,
        -1.79,
        0,
        Math.PI,
      )
      flush()
    }
  }
  start(402)
  sign('মালনীছড়া চা বাগান', -12, 1.92, 0, 3.65, 0.9, 0.66)
  box(wood, -12, 0.86, 0, 0.13, 1.8, 0.13)
  flush()
  // Green CNGs parked at the ghat and bazar
  for (const d of [0, 1120]) {
    start(d)
    const x = 8,
      z = 3
    box(green, x, 0.79, z, 1.38, 0.79, 2.29)
    box(green, x, 0.7, z - 0.99, 1.07, 0.62, 0.93)
    box(black, x, 1.89, z, 1.52, 0.19, 2.39)
    box(black, x, 1.55, z + 0.91, 1.37, 0.65, 0.43)
    box(cream, x, 1.33, z + 1.154, 0.62, 0.19, 0.019)
    box(0x375253, x, 1.51, z - 1.08, 1.32, 0.65, 0.056)
    for (const s of [-1, 1]) {
      for (const dz of [-1.1, 0.82])
        box(black, x + s * 0.651, 1.48, z + dz, 0.06, 0.84, 0.071)
      box(cream, x + s * 0.695, 0.968, z, 0.026, 0.047, 2.3)
      box(metal, x + s * 0.59, 0.87, z + 1.15, 0.097, 0.31, 0.08)
    }
    for (const u of [-0.71, 0, 0.71]) {
      const zz = u === 0 ? z - 1.25 : z + 0.664
      for (const r of [0.325, 0.17])
        part(
          new T.CylinderGeometry(r, r, r > 0.2 ? 0.165 : 0.19, 20),
          r > 0.2 ? black : 0xabb1a3,
          x + u,
          0.337,
          zz,
          0,
          0,
          Math.PI / 2,
        )
    }
    obstacles.push([road(d) + x, d - z, 0.78, 1.52])
    flush()
  }
  return (focus: number, time: number, seconds: number, t: Trip) => {
    sections.forEach((s) => (s.group.visible = Math.abs(focus - s.d) < 150))
    hands.forEach(
      (h, i) => (h.rotation.z = (-Math.PI * 2 * time) / (i % 2 ? 60 : 720)),
    )
    landings.forEach((landing, i) => {
      const origin = i * 1470,
        m = mooring(t, origin)
      landing.visible =
        Math.abs(focus - origin) < 150 &&
        !(t.mode === 'boat' && Math.abs(t.pd - origin) < 100)
      landing.position.set(channel(m.d)!.near, channel(m.d)!.level, -m.d)
    })
    oars.forEach((arm, i) => {
      const side = i % 2 ? 1 : -1
      const moving =
        t.mode === 'boat' && Math.abs(t.pd - (i < 2 ? 0 : 1470)) < 100
      arm.visible = moving
      arm.rotation.z = side * (-0.285 + 0.116 * Math.cos(t.stroke))
      arm.rotation.y = side * 0.42 * Math.sin(t.stroke)
    })
    boats.forEach((boat, i) => {
      const pose = craftPose(t, i >= 3 ? 1470 : 0, i % 3, seconds)
      boat.position.set(pose.x, pose.y, -pose.d)
      boat.rotation.y = pose.angle
      boat.rotation.z = 0.018 * Math.sin(seconds * 1.2 + i)
    })
  }
}
