import * as T from 'three'
import { Reflector } from 'three/addons/objects/Reflector.js'
import {
  daylight,
  craftPose,
  type Trip,
  channel,
  watersides,
  excursions,
  road,
  terrain,
} from './trip'

// Periodic wave slopes. Two scrolling scales break up the reflected skyline.
function slopes() {
  const size = 256,
    pixels = new Uint8Array(size * size * 4)
  for (let i = 0; i < size * size; i++) {
    const x = ((i % size) * Math.PI * 2) / size,
      y = (Math.floor(i / size) * Math.PI * 2) / size
    let u = 0,
      v = 0
    for (let k = 1; k <= 19; k++) {
      const a = Math.round(6 * Math.cos(k * 7.7)),
        b = Math.round(10 * Math.sin(k * 5.19))
      const s = Math.sin(x * a + y * b + k * 7.53 + Math.sin(x * 2 + y * 3 + k))
      u += a * s
      v += b * s
    }
    pixels[4 * i] = 128 + Math.min(125, Math.max(-125, u * 5))
    pixels[4 * i + 1] = 128 + Math.min(125, Math.max(-125, v * 4))
    pixels[4 * i + 3] = 255
  }
  const tex = new T.DataTexture(pixels, size, size)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.generateMipmaps = true
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.magFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}
const vertexShader = `
uniform mat4 textureMatrix;
varying vec4 reflection;
varying vec3 world;
varying vec2 edge;
void main(){
 world=(modelMatrix*vec4(position,1.)).xyz;
 reflection=textureMatrix*vec4(position,1.);
 edge=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`
const fragmentShader = `
uniform sampler2D tDiffuse,ripples;
uniform float seconds,light,propulsion;
uniform vec3 deep,haze,glint;
uniform vec4 craft[3];
varying vec4 reflection;
varying vec3 world;
varying vec2 edge;
void main(){
 vec2 p=world.xz;
 vec2 a=texture2D(ripples,p*vec2(.13,.19)+seconds*vec2(.009,.037)).rg-.5;
 vec2 b=texture2D(ripples,p.yx*vec2(.38,.24)+seconds*vec2(.052,-.022)).gr-.5;
 vec2 c=texture2D(ripples,p*.83+seconds*vec2(.02,.12)).rg-.5;
 vec2 slope=a*.13+b*.078+c*.042;
 vec3 view=normalize(cameraPosition-world);
 float depth=min(edge.x,edge.y);
 float shallow=1.-smoothstep(.0,5.,depth+a.x*.6);
 float wake=0.,shade=0.;
 for(int i=0;i<3;i++){
 vec2 delta=p-craft[i].xy;
 vec2 axis=craft[i].zw;
 float aft=-dot(delta,axis);
 float side=abs(dot(delta,vec2(axis.y,-axis.x)));
 shade+=1.-smoothstep(.45,1.35,length(vec2(side,aft*.26)));
 float trail=abs(side-.92-.24*aft+b.x*.4);
 wake+=(i==2?propulsion:1.)*exp(-trail*6.)*smoothstep(-2.,1.,aft)*(1.-smoothstep(1.,10.,aft));
 }
 slope+=wake*.14*c;
 vec3 N=normalize(vec3(slope.x,1.,slope.y));
 float fresnel=pow(1.-clamp(dot(view,N),0.,1.),4.);
 vec2 st=reflection.xy/reflection.w+slope*vec2(.095,.29);
 vec3 mirror=texture2D(tDiffuse,clamp(st,.001,.999)).rgb;
 vec3 bed=mix(deep,vec3(.17,.255,.166)*light,shallow);
 vec3 col=mix(bed,mirror, .27+.64*fresnel);
 float sparkle=pow(max(0.,dot(reflect(-view,N),normalize(vec3(-.95,.18,-.28)))),430.);
 col+=glint*sparkle*1.9;
 col*=1.-.68*min(1.,shade);
 col+=light*vec3(.56,.74,.72)*(.37*wake+(.16+a.x*.22)*(1.-smoothstep(0.,.45,depth+.2*b.y)));
 col=mix(col,haze,1.-exp(-.000042*dot(cameraPosition-world,cameraPosition-world)));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`
