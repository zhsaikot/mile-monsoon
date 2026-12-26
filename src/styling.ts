import * as T from 'three'
import anchors from './registration.json'
import { fabric, type Look } from './appearance'
// Front vertices follow nearby photo landmarks. Bound the displacement near
// the scalp, ears and neck so rotation still exposes one continuous head.
export function register(
  geo: T.BufferGeometry,
  id: number,
  base: number[],
  uv: number[],
  styles: Look,
) {
  const { position, uv: tex } = geo.attributes
  const ref = anchors[id - 6],
    points = styles.points
  const clamp = T.MathUtils.clamp
  for (let i = 0; i < position.count; i++) {
    const x = uv[2 * i] * 4 - (id % 4),
      y = 1 - uv[2 * i + 1] * 2
    const u = 0.5 + (x - 0.512) * 1.3,
      v = 0.5 + (y - 0.39) * 1.24
    let du = 0,
      dv = 0,
      dz = 0,
      w = 0.1
    if (points.length && i % 80 <= 40) {
      ref.forEach(([a, b, z], j) => {
        const weight = 1 / (1 + ((x - a) ** 2 + (y - b) ** 2) * 500) ** 2
        du += weight * (points[j][0] - (0.5 + (a - 0.512) * 1.3))
        dv += weight * (points[j][1] - (0.5 + (b - 0.39) * 1.24))
        dz += weight * (points[j][2] - z * 1.28)
        w += weight
      })
    }
    const dx = clamp(du / w, -0.065, 0.065),
      dy = clamp(dv / w, -0.07, 0.07)
    tex.setXY(
      i,
      styles.image ? clamp(u + dx, 0.002, 0.998) : uv[2 * i],
      styles.image ? 1 - clamp(v + dy, 0.002, 0.998) : uv[2 * i + 1],
    )
    position.setXYZ(
      i,
      base[i * 3] + dx * 0.095,
      base[i * 3 + 1] - dy * 0.095,
      base[i * 3 + 2] - clamp(dz / w, -0.045, 0.045) * 0.14,
    )
  }
  tex.needsUpdate = position.needsUpdate = true
  geo.computeVertexNormals()
}
export function wardrobe(
  root: T.Group,
  head: T.Group,
  body: T.Group,
  skin: number,
  shirt: number,
  arms: { shoulder: T.Group; elbow: T.Group }[],
  id: number,
) {
  const dyes = new Map<T.MeshStandardMaterial, number>()
  const groups: T.Group[] = []
  root.traverse((m) => {
    if (
      !(m instanceof T.Mesh) ||
      !(m.material instanceof T.MeshStandardMaterial) ||
      m.material.vertexColors
    )
      return
    const value = m.material.color.getHex()
    if (
      [skin, shirt, 0x1d293c, 0x558f83, 0x518d82, 0x497d72, 0x46454e].includes(
        value,
      )
    ) {
      m.material = m.material.clone()
      dyes.set(m.material, value)
    }
  })
  function group(parent: T.Object3D) {
    const g = new T.Group()
    parent.add(g)
    groups.push(g)
    return g
  }
  const hair = group(head),
    beard = group(head),
    frames = group(head),
    top = group(body)
  const locks = new T.MeshStandardMaterial({ roughness: 0.78 }),
    rim = new T.MeshStandardMaterial({ color: 0x222122, roughness: 0.31 }),
    glass = new T.MeshStandardMaterial({
      color: 0x182423,
      transparent: true,
      opacity: 0.86,
    }),
    cloth = new T.MeshStandardMaterial({ roughness: 0.91 }),
    trim = new T.MeshStandardMaterial({ color: 0xeab963 })
  const ball = new T.SphereGeometry(1, 16, 12)
  function oval(
    g: T.Group,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    a: number,
    b: number,
    c: number,
    r = 0,
  ) {
    const o = new T.Mesh(ball, m)
    o.position.set(x, y, z)
    o.scale.set(a, b, c)
    o.rotation.z = r
    g.add(o)
    return o
  }
  function line(
    g: T.Group,
    m: T.Material,
    r: number,
    points: number[][],
    loop = false,
  ) {
    const path = new T.CatmullRomCurve3(
      points.map(([x, y, z]) => new T.Vector3(x, y, z)),
      loop,
    )
    g.add(new T.Mesh(new T.TubeGeometry(path, loop ? 40 : 12, r, 7, loop), m))
  }
  const grain = new T.DataTexture(new Uint8Array(128 * 128 * 4), 128, 128)
  for (let i = 0; i < 128 * 128; i++) {
    const v = 115 + 140 * (0.5 + 0.5 * Math.sin(i * 5.49 + Math.sin(i * 0.13)))
    grain.image.data!.set([v, v, v, 255], i * 4)
  }
  grain.wrapS = grain.wrapT = T.RepeatWrapping
  grain.repeat.set(5, 2)
  grain.needsUpdate = true
  locks.map = grain
  locks.bumpMap = grain
  locks.bumpScale = 0.0007
  const sleeves = arms.map(({ shoulder, elbow }) => [
    group(shoulder),
    group(elbow),
  ])
  return (p: Look) => {
    groups.forEach((g) => {
      for (const m of g.children)
        if (m instanceof T.Mesh && m.geometry !== ball) m.geometry.dispose()
      g.clear()
    })
    cloth.color.set(fabric(id === 7, p))
    locks.color.set(p.hairColor)
    dyes.forEach((value, m) => {
      if (value === skin) m.color.set(p.skin)
      else if (value === 0x1d293c) m.color.set(p.pants)
      else
        m.color
          .copy(cloth.color)
          .multiplyScalar(
            value === shirt ? 1 : value === 0x46454e ? 1.25 : 0.64,
          )
    })
    if (p.hair !== 'Natural' || p.hairColor !== '#201a19') {
      // Continuous cap with tapered waves, shorter at the temples, down the nape.
      const curl = p.hair === 'Curls',
        sweep = p.hair === 'Side sweep',
        long = p.hair === 'Long waves'
      const cap = new T.SphereGeometry(1, 104, 44),
        pos = cap.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const u = cap.attributes.uv.getX(i),
          v = 1 - cap.attributes.uv.getY(i)
        const a = 2 * Math.PI * u,
          front = Math.cos(a)
        const temple = 1 - T.MathUtils.smoothstep(front, 0.32, 0.87)
        const back = 1 - T.MathUtils.smoothstep(front, -0.6, 0.35)
        const fall = long ? 0.255 : 0.067
        const t = v * (1.56 + temple * 0.38 + back * 0.46)
        const ripple = Math.sin(
          33 * a - 8 * v + 1.3 * Math.sin(10 * a + 15 * v),
        )
        const curlNoise =
          Math.sin(18 * a + 7 * Math.sin(11 * v)) * Math.cos(v * 29) +
          0.4 * ripple
        const strand =
          (curl ? 0.005 * curlNoise : 0.0014 * ripple) * Math.sin(t)
        const part = sweep
          ? 0.014 * (0.6 + 0.4 * Math.sin(a)) * Math.sin(t * 2.2)
          : 0
        const width = Math.sin(t) + (back + temple) * 0.155 * v ** 3
        const x = (0.102 * width + strand) * Math.sin(a) + part
        const y =
          0.094 +
          (0.071 + (curl ? 0.013 : sweep ? 0.018 : 0)) * Math.cos(t) -
          fall * back * v ** 4 +
          strand +
          part -
          0.006 * Math.sin(4 * a) * v ** 4
        const z = (0.122 * width + strand) * front - 0.004
        pos.setXYZ(i, x, y, z)
      }
      cap.computeVertexNormals()
      locks.side = T.DoubleSide
      hair.add(new T.Mesh(cap, locks))
    }
    for (const s of [-1, 1]) {
      if (['Moustache', 'Goatee', 'Full beard'].includes(p.beard))
        oval(
          beard,
          locks,
          0.024 * s,
          -0.036,
          0.107,
          0.026,
          0.006,
          0.008,
          -s * 0.19,
        )
      if (p.beard === 'Full beard') {
        line(beard, locks, 0.015, [
          [s * 0.088, 0.004, 0.03],
          [s * 0.082, -0.044, 0.05],
          [s * 0.065, -0.082, 0.074],
          [s * 0.027, -0.096, 0.089],
          [0, -0.098, 0.091],
        ])
      }
      if (!['Natural', 'No frames'].includes(p.glasses)) {
        const round = p.glasses === 'Round'
        const points = Array.from({ length: 32 }, (_, i) => {
          const a = (i * Math.PI) / 16,
            shape = (v: number) =>
              Math.sign(v) * Math.abs(v) ** (round ? 1 : 0.51)
          const x = 0.042 * s + 0.036 * shape(Math.cos(a))
          return [
            x,
            0.024 + 0.027 * shape(Math.sin(a)),
            0.118 - 0.25 * Math.abs(x),
          ]
        })
        line(frames, rim, 0.0032, points, true)
        line(frames, rim, 0.0025, [
          [s * 0.076, 0.032, 0.098],
          [s * 0.088, 0.029, 0.055],
          [s * 0.099, 0.022, -0.009],
        ])
        if (p.glasses === 'Sunglasses') {
          const geo = new T.BufferGeometry()
          const vertices: number[] = []
          points.forEach((q, i) =>
            vertices.push(
              s * 0.042,
              0.024,
              0.107,
              ...q,
              ...points[(i + 1) % points.length],
            ),
          )
          geo.setAttribute(
            'position',
            new T.Float32BufferAttribute(vertices, 3),
          )
          geo.computeVertexNormals()
          glass.side = T.DoubleSide
          frames.add(new T.Mesh(geo, glass))
        }
      }
    }
    if (frames.children.length)
      line(frames, rim, 0.003, [
        [-0.009, 0.03, 0.118],
        [0, 0.034, 0.118],
        [0.009, 0.03, 0.118],
      ])
    if (p.beard === 'Full beard' || p.beard === 'Goatee')
      oval(beard, locks, 0, -0.089, 0.091, 0.042, 0.03, 0.018)
    if (p.outfit === 'Polo' || p.outfit === 'Panjabi') {
      const long = p.outfit === 'Panjabi'
      for (const s of [-1, 1])
        oval(
          top,
          cloth,
          s * 0.059,
          0.493,
          0.087,
          0.045,
          0.017,
          0.039,
          s * (long ? 0.25 : 0.82),
        )
      line(top, trim, 0.004, [
        [0, 0.493, 0.109],
        [0, 0.406, 0.124],
        [0, 0.34, 0.126],
      ])
      for (let i = 0; i < 4; i++)
        oval(top, trim, 0.009, 0.453 - 0.033 * i, 0.126, 0.005, 0.005, 0.004)
      if (long) {
        const tunic = new T.Mesh(
          new T.CylinderGeometry(0.188, 0.225, 0.355, 36),
          cloth,
        )
        tunic.position.y = -0.098
        tunic.scale.z = 0.72
        top.add(tunic)
        for (const [upper, lower] of sleeves) {
          oval(upper, cloth, 0, -0.18, 0, 0.074, 0.194, 0.083)
          oval(lower, cloth, 0, -0.096, 0, 0.063, 0.177, 0.068)
        }
      }
    }
  }
}
// Soften baked frame and beard pixels on the two built-in portraits only.
// User photos stay intact. For best results start with an unobstructed photo.
export function retouch(sheet: T.Texture, id: number, p: Look) {
  if (
    !sheet.image ||
    p.image ||
    (p.glasses === 'Natural' && p.beard === 'Natural')
  )
    return sheet
  const c = document.createElement('canvas')
  c.width = (sheet.image as HTMLImageElement).width
  c.height = (sheet.image as HTMLImageElement).height
  const ctx = c.getContext('2d')!
  ctx.drawImage(sheet.image as HTMLImageElement, 0, 0)
  const sx = id === 6 ? 887 : 1330
  const pixels = ctx.getImageData(sx, 443, 443, 443),
    buf = pixels.data
  const sample = new Uint8ClampedArray(buf)
  for (let y = 120; y < 327; y++)
    for (let x = 115; x < 330; x++) {
      const i = (443 * y + x) * 4
      const dx = Math.abs(x - (id === 6 ? 225 : 230)),
        dy = y - (id === 6 ? 161 : 157)
      const glasses = p.glasses !== 'Natural' && dy >= -34 && dy < 40 && dx < 97
      const lower = y - (id === 6 ? 237 : 226)
      const jaw = p.beard !== 'Natural' && dx < 55 && lower > -24 && lower < 76
      if (!glasses && !jaw) continue
      if (glasses && Math.abs(dx - 39) < 29 && Math.abs(dy + 2) < 11) continue
      if (jaw && ((Math.abs(lower) < 8 && dx < 35) || (lower < -15 && dx < 24)))
        continue
      const eye =
        1 -
        T.MathUtils.smoothstep(
          Math.hypot((dx - 39) / 33, (dy + 2) / 14),
          0.82,
          1.14,
        )
      const edge = 1 - T.MathUtils.smoothstep(Math.abs(dy), 33, 40)
      const dark = glasses
        ? edge *
          (1 - eye) *
          (0.98 - 0.28 * T.MathUtils.smoothstep(sample[i], 112, 164))
        : 1 - T.MathUtils.smoothstep(sample[i], 65, 145)
      if (!dark) continue
      const j =
        (443 * (glasses ? 201 + (dy % 5) : 246 + (lower % 9)) +
          (id === 6 ? 225 : 230) +
          (x < 225 ? -1 : 1) * (52 + (x % 9))) *
        4
      for (let k = 0; k < 3; k++)
        buf[i + k] =
          sample[i + k] * (1 - dark) +
          dark * sample[j + k] * (glasses ? 0.9 + (0.12 * dy) / 33 : 0.81)
    }
  ctx.putImageData(pixels, sx, 443)
  const tex = new T.CanvasTexture(c)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}
