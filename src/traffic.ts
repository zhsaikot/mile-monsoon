import { clamp, clear, road, routeEnd, routeStart, type Trip } from './trip.ts'

/** Plausible gameplay hulls and approximate masses, not manufacturer specifications. */
export type Hull = { w: number; l: number; mass: number }
export const vehicleHulls: Hull[] = [
  { w: 2.16, l: 4.76, mass: 2200 }, { w: 2.04, l: 4.76, mass: 2500 },
  { w: 1.95, l: 4.48, mass: 2050 }, { w: 1.90, l: 4.60, mass: 1650 },
  { w: 1.95, l: 4.85, mass: 1950 }, { w: 1.82, l: 4.50, mass: 1350 },
  { w: 1.50, l: 3.40, mass: 950 }, { w: 1.42, l: 2.85, mass: 500 },
]
export const trafficHulls = [...vehicleHulls.slice(1), { w: 2.26, l: 7.72, mass: 7200 },
  { w: 0.58, l: 1.78, mass: 190 }, vehicleHulls[7]]
export type Zone = 'front' | 'rear' | 'left' | 'right'
export type Damage = Record<Zone, number>
const clean = (): Damage => ({ front: 0, rear: 0, left: 0, right: 0 })
export type Pose = { x: number; d: number; a: number }
export type TrafficCar = Pose & {
  id: number; dir: number; speed: number; lateral: number; offset: number
  spin: number; yaw: number; travel: number; braking: boolean; damage: Damage
}
export type Impact = { id: number; strength: number; speed: number; zone: Zone; damage: number }
type V = { x: number; d: number }
type Contact = V & { depth: number }
const dot = (a: V, b: V) => a.x * b.x + a.d * b.d
const forward = (p: Pose): V => ({ x: Math.sin(p.a), d: Math.cos(p.a) })
const right = (p: Pose): V => ({ x: Math.cos(p.a), d: -Math.sin(p.a) })
const delta = (a: V, b: V): V => ({ x: a.x - b.x, d: a.d - b.d })
const lerp = (a: Pose, b: Pose, k: number): Pose => ({
  x: a.x + (b.x - a.x) * k, d: a.d + (b.d - a.d) * k,
  a: a.a + Math.atan2(Math.sin(b.a - a.a), Math.cos(b.a - a.a)) * k,
})

