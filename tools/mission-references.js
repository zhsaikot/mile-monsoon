// Development-only sprite atlas: render the very same models that the
// assignment validator references. Run against Vite, never in the gameplay loop.
import * as THREE from 'three'
import { chapters } from '../src/assignments'
import { fieldStudies } from '../src/field'
import { scenery } from '../src/sylhet'

const world = new THREE.Scene()
fieldStudies(world)
scenery(world, null)
world.updateMatrixWorld(true)

const W = 160, H = 112
const atlas = document.querySelector('#atlas')
atlas.width = 3 * W
atlas.height = chapters.length * H
const ctx = atlas.getContext('2d')
const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, preserveDrawingBuffer:true})
renderer.setPixelRatio(1)
renderer.setSize(W,H,false)
renderer.setClearColor(0x000000,0)
const studio = new THREE.Scene()
studio.add(new THREE.HemisphereLight(0xfff4d4, 0x8e9b87, 2.3))
const key = new THREE.DirectionalLight(0xfff3dd, 2.5)
key.position.set(-4,6,5)
studio.add(key)
const fill = new THREE.DirectionalLight(0xa8cef2,0.9)
fill.position.set(4,3,-4)
studio.add(fill)
const camera = new THREE.OrthographicCamera(-1,1,1,-1,0.01,500)
const subjects = []
for (let z = 0; z < chapters.length; z++) {
  for (let i = 0; i < 3; i++) {
    const s = chapters[z][i]
    const mesh = world.getObjectByName('study-' + s.key)
    if (!mesh) throw new Error('Missing subject model: ' + s.key + ' ' + s.kind)
    const root = mesh.clone(true)
    root.position.set(0,0,0)
    root.rotation.set(0,0,0)
    root.visible = true
    studio.add(root)
    studio.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(root)
    // For the little perched birds, frame the bird instead of the tall post.
    if (['myna','king','drongo'].includes(s.kind)) box.min.y = box.max.y - (box.max.y - box.min.y) * .43
    if (['kettle','glass'].includes(s.kind)) box.min.y = box.max.y - (box.max.y - box.min.y) * .65
    // Crop to the actual subject bounds using a camera-facing projected box.
    const center = box.getCenter(new THREE.Vector3())
    const max = box.getSize(new THREE.Vector3()).length()
    let direction = new THREE.Vector3(1.8,1.5,4)
    if (['arch','boat','market'].includes(s.kind)) direction.set(4,1.8,1.5)
    if (s.kind==='bridge') direction.set(1,2,6)
    if (['tea','rows','fern','orchid','lilies','stones','white','shallows','slab'].includes(s.kind)) direction.set(2.4,3.6,4)
    if (['myna','king','drongo','egret'].includes(s.kind)) direction.set(1.3,.55,5)
    camera.position.copy(center).addScaledVector(direction.normalize(), max*2+4)
    camera.lookAt(center); camera.updateMatrixWorld()
    const bounds = new THREE.Box3()
    for (const a of [box.min.x, box.max.x]) for (const b of [box.min.y, box.max.y]) for (const c of [box.min.z, box.max.z])
      bounds.expandByPoint(new THREE.Vector3(a,b,c).applyMatrix4(camera.matrixWorldInverse))
    const dim = bounds.getSize(new THREE.Vector3()), mid = bounds.getCenter(new THREE.Vector3())
    const scale = Math.max(dim.x / (W/H),dim.y) * .58
    camera.left = mid.x - scale*W/H
    camera.right = mid.x + scale*W/H
    camera.bottom = mid.y - scale
    camera.top = mid.y + scale
    camera.far = max*4+100; camera.updateProjectionMatrix()
    renderer.render(studio,camera)
    const x = i*W, y = z*H
    const g = ctx.createLinearGradient(x,y,x+W,y+H)
    g.addColorStop(0,'#294938'); g.addColorStop(1,'#132821')
    ctx.fillStyle=g;ctx.fillRect(x,y,W,H)
    ctx.drawImage(renderer.domElement,x,y,W,H)
    studio.remove(root)
    subjects.push({key:s.key,title:s.title,kind:s.kind})
  }
}
window.missionAtlas = atlas.toDataURL('image/webp', .90)
window.missionSubjects = subjects
renderer.dispose()
