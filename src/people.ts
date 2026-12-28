import { routeMark } from './route.ts'
import { cameraKit } from './cameraKit'
import { photographer, blazer, type Look } from './appearance'
import { register, wardrobe, retouch } from './styling'
import { road } from './trip'
import faces from './profiles.json'
import * as T from 'three'
import {
  type Trip,
  channel,
  villagers,
  height,
  craftPose,
  riverOrigin,
} from './trip'
import { floorAt } from './motion'
import { texture } from './valley'
const cloth = [
  0x172a41, 0x742837, 0xffeddb, 0xeee1b6, 0xc51a36, 0x19284b, 0x67b7a6,
  0x363841,
]
export const cast = [0, 1, 2, -1, 3, 4, 5, -1, -1]
// Tileable woven cotton, with mipmaps so threads fade out at driving distance.
function weave(striped: boolean) {
  const data = new Uint8Array(128 * 128 * 4)
  for (let y = 0; y < 128; y++)
    for (let x = 0; x < 128; x++) {
      const n = (x + y * 128) * 4
      const grain = 7 * Math.sin(x * 39 + y * 19) + 6 * ((x + y) % 2)
      const thread = striped && x % 16 < 2 ? 48 : 0
      data[n] = data[n + 1] = data[n + 2] = 194 + grain + thread
      data[n + 3] = 255
    }
  const map = new T.DataTexture(data, 128, 128)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.generateMipmaps = true
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.repeat.set(5, 2)
  map.needsUpdate = true
  return map
}
const cotton = weave(false),
  wool = weave(true)
const sphere = new T.SphereGeometry(1, 18, 14),
  cache = new Map<number, T.MeshStandardMaterial>()