/** Oriented rectangle contact: no hit merely for being in the neighbouring lane. */
export function contact(p: Pose, h: Hull, q: Pose, k: Hull): Contact | undefined {
  const f = forward(p), r = right(p), g = forward(q), s = right(q), diff = delta(p, q)
  let best: Contact | undefined
  for (const axis of [f, r, g, s]) {
    const reach = (Math.abs(dot(axis, f)) * h.l + Math.abs(dot(axis, r)) * h.w +
      Math.abs(dot(axis, g)) * k.l + Math.abs(dot(axis, s)) * k.w) / 2
    const sep = dot(diff, axis), depth = reach - Math.abs(sep)
    if (depth <= 0) return
    if (!best || depth < best.depth) {
      const sign = sep < 0 ? -1 : 1
      best = { x: axis.x * sign, d: axis.d * sign, depth }
    }
  }
  return best
}
// Sweep the relative movement, including its orientation, during one fixed tick.
// Refine the first overlapping interval; bounded sampling handles the narrow bike.
export function swept(p0: Pose, p1: Pose, h: Hull, q0: Pose, q1: Pose, k: Hull) {
  const v = delta(delta(p1, p0), delta(q1, q0))
  const count = clamp(Math.ceil(Math.hypot(v.x, v.d) / 0.12) + 2, 4, 24)
  let lo = 0
  for (let i = 0; i <= count; i++) {
    let hi = i / count
    if (contact(lerp(p0, p1, hi), h, lerp(q0, q1, hi), k)) {
      for (let n = 0; n < 7; n++) {
        const mid = (lo + hi) * 0.5
        if (contact(lerp(p0, p1, mid), h, lerp(q0, q1, mid), k)) hi = mid
        else lo = mid
      }
      const p = lerp(p0, p1, hi), q = lerp(q0, q1, hi)
      const hit = contact(p, h, q, k)
      if (hit) return { p, q, hit, at: hi }
    }
    lo = hi
  }
}
function zone(p: Pose, towards: V): Zone {
  const f = dot(forward(p), towards), r = dot(right(p), towards)
  return Math.abs(f) >= Math.abs(r) ? (f >= 0 ? 'front' : 'rear') : r >= 0 ? 'right' : 'left'
}
function heading(d: number, dir: number) {
  return Math.atan(road(d + 0.5) - road(d - 0.5)) + (dir < 0 ? Math.PI : 0)
}
function lane(d: number, dir: number) { return road(d) - dir * 2.15 }
function spawn(id: number, focus: number, clock: number, t: Trip): TrafficCar {
  const dir = id % 2 ? 1 : -1, phase = dir * clock * 10 + id * 76 + 46
  let d = phase + Math.round((focus - phase) / 760) * 760
  // Initial load/respawn must not create an overlap with the parked or moving player.
  if (Math.abs(d - t.d) < 9 && Math.abs(lane(d, dir) - t.x) < 3.5) d += dir * 20
  return { id, dir, d, x: lane(d, dir), a: heading(d, dir), speed: 10,
    lateral: 0, offset: 0, spin: 0, yaw: 0, travel: 0, braking: false, damage: clean() }
}
export class TrafficSimulation {
  cars: TrafficCar[] = []
  damage: Damage = clean()
  shake = 0
  private slide: V = { x: 0, d: 0 }
  private spin = 0
  private touch = new Set<number>()
  private focus = 0
  private vehicle = 0
  reset(t: Trip, vehicle: number) {
    this.vehicle = vehicle
    this.focus = t.mode === 'drive' ? t.d : t.pd
    this.cars = trafficHulls.map((_, id) => spawn(id, this.focus, t.riverClock, t))
    this.touch.clear()
    this.slide = { x: 0, d: 0 }
    this.spin = this.shake = 0
    this.damage = clean()
  }
  clearDamage() { this.damage = clean() }
  update(t: Trip, prior: Pose, vehicle: number, dt: number, boundary = routeEnd): Impact[] {
    const focus = t.mode === 'drive' ? t.d : t.pd
    if (!this.cars.length) this.reset(t, vehicle)
    if (vehicle !== this.vehicle) {
      this.vehicle = vehicle
      this.clearDamage()
      this.touch.clear()
      this.slide = { x: 0, d: 0 }
      this.spin = this.shake = 0
    }
    if (Math.abs(focus - this.focus) > 140 || Math.hypot(t.x - prior.x, t.d - prior.d) > 8) {
      this.cars = trafficHulls.map((_, id) => spawn(id, focus, t.riverClock, t))
      this.touch.clear()
      this.slide = { x: 0, d: 0 }
      this.spin = this.shake = 0
      this.focus = focus
      return []
    }
    this.focus = focus
    this.shake *= Math.exp(-dt * 8)
    const h = vehicleHulls[vehicle] ?? vehicleHulls[0]
    const drives = t.mode === 'drive'
    const old = this.cars.map(c => ({ x: c.x, d: c.d, a: c.a }))
    const active = (c: TrafficCar) => c.d >= routeStart && c.d <= routeEnd && Math.abs(c.d - focus) < 215
    // A little sideways inertia after a glancing hit; constrained by the existing terrain and Story gate.
    const movePlayer = (x: number, d: number) => {
      if (d <= boundary && clear(x, d, 2.05, prior.x, prior.d)) {
        t.x = x; t.d = d
        return true
      }
      return false
    }
    if (drives) {
      movePlayer(t.x + this.slide.x * dt, t.d + this.slide.d * dt)
      t.a += this.spin * dt
      const damp = Math.exp(-dt * 7)
      this.slide.x *= damp; this.slide.d *= damp; this.spin *= damp
    } else {
      this.slide = { x: 0, d: 0 }; this.spin = 0
    }
    for (const c of this.cars) {
      const hull = trafficHulls[c.id]
      // Recycle only far outside both render ranges, never at a close encounter.
      if (Math.abs(c.d - focus) > 390) {
        const next = c.d + Math.sign(focus - c.d) * 760
        c.d = next; c.x = lane(next, c.dir); c.a = heading(next, c.dir)
        c.speed = 10; c.lateral = c.offset = c.yaw = c.spin = c.travel = 0
        c.damage = clean(); c.braking = false; this.touch.delete(c.id)
        continue
      }
      let target = 10
      const brakeFor = (x: number, d: number, width: number, length: number, along: number) => {
        const gap = (d - c.d) * c.dir - (hull.l + length) / 2
        const lateral = Math.abs((x - road(d)) - (c.x - road(c.d)))
        if (gap < -3 || gap > 33 || lateral > (hull.w + width) / 2 + 0.28) return
        // Braking is continuous and limited, not an automatic lateral teleport.
        const stop = Math.sqrt(2 * 4.5 * Math.max(0, gap - 1.35))
        target = Math.min(target, Math.max(0, stop + Math.min(4, Math.max(-3, along))))
      }
      brakeFor(t.x, t.d, h.w, h.l, drives ? t.v * Math.cos(t.a) * c.dir : 0)
      if (t.mode === 'walk' || t.mode === 'sit') brakeFor(t.px, t.pd, 0.55, 0.55, 0)
      for (const other of this.cars) {
        if (other.id === c.id || other.dir !== c.dir) continue
        const p = old[other.id], k = trafficHulls[other.id]
        brakeFor(p.x, p.d, k.w, k.l, other.speed)
      }
      const prevSpeed = c.speed
      c.speed += clamp(target - c.speed, -6.8 * dt, 2.1 * dt)
      c.speed = clamp(c.speed, 0, 12)
      c.braking = c.speed < prevSpeed - 0.015 || target < 0.5
      c.travel += c.speed * dt
      c.d += c.dir * c.speed * Math.abs(Math.cos(heading(c.d, 1))) * dt
      c.offset = clamp(c.offset + c.lateral * dt, -2.3, 2.3)
      c.lateral *= Math.exp(-dt * 5)
      // Hold the collision displacement while in contact; recover its lane slowly afterwards.
      if (!this.touch.has(c.id)) c.offset *= Math.exp(-dt * 0.55)
      c.yaw = clamp(c.yaw + c.spin * dt, -0.45, 0.45)
      c.spin *= Math.exp(-dt * 5); c.yaw *= Math.exp(-dt * 2)
      c.x = lane(c.d, c.dir) + c.offset
      c.a = heading(c.d, c.dir) + c.yaw
    }
    const impacts: Impact[] = []
    const newTouch = new Set<number>()
    for (const c of this.cars) {
      if (!active(c) || Math.hypot(t.x - c.x, t.d - c.d) > 15) continue
      const k = trafficHulls[c.id]
      const pose = { x: t.x, d: t.d, a: t.a }
      if (!drives) {
        // On-foot travel keeps a parked vehicle solid; no pedestrian crash simulation.
        if (contact(pose, h, c, k)) { c.d = old[c.id].d; c.x = old[c.id].x; c.speed = 0; c.braking = true }
        continue
      }
      const result = swept(prior, pose, h, old[c.id], c, k)
      if (!result) {
        if (this.touch.has(c.id) && contact(pose, { ...h, w: h.w + 0.36, l: h.l + 0.36 }, c, k)) newTouch.add(c.id)
        continue
      }
      const n = result.hit
      const pf = forward(pose), cf = forward(c)
      const pv = { x: pf.x * t.v + this.slide.x, d: pf.d * t.v + this.slide.d }
      const cv = { x: cf.x * c.speed + c.lateral, d: cf.d * c.speed }
      const closing = -dot(delta(pv, cv), n)
      const overlap = contact(pose, h, c, k)
      // Moving away from an initial touch must remain possible.
      if (!overlap && closing <= 0) {
        if (this.touch.has(c.id) && contact(pose, { ...h, w: h.w + .36, l: h.l + .36 }, c, k)) newTouch.add(c.id)
        continue
      }
      newTouch.add(c.id)
      const push = n.depth + 0.036
      // Separate along the contact normal at the point of impact, respecting old world boundaries.
      if (!movePlayer(result.p.x + n.x * Math.min(0.65, push), result.p.d + n.d * Math.min(0.65, push)))
        movePlayer(prior.x, prior.d)
      if (closing <= 0) continue
      const impulse = 1.06 * closing / (1 / h.mass + 1 / k.mass)
      const u = impulse / h.mass, v = impulse / k.mass
      const px = pv.x + n.x * u, pd = pv.d + n.d * u
      t.v = clamp(dot({x: px, d: pd}, pf), -7, 24)
      const lateral = dot({x: px, d: pd}, right(pose))
      this.slide = { x: right(pose).x * clamp(lateral, -6, 6), d: right(pose).d * clamp(lateral, -6, 6) }
      const impactSide = dot(n, right(pose))
      this.spin = clamp(this.spin + impactSide * closing * 0.13, -1.7, 1.7)
      c.speed = clamp(dot({ x: cv.x - n.x * v, d: cv.d - n.d * v }, cf), 0, 12)
      c.lateral = clamp(c.lateral - n.x * v, -5, 5)
      c.spin = clamp(c.spin - dot(n, right(c)) * closing * 0.09, -1.3, 1.3)
      c.d = clamp(result.q.d - n.d * 0.045, routeStart, routeEnd)
      c.offset = clamp(result.q.x - lane(c.d, c.dir) - n.x * 0.045, -2.3, 2.3)
      c.x = lane(c.d, c.dir) + c.offset
      c.braking = true
      if (this.touch.has(c.id) || closing < 0.65) continue
      const strength = clamp((closing - 0.45) / 15, 0.045, 1)
      const side = zone(pose, { x: -n.x, d: -n.d }), otherSide = zone(c, n)
      this.damage[side] = Math.min(1, this.damage[side] + strength * 0.7)
      c.damage[otherSide] = Math.min(1, c.damage[otherSide] + strength * 0.75)
      const damage = Math.round(clamp((closing - 1.5) * u * 0.115, 0, 23))
      if (!t.free) t.condition = Math.max(0, t.condition - damage)
      this.shake = Math.max(this.shake, strength)
      impacts.push({ id: c.id, strength, speed: closing, zone: side, damage: t.free ? 0 : damage })
    }
    this.touch = newTouch
    return impacts
  }
}
