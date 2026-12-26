import * as T from 'three'
import {
  anchors,
  obstacleHeight,
  climbAt,
  clamp,
  contact,
  depthAt,
  ford,
  grooveMap,
  trackBed,
  base,
  terrain,
  onTrail,
  relief,
  road,
  rutKey,
  shortcuts,
  spurs,
  surface,
  trailX,
  type Trip,
} from './trip'
import { roadShade, foliage, type surfaces } from './valley'

export function buildTrails(scene: T.Scene, maps: ReturnType<typeof surfaces>) {
  const rain = { value: 0 },
    clock = { value: 0 }
  const soil = maps.earth
  soil.bumpMap = soil.map
  soil.bumpScale = 0.029
  soil.envMap = maps.env
  soil.onBeforeCompile = (s) => {
    roadShade(s)
    Object.assign(s.uniforms, {
      gravel: { value: maps.verge.map },
      stones: { value: maps.stone.map },
      meadow: { value: maps.grass.map },
      rain,
    })
    s.vertexShader =
      'attribute float groove, ledge; varying float cut,stoneRise;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\ncut=groove;stoneRise=ledge;',
      )
    s.fragmentShader =
      'uniform sampler2D stones,meadow,gravel;uniform float rain; varying float cut,stoneRise;\n' +
      s.fragmentShader
        .replace(
          '#include <map_fragment>',
          `
 vec2 p=vMapUv*3.4;
 vec3 grit=texture2D(stones,vMapUv*2.6).rgb;
 float patchiness=texture2D(map,vMapUv*.31).r;
 float track=exp(-pow(abs(abs(p.x)-.84-.06*sin(p.y*.94))/(.12+.11*grit.r),2.));
 float edge=smoothstep(1.93,2.8,abs(p.x)+patchiness*.39+grit.g*.3);
 float water=rain*clamp(track*.92+cut*1.72-.35-patchiness*.81+.33*sin(p.y*2.3+p.x)+grit.r*.43,0.,1.)*(1.-edge);
 vec3 dirt=mix(texture2D(map,vMapUv).rgb,grit,smoothstep(.24,.87,patchiness+grit.g*.5)*.77);
 float exposed=smoothstep(.025,.145,stoneRise+.058*(grit.r-.44));
 float hollow=smoothstep(.045,.31,-stoneRise);
 vec3 strata=texture2D(stones,vMapUv*1.35+vec2(.11,.27)).rgb;
 dirt=mix(dirt*vec3(1.35,1.23,1.04),strata*vec3(1.52,1.53,1.5),exposed);
 float speck=texture2D(stones,vMapUv*5.3).g;
 vec3 gravelMix=texture2D(gravel,vMapUv*.76).rgb;
 float breaks=smoothstep(.07,.3,patchiness+.35*grit.g-.08*track);
 float tread=track*smoothstep(.12,.68,sin(p.y*29.+abs(abs(p.x)-.84)*18.));
 dirt=mix(dirt,gravelMix*vec3(1.36,1.39,1.28),(.22+.46*breaks)*(1.-exposed));
 dirt*=(.69+speck*1.46)*mix(1.84,1.45,exposed)*(1.-.22*track-.25*tread);
 dirt+=vec3(.21,.18,.14)*smoothstep(.24,.46,grit.g)*breaks;
 water=max(water*(1.-exposed),rain*hollow);
 diffuseColor.rgb*=1.-hollow*.48;
 diffuseColor.rgb*=mix(dirt,texture2D(meadow,vMapUv*1.6).rgb*vec3(.66,1.31,.48),edge)*(1.-rain*.28-water*.28-cut*.31);
 `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
 roughnessFactor=mix(clamp(.79+.31*speck-.27*rain-exposed*.22,.22,.99),.12,smoothstep(.13,.9,water));`,
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
 normal=normalize(mix(normal,mat3(viewMatrix)*vec3(0.,1.,0.),smoothstep(.5,.98,water))); `,
        )
  }
  const water = new T.MeshStandardMaterial({
    color: 0x598c85,
    envMap: maps.env,
    envMapIntensity: 0.78,
    transparent: true,
    opacity: 0.62,
    roughness: 0.17,
    metalness: 0.21,
    bumpMap: maps.stone.map,
    bumpScale: 0.002,
    depthWrite: false,
  })
  water.onBeforeCompile = (s) => {
    s.uniforms.flow = clock
    s.fragmentShader =
      'uniform float flow;\n' +
      s.fragmentShader.replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
 float crest=sin(32.*vBumpMapUv.x+flow*3.+sin(vBumpMapUv.y*16.))+sin(40.*vBumpMapUv.y+flow*2.);
 normal=normalize(normal+.041*vec3(crest,0.,sin(crest+flow)));
 diffuseColor.rgb+=.18*smoothstep(1.79,2.,crest);`,
      )
  }
  const groups: { g: T.Group; mid: number; span: number }[] = []
  const geom = new T.IcosahedronGeometry(1, 1),
    v = geom.attributes.position
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i),
      y = v.getY(i),
      z = v.getZ(i),
      k = 1 + 0.148 * Math.sin(5 * x + z) * Math.cos(7 * y - x)
    v.setXYZ(i, x * k, y * k, z * k)
  }
  geom.computeVertexNormals()
  const dummy = new T.Object3D()
  let seed = 709
  const random = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  // Index rows instead of allocating an object per vertex along eight kilometres.
  type Row = {
    pos: T.BufferAttribute
    cut: T.BufferAttribute
    first: number
    half: number
    original: Float32Array
  }
  const rows = new Map<number, Row[]>()
  const crossings: { mesh: T.Mesh; d: number; row: number }[] = []
  for (const [a, b, west] of [
    ...shortcuts,
    ...spurs.map((p) => [p.start, p.end, 0]),
  ]) {
    const pathX = west ? base : trailX
    const width = west ? 4 : 3.25
    for (let start = a; start < b; start += 80) {
      const end = Math.min(start + 80, b),
        mid = (start + end) / 2
      const g = new T.Group()
      scene.add(g)
      groups.push({ g, mid, span: (end - start) / 2 })
      const verge = foliage(maps.understory, false),
        trees = foliage(maps.canopy, true)
      for (let d = start; d < end; d += 0.59) {
        for (const side of [-1, 1]) {
          const x = pathX(d) + side * (width - 0.2 + random() * 0.98)
          if (Math.abs(x - road(d)) < 5.48) continue
          const scale = 0.45 + 0.92 * random()
          verge.add(
            random() > 0.43 ? 0 : 2,
            x,
            trackBed(x, d) - 0.21,
            d,
            scale * 1.59,
            scale,
            0.9 - random() * 1.8,
            0.73,
          )
          if (Math.abs(d - 4236) < 42 && side < 0) {
            for (let k = 0; k < 6; k++)
              verge.add(
                2,
                x - 2.55 * k,
                terrain(x - 2.55 * k, d) - 0.32,
                d,
                3.3,
                1.72,
                0.55,
                0.86,
              )
          }
          if (
            (west ? side < 0 : side < 0 || Math.sin(d / 57) < 0.73) &&
            random() < 0.19
          ) {
            const tx = x + side * (2.4 + random() * 4)
            if (Math.abs(tx - road(d)) > 8) {
              const h = 11 + random() * 11
              trees.add(
                random() < 0.6 ? 0 : 2,
                tx,
                terrain(tx, d) - 0.42,
                d,
                h * 0.79,
                h,
                -side * 0.56,
                0.74 + random() * 0.25,
              )
            }
          }
        }
      }
      for (const a of anchors)
        if (a.d >= start && a.d < end && a.x < road(a.d) === !!west)
          for (const angle of [0, 1.54])
            trees.add(
              0,
              a.x,
              trackBed(a.x, a.d) + 2.26,
              a.d,
              7.8,
              8.5,
              angle,
              0.93,
              true,
            )
      g.add(verge.mesh(), trees.mesh())
      const half = west ? 16 : 13,
        cols = half * 2 + 1
      const grid = new T.PlaneGeometry(
        half / 2,
        end - start,
        cols - 1,
        (end - start) * 2,
      )
      const pos = grid.getAttribute('position') as T.BufferAttribute,
        uv = grid.getAttribute('uv')
      const cut = new T.BufferAttribute(new Float32Array(pos.count), 1)
      const ledge = new T.BufferAttribute(new Float32Array(pos.count), 1)
      const rgb = new T.BufferAttribute(new Float32Array(pos.count * 3), 3)
      const tint = new T.Color()
      for (let i = 0; i < pos.count; i++) {
        const d = end - Math.floor(i / cols) * 0.5,
          u = ((i % cols) - half) * 0.25,
          x = pathX(d) + u,
          edge = Math.abs(x - road(d))
        const y = trackBed(x, d) + (edge < 5.35 ? -0.035 : 0.026) + relief(x, d)
        pos.setXYZ(i, x, y, -d)
        uv.setXY(i, u / 3.4, d / 3.4)
        const s = surface(x, d, false)
        tint.set(
          s === 'Stone' || s === 'Wet stone'
            ? 0xe0dfd4
            : s === 'Sand'
              ? 0xffebc7
              : s === 'Moss'
                ? 0xacaf87
                : s === 'Mud'
                  ? 0xb99678
                  : 0xd6c4ae,
        )
        const feature = west ? 0 : obstacleHeight(u, d)
        const climb = !west && climbAt(x, d)
        if (climb && climb.loose && Math.abs(d - climb.at) < 6)
          tint.set(0xb9a387)
        if (feature > 0.07) tint.lerp(new T.Color(0xe1dacf), 0.86)
        ledge.setX(i, feature)
        rgb.setXYZ(i, tint.r, tint.g, tint.b)
      }
      for (let first = 0; first < pos.count; first += cols) {
        const key = Math.floor(
          rutKey(pos.getX(first + half), -pos.getZ(first + half)) / 32,
        )
        if (!rows.has(key)) rows.set(key, [])
        rows.get(key)!.push({
          pos,
          cut,
          first,
          half,
          original: Float32Array.from({ length: cols }, (_, i) =>
            pos.getY(first + i),
          ),
        })
      }
      // Bake short-range cavity shadows along the lips of ruts and rocks.
      for (let i = cols + 1; i < pos.count - cols - 1; i++) {
        if (i % cols === 0 || i % cols === cols - 1) continue
        const cavity =
          pos.getY(i - 1) +
          pos.getY(i + 1) +
          0.5 * (pos.getY(i - cols) + pos.getY(i + cols)) -
          3 * pos.getY(i)
        const ao = 1 - clamp(cavity * 1.25, 0, 0.45)
        rgb.setXYZ(i, rgb.getX(i) * ao, rgb.getY(i) * ao, rgb.getZ(i) * ao)
      }
      grid.setAttribute('ledge', ledge)
      grid.setAttribute('color', rgb)
      grid.setAttribute('groove', cut)
      grid.computeVertexNormals()
      const path = new T.Mesh(grid, soil)
      path.castShadow = path.receiveShadow = true
      g.add(path)
      const count = (end - start) * (west ? 7 : 8)
      const stones = new T.InstancedMesh(geom, maps.stone, count)
      stones.count = 0
      for (let i = 0; i < count; i++) {
        const d = start + random() * (end - start),
          s = i % 2 ? 1 : -1
        const side = random() < 0.5,
          u =
            s * (side ? half * 0.25 - 0.44 + random() * 0.63 : random() * 1.84),
          x = pathX(d) + u
        if (Math.abs(x - road(d)) < 5.65) continue
        const r = 0.028 + random() ** 2 * (side ? 0.55 : 0.17)
        dummy.position.set(x, trackBed(x, d) + 0.012 + relief(x, d), -d)
        dummy.scale.set(r, r * (0.31 + random() * 0.32), r * 0.87)
        dummy.rotation.set(random() * 0.21, random() * 6, random() * 0.22)
        dummy.updateMatrix()
        stones.setMatrixAt(stones.count, dummy.matrix)
        stones.setColorAt(
          stones.count++,
          tint
            .set(
              Math.abs(d - 2436) < 44
                ? 0xfffff3
                : surface(x, d, true) === 'Moss'
                  ? 0x71944d
                  : 0xbca891,
            )
            .multiplyScalar(0.6 + random() * 0.56),
        )
      }
      stones.receiveShadow = true
      stones.castShadow = true
      g.add(stones)
    }
  }
  for (const p of spurs) {
    const row = p.kind === 'Silt' ? 14 : 7
    if (!p.depth && row === 7) continue
    const geo = new T.PlaneGeometry(5, row * 2, 20, row * 4)
    const mesh = new T.Mesh(geo, water)
    mesh.frustumCulled = false
    scene.add(mesh)
    crossings.push({ mesh, d: p.d, row })
  }
  const bark = new T.MeshStandardMaterial({ map: maps.planks, color: 0x69503b })

  const band = new T.MeshBasicMaterial({ color: 0xf6b441 })
  const trunk = new T.CylinderGeometry(0.138, 0.224, 4.9, 9),
    strap = new T.CylinderGeometry(0.223, 0.224, 0.147, 10)
  for (const { x, d } of anchors) {
    const g = new T.Group()
    scene.add(g)
    groups.push({ g, mid: d, span: 0 })
    g.position.set(x, trackBed(x, d), -d)
    const tree = new T.Mesh(trunk, bark)
    tree.position.y = 2.24
    tree.castShadow = true
    g.add(tree)
    for (const y of [0.73, 1.04]) {
      const m = new T.Mesh(strap, band)
      m.position.y = y
      g.add(m)
    }
  }
  // The cascade drains across the mossy ledge towards the lower bank.
  const fall = new T.Group()
  scene.add(fall)
  groups.push({ g: fall, mid: 1706, span: 6 })
  for (let j = -4; j <= 4; j++) {
    const z = 1706 + j * 0.41,
      x = trailX(z) - 3.46,
      y = trackBed(x, z)
    for (let k = 0; k < 3; k++) {
      const b = new T.Mesh(geom, maps.stone)
      b.scale.set(0.73, 0.53, 0.56)
      b.position.set(x - k * 0.51, y + 0.21 + k * 0.49, -z)
      fall.add(b)
    }
    if (j % 3 !== 0) {
      const vein = new T.Mesh(new T.PlaneGeometry(0.49, 2.64), water)
      vein.position.set(x + 0.11, y + 0.79, -z)
      vein.rotation.set(-0.82, Math.PI / 2, 0, 'YXZ')
      fall.add(vein)
    }
  }
  const cable = new T.Mesh(new T.CylinderGeometry(0.021, 0.021, 1, 8), band)
  scene.add(cable)
  const drops = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshBasicMaterial({ transparent: true, opacity: 0.78 }),
    132,
  )
  scene.add(drops)
  drops.frustumCulled = false
  const particles = Array.from({ length: 132 }, () => ({
    p: new T.Vector3(),
    v: new T.Vector3(),
    age: 0,
    size: 0,
    tint: new T.Color(),
  }))
  let cursor = 0,
    budget = 0,
    wetLast = -1
  let previous = new Map<number, number>(),
    lastKeys: number[] | undefined,
    tail = -1,
    lastLength = 0
  function deform(key: number, count: number) {
    for (const { pos, cut, first, half, original } of rows.get(
      Math.floor(key / 32),
    ) ?? []) {
      const col = (key % 32) - 16 + half
      if (col < 0 || col >= original.length) continue
      const index = first + col,
        y = original[col]
      pos.setY(index, y - 0.012 * count)
      cut.setX(index, count / 4)
      pos.needsUpdate = cut.needsUpdate = true
    }
  }
  return (t: Trip, focus: number, wet: boolean, time: number, dt: number) => {
    clock.value = time
    rain.value = +wet
    if (
      lastKeys !== t.ruts ||
      lastLength !== t.ruts.length ||
      tail !== (t.ruts.at(-1) ?? -1)
    ) {
      const next = grooveMap(t.ruts)
      for (const k of previous.keys()) if (!next.has(k)) deform(k, 0)
      for (const [k, n] of next) if (previous.get(k) !== n) deform(k, n)
      previous = new Map(next)
      lastLength = t.ruts.length
      lastKeys = t.ruts
      tail = t.ruts.at(-1) ?? -1
    }
    groups.forEach(
      ({ g, mid, span }) => (g.visible = Math.abs(mid - focus) < span + 115),
    )
    for (const { mesh, d, row } of crossings) {
      mesh.visible = Math.abs(focus - d) < 125 && ford(d, wet) > 0
      if (wetLast === +wet) continue
      const geo = mesh.geometry,
        pos = geo.getAttribute('position')
      for (let i = 0; i < pos.count; i++) {
        const z = d + row - Math.floor(i / 21) * 0.5,
          x = trailX(z) + ((i % 21) - 10) * 0.25
        const depth = depthAt(x, z, wet)
        pos.setXYZ(
          i,
          x,
          trackBed(x, z) + depth + (depth < 0.008 ? -0.12 : 0.033),
          -z,
        )
      }
      pos.needsUpdate = true
      geo.computeVertexNormals()
    }
    wetLast = +wet
    const anchor = anchors[t.winch]
    cable.visible = !!anchor
    if (anchor) {
      const a = new T.Vector3(t.x, contact(t.x, t.d, t.ruts) + 0.58, -t.d),
        b = new T.Vector3(
          anchor.x,
          trackBed(anchor.x, anchor.d) + 0.81,
          -anchor.d,
        )
      cable.position.lerpVectors(a, b, 0.5)
      cable.scale.y = a.distanceTo(b)
      cable.quaternion.setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        b.sub(a).normalize(),
      )
    }
    const speed = Math.abs(t.v),
      depth = depthAt(t.x, t.d, wet),
      mud = surface(t.x, t.d, wet) === 'Mud'
    const splashing =
      t.mode === 'drive' &&
      (depth > 0 || mud || (wet && onTrail(t.x, t.d))) &&
      (speed > 0.45 || t.slip > 0.2)
    if (splashing) {
      budget += dt * Math.min(180, 12 * speed + 80 * t.slip)
      while (budget >= 1) {
        budget--
        const q = particles[cursor++ % particles.length],
          side = cursor % 2 ? 1 : -1,
          a = t.a + side * 1.57
        const force = Math.min(1.7, 0.37 + speed * 0.09 + depth + t.slip)
        q.p.set(
          t.x + 0.88 * Math.sin(a),
          contact(t.x, t.d, t.ruts) + depth + 0.086,
          -t.d - 0.88 * Math.cos(a),
        )
        q.v.set(
          Math.sin(a) * (1 + random()) - Math.sin(t.a) * t.v * 0.42,
          force * (1 + random() * 2.2),
          -Math.cos(a) * (1 + random()) + Math.cos(t.a) * t.v * 0.42,
        )
        q.age = 0.54
        q.size = 0.013 + random() * 0.036
        q.tint.set(depth > 0.02 ? 0xc2e4e6 : mud ? 0x775336 : 0x94775c)
      }
    }
    drops.count = 0
    for (const q of particles) {
      if (q.age <= 0) continue
      q.age -= dt
      q.v.y -= 9.81 * dt
      q.p.addScaledVector(q.v, dt)
      if (q.age <= 0 || q.p.y < trackBed(q.p.x, -q.p.z)) {
        q.age = 0
        continue
      }
      dummy.position.copy(q.p)
      dummy.scale.setScalar(q.size * Math.min(1, q.age * 6))
      dummy.updateMatrix()
      drops.setMatrixAt(drops.count, dummy.matrix)
      drops.setColorAt(drops.count++, q.tint)
    }
    if (drops.count) {
      drops.instanceMatrix.needsUpdate = true
      drops.instanceColor!.needsUpdate = true
    }
  }
}
