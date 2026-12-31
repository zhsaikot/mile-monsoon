import assert from 'node:assert/strict'
import { fresh, road, step, restore, routeEnd } from './src/trip.ts'
import { TrafficSimulation, contact, swept, trafficHulls, vehicleHulls } from './src/traffic.ts'
import { boundary } from './src/assignments.ts'
const h=vehicleHulls[0], k=trafficHulls[0]
assert.equal(contact({x:0,d:0,a:0},h,{x:4.3,d:0,a:Math.PI},k),undefined)
assert.ok(contact({x:0,d:0,a:0},h,{x:0,d:4.5,a:Math.PI},k))
assert.ok(swept({x:0,d:0,a:0},{x:0,d:12,a:0},h,{x:0,d:6,a:Math.PI},{x:0,d:4,a:Math.PI},k))
assert.ok(!swept({x:-2.15,d:-10,a:0},{x:-2.15,d:10,a:0},h,{x:2.15,d:10,a:Math.PI},{x:2.15,d:-10,a:Math.PI},k))
assert.ok(swept({x:-4,d:0,a:Math.PI/2},{x:4,d:0,a:Math.PI/2},h,{x:0,d:0,a:0},{x:0,d:0,a:0},trafficHulls[8]))
const align=(d:number)=>Math.atan(road(d+.5)-road(d-.5))
function scenario(free:boolean,speed:number,gap:number,offset:number,dir=-1) {
  const t=fresh(free), sim=new TrafficSimulation()
  t.d=45;t.x=road(t.d)+offset;t.a=align(t.d);t.v=speed
  sim.reset(t,0)
  for(const c of sim.cars) {
    c.d=355+c.id*2;c.x=road(c.d)-c.dir*2.15;c.speed=0
  }
  const npc=sim.cars[0]
  npc.d=t.d+gap;npc.dir=dir;npc.x=road(npc.d)-dir*2.15;npc.a=align(npc.d)+(dir<0?Math.PI:0);npc.speed=dir<0?10:0
  return {t,sim,npc}
}
function tick(s: ReturnType<typeof scenario>, throttle:number, brake=false){
  const {t,sim}=s
  const old={x:t.x,d:t.d,a:t.a}
  const head=Math.atan2(road(t.d+10)+(s.npc.dir<0?2.15:-2.15)-t.x,10)
  const turn=Math.max(-1,Math.min(1,(head-t.a)*2))
  step(t,throttle,turn,brake)
  return sim.update(t,old,0,1/60,boundary(t))
}
const normal=scenario(true,14,30,-2.15)
const start=normal.npc.d
let hits=0
for(let i=0;i<90;i++){
  const {t,sim}=normal, old={x:t.x,d:t.d,a:t.a}
  t.a=align(t.d)
  t.x=road(t.d)-2.15
  t.d+=t.v/60
  hits+=sim.update(t,old,0,1/60).length
}
assert.equal(hits,0)
assert.ok(normal.npc.d < start-5, 'NPC must keep moving in a clear adjacent lane')
assert.equal(normal.npc.offset,0)
console.log('Normal oncoming pass: no contact or artificial side shift')
const slow=scenario(false,2,5.2,-2.15,1)
slow.npc.speed=0
let mild=0
for(let i=0;i<75;i++) {
  for(const e of tick(slow,0.25)) mild++
}
console.log('Low speed contact',mild,slow.t.condition,slow.sim.damage,slow.t.v)
assert.ok(mild>=1)
assert.ok(slow.t.condition>=95)
const heavy=scenario(false,20,11,2.15)
const conditions=[]
const events=[]
for(let i=0;i<90;i++){
  events.push(...tick(heavy,1))
  conditions.push(heavy.t.condition)
}
console.log('Strong contact',events,heavy.t.condition,heavy.t.v,heavy.sim.damage)
assert.ok(events.some(e=>e.strength>.52))
assert.ok(heavy.t.condition<90)
assert.ok(events.length<=2, 'sustained pushing must not emit a collision every tick')
assert.ok(conditions.every(Number.isFinite))
assert.ok(heavy.t.d<=boundary(heavy.t))
const oldD=heavy.t.d
for(let i=0;i<180;i++)tick(heavy,-1)
assert.ok(heavy.t.d<oldD-2,'reverse away after crash')
const free=scenario(true,20,11,2.15)
for(let i=0;i<90;i++)tick(free,1)
assert.equal(free.t.condition,100)
assert.ok(free.sim.damage.front>0)
free.sim.clearDamage()
assert.deepEqual(free.sim.damage,{front:0,rear:0,left:0,right:0})
const reloaded=restore(JSON.stringify(heavy.t))
assert.equal(reloaded.condition,heavy.t.condition)
assert.equal(reloaded.version,3)
assert.equal(reloaded.roll.length,0)
assert.ok(reloaded.d<=routeEnd)
console.log('Free Drive cosmetic-only; repair and old save compatibility; reversing works')

