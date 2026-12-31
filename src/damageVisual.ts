import * as T from 'three'
import type { Damage, Zone } from './traffic'

type Part = { mesh: T.Mesh; original: T.BufferGeometry; basis: T.Matrix4; inverse: T.Matrix4; changed?: T.BufferGeometry }
type Body = { parts: Part[]; bounds: T.Box3; marks: T.Group; signature: string }
const bodies = new WeakMap<T.Group, Body>()
const zones: Zone[] = ['front', 'rear', 'left', 'right']
const pale = new T.LineBasicMaterial({ color: 0xc7bdb3, transparent: true, opacity: 0.93 })
const dark = new T.LineBasicMaterial({ color: 0x211a17, transparent: true, opacity: 0.91 })
function state(body: T.Group) {
  let old = bodies.get(body)
  if (old) return old
  body.updateWorldMatrix(true, true)
  const inverse = body.matrixWorld.clone().invert()
  const parts: Part[] = [], bounds = new T.Box3()
  body.traverse(o => {
    if (!(o instanceof T.Mesh) || o.name === 'contactShadow' || !o.geometry.attributes.position ||
      o.geometry.attributes.position.count < 12 || Array.isArray(o.material) ||
      !(o.material instanceof T.MeshStandardMaterial) || o.material.transparent) return
    const basis = inverse.clone().multiply(o.matrixWorld)
    o.geometry.computeBoundingBox()
    bounds.union(o.geometry.boundingBox!.clone().applyMatrix4(basis))
    parts.push({ mesh: o, original: o.geometry, basis, inverse: basis.clone().invert() })
  })
  if (bounds.isEmpty()) return
  const marks = new T.Group()
  marks.name = 'impactMarks'
  body.add(marks)
  old = { parts, bounds, marks, signature: '' }
  bodies.set(body, old)
  return old
}

function surfaceMarks(body: T.Group, b: Body, side: Zone, severity: number) {
  const { min, max } = b.bounds, size = b.bounds.getSize(new T.Vector3())
  const front = side === 'front' || side === 'rear'
  const negative = side === 'front' || side === 'left'
  const center = b.bounds.getCenter(new T.Vector3())
  const normal = front ? new T.Vector3(0, 0, negative ? -1 : 1) : new T.Vector3(negative ? -1 : 1, 0, 0)
  const axis = front ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 0, 1)
  const spread = Math.min(0.75, (front ? size.x : size.z) * 0.34)
  const rc = new T.Raycaster()
  const dir = normal.clone().negate().transformDirection(body.matrixWorld)
  const origin = new T.Vector3(), inverse = body.matrixWorld.clone().invert()
  const objects = b.parts.map(p => p.mesh)
  const edge = front ? (negative ? min.z : max.z) : negative ? min.x : max.x
  function point(u: number, v: number) {
    origin.copy(center).addScaledVector(axis, u)
    origin.y = min.y + size.y * v
    if (front) origin.z = edge + normal.z * 0.7
    else origin.x = edge + normal.x * 0.7
    rc.set(origin.clone().applyMatrix4(body.matrixWorld), dir)
    rc.far = 1.8
    const hit = rc.intersectObjects(objects, false)[0]
    return hit?.point.clone().applyMatrix4(inverse).addScaledVector(normal, 0.012)
  }
  const segments = new Map<T.LineBasicMaterial,T.Vector3[]>()
  function line(coords: number[][], material: T.LineBasicMaterial) {
    const points = coords.map(([u,v]) => point(u,v))
    for (let i=1; i<points.length; i++) {
      if (!points[i-1] || !points[i]) continue
      if (!segments.has(material)) segments.set(material,[])
      segments.get(material)!.push(points[i-1]!,points[i]!)
    }
  }
  for (let j=0; j< (severity > .42 ? 5 : 3); j++) {
    const y = .39 + j*.028
    const coords = Array.from({ length: 8 }, (_,i) => [
      spread * (-0.8 + i*0.22 + Math.sin(j*1.9)*.17),
      y + Math.sin(i*1.8+j)*.008 + i * .007
    ])
    line(coords, j % 2 ? pale : dark)
  }
  // A small fracture pattern on the upper impacted panel, if a surface is present.
  if (severity > .58) {
    for (let p=0; p<5; p++) {
      const a=p * Math.PI*2/5+.2
      line([[0,.72],[Math.cos(a)*.13,.72+Math.sin(a)*.055],
        [Math.cos(a)*.28,.72+Math.sin(a)*.12]], pale)
    }
  }
  for (const [material,points] of segments)
    b.marks.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(points),material))
}

/** Localised visual deformation; originals/other cars are never modified. */
export function applyDamage(body: T.Group, damage: Damage) {
  const levels = zones.map(k => Math.round(damage[k] * 12) / 12)
  const signature = levels.join(',')
  if (!levels.some(Boolean) && !bodies.has(body)) return
  const b = state(body)
  if (!b || b.signature === signature) return
  b.signature = signature
  const { min, max } = b.bounds
  const size = b.bounds.getSize(new T.Vector3())
  const center = b.bounds.getCenter(new T.Vector3())
  const p = new T.Vector3()
  for (const part of b.parts) {
    part.mesh.geometry = part.original
    part.changed?.dispose()
    part.changed = undefined
    if (!levels.some(q=>q > .16)) continue
    const src = part.original.attributes.position
    let geo: T.BufferGeometry | undefined
    for (let i=0; i<src.count; i++) {
      p.fromBufferAttribute(src, i).applyMatrix4(part.basis)
      const vertical = (p.y - min.y) / Math.max(.01,size.y)
      const band = Math.exp(-Math.pow((vertical-.37)/.33,2))
      const edge = (v:number, reach:number) => Math.max(0,1-v/reach)**2
      const front = levels[0] * edge(p.z-min.z,size.z*.34)
      const rear = levels[1] * edge(max.z-p.z,size.z*.34)
      const across = Math.exp(-Math.pow((p.x-center.x)/(size.x*.57),2))
      const dz = (front-rear) * band * across * Math.min(.76,size.z*.15)
      const dx = (levels[2] * edge(p.x-min.x,size.x*.36) - levels[3] * edge(max.x-p.x,size.x*.36)) *
        band * Math.exp(-Math.pow((p.z-center.z)/(size.z*.45),2)) * Math.min(.42,size.x*.22)
      if (Math.abs(dx)+Math.abs(dz)<.001) continue
      if (!geo) geo = part.original.clone()
      p.x += dx; p.z += dz
      // A severe front/rear hit also buckles the low bonnet or bumper contour.
      // Do not distort the roof; this is a localised dent rather than a soft-body solver.
      if (vertical < .7 && Math.max(front,rear)>.24) {
        p.y += Math.max(front,rear) * across * band *
          Math.sin((p.x-center.x)*5.2 + p.z*2.4) * .16
      }
      p.applyMatrix4(part.inverse)
      geo.attributes.position.setXYZ(i,p.x,p.y,p.z)
    }
    if (geo) {
      geo.attributes.position.needsUpdate = true
      geo.computeVertexNormals(); geo.computeBoundingBox(); geo.computeBoundingSphere()
      part.mesh.geometry = part.changed = geo
    }
  }
  for (const o of [...b.marks.children]) {
    if (o instanceof T.Line) o.geometry.dispose()
    b.marks.remove(o)
  }
  body.updateWorldMatrix(true,true)
  zones.forEach((k,i)=> { if (levels[i]>0) surfaceMarks(body,b,k,levels[i]) })
}