function material(color: number) {
  if (!cache.has(color)) {
    const fabric =
      cloth.includes(color) || color === 0x1d293c || color === 0xebe0cc
    cache.set(
      color,
      new T.MeshStandardMaterial({
        color,
        roughness: fabric ? 0.97 : 0.79,
        map: fabric ? (color === cloth[7] ? wool : cotton) : null,
      }),
    )
  }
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
  const geo = new T.LatheGeometry(points, 40)
  const pos = geo.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const [, w, z, offset = 0] = profile[i % profile.length]
    const y = pos.getY(i),
      a = Math.atan2(pos.getX(i), pos.getZ(i))
    const slack =
      Math.min(1, w * 10) *
      Math.sin((Math.PI * (i % profile.length)) / (profile.length - 1))
    const crease =
      1 +
      slack *
        (0.024 * Math.sin(9 * a + 3 * y) + 0.018 * Math.sin(15 * a - 11 * y))
    pos.setX(i, pos.getX(i) * crease)
    pos.setZ(i, ((pos.getZ(i) * z) / (w || 1)) * crease + offset)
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
// The front and back share the same rings. A varying fades the projected
// illustration into the scalp and neck under the same light as the body.
function head(p: T.Object3D, id: number, sheet: T.Texture, skin: number) {
  const g = joint(p, 0, 0.669, 0.004)
  const hair = 0x161314
  const profile = faces[id]
  const positions: number[] = [],
    uv: number[] = [],
    colors: number[] = [],
    weights: number[] = [],
    indices: number[] = []
  const tint = new T.Color(skin),
    dark = new T.Color(hair)
  const smooth = T.MathUtils.smoothstep
  const count = 80
  for (let i = 0; i < profile.length; i++) {
    const [cy, cx, rx, ...depth] = profile[i]
    const f = i / (profile.length - 1)
    const jaw = smooth(f, 0.67, 1)
    const radius = rx * 0.000445
    const y = 0.157 - f * 0.267
    const base = 0.003 + 0.061 * jaw
    for (let j = 0; j < count; j++) {
      const angle = ((j - 20) * Math.PI) / 40
      const cos = Math.cos(angle),
        sin = Math.sin(angle)
      const front = Math.max(cos, 0)
      const x = sin * radius
      const z =
        j <= 40 ? depth[j] / 1000 : base + cos * radius * (1.34 - 0.48 * jaw)
      const edge =
        0.32 + 0.33 * smooth(-cos, -0.24, 0.57) + 0.025 * Math.sin(4 * angle)
      const hairWeight = 1 - smooth(f, edge - 0.035, edge + 0.03)
      const hairline = hairWeight * (1 - smooth(cos, 0.15, 0.85))
      const fuzz = 0.001 * hairline * Math.sin(j * 7 + i * 11)
      positions.push(x + sin * fuzz, y + fuzz, z + cos * fuzz)
      uv.push(
        ((id % 4) + (cx + sin * rx) / 1000) / 4,
        1 - (Math.floor(id / 4) + cy / 1000) / 2,
      )
      const color = tint.clone().lerp(dark, hairWeight)
      colors.push(color.r, color.g, color.b)
      weights.push(
        smooth(front, 0.12, 0.68) *
          smooth(f, 0.018, 0.135) *
          (1 - smooth(f, 0.93, 1)),
      )
      if (i) {
        const k = i * count + j,
          n = i * count + ((j + 1) % count)
        indices.push(k - count, k, n, n, n - count, k - count)
      }
    }
  }
  const geo = new T.BufferGeometry()
  for (const [name, data, size] of [
    ['position', positions, 3],
    ['uv', uv, 2],
    ['color', colors, 3],
    ['blend', weights, 1],
  ] as const)
    geo.setAttribute(name, new T.Float32BufferAttribute(data, size))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  const mat = new T.MeshStandardMaterial({
    map: sheet,
    vertexColors: true,
    roughness: 0.84,
  })
  const tone = new T.Color(1, 1, 1)
  mat.onBeforeCompile = (s) => {
    s.uniforms.tone = { value: tone }
    s.vertexShader =
      'attribute float blend;varying float portraitMix;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nportraitMix=blend;',
      )
    s.fragmentShader =
      'uniform vec3 tone;varying float portraitMix;\n' +
      s.fragmentShader.replace('#include <map_fragment>', '').replace(
        '#include <color_fragment>',
        `#include <color_fragment>
    diffuseColor.rgb=mix(diffuseColor.rgb, texture2D(map,vMapUv).rgb*tone,portraitMix);`,
      )
  }
  mesh(g, geo, mat, 0, 0, 0)
  if (id >= 6) {
    let custom: T.Texture | undefined
    g.userData.refreshFace = (p: Look, ready: () => void) => {
      custom?.dispose()
      custom = undefined
      mat.map = sheet
      register(geo, id, positions, uv, p)
      const skinTone = new T.Color(p.skin),
        hairTone = new T.Color(p.hairColor)
      tone.copy(skinTone)
      const base = new T.Color(p.baseSkin)
      for (const k of ['r', 'g', 'b'] as const)
        tone[k] = T.MathUtils.clamp(
          tone[k] / Math.max(0.015, base[k]),
          0.18,
          3.9,
        )
      for (let i = 0; i < weights.length; i++) {
        const f = Math.floor(i / count) / (profile.length - 1)
        const cos = Math.cos((((i % count) - 20) * Math.PI) / 40)
        const edge = 0.32 + 0.33 * smooth(-cos, -0.24, 0.57)
        const hairAmount = 1 - smooth(f, edge - 0.07, edge + 0.035)
        const col = skinTone.clone().lerp(hairTone, hairAmount)
        geo.attributes.color.setXYZ(i, col.r, col.g, col.b)
        geo.attributes.blend.setX(
          i,
          p.image
            ? weights[i] *
                smooth(cos, 0.26, 0.76) *
                smooth(f, 0.23, 0.34) *
                (1 - smooth(f, 0.91, 0.998))
            : weights[i],
        )
      }
      geo.attributes.color.needsUpdate = geo.attributes.blend.needsUpdate = true
      if (!p.image) {
        const tex = retouch(sheet, id, p)
        if (tex !== sheet) mat.map = custom = tex
        return
      }
      custom = new T.TextureLoader().load(p.image, (loaded) => {
        if (loaded === custom) {
          mat.map = loaded
          ready()
        }
      })
      custom.colorSpace = T.SRGBColorSpace
    }
  }
  for (const side of [-1, 1]) {
    oval(g, skin, 0.096 * side, 0.001, 0.001, 0.015, 0.03, 0.018)
    oval(g, skin, 0.096 * side, -0.019, 0.003, 0.012, 0.016, 0.013)
  }
  if (id === 1 || id === 2) {
    // Open-front drape, following the curve of the crown down to the shoulders.
    const scarf = id === 1,
      points: number[] = [],
      tri: number[] = []

    const edges: [T.Vector3[], T.Vector3[]] = [[], []]
    for (const [y, w, r, start] of [
      [0.169, 0.003, 0.004, 0.9],
      [0.158, 0.055, 0.071, 0.85],
      [0.13, 0.09, 0.111, 0.82],
      [0.086, 0.11, 0.136, 0.85],
      [0.015, 0.121, 0.141, 0.91],
      [-0.045, 0.125, 0.143, 0.89],
      [-0.124, 0.136, 0.148, 0.77],
      [-0.184, 0.16, 0.144, 0.92],
      [-0.262, 0.175, 0.148, 1.48],
      [-0.334, 0.159, 0.15, 1.71],
    ]) {
      const row = points.length / 3
      for (let j = 0; j <= 44; j++) {
        const a = start + ((2 * Math.PI - 2 * start) * j) / 44
        const fold = 0.003 * Math.sin(13 * a + y * 3) * smooth(-y, -0.04, 0.24)
        const x = Math.sin(a) * (w + fold),
          z = Math.cos(a) * (r + fold) - 0.003
        points.push(x, y, z)
        if (j === 0 || j === 44)
          edges[j === 0 ? 0 : 1].push(new T.Vector3(x, y, z))
        const n = row + j
        if (row && j) tri.push(n - 46, n - 1, n, n, n - 45, n - 46)
      }
    }
    const drape = new T.BufferGeometry()
    drape.setAttribute('position', new T.Float32BufferAttribute(points, 3))
    drape.setIndex(tri)
    drape.computeVertexNormals()
    mesh(
      g,
      drape,
      new T.MeshStandardMaterial({
        color: scarf ? 0x672032 : hair,
        side: T.DoubleSide,
      }),
      0,
      0,
      0,
    )
    for (const path of edges)
      mesh(
        g,
        new T.TubeGeometry(
          new T.CatmullRomCurve3(path),
          32,
          scarf ? 0.003 : 0.009,
          6,
          false,
        ),
        scarf ? 0xdcac70 : 0x231e20,
        0,
        0,
        0,
      )
  }
  return g
}
function person(
  id: number,
  atlas: T.Texture,
  avatar = photographer,
  ready = () => {},
) {
  const root = new T.Group(),
    hips = joint(root, 0, 0.91, 0),
    torso = joint(hips, 0, 0, 0)
  const shirt = cloth[id],
    skin = [
      0xb97550, 0x9e6240, 0xc88461, 0xb8794d, 0xa76946, 0x9b6245, 0x975f49,
      0x92573d,
    ][id]
  const suit = id === 0 || id === 7,
    long = id >= 1 && id <= 4,
    female = id === 1 || id === 2
  const trouser = long ? 0xebe0cc : 0x1d293c
  section(torso, shirt, [
    [long ? -0.23 : -0.077, 0.201, 0.14],
    [0, 0.185, 0.123],
    [0.032, 0.19, 0.122],
    [0.044, 0.184, 0.117],
    [0.056, 0.187, 0.121],
    [0.13, female ? 0.15 : 0.174, 0.108],
    [0.22, 0.177, 0.115],
    [0.32, 0.195, 0.122],
    [0.39, 0.215, 0.121],
    [0.432, 0.219, 0.114],
    [0.48, 0.17, 0.098],
    [0.523, 0.082, 0.072],
    [0.526, 0.001, 0.001],
  ])
  section(torso, skin, [
    [0.47, 0.091, 0.083],
    [0.516, 0.067, 0.065],
    [0.552, 0.058, 0.056, -0.004],
    [0.608, 0.055, 0.055, -0.007],
    [0.665, 0.062, 0.055, -0.007],
  ])
  // A curved collar wraps the neckline, including the back in chase view.
  const collar = joint(torso, 0, 0.004, 0)
  section(collar, suit ? 0xfff3da : id === 6 ? 0x558f83 : shirt, [
    [0.493, 0.098, 0.096],
    [0.515, 0.09, 0.094],
    [suit || long ? 0.538 : 0.522, 0.076, 0.083],
    [suit || long ? 0.538 : 0.524, 0.062, 0.061],
  ])
  if (suit) {
    for (const side of [-1, 1]) {
      const lapel = new T.BufferGeometry()
      lapel.setAttribute(
        'position',
        new T.Float32BufferAttribute(
          [
            side * 0.061,
            0.517,
            0.102,
            side * 0.152,
            0.462,
            0.108,
            side * 0.113,
            0.412,
            0.128,
            side * 0.155,
            0.406,
            0.115,
            0,
            0.171,
            0.124,
            side * 0.047,
            0.369,
            0.137,
          ],
          3,
        ),
      )
      lapel.setIndex([0, 1, 2, 0, 2, 5, 5, 2, 3, 5, 3, 4])
      lapel.computeVertexNormals()
      mesh(
        torso,
        lapel,
        new T.MeshStandardMaterial({
          color: id === 0 ? 0x24374c : 0x46454e,
          side: T.DoubleSide,
        }),
        0,
        0,
        0,
      )
    }
    for (let i = 0; i < 2; i++)
      oval(torso, 0x10141a, 0, 0.151 - i * 0.09, 0.117, 0.009, 0.009, 0.004)
  }
  if (id === 6) {
    // stitched crew neck, chest pocket and pack straps
    seam(
      torso,
      0x497d72,
      0.006,
      [-0.087, 0.506, 0.035],
      [-0.06, 0.489, 0.089],
      [0, 0.478, 0.105],
      [0.06, 0.489, 0.089],
      [0.087, 0.506, 0.035],
    )
    seam(
      torso,
      0x518d82,
      0.002,
      [-0.129, 0.355, 0.096],
      [-0.117, 0.287, 0.102],
      [-0.084, 0.27, 0.114],
      [-0.048, 0.29, 0.121],
      [-0.047, 0.356, 0.125],
      [-0.129, 0.355, 0.096],
    )
  }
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
        [side * 0.132, 0.5, 0.016],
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
    const shoulder = joint(torso, 0.196 * s, 0.399, 0)
    shoulder.rotation.z = s * 0.116

    section(shoulder, id === 6 ? skin : shirt, [
      [-0.322, 0.031, 0.037],
      [-0.288, 0.052, 0.057],
      [-0.244, 0.056, 0.062],
      [-0.157, 0.065, 0.071],
      [-0.1, 0.068, 0.074],
      [-0.019, 0.074, 0.082],
      [0.023, 0.069, 0.079],
      [0.056, 0.05, 0.06],
      [0.071, 0.021, 0.031],
      [0.074, 0.001, 0.001],
    ])
    if (id === 6)
      section(shoulder, shirt, [
        [-0.176, 0.068, 0.074],
        [-0.174, 0.076, 0.081],
        [-0.163, 0.076, 0.081],
        [-0.157, 0.074, 0.079],
        [-0.09, 0.077, 0.085],
        [-0.02, 0.079, 0.09],
        [0.021, 0.076, 0.086],
        [0.058, 0.058, 0.065],
        [0.075, 0.024, 0.032],
        [0.079, 0.001, 0.001],
      ])
    const elbow = joint(shoulder, 0, -0.29, 0)
    if (id >= 6)
      oval(elbow, id === 6 ? skin : shirt, 0, 0, 0, 0.058, 0.061, 0.062)
    section(elbow, id === 6 ? skin : shirt, [
      [-0.28, 0.032, 0.037],
      [-0.248, 0.036, 0.039],
      [-0.215, 0.041, 0.051],
      [-0.066, 0.059, 0.062],
      [0.027, 0.051, 0.055],
    ])
    if (id !== 6)
      section(elbow, shirt, [
        [-0.265, 0.04, 0.046],
        [-0.261, 0.044, 0.048],
        [-0.224, 0.044, 0.049],
        [-0.218, 0.04, 0.045],
      ])
    oval(elbow, skin, 0, -0.292, 0.005, 0.032, 0.058, 0.047)
    for (let j = 0; j < 4; j++) {
      const finger = oval(
        elbow,
        skin,
        -s * 0.008,
        -0.352 + 0.004 * Math.abs(j - 2),
        -0.025 + 0.02 * j,
        0.014,
        0.039 - 0.004 * Math.abs(j - 2),
        0.011,
      )
      finger.rotation.z = -s * 0.24
    }
    oval(elbow, skin, -s * 0.03, -0.285, 0.038, 0.016, 0.043, 0.019)
    if (s === 1) oval(elbow, 0x202020, 0, -0.228, 0, 0.046, 0.024, 0.061)
    arms.push({ shoulder, elbow })
  }
  if (suit) {
    const bib = new T.BufferGeometry()
    bib.setAttribute(
      'position',
      new T.Float32BufferAttribute(
        [
          -0.065, 0.519, 0.089, 0, 0.517, 0.096, 0.065, 0.519, 0.089, -0.064,
          0.435, 0.115, 0, 0.435, 0.126, 0.064, 0.435, 0.115, -0.045, 0.33,
          0.128, 0, 0.33, 0.132, 0.045, 0.33, 0.128, 0, 0.207, 0.125,
        ],
        3,
      ),
    )
    bib.setIndex([
      0, 3, 1, 1, 3, 4, 1, 4, 2, 2, 4, 5, 3, 6, 4, 4, 6, 7, 4, 7, 5, 5, 7, 8, 6,
      9, 7, 7, 9, 8,
    ])
    bib.computeVertexNormals()
    mesh(torso, bib, 0xfff6e6, 0, 0, 0)
    for (let i = 0; i < 3; i++)
      oval(torso, 0xbba892, 0, 0.433 - i * 0.068, 0.133, 0.005, 0.005, 0.004)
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
    for (let i = 0; i < 4; i++) {
      seam(
        torso,
        wrap,
        0.023,
        [-0.18, 0.437 + i * 0.011, 0.051],
        [-0.071, 0.384 + i * 0.019, 0.136],
        [0.048, 0.361 + i * 0.022, 0.145],
        [0.171, 0.417 + i * 0.014, 0.082],
        [0.154 + i * 0.014, 0.267, 0.116],
        [0.073 + i * 0.021, -0.16, 0.153],
      )
    }
    seam(
      torso,
      id === 2 ? 0xffdfcf : 0xe1b97b,
      0.004,
      [-0.18, 0.43, 0.073],
      [-0.071, 0.379, 0.159],
      [0.048, 0.356, 0.165],
      [0.177, 0.421, 0.104],
      [0.146, 0.27, 0.136],
      [0.066, -0.16, 0.171],
    )
  }
  const style =
    id >= 6 ? wardrobe(root, skull, torso, skin, shirt, arms, id) : null
  let lastLook: Look | undefined
  const kit = id >= 6 ? cameraKit(torso, arms) : null
  root.scale.setScalar(female ? 0.94 : 1)
  if (id === 5) root.scale.x = 1.13
  return {
    root,
    pose(
      phase: number,
      stride: number,
      sitting: boolean,
      look: number,
      bend = 0,
      raise = 0,
    ) {
      hips.position.y = sitting
        ? 0.685
        : 0.91 + Math.sin(phase * 2) * 0.018 * stride
      torso.rotation.y = Math.cos(phase) * stride * 0.14
      torso.rotation.x = bend + (sitting ? 0.13 : stride * 0.064)
      skull.rotation.y = look
      skull.rotation.x = 0.025 * Math.cos(phase * 2) * stride
      hips.rotation.y = -0.064 * Math.cos(phase) * stride
      torso.rotation.z = 0.029 * Math.sin(phase) * stride
      legs.forEach(({ thigh, shin }, i) => {
        const swing = Math.sin(phase + i * Math.PI) * stride
        thigh.rotation.x = sitting ? -1.57 : -swing * 0.55
        shin.rotation.x = sitting
          ? 1.54
          : Math.max(0, Math.cos(phase + i * Math.PI)) * stride * 0.65
        if (kit) {
          arms[i].shoulder.rotation.set(0, 0, (i ? 1 : -1) * 0.116)
          arms[i].elbow.rotation.set(0, 0, 0)
        }
        arms[i].shoulder.rotation.x = sitting
          ? -0.58
          : swing * 0.45 + 0.052 - bend * 1.55
        arms[i].elbow.rotation.z = (i ? 1 : -1) * (-0.11 + 0.045 * stride)
        arms[i].elbow.rotation.x = sitting ? -0.81 : -0.18 - 0.35 * stride
      })
      if (kit) {
        if (
          !lastLook ||
          Object.keys(avatar).some(
            (k) => avatar[k as keyof Look] !== lastLook![k as keyof Look],
          )
        ) {
          style!(avatar)
          skull.userData.refreshFace(avatar, ready)
          lastLook = { ...avatar }
        }
        kit(raise, stride, phase, sitting)
      }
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
    npc.root.userData.privatePortrait = true
    scene.add(npc.root)
    npc.root.position.set(p.x, height(p.d) + 0.04, -p.d)
    return npc
  })
  // Reuse a small cast between stops. Build the extra articulated figures only within sight.
  const extras: ReturnType<typeof person>[] = []
  function extra(i: number) {
    if (!extras[i]) {
      const actor = person([1, 4, 2, 3, 5, 3, 4][i], sheet)
      const basket = mesh(
        actor.root,
        new T.CylinderGeometry(0.247, 0.17, 0.49, 12),
        0xb37f41,
        0,
        1,
        -0.244,
      )
      basket.name = 'basket'
      const bag = mesh(
        actor.root,
        new T.BoxGeometry(0.22, 0.295, 0.22),
        0xcb9347,
        0.336,
        0.604,
        0.04,
      )
      bag.name = 'bag'
      actor.root.userData.privatePortrait = true
      scene.add(actor.root)
      extras[i] = actor
    }
    return extras[i]
  }
  heroes.forEach((h) => {
    h.root.userData.privatePortrait = true
    scene.add(h.root)
  })
  let phase = 0,
    dir = 0,
    amount = 0,
    x = 0,
    d = 0,
    visible = false
  return (t: Trip, dt: number, seconds: number, raise = 0) => {
    extras.forEach((p) => (p.root.visible = false))
    const focus = t.mode === 'drive' ? t.d : t.pd
    villagers(t, focus).forEach(({ x, d, phase, role, facing }, i) => {
      if (Math.abs(focus - d) > 39) return
      const p = extra(i),
        pick = role === 'pick'
      p.root.visible = true
      p.root.position.set(x, floorAt(x, d), -d)
      p.root.getObjectByName('basket')!.visible = pick
      p.root.getObjectByName('bag')!.visible = role === 'shop'
      p.root.rotation.y = facing
      p.pose(
        phase * 22,
        role === 'rest' ? 0 : Math.abs(Math.cos(phase)) * 0.6,
        false,
        0.25 * Math.sin(phase),
        pick ? 0.36 + 0.24 * Math.sin(phase * 11) : 0,
      )
    })
    if (t.job === 2 && !t.stage && Math.abs(focus - routeMark(1120)) < 36) {
      const guest = extra(6)
      guest.root.visible = true
      guest.root.getObjectByName('basket')!.visible = false
      guest.root.getObjectByName('bag')!.visible = true
      guest.root.position.set(road(routeMark(1120)) + 5.7, height(routeMark(1120)), -routeMark(1117))
      guest.root.rotation.y = -Math.PI / 2
      guest.pose(0, 0, false, 0.23 * Math.sin(seconds))
    }
    if (channel(focus)) {
      for (let i = 0; i < 2; i++) {
        const b = craftPose(t, riverOrigin(focus), i, seconds)
        if (Math.abs(b.d - focus) > 62) continue
        const p = extra(5 + i)
        p.root.visible = true
        p.root.getObjectByName('basket')!.visible = p.root.getObjectByName(
          'bag',
        )!.visible = false
        p.root.position.set(
          b.x + 2.24 * Math.sin(b.angle),
          b.y + 0.07,
          -b.d + 2.24 * Math.cos(b.angle),
        )
        p.root.rotation.y = b.angle + Math.PI
        p.pose(
          0,
          0,
          true,
          0.26 * Math.sin(seconds),
          0.06 * Math.cos(seconds * 2),
        )
      }
    }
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
      h.root.visible =
        onFoot && i === Number(blazer(t.flags.includes('blazer')))
      if (!h.root.visible) return
      if (t.mode === 'boat') {
        const boat = craftPose(t, riverOrigin(d), 2, seconds)
        h.root.position.set(x, boat.y + 0.014, -d)
        h.root.rotation.y = boat.angle
        h.pose(0, 0, true, 0, 0, raise)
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
      h.pose(phase, amount * (1 - raise), sit, 0, 0, raise)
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
    return heroes[Number(blazer(t.flags.includes('blazer')))].root
  }
}

