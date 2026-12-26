import { chapters } from './assignments'
import * as T from 'three'
import {
  teaZone,
  atMouth,
  trailX,
  swampTrees,
  channel,
  km,
  terrain,
  base,
  road,
  height,
} from './trip'
// A soft tyre footprint also works when directional shadow maps are off.
// The road and trail meshes both store positions in world coordinates.
export const sightline = { value: new T.Vector4() }
export const contactPose = { value: new T.Vector4() }
export function roadShade(
  shader: Parameters<T.MeshStandardMaterial['onBeforeCompile']>[0],
) {
  shader.uniforms.contactPose = contactPose
  shader.vertexShader =
    'varying vec2 pavement;\n' +
    shader.vertexShader.replace(
      '#include <begin_vertex>',
      '#include <begin_vertex>\npavement=vec2(position.x,-position.z);',
    )
  shader.fragmentShader =
    'varying vec2 pavement; uniform vec4 contactPose;\n' +
    shader.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
 vec2 deltaCar=pavement-contactPose.xy;
 vec2 footprint=abs(vec2(dot(deltaCar,vec2(contactPose.z,-contactPose.w)),dot(deltaCar,contactPose.wz)));
 vec2 tyreDistance=(footprint-vec2(.84,1.34))*vec2(3.6,2.2);
 float occlusion=.53*exp(-dot(tyreDistance,tyreDistance))+.48*(1.-smoothstep(.39,1.28,length(footprint/vec2(1.25,2.6))));
 diffuseColor.rgb*=1.-min(.82,occlusion);`,
    )
}
const loader = new T.TextureLoader()
const pending: Promise<void>[] = []
export function texturesReady() {
  return Promise.all(pending)
}
export function texture(url: string, data = false) {
  let loaded!: () => void, fail!: (e: Error) => void
  pending.push(
    new Promise<void>((resolve, reject) => {
      loaded = resolve
      fail = reject
    }),
  )
  const tex = loader.load(
    url,
    () => loaded(),
    undefined,
    () =>
      fail(
        new Error('Could not load scenery. Check your connection and reload.'),
      ),
  )
  if (!data) tex.colorSpace = T.SRGBColorSpace
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.anisotropy = 4
  return tex
}
export function surfaces() {
  const env = texture('./reflection.webp')
  env.mapping = T.EquirectangularReflectionMapping
  const bitumen = texture('./tarmac.webp'),
    bump = texture('./tarmac-n.webp', true),
    rough = texture('./tarmac-r.webp', true)
  const asphalt = new T.MeshStandardMaterial({
    map: bitumen,
    normalMap: bump,
    normalScale: new T.Vector2(0.48, 0.48),
    roughnessMap: rough,
    roughness: 0.58,
    envMap: env,
    envMapIntensity: 0.56,
    vertexColors: true,
  })
  // Vary wetness on a larger scale than the grain of the asphalt.
  asphalt.onBeforeCompile = (shader) => {
    roadShade(shader)
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <roughnessmap_fragment>',
      `
 #include <roughnessmap_fragment>
 float damp = texture2D(roughnessMap, vRoughnessMapUv * .19).g;
 float lane=pow(abs(sin(vRoughnessMapUv.x*6.3)),6.);
 float patchy=texture2D(roughnessMap,vRoughnessMapUv*.71+vec2(.2,.8)).g;
 roughnessFactor *= mix(.6,1.34,smoothstep(.6,.87,damp))*(1.-lane*.22);
 float grain=texture2D(roughnessMap,vRoughnessMapUv*3.7).g;
 float aggregate=smoothstep(.42,.89,grain);
 float wearBand=smoothstep(.74,1.,abs(vRoughnessMapUv.x));
 roughnessFactor=clamp(roughnessFactor+.17*(aggregate-.55)+wearBand*.13,.075,.99);
 diffuseColor.rgb*=.78+.18*patchy-.07*lane+.19*aggregate-.16*wearBand;
 `,
    )
  }
  const soil = texture('./earth.webp')
  const earth = new T.MeshStandardMaterial({ map: soil, vertexColors: true })
  const grass = new T.MeshStandardMaterial({
    map: texture('./meadow.webp'),
    color: 0x94bc5c,
    vertexColors: true,
  })
  // Clip the grass under the road cut, otherwise it fills the deeper holes.
  grass.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'attribute float trailOffset,cutWidth; varying vec2 bankOffset;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nbankOffset=vec2(trailOffset,cutWidth);',
      )
    shader.fragmentShader =
      'varying vec2 bankOffset;\n' +
      shader.fragmentShader.replace(
        '#include <clipping_planes_fragment>',
        '#include <clipping_planes_fragment>\nif(abs(bankOffset.x)<2.89*bankOffset.y)discard;',
      )
  }

  const stripe = new T.MeshStandardMaterial({
    map: rough,
    vertexColors: true,
    roughness: 0.65,
  })
  const stone = new T.MeshStandardMaterial({
    map: texture('./stone.webp'),
    color: 0xb09b83,
    envMap: env,
    bumpMap: texture('./stone.webp', true),
    bumpScale: 0.012,
  })
  const trees = texture('./trees.webp'),
    plants = texture('./plants.webp')
  trees.anisotropy = plants.anisotropy = 1
  const leaf = (map: T.Texture) => {
    const material = new T.MeshBasicMaterial({
      map,
      alphaTest: 0.39,
      side: T.DoubleSide,
      vertexColors: true,
      forceSinglePass: true,
    })
    // Fade a whole plant, never cut a tunnel through its texture. All corners
    // share the same vertical rectangle, even on multi-row tree cards.
    material.onBeforeCompile = (shader) => {
      shader.uniforms.sightline = sightline
      shader.vertexShader =
        `uniform vec4 sightline;
        attribute vec3 leafBase;
        attribute vec3 leafExtent;
        varying float coverage;
        float plantCoverage() {
          if (sightline.w == 0.) return 1.;
          vec3 beam = sightline.xyz - cameraPosition;
          vec3 origin = cameraPosition - leafBase;
          vec2 axis = leafExtent.xy;
          float span2 = dot(axis, axis);
          // Most of the batch lies well beyond the camera boom.
          if (length(origin.xz) > length(beam.xz) + sqrt(span2) + 3.) return 1.;
          float nearest = 9.;
          for (int i = 0; i <= 6; ++i) {
            vec3 p = origin + beam * (float(i) / 6.);
            p.xz -= axis * clamp(dot(p.xz, axis) / max(span2, .0001), -1., 1.);
            p.y -= clamp(p.y, 0., leafExtent.z);
            nearest = min(nearest, dot(p, p));
          }
          float distanceToView = sqrt(nearest);
          return leafExtent.z < 3. ? smoothstep(.45, .95, distanceToView)
                                   : smoothstep(1.45, 2.35, distanceToView);
        }
        ` +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\ncoverage = plantCoverage();',
        )
      // Dither only the transition so overlapping trees still depth-test
      // normally without sorting transparent meshes or changing shadows.
      shader.fragmentShader =
        'varying float coverage;\n' +
        shader.fragmentShader.replace(
          '#include <alphatest_fragment>',
          `#include <alphatest_fragment>
          if (coverage < 1.) {
            float noise = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
            if (noise >= coverage) discard;
          }`,
        )
    }
    return material
  }
  const verge = new T.MeshStandardMaterial({
    map: texture('./verge.webp'),
    vertexColors: true,
  })
  const planks = texture('./planks.webp'),
    iron = texture('./iron.webp')
  planks.repeat.set(2, 1.2)
  return {
    env,
    planks,
    verge,
    iron,
    asphalt,
    grass,
    earth,
    stripe,
    stone,
    canopy: leaf(trees),
    understory: leaf(plants),
  }
}
type Surfaces = ReturnType<typeof surfaces>
// Atlas UVs follow the silhouette of the palm so adjacent crowns do not bleed through.
const treeUV = [
  [
    [0.01, 0.35],
    [0.01, 0.35],
    [0.01, 0.35],
    [0.01, 0.354],
    [0.01, 0.354],
  ],
  [
    [0.379, 0.625],
    [0.38, 0.626],
    [0.382, 0.66],
    [0.354, 0.686],
    [0.35, 0.686],
  ],
  [
    [0.64, 0.999],
    [0.64, 0.999],
    [0.66, 0.999],
    [0.69, 0.999],
    [0.69, 0.999],
  ],
]
export function foliage(mat: T.MeshBasicMaterial, trees: boolean) {
  const pos: number[] = [],
    bases: number[] = [],
    extents: number[] = [],
    uv: number[] = [],
    rgb: number[] = [],
    indices: number[] = []
  function add(
    type: number,
    x: number,
    y: number,
    d: number,
    w: number,
    h: number,
    angle: number,
    tint: number,
    crownOnly = false,
  ) {
    // Keep wide tree cards along the bends instead of spanning the track
    // ahead of the car. Preserve roots and leave raised crowns overhead.
    if (trees && !crownOnly && Math.abs(x - trailX(d)) < w + 4) {
      const side = Math.sign(x - trailX(d))
      const radius = w / 2
      const tangent = Math.atan2(
        2 * radius,
        trailX(d + radius) - trailX(d - radius),
      )
      const turn = Math.atan(Math.tan(tangent - angle))
      const start = angle
      for (let i = 0; i < 5; i++) {
        const dx = radius * Math.cos(angle)
        const dd = radius * Math.sin(angle)
        if (
          side * (x - dx - trailX(d - dd)) >= 3.9 &&
          side * (x + dx - trailX(d + dd)) >= 3.9
        )
          break
        angle = start + (turn * (i + 1)) / 5
      }
    }
    const rows = trees ? 4 : 1,
      index = pos.length / 3
    for (let k = 0; k <= rows; k++) {
      const f = k / rows
      const shade = tint * (trees ? 0.22 + 0.67 * f : 0.07 + 0.66 * f)
      for (let b = 0; b <= 1; b++) {
        bases.push(x, y, -d)
        extents.push(w * 0.5 * Math.cos(angle), -w * 0.5 * Math.sin(angle), h)
        const l = w * (b - 0.5)
        pos.push(x + l * Math.cos(angle), y + f * h, -d - l * Math.sin(angle))
        if (trees) {
          // Use only the foliage above the modeled roots in the flooded forest.
          const crop = crownOnly ? (type === 0 ? 0.236 : 0.078) : 0
          uv.push(treeUV[type][k][b], 0.005 + 0.993 * (crop + (1 - crop) * f))
        } else
          uv.push(
            (type % 2) * 0.5 + 0.006 + b * 0.488,
            (type < 2 ? 0.515 : 0.012) + f * 0.48,
          )
        rgb.push(shade, shade * 0.994, shade * 0.93)
      }
      if (k > 0) {
        const i = index + k * 2
        indices.push(i - 2, i - 1, i, i, i - 1, i + 1)
      }
    }
  }
  function mesh() {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
    geo.setAttribute('leafBase', new T.Float32BufferAttribute(bases, 3))
    geo.setAttribute('leafExtent', new T.Float32BufferAttribute(extents, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    geo.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
    geo.setIndex(indices)
    const obj = new T.Mesh(geo, mat)
    obj.castShadow = trees
    return obj
  }
  return { add, mesh }
}
export function grove(
  scene: T.Scene,
  j: number,
  m: Surfaces,
  rand: () => number,
) {
  const trees = foliage(m.canopy, true),
    plants = foliage(m.understory, false)
  // Leave gaps in the roadside scrub for observations from the trail.
  const nearby = chapters.flat().filter((s) => s.d >= j - 6 && s.d < j + 106)
  function tree(x: number, d: number, h: number, type: number) {
    if (Math.abs(x - trailX(d)) < 6) return
    const bank = channel(d)
    if (d >= 3600 && d < 4000 && x < road(d) && x > road(d) - 47) return
    if (Math.abs(d - 6350) < 95 && bank && x < bank.far - 10) return
    if (bank && x < road(d) - 7 && x > bank.far - 4) return
    const y = terrain(x, d) - 0.52
    const a =
      (rand() - 0.5) * 0.86 +
      (bank && x < bank.far ? 1.53 : -Math.sign(x - road(d)) * 0.49)
    const w = h * (type === 1 ? 0.68 : 0.72 + rand() * 0.25)
    const tint = 0.45 + rand() * 0.51
    trees.add(type, x, y, d, w, h, a, tint)
  }
  // Raise the foliage above a solid trunk so the chase camera fits under it.
  for (const [i, { x, d, h }] of swampTrees.entries()) {
    if (d < j || d >= j + 100) continue
    const water = channel(d)!.level
    for (let k = 0; k < 3; k++) {
      const angle = i + (k * Math.PI) / 3
      trees.add(
        k === 1 ? 0 : 2,
        x,
        water + 4.1 + 0.42 * Math.sin(i),
        d,
        h * 1.52,
        h * 0.76,
        angle,
        1.06 + 0.19 * Math.sin(i),
        true,
      )
      plants.add(
        2,
        x + Math.cos(angle) * 1.5,
        water + 4.16 + 0.44 * Math.sin(i + k),
        d + Math.sin(angle) * 1.5,
        7,
        4.3,
        angle,
        0.8,
      )
    }
  }
  for (let i = 0; i < (j < 1900 ? 360 : 185); i++) {
    const d = j + rand() * 100,
      x = road(d) + (rand() - 0.5) * 205
    const dist = Math.min(Math.abs(x - road(d)), Math.abs(x - base(d)))
    if (dist < 16 || (teaZone(d) && dist < 42)) continue
    tree(x, d, 8 + rand() * 18, i % 9 === 0 ? 1 : i % 2 ? 2 : 0)
  }
  for (let d = j; d < j + 100; d += 0.5) {
    const bank = channel(d)
    if (bank && bank.offset < 100 && Number.isInteger(d)) {
      const xx = bank.far - 1.1 - 3.1 * Math.sin(d * 1.61) ** 2
      const size = 1.65 + 2.3 * Math.sin(d * 2.354) ** 2
      plants.add(
        d % 2 ? 2 : 3,
        xx,
        terrain(xx, d) - 0.6,
        d,
        size * 1.36,
        size,
        1.54 + 0.52 * Math.sin(d * 4.37),
        0.42 + 0.22 * Math.sin(d * 1.84) ** 2,
      )
      if (d > 6200) {
        if (d % 5 === 0 && Math.sin(d * 0.078) > 0.03)
          tree(bank.far - 5, d, 4 + Math.sin(d * 3.4) ** 2 * 6, d % 3)
      } else if (d % 4 === 0)
        tree(bank.far - 5, d, 10 + 6 * Math.sin(d * 0.8) ** 2, 2)
    }
    const hub = km.some((k) => Math.abs(d - k) < 15)
    const tea = teaZone(d)
    const y = height(d)
    for (const s of [-1, 1]) {
      const x = road(d)
      if (
        nearby.some(
          (subject) =>
            Math.sign(subject.x - road(subject.d)) === s &&
            Math.abs(subject.d - d) < 3.5 + Math.min(2, subject.radius),
        )
      )
        continue
      if (s > 0 && atMouth(d)) continue
      if (s < 0 && d >= 3600 && d < 4000) {
        if (Number.isInteger(d)) {
          for (let k = 0; k < 16; k++) {
            const xx = x - 8.8 - k * 1.94
            plants.add(
              0,
              xx,
              y + 0.12,
              d,
              2.44,
              0.63 + rand() * 0.26,
              0.8 + rand() * 0.6,
              0.81,
            )
          }
        }
        continue
      }
      if (hub) {
        if (d > 1900 || tea) {
          if (tea && Number.isInteger(d))
            for (let k = 0; k < 10; k++) {
              const xx = x + s * (19 + k * 2.62)
              plants.add(
                2,
                xx,
                terrain(xx, d) - 0.34,
                d,
                3.5,
                2,
                -s * 0.8,
                0.79,
              )
            }
          continue
        }
        if (Number.isInteger(d) && s === 1) {
          tree(x + 17 + rand() * 9, d, 10 + rand() * 11, d % 4 === 0 ? 1 : 2)
          plants.add(3, x + 14, y - 0.31, d, 5.6, 4.7, -0.7, 0.8)
        }
        continue
      }
      if (s < 0 && Math.abs(x - base(d)) > 1 && Math.abs(x - base(d)) < 21)
        continue
      if (d % 7 === 0 && (!tea || d % 24 === 0)) {
        const xx = x + s * (9 + rand() * 5)
        tree(xx, d, 9 + rand() * 10, rand() < 0.205 ? 1 : rand() > 0.5 ? 0 : 2)
      }
      for (let n = 0; n < (j < 1900 ? 3 : 2); n++) {
        const xx = x + s * (5.16 + rand() * 3.9),
          size = 0.35 + rand() * 0.83
        plants.add(
          n < 2 ? 0 : 1,
          xx,
          y - 0.23,
          d + rand(),
          size * 1.61,
          size,
          0.8 * (rand() - 0.5),
          0.52 + rand() * 0.59,
        )
      }
      if (Number.isInteger(d)) {
        const r = 1 + rand() * 2.1
        plants.add(
          d % 5 === 0 ? 3 : d % 3 === 0 ? 2 : 1,
          x + s * (8.2 + rand() * (s < 0 && channel(d) ? 2 : 4)),
          y - 0.36,
          d,
          r * 1.53,
          r,
          rand() - 0.5,
          0.72,
        )
        if (tea)
          for (let k = 0; k < 10; k++) {
            const xx = x + s * (12 + 3.2 * k)
            plants.add(
              2,
              xx,
              terrain(xx, d) - 0.36,
              d,
              3.42,
              1.98,
              -s * 0.8,
              0.65 + rand() * 0.31,
            )
          }
      }
    }
  }
  scene.add(trees.mesh(), plants.mesh())
}

// Screen-space optical falloff. Project the sun with the same angles as the sky dome.
export function atmosphere(scene: T.Scene, camera: T.Camera) {
  const source = new T.Vector3()
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    uniforms: {
      sunUv: { value: new T.Vector2() },
      light: { value: 0 },
      aspect: { value: 1 },
    },
    vertexShader: `varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `varying vec2 st;uniform vec2 sunUv;uniform float light,aspect;
 void main(){
 vec2 p=(st-sunUv)*vec2(aspect,1.);
 float d=length(p);
 float glare=light*(.28*exp(-5.*d)+.32*exp(-19.*d));
 float edge=.27*smoothstep(.32,.79,length(st-.5));
 gl_FragColor=vec4(mix(vec3(.005,.012,.019),vec3(1.,.69,.29),glare/max(.001,glare+edge)),glare+edge);
 #include <colorspace_fragment>
 }`,
  })
  const plane = new T.Mesh(new T.PlaneGeometry(2, 2), mat)
  plane.frustumCulled = false
  plane.renderOrder = 100
  scene.add(plane)
  return (wet: boolean, night: boolean) => {
    camera.updateMatrixWorld()
    source.set(0.066, 0.142, -1).transformDirection(camera.matrixWorldInverse)
    mat.uniforms.light.value = source.z < -0.2 && !wet && !night ? 1 : 0
    source.applyMatrix4(camera.projectionMatrix)
    mat.uniforms.sunUv.value.set(source.x * 0.5 + 0.5, source.y * 0.5 + 0.5)
    mat.uniforms.aspect.value = innerWidth / innerHeight
  }
}
