import * as T from 'three'
import { chapters, type Subject } from './assignments'
import { terrain, channel, road, km } from './trip'
import { citrusStock, bazarStock, stockLite } from './shopGoods'
// Each field study has one world transform and one silhouette shared by both renderers.
type Part = {
  shape: string
  colour: number
  x: number
  y: number
  z: number
  w: number
  h: number
  l: number
  angle: number
}
const cache = new Map<string, Part[]>()
function study(s: Subject) {
  const known = cache.get(s.key)
  if (known) return known
  const parts: Part[] = []
  const add = (
    shape: string,
    colour: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    angle = 0,
  ) => parts.push({ shape, colour, x, y, z, w, h, l, angle })
  const oval = (
    ...a: Parameters<typeof add> extends [string, ...infer R] ? R : never
  ) => add('oval', ...a)
  const post = (x: number, z: number, h: number, r = 0.045) =>
    add('pole', 0x694530, x, h / 2, z, r * 2, h, r * 2)
  const basket = (x: number, z: number, r: number) => {
    add('cone', 0xa96530, x, r * 0.75, z, r * 2, r * 1.5, r * 2)
    for (let j = 1; j <= 7; j++)
      add(
        'pole',
        j % 2 ? 0xe4a959 : 0xc48a4b,
        x,
        r * j * 0.21,
        z,
        r * (1.35 + 0.1 * j),
        0.035,
        r * (1.35 + 0.1 * j),
      )
    add('pole', 0x523422, x, r * 1.52, z, r * 1.85, 0.02, r * 1.85)
    for (let i = 0; i < 11; i++)
      oval(
        [0xa4bc42, 0xa9ae36, 0xd2bf45, 0x7d9a32][i % 4],
        x + r * 0.63 * Math.cos(i * 2.4),
        r * 1.6,
        z + r * 0.63 * Math.sin(i * 2.4),
        0.19,
        0.22,
        0.2,
      )
  }
  if (s.kind === 'bridge') {
    add('box', 0x423c32, 0, 0, 0, 42, 1, 5)
    for (const z of [-2, 2])
      for (let k = -20; k < 21; k += 2)
        add('box', 0xb3321d, k, 1, z, 1.9, 1, 0.5)
  } else if (s.kind === 'baskets') {
    basket(-0.45, 0, 0.44)
    basket(0.38, 0.12, 0.36)
    basket(0.08, -0.63, 0.29)
  } else if (s.kind === 'egret') {
    for (const z of [-0.075, 0.075]) post(0, z, 0.55, 0.019)
    oval(0xfff9ea, 0, 0.58, 0, 0.7, 0.36, 0.36, -0.12)
    oval(0xe1e0cf, -0.08, 0.58, 0.04, 0.58, 0.28, 0.38, 0.18)
    oval(0xfff9ea, 0.24, 0.85, 0, 0.145, 0.64, 0.145, 0.08)
    oval(0xfff9ea, 0.3, 1.14, 0, 0.26, 0.2, 0.21)
    oval(0xf39f23, 0.54, 1.12, 0, 0.37, 0.065, 0.075)
    for (const z of [-0.098, 0.098])
      oval(0x1a2123, 0.34, 1.17, z, 0.033, 0.033, 0.033)
  } else if (s.kind === 'arch') {
    for (const sign of [-1, 1])
      add('box', 0x9c5538, 0, 1, sign * 1.7, 1.5, 4, 1.5)
    add('box', 0xac6543, 0, 4, 0, 1.5, 0.7, 5)
  } else if (s.kind === 'market') {
    for (let n = -2; n < 2; n++)
      for (let k = 0; k < 9; k++)
        add(
          'box',
          k % 2 ? 0xffdf96 : 0xb6442e,
          0,
          2,
          n * 3.4 + k * 0.35,
          3,
          0.14,
          0.37,
        )
  } else if (['myna', 'king', 'drongo'].includes(s.kind)) {
    const blue = s.kind === 'king',
      tone = blue ? 0x0977a0 : s.kind === 'myna' ? 0x674332 : 0x1a2736
    post(0, 0, 1.42, 0.075)
    add('box', 0x694128, 0.06, 1.4, 0, 0.87, 0.065, 0.1, -0.17)
    oval(blue ? 0xee8031 : tone, 0, 1.68, 0, 0.47, 0.4, 0.32, 0.45)
    oval(tone, -0.09, 1.76, 0, 0.43, 0.27, 0.37, 0.4)
    oval(blue ? 0x154460 : 0x202126, 0.18, 1.91, 0, 0.31, 0.29, 0.29)
    for (const side of [-1, 1]) {
      oval(0xffefb0, 0.23, 1.96, side * 0.13, 0.052, 0.055, 0.044)
      oval(0x1b2128, 0.24, 1.96, side * 0.15, 0.031, 0.031, 0.024)
      oval(tone, -0.36, 1.55, side * 0.06, 0.48, 0.08, 0.09, 0.43)
    }
    oval(
      blue ? 0x182431 : 0xffb728,
      0.43,
      1.9,
      0,
      blue ? 0.4 : 0.26,
      0.083,
      0.1,
    )
  } else if (['tea', 'rows', 'fern', 'orchid'].includes(s.kind)) {
    const rows = s.kind === 'rows'
    for (let j = 0; j < (rows ? 6 : 1); j++) {
      const z = rows ? j - 2.5 : 0
      for (let i = 0; i < (rows ? 3 : 1); i++) {
        const x = rows ? (i - 1) * 1.5 : 0
        oval(0x285328, x, 0.42, z, 1.66, 1.3, 1.12)
        for (let k = 0; k < (rows ? 6 : 19); k++) {
          const a = k * 2.4
          oval(
            [0x438428, 0x89ac30, 0x5c9228][k % 3],
            x + Math.cos(a) * 0.5,
            0.92 + 0.12 * Math.sin(a * 3),
            z + Math.sin(a) * 0.44,
            0.55,
            0.15,
            0.29,
            Math.sin(a),
          )
        }
      }
    }
    if (s.kind === 'orchid')
      for (let j = 0; j < 5; j++) {
        const x = 0.31 * Math.sin(j * 4),
          z = 0.44 * Math.cos(j * 4)
        for (let k = 0; k < 5; k++)
          oval(
            0xf47799,
            x + 0.13 * Math.cos(k * 1.257),
            1.17 + 0.12 * Math.sin(k * 1.257),
            z,
            0.18,
            0.2,
            0.19,
          )
        oval(0xffc84b, x, 1.2, z, 0.13, 0.13, 0.21)
      }
    if (s.kind === 'tea')
      for (const i of [-1, 1])
        oval(0xb3dc47, i * 0.17, 1.28, 0, 0.49, 0.14, 0.18, i * 0.56)
  } else if (s.kind === 'glass' || s.kind === 'kettle') {
    add('box', 0x6e351a, 0, 0.71, 0, 1.36, 0.11, 0.87)
    for (const u of [-0.51, 0.51])
      for (const v of [-0.32, 0.32]) post(u, v, 0.7)
    for (const x of [-0.33, 0.33]) {
      if (s.kind === 'kettle' && x < 0) {
        oval(0x335660, x, 1, 0, 0.47, 0.52, 0.44)
        add('pole', 0xbfc6b8, x, 1.24, 0, 0.3, 0.067, 0.3)
        add('box', 0x476b76, x + 0.23, 1.09, 0, 0.32, 0.09, 0.12, 0.79)
      } else
        for (let k = 0; k < 7; k++)
          add(
            'pole',
            [
              0x642316, 0xab4523, 0xe49032, 0xffdc96, 0x8d2519, 0xe19d56,
              0xffeed2,
            ][k],
            x,
            0.79 + 0.064 * k,
            0,
            0.24 + 0.009 * k,
            0.065,
            0.24 + 0.009 * k,
          )
    }
  } else if (s.kind === 'lantern' || s.kind === 'net') {
    const w = s.kind === 'net' ? 1.83 : 0.85
    for (const u of [-w, w]) post(u, 0, 2.37, 0.065)
    add('box', 0x654323, 0, 2.24, 0, w * 2.4, 0.11, 0.12)
    if (s.kind === 'net') {
      for (let i = -12; i <= 12; i++)
        add('box', 0xc8b992, (i * w) / 12, 1.47, 0, 0.025, 1.57, 0.025)
      for (let i = 0; i <= 10; i++)
        add('box', 0xe0d5a9, 0, 0.69 + 0.15 * i, 0, 2 * w, 0.025, 0.026)
    } else
      for (const x of [-0.39, 0.39]) {
        add('pole', 0x262821, x, 1.8, 0, 0.032, 0.88, 0.032)
        add('pole', 0xffb34a, x, 1.45, 0, 0.35, 0.49, 0.35)
        for (const y of [1.19, 1.73])
          add('pole', 0x333125, x, y, 0, 0.43, 0.08, 0.43)
      }
  } else if (s.kind === 'picker' || s.kind === 'traps') {
    for (const x of [-0.46, 0.46]) {
      add('cone', 0xaa6a29, x, 0.55, 0, 0.57, 1.1, 0.57)
      for (let k = 0; k < 8; k++)
        add(
          'pole',
          0xf6c47b,
          x,
          0.1 + k * 0.137,
          0,
          0.43 + 0.026 * k,
          0.036,
          0.43 + 0.026 * k,
        )
      if (s.kind === 'picker')
        for (let i = 0; i < 14; i++)
          oval(
            0x7baf32,
            x + 0.24 * Math.sin(i),
            1.1 + 0.1 * Math.cos(i),
            0.25 * Math.cos(i),
            0.27,
            0.11,
            0.15,
            0.56,
          )
    }
  } else if (s.kind === 'grove' || s.kind === 'canopy') {
    for (const x of [-1.62, 1.62]) {
      post(x, 0, 5, 0.38)
      for (let k = 0; k < 6; k++) {
        const a = (k * Math.PI) / 3
        oval(
          0x584631,
          x + 0.51 * Math.cos(a),
          0.56,
          0.51 * Math.sin(a),
          0.55,
          2,
          0.5,
          0.45 * Math.cos(a),
        )
        oval(
          [0x295735, 0x497332, 0x69943c][k % 3],
          x + 1.09 * Math.cos(a),
          4.7 + 0.71 * Math.sin(a * 2),
          1.11 * Math.sin(a),
          3.8,
          3.4,
          3.73,
        )
      }
    }
  } else if (s.kind === 'lilies' || s.kind === 'reeds') {
    for (let k = 0; k < 20; k++) {
      const x = Math.sin(k * 5),
        z = Math.cos(k * 2.4) * 1.28
      if (s.kind === 'lilies') {
        oval(0x588d36, x, 0.87, z, 0.57, 0.12, 0.52)
        if (k % 4 === 0) oval(0xffb9cf, x, 1.01, z, 0.28, 0.25, 0.26)
      } else {
        const h = 1.44 + 0.66 * Math.sin(k)
        add('box', 0x6c8a2f, x, h / 2, z, 0.06, h, 0.09, Math.sin(k) * 0.1)
        oval(0xba803e, x, h, z, 0.135, 0.51, 0.14)
      }
    }
  } else if (s.kind === 'cairn') {
    for (let i = 0; i < 6; i++)
      oval(
        i % 2 ? 0x595b58 : 0xa69278,
        0.08 * Math.cos(i),
        i * 0.26 + 0.13,
        0,
        1.35 - i * 0.16,
        0.37,
        0.96 - i * 0.1,
      )
  } else if (['white', 'stones', 'slab', 'shallows'].includes(s.kind)) {
    const pale = s.kind === 'white' || s.kind === 'shallows'
    for (let k = 0; k < 14; k++) {
      const r = 0.29 + 0.49 * Math.sin(k * 7) ** 2
      const h = s.kind === 'slab' ? 2.4 : 1
      oval(
        pale ? (k % 2 ? 0xfff8da : 0xd8d6ca) : k % 2 ? 0x675b4d : 0x94918b,
        Math.sin(k) * s.radius * 0.7,
        r * 0.46 * h,
        Math.cos(k * 2.4) * s.radius,
        r * 1.98,
        r * 1.39 * h,
        r * 1.76,
        k * 0.1,
      )
    }
  }
  cache.set(s.key, parts)
  return parts
}
export function fieldStudies(scene: T.Scene) {
  const sphere = new T.SphereGeometry(0.5, 12, 9),
    box = new T.BoxGeometry(),
    pole = new T.CylinderGeometry(0.5, 0.5, 1, 12),
    cone = new T.CylinderGeometry(0.5, 0.32, 1, 14)
  const paints = new Map<number, T.MeshStandardMaterial>()
  const groups = chapters.flat().map((s) => {
    if (['bridge', 'boat', 'arch', 'market'].includes(s.kind)) return
    const root = new T.Group()
    root.name = 'study-' + s.key
    const floor = Math.max(
      terrain(s.x, s.d),
      (channel(s.d)?.level ?? -Infinity) - 0.16,
    )
    root.position.set(
      s.x,
      s.kind === 'lilies' ? channel(s.d)!.level - 0.81 : floor,
      -s.d,
    )
    for (const p of study(s)) {
      if (s.kind === 'baskets' && p.shape === 'oval') continue
      if (!paints.has(p.colour))
        paints.set(
          p.colour,
          new T.MeshStandardMaterial({ color: p.colour, roughness: 0.83 }),
        )
      const m = new T.Mesh(
        p.shape === 'oval'
          ? sphere
          : p.shape === 'pole'
            ? pole
            : p.shape === 'cone'
              ? cone
              : box,
        paints.get(p.colour),
      )
      m.position.set(p.x, p.y, p.z)
      m.scale.set(p.w, p.h, p.l)
      m.rotation.z = p.angle
      m.castShadow = m.receiveShadow = true
      root.add(m)
    }
    if (s.kind === 'baskets') {
      for (const [x,z,r] of [[-.45,0,.44],[.38,.12,.36],[.08,-.63,.29]])
        root.add(citrusStock(x, r*1.48, z, r, 11))
    }
    scene.add(root)
    return { root, s }
  })
  return (d: number) => {
    for (const g of groups) if (g) g.root.visible = Math.abs(d - g.s.d) < 110
  }
}
export function fieldLite(
  c: CanvasRenderingContext2D,
  d: number,
  omit?: string,
) {
  for (const s of chapters.flat()) {
    if (Math.abs(d - s.d) > 110 || s.key === omit) continue
    c.save()
    if (s.kind === 'market') {
      for (let i=0; i<4; i++) {
        const d = km[3] - 7 - i*4.1, x = road(d) - 9.6
        c.save()
        c.translate(x,-d)
        for(let j=-5;j<=5;j++){
          c.fillStyle=j%2?'#ffe3a1':['#05865c','#b83621','#db9927','#156d93'][i]
          c.fillRect(-1.46,j*.343-.175,2.92,.35)
        }
        stockLite(c,bazarStock[i],3.24)
        c.restore()
      }
      c.restore()
      continue
    }
    c.translate(s.kind === 'bridge' ? -35 : s.x, -s.d)
    for (const p of study(s)) {
      c.fillStyle = '#' + p.colour.toString(16).padStart(6, '0')
      const y = p.z - 0.16 * p.y
      if (p.shape === 'box') c.fillRect(p.x - p.w / 2, y - p.l / 2, p.w, p.l)
      else {
        c.beginPath()
        c.ellipse(p.x, y, p.w / 2, p.l / 2 + 0.065 * p.h, 0, 0, 7)
        c.fill()
      }
    }
    c.restore()
  }
}