// A reusable portrait stage keeps the same rig and materials as the world.
let studio: ReturnType<typeof makeStudio> | undefined
function makeStudio() {
  const renderer = new T.WebGLRenderer({
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  })
  renderer.setSize(420, 360, false)
  const scene = new T.Scene(),
    eye = new T.PerspectiveCamera(32, 420 / 360, 0.01, 10)
  const sun = new T.DirectionalLight(0xffead2, 2.1)
  sun.position.set(-2, 3, 4)
  const rim = new T.DirectionalLight(0xffcd91, 1.6)
  rim.position.set(2, 2, -3)
  scene.add(sun, rim, new T.HemisphereLight(0xfffafa, 0xb5d5ef, 1.75))
  let current: Look = { ...photographer },
    angle = 0,
    full = false
  function paint() {
    if (!renderer.domElement.isConnected) return
    renderer.render(scene, eye)
  }
  const sheet = new T.TextureLoader().load('./people.webp', () => {
    current.points = [...current.points]
    draw(current, angle, full)
  })
  sheet.colorSpace = T.SRGBColorSpace
  const actors = [
    person(6, sheet, current, paint),
    person(7, sheet, current, paint),
  ]
  actors.forEach((a) => scene.add(a.root))
  function draw(p: Look, a: number, wide: boolean) {
    Object.assign(current, p)
    angle = a
    full = wide
    const active = Number(p.outfit === 'Blazer')
    actors.forEach((m, i) => (m.root.visible = i === active))
    const model = actors[active]
    model.root.rotation.y = angle
    model.pose(0, 0, false, 0)
    eye.position.set(0, full ? 1.1 : 1.56, full ? 3.35 : 1.04)
    eye.lookAt(0, full ? 0.9 : 1.533, 0)
    paint()
  }
  return { canvas: renderer.domElement, draw }
}
export function preview() {
  try {
    return (studio ??= makeStudio())
  } catch {
    return undefined
  }
}
