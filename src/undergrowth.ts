import * as T from 'three'
import { terrain, trailX, road, channel, relief, type Trip } from './trip'

// Scatter stays anchored in world space. Rebuild only when crossing a strip.
export function woodland(scene: T.Scene) {
  const geo = new T.OctahedronGeometry(1)
  const floor = new T.InstancedMesh(
    geo,
    new T.MeshLambertMaterial({ flatShading: true }),
    2400,
  )
  const air = new T.InstancedMesh(geo, new T.MeshBasicMaterial(), 160)
  floor.receiveShadow = true
  floor.frustumCulled = air.frustumCulled = false
  scene.add(floor, air)
  const dummy = new T.Object3D(),
    color = new T.Color()
  function part(
    m: typeof floor | typeof air,
    x: number,
    y: number,
    d: number,
    w: number,
    h: number,
    l: number,
    rot: number,
    tilt: number,
    tint: number,
  ) {
    if (m.count >= m.instanceMatrix.count) return
    dummy.position.set(x, y, -d)
    dummy.scale.set(w, h, l)
    dummy.rotation.set(0, rot, tilt, 'YXZ')
    dummy.updateMatrix()
    m.setMatrixAt(m.count, dummy.matrix)
    m.setColorAt(m.count++, color.setHex(tint))
  }
  function upload(m: typeof floor | typeof air) {
    m.visible = m.count > 0
    if (!m.visible) return
    for (const a of [m.instanceMatrix, m.instanceColor!]) {
      a.clearUpdateRanges()
      a.addUpdateRange(0, m.count * a.itemSize)
      a.needsUpdate = true
    }
  }
  let last = '',
    seed = 0
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const sin = Math.sin,
    cos = Math.cos
  return (
    t: Trip,
    focus: number,
    clock: number,
    light: number,
    wet: boolean,
    low: boolean,
  ) => {
    const drive = t.mode === 'drive',
      x = drive ? t.x : t.px
    const trail =
      Math.abs(x - trailX(focus)) < Math.abs(x - road(focus)) &&
      trailX(focus) > road(focus) + 13
    const path = trail ? trailX : road,
      cell = Math.floor(focus / 6),
      key = [cell, trail, low].join()
    const side = trail ? 3.6 : 8.8
    if (key !== last) {
      last = key
      floor.count = 0
      const reach = low ? 3 : 6
      for (let i = cell - reach; i <= cell + reach; i++) {
        seed = i * 49397 + 105
        for (let j = 0; j < (low ? 25 : 48); j++) {
          const d = i * 6 + 6 * rand(),
            xx = path(d) + (rand() < 0.5 ? -1 : 1) * (side + rand() ** 2 * 12)
          if (
            xx < (channel(d)?.near ?? -Infinity) ||
            Math.abs(xx - road(d)) < 6
          )
            continue
          const y = terrain(xx, d) - 0.14,
            a = rand() * 6.28,
            r = 0.15 + rand() * 0.4
          if (j % 6 === 0) {
            for (let k = 0; k < 7; k++) {
              const b = a + k * 2.4
              part(
                floor,
                xx + r * 0.46 * cos(b),
                y + r * 0.42,
                d + r * 0.46 * sin(b),
                r * 0.86,
                0.05,
                r * 0.18,
                b,
                0.49 + rand() * 0.66,
                k % 2 ? 0x627d2d : 0x354d1c,
              )
            }
          } else if (j % 7 === 0)
            part(
              floor,
              xx,
              y,
              d,
              r * 0.66,
              r * 0.38,
              r * 0.44,
              a,
              0.18,
              0x696254,
            )
          else if (j % 9 === 0)
            part(
              floor,
              xx,
              y + 0.05,
              d,
              r * 1.8,
              0.064,
              0.058,
              a,
              0.06,
              0x523824,
            )
          else
            part(
              floor,
              xx,
              y + 0.037,
              d,
              r * 0.43,
              0.025,
              r * 0.18,
              a,
              0.06,
              rand() < 0.5 ? 0xa87531 : 0x805226,
            )
        }
      }
      upload(floor)
    }
    air.count = 0
    for (let i = cell - 3; i <= cell + 3; i++) {
      const d = i * 6 + 3,
        base = path(d),
        a = i * 3.71 + clock
      for (let k = 0; k < (low ? 2 : 5); k++) {
        const p = a + k * 2.4,
          xx = base + (k % 2 ? 1 : -1) * (side + 0.95 + sin(p)),
          dd = d + cos(p)
        if (xx < (channel(dd)?.near ?? -Infinity)) continue
        const y = terrain(xx, dd)
        if (light < 0.4) {
          const size = 0.023 + 0.019 * sin(p * 2.6)
          part(
            air,
            xx,
            y + 1 + sin(p) * 0.58,
            dd,
            size,
            size,
            size,
            0,
            0,
            0xeaff77,
          )
        } else if (k === 0 && !wet) {
          for (const s of [-1, 1])
            part(
              air,
              xx + s * 0.054,
              y + 1 + 0.21 * sin(a * 3),
              dd,
              0.085,
              0.011,
              0.052,
              0,
              s * sin(clock * 18) * 1.1,
              0xffb335,
            )
        } else if (trail)
          part(
            air,
            xx,
            y + ((((clock * 0.69 + i * 1.71 + k * 3.17) % 7) + 7) % 7),
            dd,
            0.105,
            0.021,
            0.053,
            p,
            p * 2,
            0xb98030,
          )
      }
      if (i % 3 === 0 && light > 0.5 && !wet) {
        const xx = base + sin(a * 0.62) * 8
        for (const s of [-1, 1])
          part(
            air,
            xx + s * 0.18,
            terrain(base, d) + 4.7 + sin(a),
            d,
            0.26,
            0.028,
            0.085,
            0,
            s * sin(clock * 9 + i) * 0.76,
            0x292823,
          )
      }
    }
    if (trail && drive && Math.abs(t.v) > 1) {
      for (let i = 0; i < 12; i++) {
        const f = (clock * 1.7 + i / 12) % 1,
          dist = 1.45 + f * 2.1,
          offset = (i % 2 ? 1 : -1) * (0.84 + f * 0.65)
        const xx = x + offset * cos(t.a) - dist * sin(t.a),
          dd = t.d - offset * sin(t.a) - dist * cos(t.a)
        part(
          air,
          xx,
          terrain(xx, dd) + relief(xx, dd) + 0.12 + sin(f * Math.PI) * 0.41,
          dd,
          0.08,
          0.018,
          0.04,
          f * 8,
          i + f * 7,
          0x926529,
        )
      }
    }
    air.material.color.setScalar(light < 0.4 ? 1 : 0.45 + light * 0.38)
    upload(air)
  }
}
