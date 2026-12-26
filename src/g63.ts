import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Trip } from './trip'
import { engineRPM, gearLabel } from './sound'

// Metres relative to a right-hand driver's eye. Separate depth range keeps
// the near leather and fingers crisp without reducing road depth precision.
export function makeCabin() {
  const scene = new T.Scene(),
    eye = new T.PerspectiveCamera(72, 1, 0.012, 6)
  const mirror = new T.WebGLRenderTarget(384, 112)
  mirror.texture.repeat.x = -1
  mirror.texture.offset.x = 1
  const rear = new T.MeshBasicMaterial({ map: mirror.texture })
  const sun = new T.DirectionalLight(0xffe3bb),
    fill = new T.HemisphereLight(0xeaf5ff, 0xab7962)
  sun.position.set(-2, 4, -1)
  scene.add(sun, fill)
  const mat = (color: number, shine = 12) =>
    new T.MeshPhongMaterial({
      color,
      shininess: shine,
      specular: shine > 30 ? 0xbbbbbb : 0x171717,
    })
  const dark = mat(0x111217),
    black = mat(0x030509),
    metal = mat(0xa9b3bc, 65),
    gun = mat(0x484e56, 40),
    tan = mat(0x974427),
    stitch = mat(0xd99664),
    skin = mat(0xa86648),
    nail = mat(0xca8466),
    cloth = mat(0x185856),
    paint = mat(0x40494e, 55)
  const glow = (color: number) => new T.MeshBasicMaterial({ color })
  const led = glow(0x69deff),
    white = glow(0xeafaff),
    red = glow(0xf43324)
  const V = T.Vector3,
    pi = Math.PI
  function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
    const g = new T.Group()
    parent.add(g)
    g.position.set(x, y, z)
    return g
  }
  function mesh(
    g: T.Object3D,
    m: T.Material,
    geo: T.BufferGeometry,
    x: number,
    y: number,
    z: number,
  ) {
    const o = new T.Mesh(geo, m)
    o.position.set(x, y, z)
    g.add(o)
    return o
  }
  function box(
    g: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0,
  ) {
    return mesh(
      g,
      m,
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      x,
      y,
      z,
    )
  }
  function ring(
    g: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    r: number,
    t: number,
  ) {
    return mesh(g, m, new T.TorusGeometry(r, t, 10, 56), x, y, z)
  }
  function oval(
    g: T.Object3D,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const o = mesh(g, m, new T.SphereGeometry(1, 20, 14), x, y, z)
    o.scale.set(w, h, d)
    return o
  }
  function line(g: T.Object3D, m: T.Material, points: number[][], r: number) {
    const path = new T.CatmullRomCurve3(points.map((p) => new V(...p)))
    return mesh(
      g,
      m,
      new T.TubeGeometry(path, points.length * 4, r, 8),
      0,
      0,
      0,
    )
  }
  // Batch rigid parts in their local frame, leaving joints independent.
  function batch(g: T.Group) {
    const buckets = new Map<T.Material, T.BufferGeometry[]>()
    for (const o of [...g.children])
      if (o instanceof T.Mesh) {
        o.updateMatrix()
        const a = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry
        if (!buckets.has(o.material)) buckets.set(o.material, [])
        buckets.get(o.material)!.push(a.applyMatrix4(o.matrix))
        g.remove(o)
      }
    buckets.forEach((gs, m) => mesh(g, m, mergeGeometries(gs), 0, 0, 0))
  }
  const shell = group(scene)
  box(shell, paint, -0.41, -0.372, -1.73, 1.87, 0.13, 1.57, 0.052)
  for (const x of [-1.21, 0.39]) {
    box(shell, paint, x, -0.325, -1.79, 0.22, 0.16, 1.45, 0.046)
    box(shell, black, x, -0.243, -2.26, 0.124, 0.034, 0.21, 0.016)
    box(shell, metal, x, -0.225, -2.26, 0.11, 0.025, 0.19, 0.012)
  }
  box(shell, black, -0.41, -1.23, 0.53, 1.83, 0.14, 3.3)
  box(shell, dark, -0.41, 0.302, 0.55, 1.85, 0.096, 3.29, 0.042)
  box(shell, black, -0.41, 0.253, 0.08, 1.09, 0.024, 1.16, 0.012)
  box(shell, gun, -0.41, 0.24, 0.08, 1.04, 0.012, 1.11)
  box(shell, dark, -0.41, 0.262, -0.82, 1.82, 0.15, 0.29, 0.055)
  box(shell, dark, -0.41, -0.68, 2.11, 1.82, 0.99, 0.105)
  box(shell, dark, -0.41, 0.19, 2.11, 1.82, 0.2, 0.115)
  oval(shell, black, -0.41, -0.49, 2.3, 0.41, 0.41, 0.14)
  for (const side of [-1, 1]) {
    const x = -0.41 + side * 0.89
    box(shell, dark, x, 0.192, 0.57, 0.134, 0.16, 3, 0.04)
    box(shell, dark, x, -0.67, 0.54, 0.111, 0.99, 3, 0.032)
    box(shell, dark, x, -0.035, -0.907, 0.106, 0.64, 0.144, 0.032).rotation.x =
      0.42
    for (const z of [0.315, 1.46, 2.06])
      box(shell, dark, x, -0.03, z, 0.117, 0.59, z > 2 ? 0.32 : 0.145, 0.02)
    box(shell, dark, x - side * 0.43, 0.223, -0.69, 0.69, 0.102, 0.038, 0.018)
    for (const z of [-0.29, 0.877]) {
      const a = x - side * 0.065
      box(shell, tan, a, -0.505, z, 0.072, 0.388, 0.99, 0.035)
      box(shell, metal, a, -0.259, z, 0.065, 0.052, 1.01, 0.015)
      box(shell, led, a - side * 0.034, -0.291, z, 0.008, 0.006, 1)
      box(shell, dark, a - side * 0.054, -0.535, z, 0.17, 0.083, 0.82, 0.036)
      box(
        shell,
        black,
        a - side * 0.04,
        -0.374,
        z - 0.186,
        0.04,
        0.081,
        0.215,
        0.02,
      )
      box(
        shell,
        metal,
        a - side * 0.06,
        -0.36,
        z - 0.186,
        0.021,
        0.027,
        0.18,
        0.01,
      )
      for (let i = -6; i <= 6; i++)
        box(
          shell,
          stitch,
          a - side * 0.037,
          -0.45,
          z + i * 0.058,
          0.002,
          0.205,
          0.002,
        ).rotation.x = 0.39
    }
    const a = x + side * 0.138
    box(shell, dark, x, -0.171, -0.713, 0.32, 0.058, 0.092, 0.02)
    box(shell, paint, a, -0.104, -0.729, 0.262, 0.158, 0.091, 0.042)
    box(shell, black, a, -0.104, -0.682, 0.246, 0.144, 0.022, 0.01)
    const glass = new T.PlaneGeometry(0.224, 0.123)
    const uv = glass.getAttribute('uv')
    for (let i = 0; i < uv.count; i++)
      uv.setX(i, uv.getX(i) * 0.51 + (side > 0 ? 0.49 : 0))
    mesh(shell, rear, glass, a, -0.104, -0.669)
  }
  // Upholstery, piping, bolsters and head restraints.
  for (const [x, z] of [
    [-0.82, 0.21],
    [0, 0.21],
    [-0.92, 1.43],
    [-0.41, 1.43],
    [0.1, 1.43],
  ]) {
    box(shell, tan, x, -0.769, z - 0.26, 0.51, 0.17, 0.56, 0.061)
    box(shell, tan, x, -0.46, z, 0.509, 0.65, 0.14, 0.069).rotation.x = 0.105
    for (const s of [-1, 1]) {
      box(
        shell,
        tan,
        x + s * 0.207,
        -0.465,
        z - 0.05,
        0.098,
        0.604,
        0.13,
        0.048,
      )
      box(
        shell,
        stitch,
        x + s * 0.157,
        -0.465,
        z - 0.076,
        0.004,
        0.53,
        0.004,
      ).rotation.x = 0.105
      box(shell, metal, x + s * 0.078, -0.114, z + 0.03, 0.015, 0.159, 0.015)
    }
    for (let i = -4; i <= 4; i++)
      for (const s of [-1, 1])
        box(
          shell,
          stitch,
          x + i * 0.029,
          -0.445,
          z - 0.076,
          0.0017,
          0.438,
          0.002,
        ).rotation.set(0.105, 0, s * 0.38)
    box(shell, tan, x, -0.043, z + 0.046, 0.294, 0.212, 0.137, 0.059)
  }
  box(shell, dark, -0.41, -0.762, -0.25, 0.299, 0.469, 1.05, 0.05)
  box(shell, tan, -0.41, -0.523, 0.042, 0.303, 0.102, 0.46, 0.041)
  box(shell, gun, -0.41, -0.522, -0.423, 0.265, 0.04, 0.414, 0.018)
  box(shell, black, -0.41, -0.497, -0.416, 0.241, 0.023, 0.382, 0.01)
  box(shell, dark, -0.41, -0.471, -0.39, 0.111, 0.046, 0.139, 0.02)
  for (const s of [-1, 1]) {
    ring(
      shell,
      metal,
      -0.41 + s * 0.076,
      -0.482,
      -0.546,
      0.052,
      0.005,
    ).rotation.x = pi / 2
    for (let i = 0; i < 4; i++)
      box(
        shell,
        metal,
        -0.41 + s * 0.091,
        -0.48,
        -0.455 + i * 0.044,
        0.044,
        0.017,
        0.024,
        0.005,
      )
    oval(shell, dark, s * 0.116, -0.671, -0.317, 0.108, 0.132, 0.323)
  }
  // Leather brow and a brushed sill around the instrument panel.
  box(shell, dark, -0.183, -0.145, -0.754, 0.764, 0.027, 0.249, 0.013)
  box(shell, metal, -0.183, -0.314, -0.652, 0.752, 0.008, 0.058, 0.004)
  box(shell, dark, -0.41, -0.593, -0.941, 1.81, 0.819, 0.386, 0.06)
  box(shell, dark, -0.41, -0.264, -0.821, 1.8, 0.116, 0.325, 0.043)
  box(shell, metal, -0.41, -0.372, -0.751, 1.79, 0.104, 0.059, 0.019)
  box(shell, led, -0.41, -0.316, -0.704, 1.78, 0.008, 0.01)
  box(shell, tan, -0.41, -0.466, -0.782, 1.788, 0.105, 0.16, 0.033)
  box(shell, dark, -0.971, -0.367, -0.662, 0.478, 0.049, 0.057, 0.021)
  for (const x of [-1.186, -0.593, -0.463, -0.333, -0.203, 0.291]) {
    oval(shell, black, x, -0.394, -0.681, 0.063, 0.063, 0.032)
    ring(shell, metal, x, -0.394, -0.665, 0.057, 0.005)
    ring(shell, gun, x, -0.394, -0.65, 0.045, 0.004)
    for (let i = 0; i < 6; i++)
      box(shell, gun, x, -0.394, -0.649, 0.087, 0.006, 0.007).rotation.z =
        (i * pi) / 6
    ring(shell, metal, x, -0.394, -0.641, 0.013, 0.003)
  }
  for (let i = 0; i < 13; i++)
    box(
      shell,
      i === 6 ? red : metal,
      -0.624 + i * 0.038,
      -0.484,
      -0.672,
      0.033,
      0.017,
      0.023,
      0.005,
    )
  box(shell, black, -0.41, 0.159, -0.769, 0.033, 0.16, 0.045)
  box(shell, dark, -0.41, 0.088, -0.739, 0.268, 0.086, 0.036, 0.017)
  mesh(shell, rear, new T.PlaneGeometry(0.248, 0.068), -0.41, 0.088, -0.719)
  const screen = document.createElement('canvas')
  screen.width = 1536
  screen.height = 336
  const ctx = screen.getContext('2d')!,
    map = new T.CanvasTexture(screen)
  map.colorSpace = T.SRGBColorSpace
  const panel = group(shell, -0.183, -0.227, -0.642)
  panel.rotation.x = -0.14
  box(panel, gun, 0, 0, 0, 0.756, 0.184, 0.048, 0.014)
  box(panel, black, 0, 0, 0.02, 0.751, 0.179, 0.024, 0.011)
  mesh(
    panel,
    new T.MeshBasicMaterial({ map }),
    new T.PlaneGeometry(0.718, 0.157),
    0,
    0,
    0.033,
  )
  batch(panel)
  box(shell, cloth, 0, -0.453, 0.033, 0.406, 0.51, 0.248, 0.095)
  for (const s of [-1, 1])
    oval(shell, cloth, 0.177 * s, -0.275, 0.047, 0.114, 0.098, 0.107)
  batch(shell)
  let previous = ''
  function instruments(t: Trip, route: string) {
    const speed = Math.round(Math.abs(t.v) * 3.6),
      rpm = t.fuel > 0 ? Math.round(engineRPM() / 50) * 50 : 0,
      gear = gearLabel(t.v, t.low)
    const key = [
      speed,
      rpm,
      gear,
      route,
      Math.floor(t.time),
      Math.round(t.fuel),
      Math.round(t.phone),
    ].join()
    if (previous === key) return
    previous = key
    const grad = ctx.createLinearGradient(0, 0, 0, 336)
    grad.addColorStop(0, '#09111b')
    grad.addColorStop(0.65, '#11304b')
    grad.addColorStop(1, '#030508')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 1536, 336)
    function text(
      s: string,
      x: number,
      y: number,
      size: number,
      color = '#fff',
      width = 710,
    ) {
      ctx.fillStyle = color
      ctx.textAlign = 'center'
      ctx.font = 'bold ' + size + 'px sans-serif'
      ctx.fillText(s, x, y, width)
    }
    for (const [x, value, max, label] of [
      [950, speed, 240, 'km/h'],
      [1364, rpm, 8000, 'rpm'],
    ] as const) {
      for (let i = 0; i <= 48; i++) {
        const a = pi * (0.77 + (i * 1.46) / 48)
        ctx.save()
        ctx.translate(x, 167)
        ctx.rotate(a)
        ctx.fillStyle = i > 38 ? '#ff5942' : '#94dfff'
        ctx.fillRect(122, 0, i % 4 ? 9 : 22, 4)
        ctx.restore()
      }
      ctx.beginPath()
      ctx.arc(x, 167, 116, 0.77 * pi, (0.77 + (1.46 * value) / max) * pi)
      ctx.lineWidth = 11
      ctx.strokeStyle = '#ff5931'
      ctx.stroke()
      text(String(value), x, 182, 68)
      text(label, x, 229, 31, '#a6dbff')
    }
    text(gear, 1157, 166, 57)
    text(Math.round(t.fuel) + '%', 1157, 236, 34)
    text('AMG     /     G 63', 1157, 47, 29)
    text('SYLHET     •     NAVIGATION', 373, 74, 36, '#8cdaff')
    text(route || 'Free drive', 373, 185, 53)
    text('Phone   ' + Math.round(t.phone) + '%', 530, 279, 35, '#a6dbff')
    text(
      [Math.floor(t.time / 60) % 24, Math.floor(t.time % 60)]
        .map((n) => String(n).padStart(2, '0'))
        .join(':'),
      210,
      279,
      44,
      '#fdd59d',
    )
    map.needsUpdate = true
  }
  const tilt = group(scene, 0, -0.306, -0.526)
  tilt.rotation.x = -0.29
  const wheel = group(tilt)
  ring(wheel, dark, 0, 0, 0, 0.185, 0.019)
  ring(wheel, stitch, 0, 0, 0.013, 0.174, 0.0014)
  box(wheel, red, 0, 0.184, 0, 0.013, 0.04, 0.04, 0.005)
  for (const s of [-1, 1]) {
    box(
      wheel,
      metal,
      s * 0.112,
      -0.015,
      0,
      0.13,
      0.065,
      0.028,
      0.012,
    ).rotation.z = s * 0.15
    box(wheel, black, s * 0.108, -0.012, 0.012, 0.093, 0.051, 0.02, 0.009)
    for (let i = 0; i < 3; i++)
      for (const j of [-1, 1])
        box(
          wheel,
          i === 1 ? metal : white,
          s * (0.082 + 0.023 * i),
          -0.012 + j * 0.011,
          0.023,
          0.012,
          i === 1 ? 0.012 : 0.002,
          0.002,
        )
    box(
      wheel,
      metal,
      s * 0.028,
      -0.116,
      0,
      0.024,
      0.129,
      0.022,
      0.007,
    ).rotation.z = s * 0.166
  }
  oval(wheel, dark, 0, 0, 0.013, 0.084, 0.079, 0.033)
  ring(wheel, metal, 0, 0, 0.045, 0.031, 0.0027)
  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * pi) / 3
    mesh(
      wheel,
      metal,
      new T.ConeGeometry(0.005, 0.031, 6),
      -0.015 * Math.sin(a),
      0.015 * Math.cos(a),
      0.049,
    ).rotation.z = a
  }
  box(wheel, black, 0, -0.146, 0.015, 0.072, 0.021, 0.013, 0.005)
  for (let i = 0; i < 5; i++)
    box(
      wheel,
      white,
      (i - 2) * 0.008,
      -0.146,
      0.023,
      0.004,
      0.009,
      0.001,
    ).rotation.z = -0.35
  batch(wheel)
  const arms = [-1, 1].map((s) => {
    const palm = group(wheel, s * 0.185, 0.018, 0)
    oval(palm, skin, s * 0.009, -0.007, 0.014, 0.037, 0.052, 0.028)
    for (let i = 0; i < 4; i++) {
      const y = 0.034 - i * 0.02
      line(
        palm,
        skin,
        [
          [s * 0.019, y - 0.009, 0.034],
          [s * 0.036, y, 0.018],
          [s * 0.038, y, 0.001],
          [s * 0.016, y, -0.026],
          [-s * 0.012, y, -0.025],
          [-s * 0.021, y, -0.011],
        ],
        0.0103 - i * 0.00045,
      )
    }
    line(
      palm,
      skin,
      [
        [s * 0.011, -0.028, 0.028],
        [-s * 0.016, -0.011, 0.032],
        [-s * 0.032, 0.019, 0.016],
        [-s * 0.029, 0.032, 0.003],
      ],
      0.015,
    )
    oval(palm, nail, -s * 0.032, 0.023, 0.024, 0.009, 0.012, 0.004)
    batch(palm)
    const wrist = group(palm, s * 0.012, -0.044, 0.026)
    const fore = mesh(
      scene,
      skin,
      new T.CylinderGeometry(0.031, 0.052, 1, 24),
      0,
      0,
      0,
    )
    const sleeve = mesh(
      scene,
      cloth,
      new T.CylinderGeometry(0.061, 0.077, 1, 24),
      0,
      0,
      0,
    )
    const watch = group(scene)
    if (s < 0) {
      mesh(
        watch,
        dark,
        new T.CylinderGeometry(0.039, 0.041, 0.028, 24),
        0,
        0,
        0,
      )
      oval(watch, metal, -0.013, 0, 0.036, 0.024, 0.024, 0.006)
      oval(watch, black, -0.013, 0, 0.04, 0.021, 0.021, 0.004)
      box(watch, white, -0.013, 0.007, 0.045, 0.002, 0.015, 0.001)
      box(watch, white, -0.007, 0, 0.045, 0.012, 0.002, 0.001)
    }
    const shoulder = new V(0.204 * s, -0.266, 0.058),
      up = new V(0, 1, 0),
      end = new V(),
      bend = new V(),
      axis = new V(),
      elbow = new V()
    function link(o: T.Mesh, a: T.Vector3, b: T.Vector3) {
      o.position.lerpVectors(a, b, 0.5)
      o.scale.y = a.distanceTo(b) + 0.026
      o.quaternion.setFromUnitVectors(up, axis.subVectors(b, a).normalize())
    }
    return () => {
      wrist.getWorldPosition(end)
      axis.subVectors(end, shoulder).normalize()
      bend.set(0.45 * s, -1, 0)
      bend.addScaledVector(axis, -bend.dot(axis)).normalize()
      elbow
        .lerpVectors(shoulder, end, 0.5)
        .addScaledVector(
          bend,
          Math.sqrt(
            Math.max(0.001, 0.33 ** 2 - shoulder.distanceToSquared(end) / 4),
          ),
        )
      link(sleeve, shoulder, elbow)
      link(fore, elbow, end)
      watch.position.lerpVectors(end, elbow, 0.17)
      watch.quaternion.copy(fore.quaternion)
    }
  })
  const blades = [-0.386, 0.366].map((x) => {
    const pivot = group(scene, x, -0.25, -1.047)
    box(pivot, black, -0.266, 0, 0, 0.531, 0.009, 0.012)
    box(pivot, dark, -0.405, 0.017, 0, 0.567, 0.014, 0.011)
    return pivot
  })
  return {
    mirror,
    eye,
    draw(
      renderer: T.WebGLRenderer,
      t: Trip,
      light: number,
      wet: boolean,
      seconds: number,
      color: string,
      route: string,
    ) {
      fill.intensity = 0.65 + 1.55 * light
      sun.intensity = 0.21 + 1.85 * light
      paint.color.set(color)
      cloth.color.set(t.flags.includes('blazer') ? 0x34353e : 0x185856)
      wheel.rotation.z = -t.steer * 1.19
      arms.forEach((update) => update())
      blades.forEach(
        (b) => (b.rotation.z = wet ? -0.77 * (1 - Math.cos(seconds * 5)) : 0),
      )
      instruments(t, route)
      renderer.autoClear = false
      try {
        renderer.clearDepth()
        renderer.render(scene, eye)
      } finally {
        renderer.autoClear = true
      }
    },
  }
}