export function rivers(scene: T.Scene, gravel: T.Material, low: boolean) {
  const waves = slopes()
  const waters = watersides.map((origin) => {
    const points: number[] = [],
      edges: number[] = [],
      indices: number[] = []
    const beach: number[] = [],
      uv: number[] = [],
      colors: number[] = [],
      tri: number[] = []
    for (let row = 0; row <= 224; row++) {
      const d = origin + row - 112
      const { near, far } = channel(d)!
      for (let side = 0; side <= 1; side++) {
        const x = side ? near + 1 : far - 1
        points.push(x, d - origin, 0)
        edges.push(near - x, x - far)
      }
      const i = row * 2
      if (row) indices.push(i - 2, i - 1, i, i, i - 1, i + 1)
      for (let j = 0; j <= 20; j++) {
        const x = near - 2 + (Math.min(12, road(d) - 10.98 - near + 2) * j) / 20
        beach.push(
          x,
          terrain(x, d) - 0.109 + 0.11 * Math.max(0, (j - 18) / 2),
          -d,
        )
        uv.push(x / 3.7, d / 3.7)
        const tint = 0.44 + 0.48 * Math.min(1, Math.max(0, (x - near) / 3))
        colors.push(tint, tint * 0.95, tint * 0.83)
        const k = row * 21 + j
        if (row && j) tri.push(k - 22, k - 21, k, k, k - 1, k - 22)
      }
    }
    const sand = new T.BufferGeometry()
    sand.setAttribute('position', new T.Float32BufferAttribute(beach, 3))
    sand.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
    sand.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    sand.setIndex(tri)
    sand.computeVertexNormals()
    const bank = new T.Mesh(sand, gravel)
    bank.receiveShadow = true
    scene.add(bank)
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(edges, 2))
    geo.setIndex(indices)
    const water = new Reflector(geo, {
      textureWidth: low ? 256 : 640,
      textureHeight: low ? 144 : 360,
      multisample: 0,
      shader: {
        vertexShader,
        fragmentShader,
        uniforms: {
          color: { value: new T.Color() },
          textureMatrix: { value: null },
          tDiffuse: { value: null },
          seconds: { value: 0 },
          light: { value: 1 },
          propulsion: { value: 0 },
          ripples: { value: null },
          deep: { value: new T.Color() },
          haze: { value: new T.Color() },
          glint: { value: new T.Color() },
          craft: { value: [new T.Vector4(), new T.Vector4(), new T.Vector4()] },
        },
      },
    })
    // RGBA8 is color-renderable even on phones without float framebuffer support.
    water.getRenderTarget().texture.type = T.UnsignedByteType
    const u = (water.material as T.ShaderMaterial).uniforms
    u.ripples.value = waves
    water.rotation.x = -Math.PI / 2
    water.position.set(0, channel(origin)!.level, -origin)
    // Long, thin rivers have a very loose bounding sphere. Avoid a full
    // reflected scene pass if no section of the surface reaches the screen.
    const sections: T.Box3[] = []
    for (let row = 0; row < 224; row += 16) {
      const box = new T.Box3()
      for (let i = row * 2; i < (row + 17) * 2; i++)
        box.expandByPoint(
          new T.Vector3().fromBufferAttribute(geo.attributes.position, i),
        )
      sections.push(box.expandByScalar(0.01))
    }
    const drawReflection = water.onBeforeRender,
      view = new T.Frustum(),
      vp = new T.Matrix4()
    water.onBeforeRender = function (...args) {
      const eye = args[2]
      view.setFromProjectionMatrix(
        vp
          .multiplyMatrices(eye.projectionMatrix, eye.matrixWorldInverse)
          .multiply(water.matrixWorld),
      )
      if (sections.some((box) => view.intersectsBox(box)))
        drawReflection.apply(water, args)
    }
    scene.add(water)
    return { origin, water, bank, u }
  })
  return (
    focus: number,
    time: number,
    seconds: number,
    fog: T.Color,
    t: Trip,
  ) => {
    for (const { origin, water, u, bank } of waters) {
      water.visible = bank.visible = Math.abs(focus - origin) < 220
      if (!water.visible) continue
      const light = daylight(time),
        night = light < 0.22,
        dusk = light < 0.85
      u.seconds.value = seconds
      u.propulsion.value =
        t.mode === 'boat' ? Math.min(1, Math.abs(t.boatSpeed) / 3) : 0
      u.light.value = 0.065 + light * 0.935
      u.haze.value.copy(fog)
      u.deep.value
        .set(
          excursions.find((e) => e.d === origin)?.water ??
            (origin === 0 ? 0x235955 : 0x146969),
        )
        .multiplyScalar(u.light.value)
      u.glint.value.set(night ? 0x6280a3 : dusk ? 0xffac5c : 0xffedc6)
      for (let i = 0; i < 3; i++) {
        const { x, d, angle } = craftPose(t, origin, i, seconds)
        const direction = i === 2 && t.boatSpeed < 0 ? -1 : 1
        u.craft.value[i].set(
          x,
          -d,
          direction * Math.sin(angle),
          direction * Math.cos(angle),
        )
      }
    }
  }
}