// Geometry damage is isolated per actor and reversible without replacing the model.
const T=await import('three')
const {applyDamage}=await import('./src/damageVisual.ts')
const body=new T.Group()
const original=new T.BoxGeometry(2,1.4,4.5,5,5,9).translate(0,.7,0)
const mesh=new T.Mesh(original,new T.MeshStandardMaterial({color:0x804040}))
body.add(mesh)
const other=new T.Mesh(original,mesh.material)
const before=Array.from(original.attributes.position.array)
applyDamage(body,{front:.8,rear:0,left:.15,right:0})
assert.notEqual(mesh.geometry,original)
assert.notDeepEqual(Array.from(mesh.geometry.attributes.position.array),before)
assert.deepEqual(Array.from(other.geometry.attributes.position.array),before)
assert.ok(body.getObjectByName('impactMarks')!.children.length>0)
applyDamage(body,{front:0,rear:0,left:0,right:0})
assert.equal(mesh.geometry,original)
assert.equal(body.getObjectByName('impactMarks')!.children.length,0)
console.log('3D panel deformation, scrape marks, shared mesh isolation and repair reset passed')
const glancing=scenario(false,12,0,-2.15,1)
glancing.t.a=align(glancing.t.d)-0.28
glancing.t.x=glancing.npc.x+(vehicleHulls[0].w+trafficHulls[0].w)/2+.04
glancing.npc.speed=6
const prev={x:glancing.t.x,d:glancing.t.d,a:glancing.t.a}
glancing.t.x-=.1; glancing.t.d+=.18
const swipe=glancing.sim.update(glancing.t,prev,0,1/60)
console.log('Glancing contact',swipe,glancing.t.v)
assert.ok(swipe.some(e=>e.zone==='left'||e.zone==='right'))
assert.ok(glancing.t.v>8, 'side swipe must not zero all longitudinal momentum')
assert.ok(glancing.t.condition>=90)

const {repairVehicle,repairCost}=await import('./src/trip.ts')
const repair=fresh(false), edge=boundary(repair)
Object.assign(repair,{d:edge-2,x:road(edge-2),condition:43,money:repairCost})
const unchanged={d:repair.d,x:repair.x,fuel:repair.fuel,flags:[...repair.flags],roll:[...repair.roll],mode:repair.mode}
assert.equal(repairVehicle(repair,true),'repaired')
assert.equal(repair.condition,100)
assert.equal(repair.money,0)
assert.equal(repairVehicle(repair),'healthy')
assert.equal(repair.money,0)
assert.deepEqual({d:repair.d,x:repair.x,fuel:repair.fuel,flags:repair.flags,roll:repair.roll,mode:repair.mode},unchanged)
assert.equal(boundary(repair),edge)
assert.equal(restore(JSON.stringify(repair)).condition,100)
repair.condition=54
assert.equal(repairVehicle(repair,true),'insufficient')
assert.equal(repair.condition,54)
assert.equal(repair.money,0)
const cosmetic=fresh(false)
assert.equal(repairVehicle(cosmetic,true),'repaired')
assert.equal(cosmetic.money,2500-repairCost)
const freeRepair=fresh(true)
assert.equal(repairVehicle(freeRepair,true),'repaired')
assert.equal(freeRepair.money,2500)
assert.equal(repairVehicle(freeRepair),'healthy')
console.log('One-click repair at Story gate: exact price, no position/mission changes, no double charge, insufficient funds and free cosmetic repair passed')
