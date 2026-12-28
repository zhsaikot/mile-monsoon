import { routeMark } from './route.ts'
import {
  base,
  trailX,
  trackBed,
  routeStart,
  routeEnd,
  road,
  obstacles,
  hitsTrunk,
  clamp,
  terrain,
  relief,
  channel,
  trunkAt,
  onTrail,
  type Trip,
} from './trip'
export function previousPose(t: Trip) {
  const { x, d, a, v, steer, px, pd, pa, boatSpeed, stroke, distance } = t
  return { x, d, a, v, steer, px, pd, pa, boatSpeed, stroke, distance }
}
export function samplePose(
  t: Trip,
  prior: ReturnType<typeof previousPose>,
  alpha: number,
) {
  const pose = { ...t }
  for (const k of Object.keys(prior) as (keyof typeof prior)[])
    pose[k] = prior[k] + (t[k] - prior[k]) * clamp(alpha, 0, 1)
  return pose
}
export function floorAt(x: number, d: number) {
  const side = Math.min(Math.abs(x - road(d)), Math.abs(x - base(d)))
  return (
    terrain(x, d) +
    relief(x, d) +
    (side < 5 ? 0.065 : side < 12 || onTrail(x, d) ? 0.02 : -0.09)
  )
}
export function blocked(x: number, d: number, r: number) {
  return obstacles.some(
    ([cx, cd, w, l]) => Math.abs(x - cx) < w + r && Math.abs(d - cd) < l + r,
  )
}
export function inCar(t: Trip, x: number, d: number, r: number) {
  const dx = x - t.x,
    dd = d - t.d
  return (
    Math.abs(dx * Math.cos(t.a) - dd * Math.sin(t.a)) < 1.14 + r &&
    Math.abs(dx * Math.sin(t.a) + dd * Math.cos(t.a)) < 2.55 + r
  )
}
export function walk(t: Trip, right: number, forward: number, run: boolean) {
  const norm = Math.max(1, Math.hypot(right, forward)),
    speed = (run ? 5 : 2.55) / 60 / norm
  const c = Math.cos(t.pa),
    s = Math.sin(t.pa)
  const u = speed * (c * right + s * forward),
    v = speed * (c * forward - s * right)
  const x0 = t.px,
    d0 = t.pd
  function can(x: number, d: number) {
    if (
      d < routeStart ||
      d > routeEnd ||
      Math.min(
        Math.abs(x - road(d)),
        Math.abs(x - base(d)),
        Math.abs(x - trailX(d)),
      ) > 36
    )
      return false
    if (x < (channel(d)?.near ?? -Infinity) + 1) return false
    if (t.tent && Math.hypot(x - road(routeMark(1770)) + 9, d - routeMark(1774)) < 2.1) return false
    if (
      Math.abs(terrain(x, d) - terrain(x0, d0)) > 0.33 ||
      blocked(x, d, 0.23) ||
      hitsTrunk(x, d, 0.23, x0, d0) ||
      inCar(t, x, d, 0.2)
    )
      return false
    return true
  }
  if (can(x0 + u, d0 + v)) {
    t.px += u
    t.pd += v
  } else if (can(x0 + u, d0)) t.px += u
  else if (can(x0, d0 + v)) t.pd += v
  return Math.hypot(t.px - x0, t.pd - d0)
}
// Keep the camera arm relative to its anchor. Only the angles and radius lag.
export class Follow {
  heading = 0
  radius = 0
  tilt = 0
  update(
    t: Trip,
    heading: number,
    pitch: number,
    r: number,
    dt: number,
    snap: boolean,
  ) {
    const drive = t.mode === 'drive',
      x = drive ? t.x : t.px,
      d = drive ? t.d : t.pd
    const damping = snap ? 1 : -Math.expm1(-dt * (drive ? 11 : 20))
    const delta = heading - this.heading
    this.heading += Math.atan2(Math.sin(delta), Math.cos(delta)) * damping
    this.tilt += (pitch - this.tilt) * damping
    const dx = Math.sin(this.heading),
      dz = -Math.cos(this.heading)
    const ridge = drive && x > road(d) + 6
    const floor = floorAt(x, d)
    let limit = r
    const start = drive ? 2.9 : t.mode === 'sit' ? 1.55 : 0.48
    for (let dist = start; dist < r; dist += 0.13) {
      const xx = x - dx * dist,
        dd = d + dz * dist
      if (
        (t.mode === 'boat' && trunkAt(xx, dd, 1.45)) ||
        blocked(xx, dd, 0.19) ||
        (!drive && hitsTrunk(xx, dd, 0.22)) ||
        (!drive && inCar(t, xx, dd, 0.14)) ||
        (t.mode !== 'boat' &&
          terrain(xx, dd) > floor + 1.25 + (ridge ? dist * 0.44 : 0))
      ) {
        limit = Math.max(start, dist - 0.19)
        break
      }
    }
    if (t.mode === 'boat' && Math.abs(d - routeMark(3350)) < 80)
      this.radius = Math.min(this.radius, limit)
    this.radius +=
      (limit - this.radius) *
      (snap ? 1 : -Math.expm1(-dt * (limit < this.radius ? 24 : 6)))
    const y =
      t.mode === 'boat'
        ? channel(d)!.level
        : drive
          ? trackBed(x, d) + 0.07
          : floorAt(x, d)
    const aimY = y + (drive ? 1.3 : t.mode === 'sit' ? 1.04 : 1.22)
    const lift =
      (ridge ? 0.36 : drive ? 0.25 : t.mode === 'boat' ? 0.38 : 0.29) -
      this.tilt
    return {
      x: x - dx * this.radius,
      d: d + dz * this.radius,
      y: Math.max(
        aimY + this.radius * lift,
        floorAt(x - dx * this.radius, d + dz * this.radius) +
          (ridge ? 2.3 : 0.35),
      ),
      aimY,
    }
  }
}
