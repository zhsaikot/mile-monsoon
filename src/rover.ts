import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Geometry is authored in metres. Batch rigid parts, keeping the wheels, lamps and wipers independent.
export function buildRover(
  car: T.Group,
  body: T.Group,
  wheels: T.Group[],
  brakes: T.Mesh[],
  lamps: T.SpotLight[],
  wipers: T.Mesh[],
  env: T.Texture,
  sky: T.Texture,
  leaves: T.Texture,
) {
  car.add(body)
  function finish(color: number, roughness: number, metalness = 0, coat = 0) {
    return new T.MeshPhysicalMaterial({
      color,
      roughness,
      metalness,
      clearcoat: coat,
      clearcoatRoughness: 0.13,
      envMap: env,
      envMapIntensity: 1.35,
    })
  }
  const paint = finish(0xf26918, 0.26, 0.48, 1),
    glass = finish(0x17252b, 0.13, 0.43, 0.88),
    cream = finish(0xffecd0, 0.32, 0.22, 0.55),
    steel = finish(0xb8bdba, 0.29, 0.86),
    black = finish(0x14191b, 0.44, 0.51),
    trim = finish(0x33383a, 0.59, 0.18),
    rubber = finish(0x111416, 0.92),
    lug = finish(0x232423, 0.86),
    olive = finish(0x74633e, 0.91),
    cargo = finish(0xbc4818, 0.76)
  const led = new T.MeshBasicMaterial({ color: 0xff4432 }),
    white = new T.MeshBasicMaterial({ color: 0xfff2cf }),
    amber = new T.MeshBasicMaterial({ color: 0xff9922 })
  type Mat = T.Material
  const buckets = new Map<Mat, T.BufferGeometry[]>()
  function part(
    geo: T.BufferGeometry,
    mat: Mat,
    x: number,
    y: number,
    z: number,
    ax = 0,
    ay = 0,
    az = 0,
  ) {
    if (geo.index) geo = geo.toNonIndexed()
    geo.rotateX(ax)
    geo.rotateY(ay)
    geo.rotateZ(az)
    geo.translate(x, y, z)
    if (!buckets.has(mat)) buckets.set(mat, [])
    buckets.get(mat)!.push(geo)
  }
  function box(
    mat: Mat,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    r = 0,
    ax = 0,
    ay = 0,
    az = 0,
  ) {
    part(
      r
        ? new RoundedBoxGeometry(w, h, l, r > 0.06 ? 3 : 1, r)
        : new T.BoxGeometry(w, h, l),
      mat,
      x,
      y,
      z,
      ax,
      ay,
      az,
    )
  }
  function disk(
    mat: Mat,
    x: number,
    y: number,
    z: number,
    r: number,
    depth: number,
  ) {
    part(new T.CylinderGeometry(r, r, depth, 48), mat, x, y, z, Math.PI / 2)
  }
  function ring(
    mat: Mat,
    x: number,
    y: number,
    z: number,
    r: number,
    t: number,
  ) {
    part(new T.TorusGeometry(r, t, 8, 48), mat, x, y, z)
  }
  function flush(group: T.Group) {
    for (const [m, gs] of buckets) {
      const mesh = new T.Mesh(mergeGeometries(gs), m)
      mesh.castShadow = mesh.receiveShadow = true
      group.add(mesh)
      gs.forEach((g) => g.dispose())
    }
    buckets.clear()
  }
  // Reflect the sky and foliage in smoked glass with a view-dependent horizon.
  glass.onBeforeCompile = (shader) => {
    shader.uniforms.dawn = { value: sky }
    shader.uniforms.leaves = { value: leaves }
    shader.fragmentShader =
      'uniform sampler2D dawn,leaves;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
 vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
 float az=atan(ray.x,ray.z);
 ray.y+=.364;
 float v=clamp(.13+ray.y*.61,.02,.96);
 vec4 trees=texture2D(leaves,vec2(fract(.42+az*.56),clamp(.06+ray.y*1.29,.012,.995)));
 vec3 reflected=texture2D(dawn,vec2(.36+az*.25,v)).rgb;
 float edge=smoothstep(-.14,.29,ray.y);
 outgoingLight=outgoingLight*.19+mix(vec3(.006,.014,.017),reflected*.29,edge)*(1.-trees.a*.92);
 #include <opaque_fragment>
 `,
      )
  }
  const tire = new T.Group()
  disk(rubber, 0, 0, 0, 0.46, 0.32)
  for (const s of [-1, 1]) {
    ring(rubber, 0, 0, s * 0.133, 0.363, 0.077)
    ring(lug, 0, 0, s * 0.197, 0.399, 0.006)
    disk(black, 0, 0, s * 0.18, 0.288, 0.05)
    ring(steel, 0, 0, s * 0.209, 0.269, 0.012)
    disk(trim, 0, 0, s * 0.21, 0.094, 0.04)
    disk(steel, 0, 0, s * 0.231, 0.056, 0.01)
    for (let i = 0; i < 40; i++) {
      const a = (i * Math.PI) / 20,
        c = Math.cos(a),
        h = Math.sin(a)
      box(
        lug,
        0.455 * c,
        0.455 * h,
        s * 0.094,
        0.055,
        0.056,
        0.18,
        0,
        0.14 * s,
        0,
        a,
      )
      if (i % 5 === 0) {
        box(trim, 0.16 * c, 0.16 * h, s * 0.207, 0.18, 0.045, 0.024, 0, 0, 0, a)
        disk(steel, 0.078 * c, 0.078 * h, s * 0.231, 0.012, 0.014)
      }
      if (i % 2 === 0)
        disk(steel, 0.249 * c, 0.249 * h, s * 0.209, 0.007, 0.013)
    }
  }
  flush(tire)
  for (const side of [-1, 1])
    for (const z of [-1.44, 1.44]) {
      const pivot = new T.Group(),
        mesh = tire.clone()
      mesh.rotation.y = (side * Math.PI) / 2
      pivot.add(mesh)
      car.add(pivot)
      pivot.position.set(side * 0.993, 0.48, z)
      wheels.push(pivot)
    }
  box(black, 0, 0.56, 0, 1.84, 0.36, 4.46, 0.09)
  box(paint, 0, 1.016, 0, 2.08, 0.873, 4.53, 0.14)
  box(paint, 0, 1.407, -1.64, 2.01, 0.17, 1.23, 0.085)
  box(paint, 0, 1.483, -1.672, 1.18, 0.094, 0.947, 0.045)
  for (const s of [-1, 1]) {
    box(trim, s * 0.85, 1.496, -1.586, 0.212, 0.018, 0.361, 0.009)
    for (let i = 0; i < 8; i++)
      box(black, s * 0.85, 1.509, -1.735 + i * 0.04, 0.173, 0.014, 0.016)
  }
  box(black, 0, 1.785, 0.474, 1.99, 0.873, 3.464, 0.124)
  box(glass, 0, 1.79, 0.5, 2.003, 0.798, 3.453, 0.095)
  box(paint, 0, 1.794, 2.183, 2.036, 0.92, 0.174, 0.085)
  box(black, 0, 1.803, 2.263, 1.86, 0.746, 0.06, 0.025)
  box(glass, 0, 1.807, 2.295, 1.785, 0.677, 0.031, 0.014, -0.035)
  for (let i = 0; i < 10; i++)
    box(trim, 0, 1.52 + i * 0.06, 2.324 - i * 0.0021, 1.71, 0.003, 0.003)
  box(black, 0.38, 1.583, 2.34, 0.73, 0.034, 0.034, 0.009, 0, 0, 0.13)
  disk(black, 0.724, 1.633, 2.34, 0.055, 0.062)
  box(black, -0.893, 2.52, 1.839, 0.015, 0.635, 0.015, 0, 0, 0, 0.11)
  for (let i = 0; i < 5; i++)
    box(trim, -0.307, 2.45 + i * 0.064, 1.695, 0.68, 0.007, 0.006)
  for (const x of [-0.68, -0.51, 0.197]) {
    box(steel, x, 1.434, 2.275, 0.027, 0.034, 0.023, 0.008)
  }

  box(cream, 0, 2.25, 0.487, 2.083, 0.151, 3.68, 0.072)
  box(black, 0, 2.18, 0.5, 2.084, 0.033, 3.66, 0.015)
  box(black, 0, 2.165, 2.335, 0.59, 0.079, 0.09, 0.027)
  box(led, 0, 2.163, 2.385, 0.48, 0.037, 0.012)
  for (const s of [-1, 1]) {
    // Wheel arch cladding, body seams and side glazing
    for (const z of [-1.44, 1.44]) {
      part(
        new T.TorusGeometry(0.57, 0.091, 8, 28, Math.PI),
        trim,
        s * 1.078,
        0.54,
        z,
        0,
        (s * Math.PI) / 2,
      )
      box(black, s * 1.012, 0.31, z + 0.51, 0.36, 0.45, 0.052, 0.018)
    }
    box(trim, s * 1.041, 0.56, 0, 0.166, 0.256, 1.76, 0.05)
    box(steel, s * 1.051, 0.418, 0, 0.23, 0.054, 1.75, 0.02)
    for (const z of [-1.146, -0.122, 0.997, 2.11])
      box(paint, s * 0.99, 1.774, z, 0.088, 0.9, 0.111, 0.035)
    for (const z of [-0.14, 0.95]) {
      box(black, s * 1.048, 1.281, z - 0.16, 0.065, 0.054, 0.24, 0.022)
      box(trim, s * 1.04, 1.036, z, 0.006, 0.607, 0.014)
    }
    box(black, s * 1.137, 1.64, -0.946, 0.307, 0.202, 0.161, 0.052)
    box(glass, s * 1.15, 1.64, -0.859, 0.245, 0.157, 0.018, 0.008)
    box(black, s * 1.04, 1.166, 0, 0.024, 0.061, 4.23)
    box(cream, s * 1.045, 1.22, 0, 0.013, 0.018, 4.21)
    box(trim, s * 1.036, 0.721, 0, 0.056, 0.083, 2.03, 0.019)
    for (const z of [-0.33, 0.96])
      box(black, s * 1.006, 1.785, z, 0.041, 0.8, 0.04)
    box(black, s * 0.699, 1.198, 2.293, 0.089, 0.285, 0.066, 0.016)
    // Rear light housings and segmented LED strips
    box(black, s * 0.871, 1.014, 2.248, 0.263, 0.65, 0.103, 0.045)
    const lens = new T.Mesh(
      new RoundedBoxGeometry(0.19, 0.44, 0.055, 2, 0.025),
      finish(0xa5100b, 0.17, 0.24, 0.9),
    )
    lens.position.set(s * 0.871, 1.059, 2.307)
    brakes.push(lens)
    body.add(lens)
    for (const dy of [-0.098, 0.103]) {
      box(led, s * 0.871, 1.059 + dy, 2.34, 0.149, 0.024, 0.016)
      box(led, s * 0.871, 1.139 + dy, 2.34, 0.149, 0.021, 0.016)
      box(led, s * 0.934, 1.1 + dy, 2.34, 0.021, 0.093, 0.016)
    }
    box(white, s * 0.87, 0.8, 2.318, 0.152, 0.045, 0.038)
    box(amber, s * 0.87, 0.729, 2.318, 0.152, 0.036, 0.038)
    box(black, s * 0.681, 0.541, 2.357, 0.25, 0.1, 0.044, 0.017)
    box(led, s * 0.681, 0.546, 2.383, 0.171, 0.026, 0.016)
    ring(cargo, s * 0.565, 0.383, 2.304, 0.059, 0.022)
    box(black, s * 0.799, 1.182, -2.247, 0.459, 0.32, 0.085, 0.04)
    disk(glass, s * 0.794, 1.18, -2.305, 0.138, 0.06)
    ring(white, s * 0.794, 1.18, -2.342, 0.109, 0.014)
    const l = new T.SpotLight(0xffe2b4, 0, 65, 0.46, 0.59, 1.52)
    l.position.set(s * 0.74, 1.24, -2.4)
    l.target.position.set(s * 2, 0.12, -19)
    body.add(l, l.target)
    lamps.push(l)
    const wiper = new T.Mesh(new T.BoxGeometry(0.7, 0.024, 0.018), black)
    wiper.position.set(s * 0.425, 1.598, -1.272)
    body.add(wiper)
    wipers.push(wiper)
    box(black, s * 0.892, 2.51, 0.45, 0.047, 0.049, 3.08, 0.015)
    for (let k = 0; k < 7; k++)
      box(black, s * 0.893, 2.42, k * 0.49 - 1, 0.039, 0.21, 0.039)
  }
  for (const z of [-2.247, 2.247]) {
    box(trim, 0, 0.556, z, 2.189, 0.259, 0.222, 0.066)
    box(black, 0, 0.448, z, 1.91, 0.104, 0.255, 0.045)
    box(steel, 0, 0.465, z * 1.06, 0.931, 0.082, 0.075, 0.021)
  }
  box(black, 0, 1.151, -2.261, 1.149, 0.394, 0.075, 0.031)
  for (let i = 0; i < 6; i++)
    box(trim, 0, 1.01 + i * 0.057, -2.305, 1.056, 0.024, 0.028)
  // Roof basket, strapped canvas expedition bags and recovery cases
  for (let i = 0; i <= 8; i++)
    box(black, 0, 2.353, -1 + i * 0.378, 1.846, 0.059, 0.086, 0.023)
  for (const z of [-1.039, 1.989])
    for (let i = 0; i < 3; i++)
      box(black, 0, 2.39 + i * 0.061, z, 1.81, 0.036, 0.035, 0.01)
  box(olive, -0.308, 2.633, 0.815, 1.04, 0.543, 1.758, 0.171)
  for (const x of [-0.62, -0.059]) {
    box(black, x, 2.631, 0.815, 0.074, 0.569, 1.786, 0.031)
    box(steel, x, 2.692, 1.721, 0.101, 0.073, 0.026, 0.01)
    box(black, x, 2.692, 1.736, 0.056, 0.034, 0.01)
  }
  for (const z of [0.298, 1.13]) {
    box(cargo, 0.523, 2.638, z, 0.542, 0.516, 0.752, 0.062)
    box(black, 0.523, 2.783, z, 0.555, 0.034, 0.77, 0.012)
    for (let i = 0; i < 4; i++)
      box(trim, 0.358 + i * 0.11, 2.594, z + 0.375, 0.043, 0.236, 0.028, 0.013)
  }
  box(trim, 0, 2.524, -0.606, 1.583, 0.32, 0.688, 0.09)
  for (const x of [0.522, 0.798])
    box(black, x, 1.72, 2.41, 0.037, 1.625, 0.054, 0.015)
  for (let i = 0; i < 7; i++)
    box(black, 0.66, 1.052 + i * 0.241, 2.411, 0.279, 0.033, 0.061, 0.014)
  box(black, 0.47, 0.827, 2.303, 0.656, 0.214, 0.073, 0.031)
  box(black, 0, 0.697, 2.259, 1.36, 0.034, 0.029)
  flush(body)
  const spare = tire.clone()
  spare.position.set(-0.137, 1.287, 2.518)
  body.add(spare)
  const contact = document.createElement('canvas')
  contact.width = contact.height = 128
  const ctx = contact.getContext('2d')!,
    grad = ctx.createRadialGradient(64, 64, 1, 64, 64, 64)
  grad.addColorStop(0, '#000')
  grad.addColorStop(0.61, '#000d')
  grad.addColorStop(1, '#0000')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 128, 128)
  const shade = new T.Mesh(
    new T.PlaneGeometry(3.94, 7),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(contact),
      transparent: true,
      depthWrite: false,
    }),
  )
  shade.rotation.x = -Math.PI / 2
  shade.position.y = 0.098
  shade.name = 'contactShadow'
  body.add(shade)
}
