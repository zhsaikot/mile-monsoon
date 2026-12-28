import { routeMark } from './route.ts'
import { chapters } from './assignments'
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
  excursions,
  reaches,
  swampTrees,
  routeEnd,
  routeStart,
} from './trip'

export const bengali = [
  'সুরমা নদী',
  'মালনীছড়া চা বাগান',
  'জৈন্তাপুর',
  'জৈন্তাপুর বাজার',
  'জাফলং',
  'বিছানাকান্দি',
  ...excursions.map((e) => e.bn),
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
    x: road(routeMark(402)) - 12,
    d: routeMark(402),
    story:
      'Pick the tender tip with two young leaves. Anila will brew a cup of garden tea for you.',
    action: 'Pick two leaves and a bud',
    flag: 'leaves',
  },
  {
    label: 'Jaflong · পিয়াইন নদী',
    x: road(routeMark(1470)) - 11,
    d: routeMark(1461),
    story:
      'The Piyain runs down from the Khasi Hills. Watch the boats drift past the smooth stones on its banks.',
    action: 'Record a river memory',
    flag: 'piyain',
  },
  ...excursions.map((e) => ({
    ...e,
    label: e.name + ' · ' + e.bn,
    x: road(e.d) - 9,
  })),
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
          // Keep the Dhalai limestone pale, using only the relief of the rock.
          bumpMap: [0xf4f2df, 0xe8e4d8, 0xbcc4c4, 0xfff8e7].includes(color)
            ? stone
            : null,
          bumpScale: 0.035,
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
  flush()
  group.name = 'study-0-1'
  start(0)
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
  for (const d of reaches) {
    start(d)
    if (d === routeMark(1470)) {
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
      if (i === 2 && chapters[km.indexOf(d)]?.[2].kind === 'boat')
        group.name = 'study-' + km.indexOf(d) + '-2'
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
  const signs: { board: T.Group; x: number; d: number }[] = []
  // Visitor stops share an information board and a pump on the road side.
  for (const site of excursions) {
    const d = site.d
    start(d)
    const board = group
    signs.push({ board, x: road(d) - 9, d })
    sign(site.bn, -9, 1.91, 0, 3.4, 0.84, 0.92)
    sign('PHOTO   •   FUEL', -9, 1.23, 0, 2.5, 0.48, 0.92)
    for (const side of [-1, 1])
      box(wood, -9 + side * 0.58, 0.79, -side * 0.78, 0.11, 1.65, 0.11)
    flush()
    start(d)
    box(cream, -9, 0.72, 3, 0.72, 1.44, 0.72)
    box(metal, -9, 0.42, 3, 0.76, 0.84, 0.76)
    box(black, -8.62, 1.13, 3, 0.06, 0.32, 0.55)
    box(metal, -9, 1.48, 3, 0.83, 0.12, 0.83)
    sign('FUEL', -8.57, 1.15, 3, 0.55, 0.24, Math.PI / 2)
    obstacles.push([road(d) - 9, d - 3, 0.44, 0.44])
    if (site.flag === 'stones') {
      // Keep the hull and the short landing clear of the limestone bars.
      for (let i = 0; i < 355; i++) {
        const dd = d + Math.sin(i * 2.43) * 39
        const bank = channel(dd)!
        const opposite = i % 3 === 0 || Math.abs(dd - routeMark(2506)) < 2.4
        const x = opposite
          ? bank.far - 0.8 + Math.cos(i * 4.2) ** 2
          : bank.near + 0.2 + 2.2 * Math.sin(i * 14.3) ** 2
        const r = 0.16 + 0.78 * Math.sin(i * 4.17) ** 6
        const y = Math.max(terrain(x, dd) - 0.26, 4.9 - r * 0.22)
        part(
          new T.IcosahedronGeometry(r, 1).scale(1.34, 0.77, 1),
          [0xf4f2df, 0xe8e4d8, 0xbcc4c4, 0xfff8e7][i % 4],
          x - road(d),
          y - height(d),
          d - dd,
          0,
          i,
          i * 0.14,
        )
      }
    }
    if (site.flag === 'swamp') {
      for (const [i, tree] of swampTrees.entries()) {
        const x = tree.x - road(d),
          z = d - tree.d
        const base = channel(tree.d)!.level - height(d)
        const bark = [0x463826, 0x51432e, 0x594a35][i % 3]
        part(
          new T.CylinderGeometry(0.24, 0.46, 6.4, 10),
          bark,
          x,
          base + 2.9,
          z,
        )
        for (let k = 0; k < 6; k++) {
          const angle = i * 1.6 + (k * Math.PI) / 3
          const limb = (
            r: number,
            y: number,
            span: number,
            rise: number,
            radius: number,
          ) => {
            const vec = new T.Vector3(
              span * Math.cos(angle),
              rise,
              span * Math.sin(angle),
            )
            const trunk = new T.CylinderGeometry(
              radius * 0.4,
              radius,
              vec.length(),
              7,
            )
            trunk.applyQuaternion(
              new T.Quaternion().setFromUnitVectors(
                new T.Vector3(0, 1, 0),
                vec.clone().normalize(),
              ),
            )
            part(
              trunk,
              bark,
              x + r * Math.cos(angle) + vec.x / 2,
              base + y + rise / 2,
              z + r * Math.sin(angle) + vec.z / 2,
            )
          }
          limb(0.16, 1.1 + k * 0.11, 1.05, -2.1, 0.24)
          const span = 3.4 + 1.55 * Math.cos(k + i)
          const fork = 1.85 + k * 0.38 + 0.4 * Math.sin(i)
          limb(0.05, fork, span, 2.55, 0.23)
          limb(span * 0.56, fork + 1.4, span * 0.13, 2.3, 0.11)
          if (k % 2 === 0)
            limb(
              span * 0.9,
              fork + 2.3,
              0.36,
              -1.35 - 0.54 * Math.sin(i),
              0.027,
            )
        }
      }
    }
    if (site.flag === 'swamp' || site.flag === 'estate') {
      const tower = site.flag === 'swamp',
        x = -14,
        z = -5,
        h = tower ? 8 : 2.9
      const post = tower ? wood : 0xf0dbb0
      obstacles.push([road(d) + x, d - z, 2.18, 2.18])
      for (const a of [-1, 1])
        for (const b of [-1, 1]) {
          box(
            post,
            x + 1.86 * a,
            h * 0.5 - 0.31,
            z + 1.86 * b,
            0.23,
            h + 1,
            0.23,
          )
          if (tower)
            for (let j = 0; j < 2; j++)
              box(
                wood,
                x,
                1.65 + j * 2.85,
                z + 1.86 * b,
                4.65,
                0.14,
                0.15,
                a * 0.61,
              )
        }
      const deck = h - 2.38
      box(wood, x, deck, z, 4.74, 0.24, 4.74)
      for (const s of [-1, 1]) {
        box(post, x + 2.21 * s, deck + 1, z, 0.1, 0.14, 4.5)
        box(post, x, deck + 1, z + 2.21 * s, 4.5, 0.14, 0.1)
        for (let j = -5; j <= 5; j++) {
          box(post, x + j * 0.4, deck + 0.5, z + 2.21 * s, 0.056, 1, 0.056)
          box(post, x + 2.21 * s, deck + 0.5, z + j * 0.4, 0.056, 1, 0.056)
        }
      }
      for (let j = 0; j < 2; j++)
        part(
          new T.ConeGeometry(4 - j * 0.42, 1.52, 4),
          j ? 0xb34928 : 0x742f23,
          x,
          h + 0.55 + j * 0.34,
          z,
          0,
          Math.PI / 4,
        )
      if (!tower) {
        for (let k = 0; k < 5; k++)
          box(0xb38961, x + 2.5 + k * 0.28, 0.32 - k * 0.12, z, 0.4, 0.31, 2)
        for (let k = 0; k < 7; k++)
          part(
            new T.CylinderGeometry(0.26, 0.18, 0.51, 10),
            0xb67c38,
            x + 3.3,
            0.29,
            z + 3 + k * 0.58,
          )
      }
    }
    if (site.flag === 'haor') {
      // Crossed bamboo poles and a sagging square fishing net at the waterline.
      for (const delta of [-16, 15, 29]) {
        const x = channel(d - delta)!.near - road(d) + 0.2
        box(wood, x, 1.9, delta, 0.11, 6, 0.11)
        box(wood, x - 2, 2.6, delta, 8, 0.11, 0.11, -0.29)
        for (let n = -5; n <= 5; n++) {
          const j = n * 0.48,
            y = 0.29 + j * j * 0.067
          box(0xbca57c, x - 5.8, y, delta + j, 4.8, 0.026, 0.028)
          box(0xbca57c, x - 5.8 + j, y, delta, 0.026, 0.025, 4.8)
        }
        for (const a of [-1, 1])
          for (const b of [-1, 1]) {
            const vec = new T.Vector3(a * 2.4, -2.96, b * 2.4)
            const rod = new T.CylinderGeometry(0.034, 0.046, vec.length(), 6)
            rod.applyQuaternion(
              new T.Quaternion().setFromUnitVectors(
                new T.Vector3(0, 1, 0),
                vec.clone().normalize(),
              ),
            )
            part(rod, 0xaa8146, x - 5.8 + a * 1.2, 2.19, delta + b * 1.2)
          }
      }
    }
    flush()
  }
  start(routeMark(6350))
  const flock = group
  for (let i = 0; i < 15; i++) {
    const x = -35 + Math.sin(i * 7) * 4,
      y = 6 + Math.sin(i * 3) + i * 0.17,
      z = i * 1.72 - 14
    const plumage = i % 3 ? 0x2b2825 : 0xfff6e6
    for (const s of [-1, 1]) {
      part(
        new T.BoxGeometry(0.19, 0.06, 0.52),
        plumage,
        x,
        y + 0.086,
        z + s * 0.233,
        -s * 0.39,
      )
      part(
        new T.BoxGeometry(0.12, 0.05, 0.4),
        plumage,
        x,
        y + 0.134,
        z + s * 0.652,
        s * 0.23,
      )
    }
    box(plumage, x, y, z, 0.42, 0.1, 0.095)
  }
  flush()
  for (const d of [routeStart - 3, routeEnd + 3]) {
    start(d)
    for (let i = -5; i <= 5; i++)
      box(i % 2 ? cream : metal, i, 0.72, 0, 1, 0.47, 0.21)
    for (const s of [-1, 1]) box(wood, s * 1.5, 1, 0, 0.16, 2.4, 0.16)
    sign('↶   TURN AROUND', 0, 2.12, 0, 4, 0.88, d < 0 ? Math.PI : 0)
    flush()
  }
  start(routeMark(402))
  sign('মালনীছড়া চা বাগান', -12, 1.92, 0, 3.65, 0.9, 0.66)
  box(wood, -12, 0.86, 0, 0.13, 1.8, 0.13)
  flush()
  // Stone ghats, more than one crop of tea, and distinctive local trades.
  for (const d of [0, routeMark(390), routeMark(660), routeMark(1120), routeMark(1470), routeMark(1770), routeMark(2500), routeMark(4300), routeMark(5250), routeMark(6350)]) {
    start(d)
    const localX = (side: number, z: number) => road(d - z) - road(d) + side
    const ground = (x: number, z: number) =>
      terrain(road(d) + x, d - z) - height(d)
    if (d === 0 || d === routeMark(5250)) {
      const z = d === 0 ? 8 : 17
      const bank = channel(d - z)!
      const x = bank.near - road(d)
      for (let k = 0; k < 10; k++) {
        const y = (bank.level - height(d)) * (1 - k / 10)
        box(d ? 0x996123 : 0xb09e85, x + 0.58 * k, y - 0.15, z, 0.64, 0.35, 5.1)
        for (const s of [-1, 1])
          box(
            d ? 0x744923 : 0x948c80,
            x + 0.58 * k,
            y,
            z + 2.42 * s,
            0.62,
            0.46,
            0.28,
          )
      }
      for (const s of [-1, 1]) {
        box(wood, x + 0.26, 1.06, z + 2.4 * s, 0.13, 4.8, 0.13)
        for (let j = 0; j < 5; j++)
          box(
            cream,
            x + 0.26,
            0.41 + j * 0.083,
            z + 2.4 * s,
            0.157,
            0.048,
            0.157,
          )
      }
      sign(
        d ? 'সারি নদী • লালাখাল' : 'সুরমা ঘাট',
        x + 0.26,
        2.72,
        z,
        4.86,
        0.64,
        Math.PI / 2,
      )
    }
    if (d === routeMark(390) || d === routeMark(4300)) {
      // Woven leaf baskets in the collecting yard.
      for (let i = 0; i < 8; i++) {
        const z = (d === routeMark(390) ? -8 : 8) + 0.72 * (i % 4)
        const x = localX(-11.7 - Math.floor(i / 4) * 0.82, z)
        const y = ground(x, z)
        part(
          new T.CylinderGeometry(0.343, 0.202, 0.77, 14),
          0xb37d41,
          x,
          y + 0.383,
          z,
        )
        for (let k = 0; k < 6; k++)
          part(
            new T.TorusGeometry(0.223 + k * 0.023, 0.018, 4, 16),
            0x71451f,
            x,
            y + 0.107 + k * 0.121,
            z,
            Math.PI / 2,
          )
        for (let j = 0; j < 6; j++)
          part(
            new T.IcosahedronGeometry(0.159, 0),
            [0x588d24, 0x85ae38, 0x426923][j % 3],
            x + 0.16 * Math.sin(j),
            y + 0.738 + 0.046 * Math.cos(i + j),
            z + 0.16 * Math.cos(j),
          )
      }
    }
    if (d === routeMark(660) || d === routeMark(1120)) {
      flush()
      start(d)
      group.name = 'study-' + km.indexOf(d) + '-1'
    }
    if (d === routeMark(660)) {
      // A weathered, corbelled brick gateway inspired by the Jaintia ruins.
      const x = -11.9
      for (let j = 0; j < 24; j++) {
        const count = j >= 18 ? 10 : 3 + Math.max(0, Math.floor((j - 12) / 3))
        for (let k = 0; k < 10; k++) {
          if ((k >= count && k < 10 - count) || (j > 20 && k % 4 < j - 21))
            continue
          box(
            [0x975339, 0xb0724b, 0x804632, 0x77523e][(k * 7 + j * j) % 4],
            x,
            0.19 * j - 0.15,
            (k - 4.5) * 0.484 + 0.1 * (j % 2),
            1.36 - 0.02 * j,
            0.185,
            0.477,
          )
        }
      }
      for (const s of [-1, 1]) {
        obstacles.push([road(d) + x, d + s * 1.7, 0.75, 0.79])
        for (let j = 0; j < 14; j++)
          part(
            new T.IcosahedronGeometry(0.31, 0),
            0x485d2b,
            x + 0.32 * Math.cos(j),
            3.65 + 0.33 * Math.sin(j),
            1.64 * s + 0.51 * Math.cos(5 * j),
          )
      }
    }
    if (d === routeMark(1120)) {
      for (let i = 0; i < 4; i++) {
        const z = 7 + i * 4.1,
          x = localX(-9.6, z),
          y = ground(x, z)
        for (const s of [-1, 1])
          box(wood, x, y + 1.06, z + s * 1.65, 0.105, 2.69, 0.105)
        for (let j = -5; j <= 5; j++)
          box(
            j % 2 ? cream : [green, metal, 0xdb9927, 0x156d93][i],
            x,
            y + 2.38,
            z + j * 0.343,
            2.92,
            0.085,
            0.35,
            0.13,
          )
        box(wood, x, y + 0.553, z, 1.18, 1.13, 3.38)
        obstacles.push([road(d) + x, d - z, 0.61, 1.75])
        for (let j = 0; j < 40; j++)
          part(
            new T.IcosahedronGeometry(0.14, 0),
            [0x8ca839, 0xe99927, 0xc74223, 0xc7b457][
              (i + Math.floor(j / 20)) % 4
            ],
            x + 0.31 * Math.cos(j),
            y + 1.23 + 0.16 * Math.sin(j) ** 2,
            z + 1.46 * Math.sin(7 * j),
          )
      }
    }
    if (d === routeMark(1770) || d === routeMark(1470) || d === routeMark(2500)) {
      // Alluvial pebble bars, exposed above the water on the far shore.
      for (let i = 0; i < 300; i++) {
        const z = 42 * Math.sin(i * 5.31),
          bank = channel(d - z)
        const x = bank
          ? bank.far - road(d) - 4.6 * Math.sin(i * 2.2) ** 2
          : localX(-13.7 - 4 * Math.sin(i * 2.12), z)
        if (!bank && Math.abs(z) < 7) continue
        const radius = 0.15 + 0.68 * Math.sin(i * 7.61) ** 6
        part(
          new T.IcosahedronGeometry(radius, 0).scale(1.36, 0.72, 1),
          d === routeMark(2500)
            ? [0xbcc4c4, 0xfff8e7][i % 2]
            : [0x948c80, 0x585d58, 0x72746e][i % 3],
          x,
          ground(x, z) - 0.08,
          z,
          0,
          i,
        )
      }
    }
    if (d === routeMark(5250) || d === routeMark(6350)) {
      // A tin-roof fishing shelter and bamboo racks above the opposite bank.
      for (const z of d === routeMark(6350) ? [-27, -17, 12] : [-11]) {
        const x = channel(d - z)!.far - road(d) - 2
        for (const a of [-1, 1]) {
          for (const b of [-1, 1])
            box(wood, x + 1.45 * a, 0.54, z + 1.92 * b, 0.145, 5.44, 0.145)
          box(0x54787b, x + 0.98 * a, 3.21, z, 2.2, 0.099, 5.06, -a * 0.38)
        }
        box(wood, x, 0.99, z, 3.6, 0.19, 4.5)
        for (let j = 0; j < 32; j++)
          box(
            j % 3 ? 0xab7841 : 0x896039,
            x - 1.57,
            1.99,
            z + j * 0.122 - 1.89,
            0.085,
            2.03,
            0.116,
          )
      }
    }
    flush()
  }
  // Green CNGs parked at the ghat and bazar
  for (const d of [0, routeMark(1120)]) {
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
    // Hide a board while the walking camera looks through it at the traveller.
    for (const { board, x, d } of signs) {
      if (t.mode !== 'walk' || Math.abs(t.pd - d) > 6) continue
      const dx = x - t.px,
        dd = d - t.pd
      const along = -dx * Math.sin(t.pa) - dd * Math.cos(t.pa)
      if (
        along > -0.35 &&
        along < 5 &&
        Math.abs(dx * Math.cos(t.pa) - dd * Math.sin(t.pa)) < 1.92
      )
        board.visible = false
    }
    flock.position.z = -routeMark(6350) + 31 * Math.sin(seconds * 0.1)
    flock.position.y = height(routeMark(6350)) + 1.6 * Math.cos(seconds * 0.41)
    hands.forEach(
      (h, i) => (h.rotation.z = (-Math.PI * 2 * time) / (i % 2 ? 60 : 720)),
    )
    landings.forEach((landing, i) => {
      const origin = reaches[i],
        m = mooring(t, origin)
      landing.visible =
        Math.abs(focus - origin) < 150 &&
        !(t.mode === 'boat' && Math.abs(t.pd - origin) < 100)
      landing.position.set(channel(m.d)!.near, channel(m.d)!.level, -m.d)
    })
    oars.forEach((arm, i) => {
      const side = i % 2 ? 1 : -1
      const moving =
        t.mode === 'boat' && Math.abs(t.pd - reaches[Math.floor(i / 2)]) < 100
      arm.visible = moving
      arm.rotation.z = side * (-0.285 + 0.116 * Math.cos(t.stroke))
      arm.rotation.y = side * 0.42 * Math.sin(t.stroke)
    })
    boats.forEach((boat, i) => {
      const pose = craftPose(t, reaches[Math.floor(i / 3)], i % 3, seconds)
      boat.position.set(pose.x, pose.y, -pose.d)
      boat.rotation.y = pose.angle
      boat.rotation.z = 0.018 * Math.sin(seconds * 1.2 + i)
    })
  }
}
