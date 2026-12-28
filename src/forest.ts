import * as T from 'three'

// Unit-height meshes. Sample bark and leaf clusters separately from the
// existing atlas. The silhouette and depth now come from solid geometry.
const species = 7
function treeModel(kind: number, level: number) {
  const detail: number[] = []
  const pos: number[] = [],
    uv: number[] = [],
    colors: number[] = [],
    indices: number[] = []
  const V = T.Vector3,
    tau = 2 * Math.PI
  const palm = kind === 1,
    mango = kind === 2,
    raised = kind === 3,
    anchor = kind === 4
  function vertex(p: T.Vector3, u: number, v: number, light: number) {
    detail.push(0, 0, 0)
    pos.push(p.x, p.y, p.z)
    uv.push(u / 640, 1 - v / 427)
    colors.push(light, light, light * 0.96)
  }
  function paint(u: number, v: number, kind: number) {
    const end = detail.length
    detail[end - 3] = u
    detail[end - 2] = v
    detail[end - 1] = kind
  }
  function join(start: number, n: number, bottomTip = false, topTip = false) {
    for (let i = 0; i < n; i++) {
      const a = start + i,
        b = a + n + 1
      if (!bottomTip) indices.push(a, b, a + 1)
      if (!topTip) indices.push(b, b + 1, a + 1)
    }
  }
  function wood(path: T.Vector3[], radii: number[], n: number) {
    const along = path.at(-1)!.clone().sub(path[0]).normalize()
    const side = new V()
      .crossVectors(
        along,
        Math.abs(along.z) > 0.9 ? new V(1, 0, 0) : new V(0, 0, 1),
      )
      .normalize()
    const back = new V().crossVectors(side, along)
    for (let j = 0; j < path.length; j++) {
      const start = pos.length / 3
      for (let i = 0; i <= n; i++) {
        const a = (tau * i) / n,
          r = radii[j] * (1 + 0.12 * Math.cos(3 * a))
        const p = path[j]
          .clone()
          .addScaledVector(side, r * Math.cos(a))
          .addScaledVector(back, r * Math.sin(a))
        vertex(
          p,
          85 + 21 * (i % 2),
          398 - 76 * (j % 2),
          0.24 + (0.23 * j) / (path.length - 1),
        )
        if (level < 2) paint(0.006 + (0.48 * i) / n, j % 2 ? 0.02 : 0.98, 1)
      }
      if (j) join(start - n - 1, n)
    }
  }
  // Interlocking, irregular lobes with shaded undersides and leaf-cut rims.
  function crown(c: T.Vector3, r: number, h: number, phase: number, n: number) {
    const rings =
      level === 0
        ? [0, 0.82, 1, 0.72, 0]
        : level === 1
          ? [0, 0.89, 0.84, 0]
          : [0, 1, 0]
    for (let j = 0; j < rings.length; j++) {
      const start = pos.length / 3,
        f = j / (rings.length - 1)
      for (let i = 0; i <= n; i++) {
        const a = (tau * i) / n + phase,
          radius =
            r *
            rings[j] *
            (1 + 0.14 * Math.sin(3 * a + phase + j) + 0.08 * Math.cos(5 * a))
        const p = c
          .clone()
          .add(
            new V(
              radius * Math.cos(a),
              h * (2 * f - 1 + 0.16 * Math.sin(4 * a) * rings[j]),
              radius * Math.sin(a),
            ),
          )
        const u = 0.5 + 0.5 * rings[j] * Math.cos(a)
        const v = 0.5 + 0.5 * rings[j] * Math.sin(a)
        vertex(
          p,
          mango ? 447 + 127 * u : 15 + 94 * u,
          mango ? 265 - v * 87 : 99 - v * 58,
          (0.25 + 0.71 * f) * (0.95 + 0.1 * Math.cos(a + phase)),
        )
      }
      if (j) join(start - n - 1, n, j === 1, j === rings.length - 1)
    }
  }
  // Overlapping leaf sprays break up the outer contour of the solid crown.
  function sprays(c: T.Vector3, r: number, h: number, phase: number) {
    const n = level === 0 ? 7 : 3
    for (let i = 0; i < n; i++) {
      const a = i * 2.4 + phase,
        side = new V(Math.cos(a), 0, Math.sin(a))
      const across = new V(-side.z, 0, side.x)
      const start = pos.length / 3
      for (let row = 0; row < 2; row++) {
        for (const sign of [-1, 1]) {
          const p = c
            .clone()
            .addScaledVector(side, r * (row ? 0.58 : 1.13))
            .addScaledVector(across, r * sign * 0.67)
          p.y +=
            h * ((row ? 0.59 : -0.88) + 0.25 * Math.sin(a * 4) + 0.18 * sign)
          if (i % 3)
            vertex(p, row ? 515 : 411, sign < 0 ? 203 : 293, row ? 0.63 : 0.31)
          else vertex(p, sign < 0 ? 1 : 123, row ? 98 : 3, row ? 0.56 : 0.18)
          paint(sign < 0 ? 0.514 : 0.99, row ? 0.015 : 0.98, 2)
        }
      }
      join(start, 1)
    }
  }
  const trunk = level === 0 ? 7 : level === 1 ? 5 : 3
  if (kind === 6) {
    // Bamboo culms splay out from one root.
    for (let i = 0; i < (level === 2 ? 3 : 6); i++) {
      const a = i * 2.4,
        dir = new V(Math.cos(a), 0, Math.sin(a))
      const foot = dir.clone().multiplyScalar(0.055)
      const top = dir
        .clone()
        .multiplyScalar(0.26)
        .setY(0.8 + 0.17 * Math.sin(a))
      const begin = colors.length
      wood([foot, top], [0.02, 0.009], level === 0 ? 5 : 3)
      for (let j = begin; j < colors.length; j += 3) colors[j + 1] *= 2.25
      if (level === 2) crown(top, 0.18, 0.15, a, 4)
      else
        for (let k = 0; k < 3; k++)
          sprays(foot.clone().lerp(top, 1 - 0.16 * k), 0.17, 0.095, a + k)
    }
  } else if (palm || kind === 5) {
    const banana = kind === 5
    const tip = new V(banana ? 0 : 0.09, banana ? 0.59 : 0.81, 0)
    wood(
      level === 2
        ? [new V(), tip]
        : [new V(), new V(-0.04, 0.22, 0), new V(0.018, 0.51, 0), tip],
      level === 2 ? [0.033, 0.016] : [0.04, 0.023, 0.019, 0.016],
      trunk,
    )
    const count = [12, 8, 5][level],
      steps = [6, 3, 2][level]
    for (let i = 0; i < count; i++) {
      const a = i * 2.4,
        rise = 0.09 + 0.045 * (i % 4)
      for (let j = 0; j <= steps; j++) {
        const f = j / steps,
          offset = 0.49 * f,
          width =
            (banana ? 0.14 : 0.093) * Math.sin(Math.PI * f) ** 0.65 + 0.006
        const start = pos.length / 3
        for (const sign of [-1, 1]) {
          const p = tip
            .clone()
            .add(
              new V(
                Math.cos(a) * offset - sign * width * Math.sin(a),
                (banana ? rise + 0.15 : rise) * Math.sin(f * Math.PI) -
                  (0.24 - 0.064 * (i % 4)) * f * f,
                Math.sin(a) * offset + sign * width * Math.cos(a),
              ),
            )
          vertex(
            p,
            banana ? 478 + 79 * f : 338 + 81 * f,
            banana ? 234 + sign * 16 : 92 - 50 * f + sign * 13,
            0.46 + 0.44 * Math.sin(f * Math.PI),
          )
        }
        if (j) join(start - 2, 1)
      }
    }
  } else {
    const fork = new V(0.018, mango ? 0.23 : 0.31, 0)
    if (level === 2) {
      if (!raised) wood([new V(), new V(0, 0.58, 0)], [0.036, 0.016], 4)
      crown(new V(0, 0.67, 0), 0.45, 0.35, 0, 6)
    } else {
      if (raised)
        wood([new V(), fork, new V(0, 0.84, 0)], [0.018, 0.021, 0.009], 5)
      else
        wood(
          [
            new V(0, -0.035, 0),
            new V(anchor ? 0 : -0.012, 0.091, 0),
            fork,
            new V(-0.028, 0.53, 0.015),
            new V(0.02, 0.86, 0),
          ],
          [0.052, 0.029, 0.021, 0.015, 0.007],
          trunk,
        )
      const count = level === 0 ? 7 : 5
      for (let i = 0; i < count; i++) {
        const a = i * 2.4,
          f = i / count
        const dir = new V(Math.cos(a), 0, Math.sin(a))
        const c = dir
          .clone()
          .multiplyScalar((mango ? 0.248 : 0.29) * (1 - 0.55 * f * f))
        c.y =
          (mango ? 0.445 : 0.51) +
          (mango ? 0.435 : 0.36) * f +
          0.049 * Math.sin(i * 4)
        const base = fork.clone().lerp(new V(-0.028, 0.53, 0.015), f)
        const bend = base.clone().lerp(c, 0.64).addScaledVector(dir, 0.055)
        bend.y -= 0.052
        if (level === 0) wood([base, bend, c], [0.015, 0.009, 0.004], 5)
        else wood([base, c], [0.014, 0.005], 3)
        crown(
          c,
          0.224 - 0.047 * f,
          mango ? 0.177 : 0.142,
          a,
          level === 0 ? 6 : 4,
        )
        sprays(c, 0.225 - 0.047 * f, 0.15, a)
        if (level === 0 && i % 2 === 0) {
          const end = c.clone().add(new V(-dir.z * 0.135, 0.062, dir.x * 0.135))
          wood([bend, end], [0.01, 0.003], 4)
          crown(end, 0.12, 0.105, a + 1, 4)
          if (!raised && i < 7)
            wood(
              [
                new V(0, 0.085, 0),
                dir.clone().multiplyScalar(0.072).setY(0.01),
                dir.clone().multiplyScalar(0.103).setY(-0.064),
              ],
              [0.018, 0.015, 0.005],
              4,
            )
        }
      }
      crown(new V(0, 0.862, 0), 0.235, 0.15, 1, level === 0 ? 6 : 4)
    }
  }
  // Keep both winch bands on the actual trunk through culling and LOD.
  // Anchor dimensions are fixed at 7.8 x 12 metres.
  if (anchor) {
    for (const y of [0.73, 1.04]) {
      const start = pos.length / 3
      for (const dy of [-0.075, 0.075]) {
        for (let i = 0; i <= 10; i++) {
          const a = (tau * i) / 10
          vertex(
            new V(0.047 * Math.cos(a), (y + dy) / 12, 0.047 * Math.sin(a)),
            95,
            363,
            1,
          )
          colors.splice(-3, 3, 9, 4, 0.04)
        }
      }
      join(start, 10)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.setAttribute('detail', new T.Float32BufferAttribute(detail, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

export function createForest(
  scene: T.Scene,
  map: T.Texture,
  register?: (x: number, d: number, r: number) => void,
  atlas = map,
) {
  const weather = { value: new T.Vector3() }
  const light = { value: new T.Vector3() }
  const mat = new T.MeshBasicMaterial({
    map,
    vertexColors: true,
    alphaTest: 0.35,
    side: T.DoubleSide,
  })

  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      forestLight: light,
      weather,
      botany: { value: atlas },
    })
    const shared = `varying float visibility,glint; varying vec3 localDetail;varying float nearEye;
`
    shader.vertexShader =
      shared +
      `uniform vec3 forestLight,weather;
    attribute float fade;attribute vec3 detail;
    ` +
      shader.vertexShader
        .replace(
          '#include <color_vertex>',
          `#include <color_vertex>
      visibility=fade;
      localDetail=detail;
      vec3 root=instanceMatrix[3].xyz;
      nearEye=distance(cameraPosition.xz,root.xz);vec3 norm=mat3(instanceMatrix)*normal;
      float facing=dot(norm,forestLight)/max(.001,length(norm));
      glint=weather.y*weather.z*pow(max(0.,facing),8.);
      vColor.rgb *= (.76+.64*max(0.,facing))*(1.-weather.y*.19);
      if(detail.z==1.)vColor.rgb*=vec3(.94,1.+.4*(1.-smoothstep(.0,.19,position.y)),.91);
      if(detail.z>1.5)vColor.rgb*=1.55;`,
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
      float breeze=sin(weather.x*1.65+root.x*.31+root.z*.26+position.y*2.2);
      float flex=smoothstep(.25,1.,position.y)*(.006+.006*weather.y);
      if(detail.z>1.5)flex+=detail.y*.009;
      transformed.x+=flex*breeze;
      transformed.z+=flex*.53*sin(root.z+weather.x*1.24);`,
        )
    shader.fragmentShader =
      shared +
      'uniform sampler2D botany;\n' +
      shader.fragmentShader
        .replace(
          '#include <map_fragment>',
          `if(localDetail.z>.5)diffuseColor*=texture2D(botany,localDetail.xy);
        else diffuseColor*=texture2D(map,vMapUv);
        diffuseColor.rgb+=glint*vec3(.081,.088,.076);`,
        )
        .replace(
          '#include <alphatest_fragment>',
          `#include <alphatest_fragment>
      if(visibility<1.){
        float threshold=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(visibility>0. && nearEye<11.){
          if(threshold>=smoothstep(.16,.84,visibility))discard;
        }else if(visibility<0.?threshold<1.+visibility:threshold>=visibility)discard;
      }`,
        )
  }
  type Tree = {
    x: number
    y: number
    d: number
    w: number
    h: number
    kind: number
    matrix: T.Matrix4
    color: T.Color
  }
  const cells = new Map<number, Tree[]>()
  function add(
    kind: number,
    x: number,
    y: number,
    d: number,
    w: number,
    h: number,
    angle: number,
    tint: number,
  ) {
    const variant = Math.abs(Math.floor(x * 31 + d * 47)) % 15
    if (kind === 0 || kind === 2) {
      if (variant === 0) {
        kind = 6
        w *= 0.56
        h *= 0.8
      } else if (variant === 1) {
        kind = 5
        w = 4.8
        h = 5.4
      } else if (variant === 2) {
        kind = 1
        w = h * 0.42
      } else if (variant === 3) {
        w *= 1.11
        h *= 0.85
        tint *= 0.81
      }
    }
    if (kind === 3 && variant % 2 === 0) {
      w *= 0.89
      h *= 1.1
      tint *= 0.78
    }
    if (kind !== 3 && kind !== 4)
      register?.(
        x,
        d,
        Math.max(0.14, w * (kind === 6 ? 0.09 : kind === 1 ? 0.027 : 0.034)),
      )
    const key = Math.floor(d / 32)
    if (!cells.has(key)) cells.set(key, [])
    const matrix = new T.Matrix4()
      .makeRotationY(angle + x * 7.32 + d * 1.47)
      .scale(new T.Vector3(w, h, w * 0.91))
      .setPosition(x, y, -d)
    const color = new T.Color(
      tint,
      tint * (1 + 0.06 * Math.sin(x)),
      tint * 0.96,
    )
    cells.get(key)!.push({ x, y, d, w, h, kind, matrix, color })
  }
  // Fade shadow coverage over the same interval as the high-detail crown.
  const depth = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking })
  depth.onBeforeCompile = (shader) => {
    shader.vertexShader =
      'attribute float fade; varying float density;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\ndensity=fade;',
      )
    shader.fragmentShader =
      'varying float density;\n' +
      shader.fragmentShader.replace(
        '#include <alphatest_fragment>',
        `#include <alphatest_fragment>
    if(density<1. && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>=density) discard;`,
      )
  }
  const batches = Array.from({ length: 3 * species }, (_, i) => {
    const level = Math.floor(i / species),
      size = i % species >= 3 ? 512 : [512, 2048, 4096][level]
    const geo = treeModel(i % species, level)
    const fade = new T.InstancedBufferAttribute(
      new Float32Array(size),
      1,
    ).setUsage(T.DynamicDrawUsage)
    geo.setAttribute('fade', fade)
    const mesh = new T.InstancedMesh(geo, mat, size)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    mesh.count = 0
    mesh.frustumCulled = false
    mesh.castShadow = level === 0
    if (mesh.castShadow) mesh.customDepthMaterial = depth
    scene.add(mesh)
    return {
      mesh,
      fade,
      slots: new Array<Tree>(size),
      first: size,
      last: -1,
      fadeFirst: size,
      fadeLast: -1,
    }
  })
  function emit(tree: Tree, level: number, coverage: number) {
    const batch = batches[level * species + tree.kind]
    const { mesh, fade } = batch
    if (mesh.count >= fade.count || coverage === 0) return
    const i = mesh.count++
    if (batch.slots[i] !== tree) {
      batch.slots[i] = tree
      batch.first = Math.min(batch.first, i)
      batch.last = i
      mesh.setMatrixAt(i, tree.matrix)
      mesh.setColorAt(i, tree.color)
    }
    if (fade.getX(i) !== Math.fround(coverage)) {
      batch.fadeFirst = Math.min(batch.fadeFirst, i)
      batch.fadeLast = i
      fade.setX(i, coverage)
    }
  }
  const beam = new T.Vector3(),
    offset = new T.Vector3()
  const view = new T.Frustum(),
    bounds = new T.Sphere(),
    projection = new T.Matrix4()
  function update(
    camera: T.Camera,
    focus: number,
    range: number,
    target: T.Vector4,
    sun: T.DirectionalLight,
  ) {
    camera.updateMatrixWorld()
    view.setFromProjectionMatrix(
      projection.multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      ),
    )
    const eye = camera.position
    light.value.subVectors(sun.position, sun.target.position).normalize()
    beam.set(target.x, target.y, target.z).sub(eye)

    const low = range < 200,
      near = low ? 14 : range > 300 ? 27 : 18,
      mid = low ? 33 : 48
    for (const { mesh } of batches) mesh.count = 0
    for (
      let k = Math.floor((focus - range) / 32);
      k <= Math.floor((focus + range) / 32);
      k++
    ) {
      const cell = cells.get(k)
      if (!cell) continue
      for (const tree of cell) {
        const { x, y, d, w, h, kind } = tree
        const dist = (eye.x - x) ** 2 + (eye.z + d) ** 2
        if (dist > range * range) continue
        // Retain nearby offscreen shadow casters. Cull the rest per camera,
        // including the rear-view mirror and the photographer's lens.
        bounds.center.set(x, y + h * 0.5, -d)
        bounds.radius = 0.68 * Math.max(w, h)
        if ((low || dist > 10 * 10) && !view.intersectsSphere(bounds)) continue
        const meters = Math.sqrt(dist)
        const level = meters < near ? 0 : meters < mid ? 1 : 2
        let coverage = 1
        if (target.w && dist < 625) {
          // Test trunk and crown separately, fading the entire instance together.
          let gap = Infinity
          for (let sample = 0; sample <= 6; sample++) {
            offset.copy(eye).addScaledVector(beam, sample / 6)
            const radius = Math.hypot(offset.x - x, offset.z + d)
            const above = offset.y - y
            const under = kind === 1 ? 0.55 : kind === 2 ? 0.26 : 0.32
            const crownGap = Math.max(
              radius - w * 0.56,
              under * h - above,
              above - h * 1.05,
            )
            const trunkGap = Math.max(
              radius - w * 0.075,
              -above,
              above - h * 0.55,
            )
            gap = Math.min(gap, crownGap, trunkGap)
          }
          coverage = T.MathUtils.smoothstep(gap, 1.13, 1.87)
          if (!coverage) continue
        }
        const edge = meters < (near + mid) / 2 ? near : mid
        const band = edge === near ? 1.7 : 3
        if (Math.abs(meters - edge) < band && coverage === 1) {
          // Complementary masks avoid a double-dark silhouette in transition.
          const f = T.MathUtils.smoothstep(meters, edge - band, edge + band)
          const finer = edge === near ? 0 : 1
          emit(tree, finer, 1 - f)
          emit(tree, finer + 1, -f)
        } else emit(tree, level, coverage)
      }
    }
    for (const batch of batches) {
      const { mesh, fade, first, last, fadeFirst, fadeLast } = batch
      mesh.visible = mesh.count > 0
      if (last >= first) {
        for (const attr of [mesh.instanceMatrix, mesh.instanceColor!]) {
          attr.addUpdateRange(
            first * attr.itemSize,
            (last - first + 1) * attr.itemSize,
          )
          attr.needsUpdate = true
        }
        batch.first = fade.count
        batch.last = -1
      }
      if (fadeLast >= fadeFirst) {
        fade.addUpdateRange(fadeFirst, fadeLast - fadeFirst + 1)
        fade.needsUpdate = true
        batch.fadeFirst = fade.count
        batch.fadeLast = -1
      }
    }
  }
  return { add, update, mat, weather }
}
