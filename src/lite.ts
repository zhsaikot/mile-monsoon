import { routeMark } from './route.ts'
import { trafficHulls, type TrafficSimulation } from './traffic'
import { photographer, fabric } from './appearance'
import { chapters, gateRoads } from './assignments'
import { fieldLite } from './field'
import { hubStock, stockLite } from './shopGoods'
import { garage } from './garage'
import { opt } from './main'
import {
  villagers,
  spurs,
  trailX,
  anchors,
  obstacleHeight,
  climbs,
  ford,
  island,
  treeDown,
  pools,
  channel,
  watersides,
  swampTrees,
  routeStart,
  routeEnd,
  craftPose,
  km,
  mooring,
  base,
  road,
  fork,
  daylight,
  rainAt,
  type Trip,
} from './trip'
export const lite = document.createElement('canvas')
type Place = { x: number; d: number; label: string }
export function overhead(
  t: Trip,
  places: Place[],
  cam: number,
  yaw: number,
  brake: boolean,
  binocular = false,
  view?: { heading: number; tilt: number; fov: number; omit?: string },
  traffic?: TrafficSimulation,
) {
  const w = innerWidth,
    h = innerHeight
  if (lite.width !== w || lite.height !== h) {
    lite.width = w
    lite.height = h
  }
  const c = lite.getContext('2d')!,
    drive = t.mode === 'drive',
    x = drive ? t.x : t.px,
    d = drive ? t.d : t.pd
  const z =
      (view ? 55 / view.fov : binocular ? 1.65 : 1) *
      Math.min(w / 32, h / 29) *
      (drive ? [1, 1.38, 0.7][cam] : 1.32),
    a = view?.heading ?? (drive ? t.a : t.pa) + yaw
  const far = Math.ceil(Math.hypot(w, h) / z) + (view ? 30 : 8)
  const wet = rainAt(t)
  function rect(col: string, x: number, y: number, w: number, h: number) {
    c.fillStyle = col
    c.fillRect(x, y, w, h)
  }
  function oval(col: string, x: number, y: number, r: number, k = r) {
    c.fillStyle = col
    c.beginPath()
    c.ellipse(x, y, r, k, 0, 0, Math.PI * 2)
    c.fill()
  }
  rect('#6e9149', 0, 0, w, h)
  c.save()
  c.translate(w / 2, view ? h / 2 + (9 + view.tilt * 12) * z : h * 0.56)
  c.scale(z, z)
  c.rotate(-a)
  c.translate(-x, d)
  const lo = Math.floor(d) - far,
    hi = lo + 2 * far
  for (const bank of watersides) {
    if (Math.abs(bank - d) > far + 110) continue
    for (let i = -110; i < 110; i++) {
      const { near, far: left } = channel(i + bank)!
      rect('#b89f70', left, -bank - i, near - left + 3, 1.1)
      rect('#478d83', left, -bank - i, near - left, 1.1)
      rect('#23615e', left + 2, -bank - i, near - left - 5, 1.1)
    }
    if (bank === routeMark(3350))
      for (const tree of swampTrees) {
        oval('#1e332d99', tree.x, -tree.d, 3.9)
        oval('#477643', tree.x, -tree.d, 2.7)
        oval('#8daf4d', tree.x - 0.5, -tree.d - 0.6, 1.8)
        oval('#53371f', tree.x, -tree.d, 0.72)
      }
    for (let i = 0; i < 3; i++) {
      if (
        i === 2 &&
        chapters[km.indexOf(bank)]?.[2].kind === 'boat' &&
        view?.omit === km.indexOf(bank) + '-2'
      )
        continue
      const pose = craftPose(t, bank, i, performance.now() / 1000)
      c.save()
      c.translate(pose.x, -pose.d)
      c.rotate(pose.angle)
      oval('#523620', 0, 0, 0.85, 3.5)
      rect(
        i === 2 ? '#3e9be5' : '#c6a366',
        -0.74,
        i === 2 ? -2 : -1,
        1.48,
        i === 2 ? 4 : 2.5,
      )
      if (i === 2) oval('#ffe2a1', 0, 2.62, 0.37)
      c.restore()
    }
  }
  function line(
    path: typeof base,
    offset: number,
    color: string,
    size: number,
    west = false,
    dash = false,
  ) {
    c.strokeStyle = color
    c.lineWidth = size
    c.setLineDash(dash ? [3, 5] : [])
    c.beginPath()
    for (let i = Math.max(lo, routeStart); i <= Math.min(hi, routeEnd); i++)
      if (!west || fork(i)) c.lineTo(path(i) + offset, -i)
      else c.moveTo(path(i) + offset, -i)
    c.stroke()
  }
  line(base, 0, wet ? '#754c32' : '#ad8556', 8, true)
  for (const s of [-1, 1]) line(base, s, '#5a453555', 0.58, true)
  for (const p of spurs)
    if (lo <= p.end && hi >= p.start) {
      for (let i = Math.max(p.start, lo); i <= Math.min(hi, p.end); i++) {
        if (i % 2 === 0 && trailX(i) > road(i) + 28) {
          for (const side of [-1, 1])
            for (let k = 0; k < 4; k++) {
              const u = trailX(i) + side * (6 + 4 * k + Math.sin(i + k))
              oval('#23472e', u, -i, 2.6)
              oval(k % 2 ? '#437446' : '#396639', u - 0.3, -i - 0.4, 2.25)
            }
        }
        oval(
          ford(i, wet) > 0 ? '#638c89' : '#b68457',
          trailX(i),
          -i,
          3.25,
          1.05,
        )
      }
    }
  for (const p of spurs) {
    for (let i = Math.max(lo, p.start); i < Math.min(hi, p.end); i += 0.5) {
      for (let u = -2.75; u <= 2.75; u += 0.5) {
        const y = obstacleHeight(u, i)
        if (Math.abs(y) < 0.055) continue
        const x = trailX(i) + u
        oval(y > 0 ? '#524635' : '#694328', x, -i, 0.47, 0.43)
        oval(
          y > 0
            ? y > 0.26
              ? '#ded4b6'
              : '#af9d83'
            : wet
              ? '#526f70'
              : '#473426',
          x - 0.08,
          -i - 0.09,
          0.38,
          0.36,
        )
      }
    }
  }
  for (const a of anchors)
    if (Math.abs(a.d - d) < far) oval('#ffbc34', a.x, -a.d, 0.42)
  line(road, 0, '#c9a574', 10.8)
  line(road, 0, wet ? '#344750' : '#464e4e', 9.2)
  for (const s of [-1, 1]) line(road, s * 4.15, '#ece2b9', 0.14)
  line(road, 0, '#e9be63', 0.15, false, true)
  for (let i = lo; i < hi; i += 1) {
    const n = Math.sin(i * 235.19) * 12345,
      f = n - Math.floor(n)
    for (const side of [-1, 1]) {
      const xx = (side < 0 ? base(i) : road(i)) + side * (6 + f * 12)
      if (Math.abs(xx - trailX(i)) < 3.7) continue
      if (xx < (channel(i)?.near ?? -Infinity) + 2) continue
      if (places.some((p) => Math.abs(p.d - i) < 6 && Math.abs(p.x - xx) < 9))
        continue
      const r = 0.45 + f * 1.86
      oval('#1a37294f', xx + 0.45, -i + 0.55, r)
      oval(i % 3 ? '#335f39' : '#386d47', xx, -i, r)
      oval(i % 3 ? '#53883c' : '#659947', xx - 0.23, -i - 0.3, r * 0.76)
      oval('#92ae54', xx - 0.42, -i - 0.61, r * 0.43)
    }
  }
  function label(text: string, xx: number, dd: number) {
    if (view) return
    c.save()
    c.translate(xx, -dd)
    c.rotate(a)
    c.scale(1 / z, 1 / z)
    c.font = 'bold 13px sans-serif'
    c.textAlign = 'center'
    const width = c.measureText(text).width + 16
    rect('#102e2a', -width / 2, -32, width, 22)
    c.fillStyle = '#fff4d5'
    c.fillText(text, 0, -17)
    c.restore()
  }
  for (const climb of climbs)
    if (climb.loose && Math.abs(d - climb.at) < far)
      label('Winch', trailX(climb.at + 13) - 3.7, climb.at + 13)
  if (!drive && t.mode !== 'boat') {
    const m = mooring(t)
    if (Math.abs(d - m.d) < far) label('Boat', m.x, m.d)
  }
  places.forEach((p, i) => {
    if (Math.abs(p.d - d) > far) return
    const side = Math.sign(p.x - road(p.d))
    if (i >= 9) {
      if (p.d >= routeMark(2500)) {
        for (let k = 0; k < 30; k++) {
          const u = p.x - 10 - ((k * 7) % 13),
            v = -p.d + ((k * 11) % 31) - 15
          if (p.d === routeMark(2500) && Math.abs(v + routeMark(2506)) > 2)
            oval('#faf4e0', channel(-v)!.near + 0.4, v, 0.35 + (k % 4) * 0.15)

          if (p.d === routeMark(4300))
            rect(
              '#4b7523',
              p.x - 3 - (k % 6) * 2,
              -p.d + Math.floor(k / 6) * 4 - 10,
              1.4,
              3.9,
            )
          if (p.d === routeMark(5250) && k % 10 === 0)
            oval(['#d29435', '#963d26', '#259a82'][k / 10], u - 4, v, 1, 3)
          if (p.d === routeMark(6350) && k % 5 === 0) rect('#d5c595', u, v, 0.21, 4)
        }
      }
      oval('#ffcf65', p.x, -p.d, 0.36)
      label(p.label.split(' · ')[0], p.x, p.d)
      return
    }
    if ([3, 7, 8].includes(i)) {
      rect('#744127', p.x - 0.38, -p.d - 1.2, 0.76, 2.4)
      if (i === 8 && t.tent) {
        rect('#ea9536', p.x - 4, -p.d - 6, 4, 4)
        rect('#fbd079', p.x - 4, -p.d - 6, 2, 4)
      }
    } else {
      const xx = p.x + side * 5
      rect('#422f21', xx - 2.55, -p.d - 3.7, 5.1, 7.4)
      rect('#be5837', xx - 2.45, -p.d - 3.6, 4.9, 7.2)
      rect('#e18450', xx - 2.45, -p.d - 3.6, 2.45, 7.2)
      for (let j = 0; j < 10; j++)
        rect(
          j % 2 ? '#ffdb94' : '#af3b28',
          p.x + side * 1.75 - 0.79,
          -p.d - 3 + j * 0.6,
          1.58,
          0.6,
        )
      const kind = hubStock[i]
      if (kind) {
        c.save()
        c.translate(p.x + side * 1.24, -p.d)
        c.scale(-side, 1)
        stockLite(c, kind)
        c.restore()
      }
      oval('#ffc066', p.x, -p.d, 0.46)
      oval('#452d25', p.x, -p.d, 0.29)
    }
    label(p.label.split(' · ')[0], p.x, p.d)
  })
  c.save()
  for (const p of view ? [] : villagers(t, d)) {
    oval(p.role === 'pick' ? '#dd7146' : '#ffd466', p.x, -p.d, 0.41)
    oval('#492c19', p.x, -p.d, 0.18)
  }
  if (wet) for (const p of pools) oval('#60858f', road(p) - 2, -p, 1.66, 4.7)
  if (treeDown(t)) rect('#614128', base(770) - 4.5, -770, 9, 0.94)
  oval('#f4edcf', island.x, -island.d, 4)
  if (anchors[t.winch]) {
    c.beginPath()
    c.moveTo(t.x, -t.d)
    c.lineTo(anchors[t.winch].x, -anchors[t.winch].d)
    c.strokeStyle = '#ffc860'
    c.lineWidth = 0.12
    c.stroke()
  }
  if (t.camp) oval('#ee8e35', road(t.camp) + 10, -t.camp, 2)
  for (const car of traffic?.cars ?? []) {
    if (car.d < routeStart || car.d > routeEnd || Math.abs(car.d - d) > far) continue
    const { w, l } = trafficHulls[car.id]
    c.save()
    c.translate(car.x, -car.d)
    c.rotate(car.a)
    rect(garage[(car.id + 1) % garage.length][2], -w/2, -l/2, w, l)
    rect('#172623', -w*.39, -l*.32, w*.78, l*.44)
    rect(car.braking ? '#ff2613' : '#a32924', -w*.42, l*.44, w*.84, .13)
    if (Object.values(car.damage).some(n=>n>.08)) rect('#3c302a', -w*.35, -l/2, w*.7, .15)
    c.restore()
  }
  fieldLite(c, d, view?.omit)
  // Same road cross sections as the 3D barricade, with no gate in Free Drive.
  for (const gate of gateRoads(t)) {
    if (Math.abs(d - gate.d) > far) continue
    rect('#362d23', gate.x - gate.width / 2, -gate.d - .30, gate.width, .60)
    for (let k=0;k<12;k++)
      rect(k%2?'#fff1ca':'#ed6b2f',gate.x-gate.width/2+k*gate.width/12,-gate.d-.20,gate.width/12,.40)
    oval('#ffc55c',gate.x-gate.width*.46,-gate.d,.23)
    oval('#ffc55c',gate.x+gate.width*.46,-gate.d,.23)
  }
  c.translate(t.x, -t.d)
  c.rotate(t.a)
  rect('#222727', -1.12, -2.22, 2.24, 4.44)
  for (const s of [-1, 1]) {
    for (const yy of [-1.81, 0.95])
      rect('#151f20', s * 1.06 - 0.24, yy, 0.48, 0.92)
    rect(brake ? '#ff2613' : '#b33927', s * 0.77 - 0.19, 2.08, 0.38, 0.24)
    rect('#fff3ad', s * 0.75 - 0.19, -2.3, 0.38, 0.23)
  }
  const paint = opt.vehicle === 1 ? opt.paint : garage[opt.vehicle][2]
  rect(paint, -1, -2.04, 2, 4.06)
  rect('#233c42', -0.91, -1.15, 1.82, 2.96)
  if (opt.vehicle) {
    rect(opt.vehicle === 2 ? '#272a2e' : paint, -0.9, -0.52, 1.8, 1.69)
    if (opt.vehicle <= 2) oval('#1c1f20', 0, 2.15, 0.48, 0.22)
    if (opt.vehicle === 6) rect('#e4dfc8', -0.91, -0.24, 1.82, 2.15)
  } else {
    rect('#ffe6ac', -0.92, -0.55, 1.84, 2)
    rect('#343834', -0.79, -0.45, 1.58, 1.76)
    rect('#8c814d', -0.65, -0.3, 1.3, 1.47)
    rect('#363726', -0.05, -0.3, 0.1, 1.47)
    oval('#20201e', 0, 2, 0.57, 0.3)
  }
  c.restore()
  if (!drive && !view) {
    c.save()
    c.translate(x, -d)
    c.rotate(-a)
    oval('#18222185', 0.07, 0.17, 0.59, 0.4)
    oval(fabric(t.flags.includes('blazer')), 0, 0, 0.48, 0.23)
    oval(photographer.skin, 0, 0, 0.21)
    oval(
      photographer.hairColor,
      0,
      0.03,
      photographer.hair === 'Curls' ? 0.24 : 0.195,
    )
    rect('#172327', 0.26, -0.44, 0.38, 0.23)
    rect('#32383e', 0.34, -0.66, 0.21, 0.23)
    rect('#eac179', 0.34, -0.61, 0.21, 0.035)
    rect('#55afbc', 0.34, -0.69, 0.21, 0.04)
    oval('#a1724b', 0.61, -0.35, 0.08)
    c.restore()
  }
  c.restore()
  rect('rgba(19,32,71,' + 0.45 * (1 - daylight(t.time)) + ')', 0, 0, w, h)
  if (wet)
    for (let i = 0; i < 100; i++)
      rect(
        '#cee2ed99',
        (i * 179) % w,
        ((view ? 0 : performance.now()) * 0.43 + i * 301) % h,
        1,
        8,
      )
}
