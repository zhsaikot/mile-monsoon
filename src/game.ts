import { drawMinimap } from './minimap'
import { routeMark } from './route.ts'
import { blazer, persist } from './appearance'
import { photographer, editProfile } from './profile'
import { viewfinder } from './viewfinder'
import { chapters, earned, frontier, boundary, locate, type Frame } from './assignments'
import { picture } from './save'
import {
  anchors,
  climbs,
  climbAt,
  findAnchor,
  depthAt,
  spurs,
  spurAt,
  trailX,
  trailLength,
  trailHeight,
  cycleRange,
  wading,
  onTrail,
} from './trip'
import {
  accept,
  jobs,
  offers,
  work,
  island,
  wildlife,
  treeDown,
  fuelStops,
  shortcuts,
  mist,
} from './trip'
import { garage } from './garage'
const vehicleName = () => garage[opt.vehicle][1]
import { sights, bengali } from './sylhet'
import { cast } from './people'
import { door, gearLabel, engineRPM, impactSound } from './sound'
import { TrafficSimulation } from './traffic'
import { motors } from './powertrain'
import { walk, previousPose, samplePose } from './motion'
import {
  lightweight,
  scaleResolution,
  raiseCamera,
  setup,
  render,
  canvas,
  places,
} from './world'
import {
  advanceClock,
  routeEnd,
  excursions,
  turnAround,
  facingEnd,
  road,
  channel,
  mooring,
  landingTarget,
  canBoard,
  board,
  nearLanding,
  land,
  riverOrigin,
  base,
  km,
  stops,
  rainAt,
  surface,
  step,
  clamp,
  pay,
  deliver,
  recover,
  repairCost,
  repairVehicle,
  clear,
  type Trip,
} from './trip'
import {
  commit,
  menu,
  hud,
  icon,
  $,
  opt,
  home,
  settings,
  mix,
  toast,
  button,
  download,
  dialog,
} from './main'
import { write } from './save'
const traffic = new TrafficSimulation()
let binocular = false
let prior: ReturnType<typeof previousPose>
let stickX = 0,
  stickY = 0,
  runningOnFoot = false
let t: Trip,
  running = false,
  paused = false,
  cam = 0,
  yaw = 0,
  pitch = 0,
  last = 0,
  carry = 0,
  saveAt = 0,
  auto = false,
  frame = 0
const held = new Set<string>(),
  has = (flag: string) => t.flags.includes(flag)
const missions = [
  ['plan', 'Check the map with Pial'],
  ['stock', 'Buy water from Nazma Parvin'],
  ['tea', 'Sip tea at the viewpoint'],
  ['parcel', 'Carry Najmush Sakib’s parcel to Rana Shanto'],
  ['ridge', 'Park and get out at Jaintapur Bazar'],
  ['charge', 'Charge at Afran Sheikh Sujan’s workshop'],
  ['river', 'Sit for tea at Jaflong'],
  ['bridge', 'Visit Keane Bridge by the Surma'],
  ['leaves', 'Pick fresh tea at Malnicherra'],
  ['piyain', 'Watch the boats at Jaflong'],
  ['seven', 'Sip seven-layer tea'],
  ['satkora', 'Taste satkora curry at the bazar'],
  ['sleep', 'Pitch camp and sleep'],
  ...excursions.map((e) => [e.flag, e.name + ' · ' + e.action]),
]
const names = [
  'Pial',
  'Nazma Parvin',
  'Anila',
  'Viewpoint bench',
  'Najmush Sakib',
  'Rana Shanto',
  'Afran Sheikh Sujan',
  'Jaflong bench',
  'Bichanakandi Camp',
  ...sights.map((s) => s.label.split(' · ')[0]),
]
const distance = (x: number, d: number) => Math.hypot(t.px - x, t.pd - d)
const clock = () =>
  String(Math.floor(t.time / 60)).padStart(2, '0') +
  ':' +
  String(Math.floor(t.time % 60)).padStart(2, '0')
const focusD = () => (t.mode === 'drive' ? t.d : t.pd)
const zone = () =>
  km.reduce(
    (best, d, i) =>
      Math.abs(focusD() - d) < Math.abs(focusD() - km[best]) ? i : best,
    0,
  )
function save() {
  write(t).catch(() => toast('Local save failed · export before leaving'))
}
function mark(id: string) {
  if (!has(id)) {
    t.flags.push(id)
    const m = missions.find((a) => a[0] === id)
    if (m) toast('Diary stamp · ' + m[1])
  }
}
function nearest() {
  let best = 3.8,
    id = -1
  places.forEach((p, i) => {
    const r = distance(p.x, p.d)
    if (r < best) {
      best = r
      id = i
    }
  })
  if (distance(t.x, t.d) < Math.min(best, 3.2)) return -2
  return id
}
function bearing(x: number, d: number) {
  const angle = Math.atan2(x - t.px, d - t.pd) - t.pa - yaw
  const arrow = '↑↗→↘↓↙←↖'[((Math.round((angle * 4) / Math.PI) % 8) + 8) % 8]
  return arrow + ' ' + Math.ceil(distance(x, d)) + ' m'
}
function objective() {
  if (boundary(t) - focusD() <= 1)
    return 'Turn back to ' + stops[frontier(t)]

  if (t.mode === 'drive') {
    if (
      !t.free &&
      zone() === frontier(t) &&
      Math.abs(focusD() - km[zone()]) < 52 &&
      t.gps < 0
    )
      return 'Park & explore · Tap the photo checklist'
    const a = anchors[t.winch],
      depth = depthAt(t.x, t.d, rainAt(t)),
      p = spurAt(t.d)
    if (a)
      return (
        'Winching · ' +
        Math.ceil(Math.hypot(t.x - a.x, t.d - a.d)) +
        ' m · Brake to release'
      )
    const climb = climbAt(t.x, t.d)
    if (climb) {
      const gap = (climb.at - t.d) * Math.sign(Math.cos(t.a))
      if (gap >= -6 && climb.loose && Math.cos(t.a) > 0) {
        if (gap > 8) return 'Loose climb · Slow down · Winch ahead'
        return Math.abs(t.v) > 0.6
          ? 'Steep climb · Stop to winch'
          : 'X · Winch to crest · Trail controls'
      }
      if (gap >= -6)
        return climb.loose
          ? 'Steep descent · Brake / Crawl'
          : 'Rock steps · Use 4L'
    }
    if (depth > wading[opt.vehicle])
      return 'Engine flooded · X / Explore → Winch'
    if (depth > 0.07)
      return 'Ford · ' + Math.round(depth * 100) + ' cm · Slow & steady'
    if (p && t.x > road(t.d) && onTrail(t.x, t.d))
      return (
        p.name +
        ' · ' +
        Math.round(trailHeight(t.d)) +
        ' m elev. · ' +
        surface(t.x, t.d, rainAt(t))
      )
    const ahead = spurs.find((q) => {
      const gap = Math.cos(t.a) > 0 ? q.start - t.d : t.d - q.end
      return gap > -28 && gap < 45 && Math.abs(t.x - road(t.d)) < 13
    })
    if (ahead)
      return (Math.cos(t.a) > 0 ? 'Right' : 'Left') + ' fork · ' + ahead.name
    if (t.slip > 0.35) return 'Slipping · Use low range or lock differential'
  }

  if (t.mode === 'boat') {
    if (has('birdHunt') && !has('kingfisher') && Math.abs(t.pd - routeMark(3350)) < 80)
      return 'Kingfisher ' + bearing(wildlife.x, wildlife.d)
    if (has('islandHunt') && !has('islet') && Math.abs(t.pd - routeMark(2500)) < 80)
      return 'White island ' + bearing(island.x, island.d)
  }
  if (treeDown(t) && Math.hypot(t.x - base(routeMark(770)), t.d - routeMark(770)) < 42)
    return 'Fallen tree · Explore to clear'
  if (t.gps >= 0 && t.mode === 'drive') return navigation()
  if (t.mode === 'drive' && Math.abs(t.d - km[zone()]) < 25 && zone() > 5)
    return 'Explore · ' + stops[zone()]

  if (t.mode === 'boat') {
    const river = (
      {
        0: 'Surma',
        [routeMark(1470)]: 'Piyain',
        [routeMark(2500)]: 'Dhalai',
        [routeMark(3350)]: 'Ratargul',
        [routeMark(5250)]: 'Lalakhal',
        [routeMark(6350)]: 'Hakaluki',
      } as Record<number, string>
    )[riverOrigin(t.pd)]
    if (nearLanding(t))
      return (
        river +
        (Math.abs(t.boatSpeed) > 0.85
          ? ' · Stop to go ashore'
          : ' · At the bank')
      )
    const target = landingTarget(t)
    return river + ' · Road bank ' + bearing(target.x, target.d)
  }
  if (t.mode === 'walk' && channel(t.pd)) {
    const m = mooring(t)
    if (canBoard(t)) return 'Blue boat · Board here'
    const nearby = nearest()
    if (
      distance(m.shore, m.d) < 35 &&
      (nearby < 0 || places[nearby].d === routeMark(2500) || places[nearby].d === routeMark(3350))
    )
      return 'Blue boat ' + bearing(m.shore, m.d)
  }
  if (
    t.mode === 'sit' &&
    t.camp &&
    Math.abs(t.pd - t.camp) < 5 &&
    t.px > road(t.camp)
  )
    return 'At camp · E to stand up'
  if (t.mode === 'drive' && !t.fuel) return 'Out of fuel · Pause → Recover'
  if (facingEnd(t)) return 'Road ends · Stop to turn around'
  if (t.mode === 'drive' && (t.d >= routeMark(1785) || Math.cos(t.a) < 0)) {
    const north = Math.cos(t.a) > 0
    const next = north
      ? km.findIndex((d) => d >= t.d - 14)
      : km.reduce((best, d, i) => (d <= t.d + 14 ? i : best), -1)
    if (next < 0) return 'Turning point ahead'
    const gap = Math.abs(t.d - km[next])
    return (
      stops[next] +
      ' · ' +
      (gap <= 14
        ? north
          ? 'Park left'
          : 'Park right'
        : Math.round(gap) + ' m')
    )
  }
  if (t.condition < 40) return 'Condition low · Visit Afran Sheikh Sujan'
  if (t.free && t.mode === 'drive')
    return t.d > routeMark(1745)
      ? 'Next · Bholaganj Sada Pathor'
      : 'Free Drive · Explore Sylhet'
  if (t.mode === 'walk') {
    const p = places.reduce((a, b) =>
      distance(a.x, a.d) < distance(b.x, b.d) ? a : b,
    )
    return distance(p.x, p.d) < 24
      ? p.label + ' · ' + Math.round(distance(p.x, p.d)) + ' m'
      : vehicleName() + ' · ' + Math.round(distance(t.x, t.d)) + ' m'
  }
  if (t.mode === 'sit') return 'Enjoy the view'
  if (t.d < 30 && !has('plan')) return 'Park & exit · Visit Pial on the left'
  if (t.d > 25 && t.d < routeMark(365) && !has('leaves'))
    return 'Malnicherra Tea · ' + Math.round(routeMark(390) - t.d) + ' m'
  if (t.d > routeMark(475) && t.d < routeMark(665)) return 'Left · Hill track   /   Right · Paved'
  if (t.d > routeMark(660) && t.d < routeMark(1000)) return 'Jaintapur Bazar ahead · L for low range'
  if (t.d > routeMark(1750))
    return has('sleep')
      ? 'Next · Bholaganj Sada Pathor'
      : 'Camp on the left · Exit to set up'
  const i = [1, 3, 4, 5].find((k) => km[k] + 14 >= t.d) ?? 5
  return (
    stops[i] +
    ' · ' +
    (km[i] > t.d + 12
      ? Math.round(km[i] - t.d) + ' m'
      : i === 3 && t.parcel === 'active'
        ? 'Deliver to Rana Shanto'
        : 'Park & explore')
  )
}
function portrait(id: number, custom = true) {
  const pic = document.createElement('div')
  pic.className = 'portrait'
  pic.style.backgroundPosition =
    ((id % 4) * 100) / 3 + '% ' + Math.floor(id / 4) * 100 + '%'
  if (custom && id >= 6 && photographer.image) {
    pic.style.background = 'center / cover url(' + photographer.image + ')'
  }
  return pic
}
function cosmeticDamage() {
  return Object.values(traffic.damage).some(Boolean)
}
const repairPrice = () => t.free ? 'Free' : repairCost + ' credits'
function repairNow(onSuccess?: () => void) {
  const result = repairVehicle(t, cosmeticDamage())
  if (result === 'healthy') return toast('Vehicle is already in good condition')
  if (result === 'insufficient') return toast('Repair needs ' + repairCost + ' credits · Not enough credits')
  traffic.clearDamage()
  save()
  if (onSuccess) onSuccess()
  else update()
  toast('Vehicle repaired · Condition 100%' + (t.free ? '' : ' · −' + repairCost + ' credits'))
}
function updateRepair() {
  const b = document.getElementById('roadsideRepair') as HTMLButtonElement | null
  if (!b) return
  b.hidden = t.condition >= 100 && !cosmeticDamage()
  hud.classList.toggle('repair-active', !b.hidden)
  if (b.hidden) return
  // Put the CTA immediately below an expanded checkpoint instead of letting
  // its button cover the repair action on compact portrait phones.
  const gate = document.getElementById('storyGate')
  if (innerWidth <= 420 && innerHeight > innerWidth && gate && !gate.hidden &&
      hud.classList.contains('gate-expanded')) {
    const top = Math.round(gate.getBoundingClientRect().bottom + 8) + 'px'
    if (b.style.getPropertyValue('--roadside-top') !== top)
      b.style.setProperty('--roadside-top',top)
  }
  const state = t.condition < 100 ? 'Condition ' + Math.ceil(t.condition) + '%' : 'Body damage'
  const label = 'Repair · ' + repairPrice()
  const value = label + ' | ' + state
  if (b.dataset.state === value) return
  b.dataset.state = value
  b.innerHTML = icon('Wrench') + '<span><strong>' + label + '</strong><small>' + state + '</small></span>'
  b.setAttribute('aria-label', 'Roadside repair, ' + repairPrice() + ', ' + state)
  b.title = 'Repair vehicle here · ' + repairPrice()
}
function controls() {
  hud.classList.toggle('drive-hud', t.mode === 'drive')
  hud.classList.remove('gate-expanded')
  hud.innerHTML =
    '<div class="nav"><div id="routeInfo"></div></div><div class="right-hud"><div class="cluster" id="buttons"></div>' +
    '<div class="trip-status" aria-label="Trip resources">' +
    '<div class="trip-resource cash-resource">' +
    icon('Wallet') +
    '<div><span>Cash</span><b id="hudCash"></b></div></div>' +
    '<div class="trip-resource fuel-resource" id="hudFuelCard">' +
    icon('Fuel') +
    '<div><span>Fuel</span><b id="hudFuel"></b></div></div>' +
    '</div></div><div class="meters"></div><div class="touch" id="left" style="left:2vw"></div><div class="touch" id="right" style="right:2vw"></div>'
  if (t.mode === 'drive') {
    const meters = hud.querySelector('.meters')!
    meters.classList.add('driving-meter')
    meters.innerHTML =
      '<div class="drive-dial">' +
      '<svg class="drive-ring" viewBox="0 0 120 120" aria-hidden="true">' +
      '<path class="speed-track" pathLength="100" d="M24 96 A51 51 0 1 1 96 96"/>' +
      '<path class="speed-ticks" pathLength="100" d="M28 92 A45.3 45.3 0 1 1 92 92"/>' +
      '<path id="driveSpeedArc" pathLength="100" d="M24 96 A51 51 0 1 1 96 96"/>' +
      '<path class="rpm-track" pathLength="100" d="M33 93 A39 39 0 0 1 87 93"/>' +
      '<path id="driveRpmArc" pathLength="100" d="M33 93 A39 39 0 0 1 87 93"/>' +
      '</svg>' +
      '<div class="drive-gears"><b id="driveGear">P</b><small id="driveRange">4H</small></div>' +
      '<div class="drive-speed"><strong id="driveSpeed">0</strong><small id="driveUnit">KM/H</small></div>' +
      '<div class="drive-rpm"><strong id="driveRpm">0</strong><span> RPM</span></div>' +
      '</div><div class="drive-throttle"><div><span>THROTTLE</span><b id="driveThrottle">0%</b></div><div class="throttle-track" aria-hidden="true"><i id="driveThrottleFill"></i></div></div>' +
      '<small id="driveSurface" class="drive-surface">Asphalt</small>'
  }
  if (t.mode !== 'drive')
    hud
      .querySelector('.meters')!
      .before(portrait(blazer(has('blazer')) ? 7 : 6))
  const add = (
    name: Parameters<typeof icon>[0],
    label: string,
    fn: () => void,
  ) => {
    const b = button(icon(name), fn, 'round', $('buttons'))
    b.title = label
    b.setAttribute('aria-label', label)
  }
  add('Compass', 'Explore', explore)
  add('Map', 'Map', () => map())
  add('BookOpen', 'Diary', diary)
  add('Backpack', 'Inventory', bag)
  if (t.mode === 'drive') add('Camera', 'Camera', camera)
  else add('Camera', 'Take photo', photo)
  add('Pause', 'Pause', pause)
  const repair = button('', () => repairNow(), 'roadside-repair', hud.querySelector<HTMLElement>('.right-hud')!)
  repair.id = 'roadsideRepair'
  repair.hidden = true
  if (!t.free && frontier(t) < chapters.length) {
    const book = button(
      '',
      hints,
      'assignment',
      hud.querySelector<HTMLElement>('.nav')!,
    )
    book.id = 'brief'
    book.title = 'Photo hints'
    const gate = button('', hints, 'story-gate', hud)
    gate.id = 'storyGate'
    gate.hidden = true
  }
  const mini = button('<canvas id="minimapCanvas" width="256" height="256" aria-hidden="true"></canvas><small id="minimapDistance"></small>', () => map(), 'minimap', hud)
  mini.id = 'minimap'
  mini.setAttribute('aria-label','Live minimap · Open full route map')
  mini.title='Live minimap · Open map'
  const prompt = button('', interact, 'prompt', hud)
  prompt.id = 'prompt'
  if (t.mode === 'walk') {
    const pad = button('<span></span>', () => {}, 'stick', $('left'))
    pad.setAttribute('aria-label', 'Walk')
    const move = (e: PointerEvent) => {
      if (!pad.hasPointerCapture(e.pointerId)) return
      const b = pad.getBoundingClientRect(),
        x = (e.clientX - b.x - b.width / 2) / (b.width * 0.34),
        y = (e.clientY - b.y - b.height / 2) / (b.height * 0.34)
      const n = Math.max(1, Math.hypot(x, y))
      stickX = x / n
      stickY = -y / n
      ;(pad.firstChild as HTMLElement).style.transform =
        'translate(' +
        stickX * b.width * 0.34 +
        'px,' +
        -stickY * b.height * 0.34 +
        'px)'
    }
    pad.onpointerdown = (e) => {
      pad.setPointerCapture(e.pointerId)
      move(e)
    }
    pad.onpointermove = move
    pad.onlostpointercapture = () => {
      stickX = stickY = 0
      ;(pad.firstChild as HTMLElement).style.transform = ''
    }
    const run = button(
      'Run',
      () => {
        runningOnFoot = !runningOnFoot
        run.classList.toggle('held', runningOnFoot)
      },
      '',
      $('right'),
    )
    button(
      '↻',
      () => {
        t.pa += Math.PI
      },
      '',
      $('right'),
    ).title = 'Turn view around'
  }
  if (t.mode === 'drive' || t.mode === 'boat')
    for (const [id, n] of [
      ['left', 'ChevronLeft'],
      ['right', 'ChevronRight'],
      ['back', 'ArrowDown'],
      ['forward', 'ArrowUp'],
    ] as const) {
      const b = button(
        icon(n),
        () => {},
        '',
        $(id === 'left' || id === 'right' ? 'left' : 'right'),
      )
      b.setAttribute('aria-label', id)
      b.onpointerdown = (e) => {
        b.setPointerCapture(e.pointerId)
        held.add(id)
        b.classList.add('held')
      }
      b.onlostpointercapture = () => {
        held.delete(id)
        b.classList.remove('held')
      }
    }
  if (t.mode === 'drive' || t.mode === 'boat') {
    const hand = button(
      t.mode === 'boat' ? 'Stop' : 'P',
      () => {},
      '',
      $('right'),
    )
    hand.title = 'Hold to brake'
    hand.onpointerdown = (e) => {
      auto = false
      hand.setPointerCapture(e.pointerId)
      held.add('brake')
    }
    hand.onlostpointercapture = () => held.delete('brake')
    if (t.mode === 'drive')
      button(
        t.crawl ? 'Crawl' : t.low ? '4L' : '4H',
        () => {
          cycleRange(t)
          controls()
        },
        '',
        $('left'),
      )
    if (opt.auto && t.mode === 'drive')
      button(
        auto ? 'Stop' : 'Auto',
        () => {
          auto = !auto
          controls()
        },
        '',
        $('right'),
      )
  }
  update()
}
const creditFormat = new Intl.NumberFormat('en-US')
function updateGate() {
  const gate = document.getElementById('storyGate')
  if (!gate) return
  const left = boundary(t) - focusD()
  gate.hidden = !Number.isFinite(left) || left > 80
  const near = !gate.hidden && left <= 12
  hud.classList.toggle('gate-expanded', near)
  if (gate.hidden) return
  const z = frontier(t)
  const list = earned(t,z)
  const remaining = chapters[z].length - list.length
  const stopped = left <= 1
  const key = [z, list.map(f=>f.task).join(','), stopped ? 0 : Math.ceil(left), near].join('-')
  if (gate.dataset.state === key) return
  gate.dataset.state = key
  gate.classList.toggle('at-limit', stopped)
  gate.classList.toggle('near-gate', near)
  gate.innerHTML =
    '<span class="gate-eyebrow"><span aria-hidden="true">⚠</span> ' +
    (stopped ? 'ZONE LOCKED' : 'LOCKED ROAD AHEAD · ' + Math.ceil(left) + ' M') + '</span>' +
    (near ? '<strong class="gate-heading">Complete your photos first</strong>' : '') +
    '<span class="gate-description">Take ' + remaining + (remaining === 1 ? ' more photo' : ' more photos') +
    ' at ' + stops[z] + ' to unlock ' + stops[z+1] + '.</span>' +
    (near ? '<span class="gate-tasks">' + chapters[z].map((v,i) => {
      const done = list.some(f => f.task === i)
      const position = (i*50) + '% ' + (z/(chapters.length-1)*100) + '%'
      return '<span class="gate-task mission-step' + (done?' completed':'') + '" data-completed="'+done+'">' +
        '<span class="mission-check" aria-hidden="true">' +(done?'✓':'')+'</span>' +
        '<span class="mission-reference" aria-hidden="true" style="background-position:'+position+'"></span>' +
        '<span class="mission-title">'+v.title+'</span></span>'
    }).join('') + '</span><span class="gate-action">View missions &amp; hints →</span><small class="gate-footer">Reverse or turn back to the open zone</small>' : '')
  gate.setAttribute('aria-label', (stopped?'Zone locked. ':'Locked road ahead. ') + remaining + ' photos remaining. ' +
    chapters[z].map((v,i)=>v.title+': '+(list.some(f=>f.task===i)?'complete':'not complete')).join('. ')+'. Open photo hints.')
}

function update() {
  updateGate()
  updateRepair()
  const mini = document.getElementById('minimapCanvas') as HTMLCanvasElement | null
  if (mini) {
    drawMinimap(mini,t)
    const label = $('minimapDistance')
    const gap=Math.abs(t.gps-focusD())
    const text=t.gps >= 0 ? (gap>=1000 ? (gap/1000).toFixed(1)+' KM' : Math.round(gap)+' M') : 'LIVE MAP'
    if(label.textContent!==text)label.textContent=text
  }
  const cash = $('hudCash'),
    fuel = $('hudFuel'),
    card = $('hudFuelCard')
  const credits = creditFormat.format(t.money)
  const percent = Math.ceil(clamp(t.fuel, 0, 100))
  if (cash.textContent !== credits) {
    cash.textContent = credits
    cash.parentElement!.parentElement!.setAttribute(
      'aria-label',
      credits + ' credits',
    )
  }
  if (fuel.textContent !== percent + '%') {
    fuel.textContent = percent + '%'
    card.dataset.level =
      percent <= 20 ? 'low' : percent <= 35 ? 'reserve' : 'normal'
    card.setAttribute('aria-label', 'Vehicle fuel ' + percent + '%')
  }
  const brief = $('brief')
  if (brief) {
    const z = Math.min(zone(), frontier(t)),
      list = earned(t, z)
    const key = z + '-' + list.map(f => f.task).join(',')
    if (brief.dataset.key !== key) {
      brief.dataset.key = key
      brief.setAttribute('aria-label', 'Photography tasks, ' + list.length + ' of 3. ' +
        chapters[z].map((v, i) => v.title + ': ' +
          (list.some(f => f.task === i) ? 'complete' : 'not complete')).join('. ') + '. Open photo hints.')
      brief.innerHTML =
        '<div class="mission-header"><strong>Photography tasks</strong><b>' +
        list.length +
        '/3</b></div><small class="mission-zone">' +
        stops[z] +
        ' · Photo hints ↗</small>' +
        chapters[z]
          .map((v, i) => {
            const done = list.some((f) => f.task === i)
            const position = (i * 50) + '% ' + (z / (chapters.length - 1) * 100) + '%'
            return '<span class="mission-step' + (done ? ' completed' : '') +
              '" data-completed="' + done + '"><span class="mission-check" aria-hidden="true">' +
              (done ? '✓' : '') + '</span><span class="mission-reference" aria-hidden="true" style="background-position:' +
              position + '"></span><span class="mission-title">' + v.title + '</span></span>'
          })
          .join('') +
        (list.length === 3
          ? '<small>Next · ' + stops[frontier(t)] + '</small>'
          : '')
    }
  }
  const drive = t.mode === 'drive',
    deg = Math.round(
      ((((drive ? t.a : t.pa) + yaw) * 180) / Math.PI + 3600) % 360,
    ),
    dir = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW', 'N'][
      Math.round(deg / 45)
    ]
  $('routeInfo').innerHTML =
    '<small>Day ' +
    t.day +
    ' · ' +
    clock() +
    ' &nbsp; ' +
    dir +
    ' ' +
    deg +
    '° · ' +
    (rainAt(t) ? 'Rain' : mist(t) > 0.35 ? 'Fog' : stops[zone()]) +
    '</small><br>' +
    objective()
  if (drive) {
    const { throttle, brake } = controlsInput()
    const operable = t.fuel > 0 && depthAt(t.x, t.d, rainAt(t)) <= wading[opt.vehicle]
    const rpm = operable ? Math.round(engineRPM() / 50) * 50 : 0
    const maxRpm = opt.vehicle === 1 ? 5800 : motors[opt.vehicle].up + 700
    const pressure = brake || t.v * throttle < 0 ? 0 : Math.round(Math.abs(throttle) * 100)
    const moving = Math.abs(t.v) >= 0.14
    const gear = !moving ? 'P' : t.v < 0 ? 'R' : t.low || t.crawl ? 'D1' : gearLabel(t.v, false)
    const set = (id: string, value: string) => {
      const el = $(id)
      if (el.textContent !== value) el.textContent = value
    }
    set('driveSpeed', String(Math.round(Math.abs(t.v) * (opt.speedUnit === 'mph' ? 2.236936 : 3.6))))
    set('driveUnit', opt.speedUnit.toUpperCase())
    set('driveRpm', creditFormat.format(rpm))
    set('driveGear', gear)
    set('driveRange', (t.crawl ? 'CRAWL' : t.low ? '4L' : '4H') + (t.locked ? ' · LOCK' : ''))
    set('driveThrottle', pressure + '%')
    set('driveSurface', (brake ? 'BRAKE · ' : '') + surface(t.x, t.d, rainAt(t)))
    // Speed sweep is scaled to the normal paved-road limit (24 m/s).
    $('driveSpeedArc').style.strokeDasharray = clamp(Math.abs(t.v) / 24 * 100, 0, 100) + ' 100'
    $('driveRpmArc').style.strokeDasharray = clamp(rpm / maxRpm * 100, 0, 100) + ' 100'
    $('driveThrottleFill').style.width = pressure + '%'
  } else {
    hud.querySelector('.meters')!.innerHTML =
      t.mode === 'boat'
        ? '<b>' +
          Math.round(Math.abs(t.boatSpeed) * 3.6) +
          '</b><small>km/h · Boat<br>' +
          vehicleName() +
          ' · ' +
          Math.round(distance(t.x, t.d)) +
          ' m</small>'
        : '<small>Phone ' + Math.ceil(t.phone) + '% ☏</small>'
  }
  const n = nearest(),
    pr = $('prompt')
  pr.hidden = false
  pr.style.display = 'flex'
  const msg =
    t.mode === 'boat'
      ? nearLanding(t)
        ? Math.abs(t.boatSpeed) > 0.85
          ? 'Slow down'
          : 'Go ashore'
        : ''
      : canBoard(t)
        ? 'Board boat'
        : drive
          ? Math.abs(t.v) < 0.65
            ? facingEnd(t)
              ? 'Turn around'
              : 'Exit ' + vehicleName()
            : ''
          : t.mode === 'sit'
            ? 'At the bench'
            : n === -2
              ? 'Enter ' + vehicleName()
              : n >= 0
                ? names[n]
                : ''
  if (
    t.mode === 'sit' &&
    t.camp &&
    Math.abs(t.pd - t.camp) < 5 &&
    t.px > road(t.camp)
  ) {
    pr.textContent = opt.keys.interact.toUpperCase() + ' · Stand up'
  } else if (msg)
    pr.textContent = opt.keys.interact.toUpperCase() + '  ·  ' + msg
  else pr.style.display = 'none'
  hud.classList.toggle('inside', inSeat())
}
function stop() {
  paused = true
  held.clear()
  stickX = stickY = 0
  runningOnFoot = false
  auto = false
  mix()
  save()
}
function resume() {
  if (opt.vehicle === 7 && !t.free && !has('cng')) {
    panel(
      'Buy a CNG?',
      t.money +
        ' credits · Own the Sylhet CNG for this journey. All other vehicles are included. Free Drive includes every vehicle.',
      () => {
        opt.vehicle = 0
        commit()
        resume()
      },
    )
    button(
      'Buy CNG · 1,200',
      () => {
        if (!pay(t, 1200)) return toast('Not enough credits')
        mark('cng')
        resume()
      },
      'primary',
    )
    button('Use Tamar 4×4', () => {
      opt.vehicle = 0
      commit()
      resume()
    })
    return
  }
  menu.innerHTML = ''
  if (Math.abs(focusD() - routeMark(6350)) > 80 || t.mode === 'drive') binocular = false
  hud.classList.toggle('binocular', binocular)
  paused = false
  last = performance.now()
  prior = previousPose(t)
  carry = 0
  held.clear()
  stickX = stickY = 0
  runningOnFoot = false
  controls()
  save()
}
function panel(
  title: string,
  desc = '',
  back = resume,
  tag = 'River to Ridge',
) {
  stop()
  dialog(title, back, desc, tag)
}
function pause() {
  panel(
    'Paused',
    photographer.name +
      ' · ' +
      stops[zone()] +
      ' · Day ' +
      t.day +
      ' · ' +
      clock(),
  )
  const row = document.createElement('div')
  row.className = 'row outfit pause-profile'
  row.append(portrait(blazer(has('blazer')) ? 7 : 6))
  $('choices').append(row)
  button(
    icon('Shirt')+' '+(blazer(has('blazer')) ? 'Wear mint T-shirt' : 'Wear pinstripe blazer'),
    () => {
      const suit = blazer(has('blazer'))
      if (photographer.outfit !== 'Journey outfit')
        persist({ ...photographer, outfit: 'Journey outfit', shirt: '#67b7a6' })
      if (suit) t.flags = t.flags.filter((f) => f !== 'blazer')
      else mark('blazer')
      pause()
    },
    '',
    row,
  )
  button(icon('UserRound')+' Edit photographer', () => {
    panel(
      'Photographer profile',
      'Personalise both modes on this browser. Photos stay on this device.',
      pause,
      'Personalise',
    )
    editProfile(
      $('choices'),
      portrait(blazer(has('blazer')) ? 7 : 6, false),
      pause,
      has('blazer'),
    )
  },'',row)
  const actions=document.createElement('div')
  actions.className='pause-grid'
  $('choices').append(actions)
  button(icon('Play')+' Resume', resume, 'primary',actions)
  button(icon('Compass')+' Explore & local requests', explore,'',actions)
  button(icon('Map')+' Map & route', map,'',actions)
  button(icon('BookOpen')+' Journey diary', diary,'',actions)
  button(icon('Backpack')+' Backpack & vehicle', bag,'',actions)
  const service = button(icon('Wrench')+' Roadside repair · ' + repairPrice(), () => repairNow(pause), '', actions)
  service.id = 'pauseRepair'
  service.title = 'Repair anywhere; vehicle and mission position unchanged'
  service.setAttribute('aria-label', 'Roadside repair · ' + repairPrice())
  button(
    icon('RotateCcw')+' Recover ' +
      vehicleName() +
      ' · ' +
      (t.free || !t.fuel ? 'Free' : Math.min(50, t.money)),
    () => {
      recover(t)
      yaw = pitch = 0
      resume()
    },'',actions,
  )
  button(icon('Settings')+' Settings', () => settings(pause),'',actions)
  button(icon('LogOut')+' Save & return to title', async () => {
    running = false
    await write(t).catch(() => toast('Save failed'))
    home()
  },'',actions)
}
function map(search = false) {
  panel(
    t.phone ? 'Route map' : 'Paper map',
    'Sylhet, Bangladesh · Fictional route\n' + (routeEnd / 1000).toFixed(1) + ' km · Surma Ghat to Lawachara · Estimated range ' +
      (t.fuel / 21).toFixed(1) +
      ' km\nJaintapur Ridge splits at ' + routeMark(510) + ' m. The paved road bends east. The shorter western track turns muddy in rain. Amber lines show forest trails. W marks steep winch climbs. Tap a trail or its name below to route to the closer entrance.',
  )
  if (!t.free && frontier(t) < km.length - 1) {
    const desc = document.createElement('strong')
    desc.textContent =
      'Complete all three ' +
      stops[frontier(t)] +
      ' photos to open ' +
      stops[frontier(t) + 1] +
      '.'
    $('choices').append(desc)
  }
  const strip = document.createElement('div')
  strip.className = 'sylhet'
  strip.textContent = bengali.join('  •  ')
  $('choices').append(strip)
  const c = document.createElement('canvas')
  c.id = 'map'
  c.width = 760
  c.height = 820
  $('choices').append(c)
  const g = c.getContext('2d')!
  const X = (x: number) => 109 + x * 0.72,
    Y = (d: number) => 778 - d * (740 / routeEnd)
  for (const path of [base, road]) {
    g.beginPath()
    for (let d = 0; d <= routeEnd; d += 5) g.lineTo(X(path(d)), Y(d))
    g.lineWidth = 8
    g.strokeStyle = path === road ? '#305448' : '#b0773d'
    g.stroke()
  }
  if (t.gps >= 0) {
    g.beginPath()
    for (let d = Math.min(focusD(), t.gps); d <= Math.max(focusD(), t.gps); d++)
      g.lineTo(X(t.job === 3 && d > routeMark(510) && d < routeMark(1020) ? base(d) : road(d)), Y(d))
    g.strokeStyle = '#eb8424'
    g.lineWidth = 9
    g.stroke()
  }
  for (const [a, b] of shortcuts) {
    g.beginPath()
    for (let d = a; d <= b; d += 2) g.lineTo(X(base(d)), Y(d))
    g.strokeStyle = '#ad7438'
    g.lineWidth = 5
    g.stroke()
  }
  function entrance(p: (typeof spurs)[number]) {
    return Math.abs(focusD() - p.start) <= Math.abs(focusD() - p.end)
      ? p.start
      : p.end
  }
  for (const [i, p] of spurs.entries()) {
    g.beginPath()
    for (let d = p.start; d <= p.end; d += 2) g.lineTo(X(trailX(d)), Y(d))
    g.lineJoin = 'round'
    const active = t.gps === p.start || t.gps === p.end
    g.strokeStyle = active ? '#953622' : '#794719'
    g.lineWidth = 9
    g.stroke()
    g.strokeStyle = active ? '#ff7131' : '#ffbf52'
    g.lineWidth = 5
    g.stroke()
    const mid = (p.start + p.end) / 2
    const crest = climbs[i]
    if (crest.loose) {
      g.fillStyle = '#993c20'
      g.beginPath()
      g.arc(X(trailX(crest.at)), Y(crest.at), 10, 0, Math.PI * 2)
      g.fill()
      g.fillStyle = '#fff8dd'
      g.font = 'bold 15px sans-serif'
      g.fillText('W', X(trailX(crest.at)) - 7, Y(crest.at) + 5)
    }
    g.fillStyle = active ? '#953622' : '#603714'
    g.beginPath()
    g.moveTo(X(trailX(mid)), Y(mid))
    g.lineTo(294, Y(mid))
    g.lineWidth = 1.5
    g.strokeStyle = g.fillStyle
    g.stroke()
    g.beginPath()
    g.arc(294, Y(mid), 17, 0, 7)
    g.fill()
    g.fillStyle = '#fff6de'
    g.font = 'bold 19px sans-serif'
    g.fillText('T' + (i + 1), 282, Y(mid) + 7)
  }
  km.forEach((d, i) => {
    const locked = !t.free && i > frontier(t)
    g.fillStyle = locked ? '#826f61' : '#203c34'
    g.beginPath()
    g.arc(X(road(d)), Y(d), 10, 0, 7)
    g.fill()
    g.font = 'bold 22px sans-serif'
    g.fillText(
      (locked ? 'LOCK · ' : has('visit' + i) ? '✓ ' : '') +
        stops[i] +
        '   ' +
        d +
        ' m',
      326,
      Y(d) + 7,
      423,
    )
  })
  if (search === true && !t.free && frontier(t) < km.length) {
    const z=frontier(t)
    for (const [i,s] of chapters[z].entries()) {
      if (earned(t,z).some(f=>f.task===i)) continue
      const d=locate(s,t).d
      g.fillStyle = '#00958244'
      g.strokeStyle = '#007261'
      g.lineWidth = 2
      g.beginPath()
      g.ellipse(X(road(d)), Y(d), 24, 9, 0, 0, Math.PI * 2)
      g.fill()
      g.stroke()
    }
  }
  g.fillStyle = '#e45111'
  g.beginPath()
  g.arc(X(t.mode === 'drive' ? t.x : t.px), Y(focusD()), 14, 0, 7)
  g.fill()
  const closest = (list: number[]) =>
    list.reduce((a, b) =>
      Math.abs(a - focusD()) < Math.abs(b - focusD()) ? a : b,
    )
  const fuel = closest(fuelStops),
    site = closest([routeMark(1770), routeMark(6350)])
  for (const [name, d, color] of [
    ['F', fuel, '#006e62'],
    ['C', site, '#a1551a'],
    [
      '!',
      t.job < 0 ? -1 : t.stage ? jobs[t.job].to : jobs[t.job].from,
      '#bc3225',
    ],
    ['◎', t.gps, '#b83228'],
  ] as const) {
    if (d < 0) continue
    g.fillStyle = color
    g.font = 'bold 28px sans-serif'
    g.fillText(
      name,
      name === 'F'
        ? 15
        : name === 'C'
          ? 44
          : name === '!'
            ? 75
            : X(road(d)) - 12,
      Y(d) + 9,
    )
  }
  c.onclick = (e) => {
    const d =
      ((778 -
        ((e.clientY - c.getBoundingClientRect().top) * 820) / c.clientHeight) *
        routeEnd) /
      740
    const x =
      ((e.clientX - c.getBoundingClientRect().left) * 760) / c.clientWidth
    if (x < 322) {
      const badge = spurs.find(
        (p) => Math.hypot(x - 294, Y((p.start + p.end) / 2) - Y(d)) < 25,
      )
      if (badge) return pin(entrance(badge))
      for (const p of spurs) {
        for (let z = p.start; z <= p.end; z += 2)
          if (
            Math.hypot(X(trailX(z)) - x, Y(z) - Y(d)) < 21 &&
            x > X(road(d)) + 16
          )
            return pin(entrance(p))
      }
    }
    pin(km.reduce((a, b) => (Math.abs(a - d) < Math.abs(b - d) ? a : b)))
  }
  for (const [i, p] of spurs.entries()) {
    const d = entrance(p)
    button(
      'T' +
        (i + 1) +
        ' · ' +
        p.name +
        ' · ' +
        (trailLength(p) / 1000).toFixed(2) +
        ' km · GPS ' +
        d +
        ' m',
      () => pin(d),
    )
  }
  button('F · Nearest fuel · ' + fuel + ' m', () => pin(fuel))
  button('C · Nearest camp · ' + site + ' m', () => pin(site))
  button('! · Local requests', jobsPanel)
  if (t.gps >= 0) button('Clear GPS', () => pin(-1))
  button('Back to the valley', resume, 'primary')
}
function pin(d: number) {
  if (d > boundary(t))
    return toast(
      'Locked · Complete the three ' + stops[frontier(t)] + ' photos first',
    )
  t.gps = d
  resume()
  toast(d < 0 ? 'GPS off' : 'Route set · ' + d + ' m')
}
function navigation() {
  const gap = t.gps - focusD()
  return t.gps < 0
    ? ''
    : Math.abs(gap) < 15
      ? 'At marker · Explore'
      : (gap > 0 ? 'N ↑ ' : 'S ↓ ') +
        Math.round(Math.abs(gap)) +
        ' m · ' +
        (stops[km.indexOf(t.gps)] ||
          spurs.find((p) => p.start === t.gps || p.end === t.gps)?.name ||
          'Waypoint')
}
function jobsPanel() {
  panel(
    'Local requests',
    'Day ' +
      t.day +
      ' · ' +
      t.money +
      ' credits\nOptional jobs refresh at midnight. Your accepted job travels with you.',
    explore,
  )
  if (t.job >= 0) {
    const j = jobs[t.job],
      d = t.stage ? j.to : j.from
    const p = document.createElement('p')
    p.textContent =
      j.name +
      ' · +' +
      j.reward +
      '\n' +
      (t.job === 3
        ? 'Western mud track'
        : t.job === 5
          ? 'Take the western fork at ' + routeMark(1920).toLocaleString('en-US') + ' m'
          : stops[km.indexOf(d)] || 'Main road') +
      ' · ' +
      d +
      ' m'
    $('choices').append(p)
    button(
      t.stage ? j.finish : j.action,
      () => {
        const msg = work(t)
        resume()
        toast(msg)
      },
      'primary',
    )
    button('Navigate to ' + d + ' m', () => pin(d))
    button('Release job', () => {
      t.job = -1
      t.stage = 0
      t.gps = -1
      jobsPanel()
    })
  } else
    for (const i of offers(t)) {
      const j = jobs[i],
        done = has('paid' + t.day + '-' + i)
      button(
        (done ? '✓ ' : '') + j.name + ' · ' + j.from + ' m · +' + j.reward,
        () => {
          if (accept(t, i)) jobsPanel()
        },
      ).disabled = done
    }
  button('Back to the valley', resume)
}
function relax() {
  resume()
  hud.hidden = true
  const restoreHud = () => {
    hud.hidden = false
    window.removeEventListener('pointerdown', restoreHud, true)
    window.removeEventListener('keydown', restoreHud, true)
  }
  window.addEventListener('pointerdown', restoreHud, true)
  window.addEventListener('keydown', restoreHud, true)
}
function camp(d: number) {
  const near = Math.hypot(t.x - road(d), t.d - d) < 24
  panel(
    d === routeMark(1770) ? 'Bichanakandi camp' : 'Hakaluki camp',
    !near
      ? 'Bring your vehicle within 24 m of camp.'
      : 'The clearing is 10 m east of the road. Unpack the boot, set out a chair and cook on the stove.',
    explore,
  )
  if (!near) return
  if (t.mode === 'drive' && Math.abs(t.v) > 0.65) {
    button('Stop before opening the boot', resume)
    return
  }
  if (d === routeMark(6350) && !has('haorPermit')) {
    button('Unlock lakeside camp · 250', () => {
      if (!pay(t, t.free ? 0 : 250)) return toast('Not enough credits')
      mark('haorPermit')
      camp(d)
    })
    return
  }
  if (!t.camp) {
    button(
      'Open boot',
      () => {
        t.camp = d
        camp(d)
      },
      'primary',
    )
    return
  }
  if (t.camp !== d) {
    button('Locate your camp', () => pin(t.camp))
    return
  }
  for (const [key, name] of [
    ['pitched', 'Pitch tent'],
    ['chair', 'Unfold chair'],
    ['stove', 'Set out stove'],
  ]) {
    if (!has(key))
      button(
        name +
          (key === 'stove' && !has('boughtStove') && !t.free
            ? ' · Buy for 120'
            : ''),
        () => {
          if (key === 'stove' && !has('boughtStove')) {
            if (!pay(t, t.free ? 0 : 120)) return toast('Not enough credits')
            mark('boughtStove')
          }
          mark(key)
          camp(d)
        },
      )
  }
  if (has('stove') && !has('fire'))
    button('Light stove', () => {
      mark('fire')
      camp(d)
    })
  if (has('fire')) {
    button('Boil tea', () => {
      t.water = 100
      mark('brew')
      resume()
      toast('Tea ready · Water restored')
    })
    button('Cook khichuri · 35', () => {
      if (!pay(t, 35)) return toast('Not enough credits')
      t.food = 100
      mark('khichuri')
      resume()
    })
  }
  if (has('chair') && t.mode !== 'sit')
    button('Sit by the stove', () => {
      t.px = road(d) + 9.76
      t.pd = d - 2.68
      t.mode = 'sit'
      t.pa = -Math.PI / 2
      yaw = 0
      resume()
    })
  if (has('pitched'))
    button('Sleep until dawn', () => {
      const wet = rainAt(t)
      const wake = () => {
        if (t.time >= 325) t.day++
        t.time = 325
        t.water = t.food = 100
        t.mode = 'walk'
        t.px = road(d) + 7
        t.pd = d
        mark('sleep')
        resume()
      }
      if (!wet || !opt.sound) return wake()
      let done = false
      function finish() {
        if (done) return
        done = true
        wake()
      }
      panel('Rain on canvas', 'Resting until 05:25…', finish)
      mix(undefined, 1 / 60, true, false, 0.55)
      button('Wake now', finish)
      window.setTimeout(() => {
        if ($('choices')?.querySelector('h2')?.textContent === 'Rain on canvas')
          finish()
      }, 4800)
    })
  button('Pack boot', () => {
    t.camp = 0
    t.flags = t.flags.filter(
      (k) => !['chair', 'pitched', 'stove', 'fire'].includes(k),
    )
    if (t.mode === 'sit') t.mode = 'walk'
    resume()
  })
  button('Return to camp', resume, 'primary')
}
function winch() {
  if (t.winch >= 0) {
    t.winch = -1
    toast('Winch released')
    return
  }
  if (Math.abs(t.v) > 0.6) return toast('Stop before attaching')
  const index = findAnchor(t)
  if (index < 0) return toast('Move within 24 m of a yellow-banded tree')
  auto = false
  t.winch = index
  toast('Cable attached · Brake to release')
}
function wheelView(side: number) {
  if (lightweight) return toast('Tyre cameras need 3D')
  cam = cam === side ? 0 : side
  yaw = pitch = 0
  toast(
    cam === 0
      ? 'Chase camera'
      : (side === 3 ? 'Left' : 'Right') + ' tyre · C to return',
  )
}
function trailPanel() {
  const a = findAnchor(t)
  panel(
    'Trail controls',
    vehicleName() +
      ' · ' +
      surface(t.x, t.d, rainAt(t)) +
      ' · ' +
      Math.round(depthAt(t.x, t.d, rainAt(t)) * 100) +
      ' cm water / ' +
      Math.round(wading[opt.vehicle] * 100) +
      ' cm limit\n' +
      t.psi +
      ' PSI · ' +
      Math.round(t.wear) +
      '% tyre wear · ' +
      Math.round(t.mudLevel * 100) +
      '% dirt\nLow pressure helps on soft ground. Lock improves uneven traction and widens turns. Use a yellow-banded tree for recovery.',
    resume,
    'Off road',
  )
  button('Range · ' + (t.crawl ? 'Crawl' : t.low ? '4L' : '4H'), () => {
    cycleRange(t)
    trailPanel()
  })
  button('Differential · ' + (t.locked ? 'Locked' : 'Open'), () => {
    t.locked = !t.locked
    trailPanel()
  })
  button('Pressure · ' + t.psi + ' PSI', () => {
    if (Math.abs(t.v) > 0.6) return toast('Park before changing pressure')
    t.psi = t.psi === 32 ? 24 : t.psi === 24 ? 18 : 32
    trailPanel()
  })
  button(
    t.winch >= 0
      ? 'Release winch'
      : a < 0
        ? 'Winch · No tree nearby'
        : 'Winch · Pull to tree ' +
          Math.ceil(Math.hypot(anchors[a].x - t.x, anchors[a].d - t.d)) +
          ' m',
    () => {
      resume()
      winch()
    },
  )
  if (!lightweight)
    for (const side of [3, 4])
      button(side === 3 ? 'Left tyre view' : 'Right tyre view', () => {
        resume()
        wheelView(side)
      })
  if (t.wear > 0)
    button('Replace tyres · ' + (t.free ? 'Free' : '180'), () => {
      if (Math.abs(t.v) > 0.6) return toast('Park to replace tyres')
      if (!pay(t, t.free ? 0 : 180)) return toast('Not enough credits')
      t.wear = 0
      t.psi = 32
      trailPanel()
    })
  button('Back to driving', resume, 'primary')
}
function glove() {
  panel(
    'Glovebox',
    vehicleName() +
      ' · ' +
      Math.round(t.fuel) +
      '% fuel · ' +
      Math.round(t.phone) +
      '% phone\n' +
      t.money +
      ' credits · ' +
      (t.charging ? 'USB connected' : 'USB idle'),
    explore,
  )
  button('Trail controls', trailPanel)
  button('GPS & stops', map)
  button(t.charging ? 'Disconnect phone' : 'Plug phone into car', () => {
    t.charging = !t.charging
    glove()
  })
  button('Headlights · ' + (t.lights ? 'On' : 'Auto'), () => {
    t.lights = !t.lights
    glove()
  })
  if (fuelStops.some((d) => Math.hypot(road(d) - t.x, d - t.d) < 19))
    button('Fill tank · ' + (t.free ? 'Free' : '220'), () => {
      if (t.fuel === 100) return toast('Tank full')
      if (pay(t, t.free ? 0 : 220)) {
        t.fuel = 100
        glove()
      } else toast('Not enough credits')
    })
  if (t.mudLevel > 0)
    button('Wash vehicle · ' + (t.free ? 'Free' : '30'), () => {
      if (pay(t, t.free ? 0 : 30)) {
        t.mudLevel = 0
        glove()
      } else toast('Not enough credits')
    })
  button('Backpack & supplies', bag)
  button('Close glovebox', resume, 'primary')
}
function explore() {
  const d = focusD(),
    stop = km[zone()],
    here = Math.abs(stop - d) < 33,
    boat = t.mode === 'boat'
  panel(
    'Explore',
    stops[zone()] +
      ' · ' +
      Math.round(d) +
      ' m · ' +
      clock() +
      '\n' +
      (navigation() || 'Choose your own pace.'),
    resume,
    'Sylhet  /  Day ' + t.day,
  )
  button(
    t.job >= 0
      ? jobs[t.job].name +
          ' · ' +
          (t.stage ? jobs[t.job].finish : jobs[t.job].action)
      : 'Local requests · 3 today',
    jobsPanel,
    'primary',
  )
  if (t.mode === 'drive') {
    button('Trail controls', trailPanel)
    button('Glovebox & fuel', glove)
  }
  if (here) {
    const info = document.createElement('p')
    info.textContent =
      (
        {
          [routeMark(2500)]: 'Walk onto the beach for a picnic, or row north to the stone island.',
          [routeMark(3350)]: 'Board the blue boat and follow the bird call into the trees.',
          [routeMark(4300)]: 'Walk into the estate to gather, roll and steep tea.',
          [routeMark(5250)]: 'Visit the café 11 m east of the sign or row from 17:15 to 19:00.',
          [routeMark(6350)]: 'Look west through binoculars on foot. Photograph sunrise between 05:00 and 06:30.',
        } as Record<number, string>
      )[stop] || ''
    if (info.textContent) $('choices').append(info)
  }
  if (t.mode === 'sit')
    button('Stand up', () => {
      t.mode = 'walk'
      resume()
    })
  if (!boat && here && (stop === routeMark(1770) || stop === routeMark(6350)))
    button('Boot & camping', () => camp(stop))
  if (!boat && treeDown(t) && Math.hypot(t.x - base(routeMark(770)), t.d - routeMark(770)) < 26)
    button('Move fallen branch', () => {
      mark('clear' + t.day)
      resume()
    })
  const collect = (
    key: string,
    label: string,
    action: () => void = () => {},
  ) => {
    if (!has(key))
      button(label, () => {
        action()
        mark(key)
        t.notes.push('Day ' + t.day + ' · ' + label)
        resume()
        toast('Journal updated')
      })
  }
  if (boat && Math.abs(d - routeMark(3350)) < 80) {
    if (distance(wildlife.x, wildlife.d) < 8)
      collect('kingfisher', 'Spot the kingfisher')
    else
      button(
        'Find the hidden bird · ' + bearing(wildlife.x, wildlife.d),
        () => {
          mark('birdHunt')
          resume()
        },
      )
  }
  if (boat && Math.abs(d - routeMark(2500)) < 80) {
    if (distance(island.x, island.d) < 13)
      collect('islet', 'Reach the white stone island')
    else
      button('Rocky island · ' + bearing(island.x, island.d), () => {
        mark('islandHunt')
        resume()
      })
  }
  if (!boat && here && stop === routeMark(2500) && t.mode === 'walk' && t.px < road(d) - 8)
    collect('picnic', 'Picnic by the Dhalai', () => {
      t.food = 100
    })
  if (here && stop === routeMark(4300) && t.mode === 'walk') {
    if (!has('harvest')) collect('harvest', 'Gather tea leaves')
    else if (!has('rolled')) collect('rolled', 'Roll and dry leaves')
    else
      collect('ownTea', 'Steep your own tea', () => {
        t.water = 100
      })
  }
  if (Math.abs(d - routeMark(5250)) < 80) {
    if (boat && t.time >= 1035 && t.time <= 1140)
      collect('sunset', 'Sunset cruise on the Sari')
    if (
      !boat &&
      t.mode === 'walk' &&
      Math.hypot(t.px - road(routeMark(5250)) - 11, d - routeMark(5250)) < 6
    )
      button('River café · Lemon tea · 45', () => {
        if (!pay(t, 45)) return toast('Not enough credits')
        mark('lemon')
        t.water = 100
        resume()
      })
  }
  if (Math.abs(d - routeMark(6350)) < 80 && t.mode !== 'drive') {
    button(binocular ? 'Lower binoculars' : 'Raise binoculars', () => {
      binocular = !binocular
      resume()
    })
    if (binocular && t.time > 300 && t.time < 1120)
      button('Identify the white birds', () => {
        panel(
          'Field guide',
          'Look for long necks and white plumage above the nets.',
          explore,
        )
        button('Little egret', () => {
          mark('egret')
          binocular = false
          resume()
          toast('Little egret · Added to passport')
        })
        button('Kingfisher', () => toast('Look for a larger white wader'))
      })
    if (t.time >= 300 && t.time <= 390) button('Photograph sunrise', photo)
  }
  if (t.mode === 'walk')
    for (const at of [routeMark(570), routeMark(2210), routeMark(3870), routeMark(7040)])
      if (distance(road(at) + 12, at) < 5)
        collect('lookout' + at, 'Discover viewpoint · ' + at + ' m')
  button('Map & GPS', () => map())
  button('Travel journal', diary)
  button('Hide HUD · tap or press a key to restore', relax)
  button('Back to the valley', resume)
}
function diary() {
  panel(
    'Travel journal',
    'Day ' +
      t.day +
      '   /   ' +
      (t.distance / 1000).toFixed(2) +
      ' km   /   ' +
      t.flags.filter((f) => f.startsWith('visit')).length +
      ' of ' +
      km.length +
      ' stamps',
    resume,
    photographer.name,
  )
  button(
    has('sylhet-photographer')
      ? '★ Sylhet Travel Photography Portfolio'
      : 'Gallery · ' + t.roll.length + ' photos',
    gallery,
    'primary',
  )
  if (!t.free && frontier(t) < km.length)
    button('Photography missions & hints', hints)
  const grid = document.createElement('div')
  grid.className = 'passport'
  for (const [i, name] of stops.entries()) {
    const card = button('', () => pin(km[i]), 'stamp', grid)
    card.innerHTML =
      '<small>' +
      (has('photo-' + i)
        ? '★ PHOTO BADGE'
        : !t.free && i > frontier(t)
          ? 'LOCKED'
          : has('visit' + i)
            ? '✓ VISITED'
            : '○ ' + (km[i] / 1000).toFixed(2) + ' KM') +
      '</small><strong>' +
      name +
      '</strong><span class="sylhet">' +
      bengali[i] +
      '</span>'
    card.classList.toggle('visited', has('visit' + i))
    card.style.backgroundPosition =
      'center,' + ((i * 19) % 100) + '% ' + (15 + ((i * 7) % 80)) + '%'
  }
  $('choices').append(grid)
  const record = document.createElement('p')
  const foods = [
    ['seven', 'Seven-layer tea'],
    ['satkora', 'Satkora curry'],
    ['khichuri', 'Khichuri'],
    ['lemon', 'Lemon tea'],
    ['ownTea', 'Estate tea'],
  ]
  record.textContent =
    'Tastes of Sylhet · ' +
    (foods
      .filter(([key]) => has(key))
      .map(([, name]) => name)
      .join(' • ') || 'Try the local tea') +
    '\n' +
    t.flags.filter((k) => k.startsWith('paid')).length +
    ' requests · ' +
    t.flags.filter((k) => k.startsWith('track')).length +
    ' tracks · ' +
    t.flags.filter((k) => k.startsWith('lookout')).length +
    ' viewpoints' +
    (has('egret') ? ' · Little egret' : '') +
    (has('sunrise') ? ' · Dawn at the haor' : '')
  $('choices').append(record)
  const album = document.createElement('div')
  album.className = 'album'
  for (const url of t.photos) {
    const img = document.createElement('img')
    img.src = url
    img.alt = 'Trip photo'
    album.append(img)
  }
  $('choices').append(album)
  const log = document.createElement('p')
  log.textContent = t.notes.slice(-16).reverse().join('\n')
  $('choices').append(log)
  button('Optional stamps & past entries', () =>
    panel(
      'Field notes',
      missions.map(([k, v]) => (has(k) ? '✓ ' : '○ ') + v).join('\n') +
        '\n' +
        t.notes.join('\n'),
      diary,
    ),
  )
  if (t.phone >= 1) {
    const input = document.createElement('textarea')
    input.placeholder = 'Write a memory…'
    input.maxLength = 250
    $('choices').append(input)
    button(
      'Add entry',
      () => {
        if (input.value.trim()) {
          t.notes.push('Day ' + t.day + ' · ' + input.value.trim())
          t.phone--
          diary()
        }
      },
      'primary',
    )
  }
  button('Take a photo', photo)
}
function shotLabel(f: Frame) {
  return f.task < 0 ? 'Field notes' : chapters[f.zone][f.task].title
}
function printCard(f: Frame, parent: HTMLElement, back: () => void) {
  const card = button('', () => detail(f, back), 'print', parent)
  const img = document.createElement('img')
  img.alt = shotLabel(f)
  img.loading = 'lazy'
  card.append(img, shotLabel(f))
  picture(f.id).then((pair) => {
    if (pair) img.src = pair.print
  })
}
function detail(f: Frame, back: () => void) {
  const e = f.settings,
    at =
      String(Math.floor(f.time / 60)).padStart(2, '0') +
      ':' +
      String(Math.floor(f.time % 60)).padStart(2, '0')
  panel(
    shotLabel(f),
    stops[f.zone] +
      ' · Day ' +
      f.day +
      ' · ' +
      at +
      ' · ' +
      Math.round(f.d) +
      ' m\n' +
      e.lens +
      ' ' +
      e.zoom.toFixed(1) +
      '× · ' +
      (e.auto ? 'Auto' : 'Manual') +
      ' · ' +
      e.filter +
      '\nFocus ' +
      e.focus +
      ' m · f/' +
      e.aperture +
      ' · 1/' +
      e.speed +
      ' s · ISO ' +
      e.iso +
      ' · ' +
      e.ev +
      ' EV · ' +
      e.balance +
      ' K',
    back,
    'Gallery',
  )
  const view = $('choices')
  picture(f.id).then((pair) => {
    if (!pair || !view.isConnected) return
    const img = new Image()
    img.src = pair.print
    img.className = 'photoFull'
    view.append(img)
    button('Save original JPEG', () =>
      download(pair.original, 'Sylhet-' + f.id + '.jpg'),
    )
    button('Save developed photo', () =>
      download(pair.print, 'Print-' + f.id + '.jpg'),
    )
  })
  button('Back', back)
}
function gallery() {
  const done = frontier(t) === km.length && !t.free
  panel(
    done ? 'Sylhet Travel Photography Portfolio' : 'Field gallery',
    t.roll.length + ' captures · Stored on this device',
    diary,
    done ? '★ Sylhet Photographer' : photographer.name,
  )
  if (done) button('Play journey recap', recap, 'primary')
  if (!t.free)
    for (const [i, place] of stops.entries()) {
      const list = earned(t, i)
      if (!list.length) continue
      const label = document.createElement('strong')
      label.textContent =
        (list.length === 3 ? '★ ' : '') + place + ' · ' + list.length + '/3'
      const row = document.createElement('div')
      row.className = 'prints'
      $('choices').append(label, row)
      list.forEach((f) => printCard(f, row, gallery))
    }
  const row = document.createElement('div')
  row.className = 'prints'
  $('choices').append(row)
  t.roll
    .filter((f) => f.task < 0)
    .reverse()
    .forEach((f) => printCard(f, row, gallery))
  button('Back to diary', diary)
}
function recap() {
  panel(
    'Sylhet Travel Photography Portfolio',
    '13 destinations · 39 assignments · ' + photographer.name,
    resume,
    '★ Sylhet Photographer',
  )
  const list = stops.flatMap((_, i) => earned(t, i))
  const stage = document.createElement('div')
  stage.className = 'recap'
  $('choices').append(stage)
  let i = 0,
    timer = 0
  async function play() {
    clearTimeout(timer)
    if (!stage.isConnected) return
    const f = list[i++],
      img = new Image()
    img.src = (await picture(f.id))?.print ?? ''
    if (!stage.isConnected) return
    const title = document.createElement('span')
    title.textContent = stops[f.zone] + ' · ' + shotLabel(f)
    stage.replaceChildren(img, title)
    if (i < list.length) timer = window.setTimeout(play, 3100)
  }
  play()
  button('View portfolio', gallery)
  button('Keep exploring', resume, 'primary')
}
function complete(z: number) {
  const next = z + 1
  panel(
    stops[z],
    next < km.length
      ? 'Next · ' +
          stops[next] +
          ' · ' +
          Math.ceil(km[next] - focusD()) +
          ' m north'
      : 'All 39 assignments complete · Sylhet Photographer',
    resume,
    '★ Zone badge · 3 / 3',
  )
  const row = document.createElement('div')
  row.className = 'prints'
  $('choices').append(row)
  earned(t, z).forEach((f) => printCard(f, row, () => complete(z)))
  if (next === km.length) button('Watch the journey recap', recap, 'primary')
  button(
    'Continue Journey',
    () => (next < km.length ? pin(km[next]) : recap()),
    'primary',
  )
  button('Keep exploring', resume)
}
function hints() {
  const z = Math.min(frontier(t), km.length - 1)
  panel(
    stops[z],
    (z === 0
      ? photographer.name +
        ' is travelling through Sylhet to make a photographic journal. Find a wild subject, a landmark and a detail of daily life at each stop.\n\n'
      : '') +
      chapters[z]
        .map(
          (s, i) =>
            (earned(t, z).some((f) => f.task === i) ? '✓ ' : '○ ') +
            s.title +
            '\n' +
            s.hint,
        )
        .join('\n\n') +
      '\n\nPark and step out. C opens the camera. Drag or use arrows to frame, then press Space or tap the shutter. In Lite, drag vertically to pan the overhead view. Photograph wildlife from a distance. People are excluded from assignments.',
    resume,
    'Photography field guide',
  )
  const pending = chapters[z].filter((s,i) => !earned(t,z).some(f=>f.task===i))
  for (const s of pending) {
    const target = locate(s,t)
    button('Route to ' + s.title + ' search area · ' + Math.round(Math.abs(target.d-focusD())) + ' m', () => pin(Math.round(target.d/10)*10))
  }
  button('Show search area', () => map(true), 'primary')
  if (t.mode !== 'drive') button('Open camera', photo)
  button('Gallery', gallery)
  button('Back', resume)
}
function photo() {
  if (t.mode === 'drive') return toast('Park and step out to use your camera')
  stop()
  menu.innerHTML = ''
  hud.hidden = true
  $('toast').textContent = ''
  const open = () =>
    viewfinder(t, (z, done, message) => {
      hud.hidden = false
      resume()
      if (done) complete(z)
      else if (message) toast(message)
    })
  if (lightweight || opt.motion) return open()
  let start = 0
  function lift(now: number) {
    if (!start) start = now
    const u = Math.min(1, (now - start) / 465)
    raiseCamera(t, u * u * (3 - 2 * u))
    if (u < 1) requestAnimationFrame(lift)
    else window.setTimeout(open, 170)
  }
  requestAnimationFrame(lift)
}
function bag() {
  panel(
    'Backpack',
    t.bag.length +
      '/8 slots · ' +
      t.money +
      ' credits\nFood ' +
      Math.ceil(t.food) +
      '% · Water ' +
      Math.ceil(t.water) +
      '% · Phone ' +
      Math.ceil(t.phone) +
      '%\nFuel ' +
      Math.ceil(t.fuel) +
      '% · Condition ' +
      t.condition +
      '%',
  )
  t.bag.forEach((s, i) =>
    button(
      s === 'Fresh leaves'
        ? 'Fresh leaves · for Anila'
        : s === 'Parcel'
          ? 'Parcel · for Rana Shanto'
          : 'Use ' + s,
      () => {
        if (s === 'Parcel' || s === 'Fresh leaves') return
        if (s === 'Seven-layer tea') mark('seven')
        if (s === 'Satkora curry') mark('satkora')
        t.bag.splice(i, 1)
        if (s === 'Snack' || s === 'Meal' || s === 'Satkora curry')
          t.food = Math.min(100, t.food + 48)
        else t.water = Math.min(100, t.water + 44)
        bag()
      },
    ),
  )
  if (t.mode === 'drive') {
    button(t.charging ? 'Disconnect phone' : 'Plug phone into car', () => {
      t.charging = !t.charging
      bag()
    })
    button('Headlights · ' + (t.lights ? 'On' : 'Off'), () => {
      t.lights = !t.lights
      bag()
    })
  }
  button('Done', resume, 'primary')
}
function meet(i: number) {
  if (i >= 9) {
    const site = sights[i - 9]
    panel(site.label.split(' · ')[0], site.story, resume, 'Sylhet · Bangladesh')
    const local = document.createElement('div')
    local.className = 'sylhet'
    local.textContent = site.label.split(' · ')[1]
    $('choices').querySelector('h2')!.after(local)
    if (site.d > routeMark(1770)) {
      mark('visit' + km.indexOf(site.d))
      if (!t.free)
        button('Fuel · 220', () => {
          if (t.fuel >= 100) return toast('Tank full')
          if (!pay(t, 220)) return toast('Not enough credits')
          t.fuel = 100
          resume()
          toast('Tank full')
        })
    }
    if (!has(site.flag))
      button(
        site.action,
        () => {
          if (site.flag === 'leaves' && !pay(t, 0, 'Fresh leaves'))
            return toast('Free one slot first')
          t.notes.push(site.label + ' — ' + site.story.split('.')[0] + '.')
          mark(site.flag)
          resume()
        },
        'primary',
      )
    button('Local activities', explore)
    button('Take photo', photo)
    button('Leave', resume)
    return
  }

  const hub = [0, 0, 1, 1, 1, 3, 3, 4, 5][i]
  mark('visit' + hub)
  if (hub === 3) mark('ridge')
  const messages = [
    'Welcome to Sylhet! Follow the Surma north past my shop to see Keane Bridge and Ali Amjad’s clock. Malnicherra is the first tea stop.',
    'Water for the climb? Take a snack too. My brother runs the workshop up at the market.',
    'Try seven-layer tea, a specialty of the Sylhet region. You can also pick a bud and two leaves near the garden sign past the bench. Bring them to me for a free brew.',
    'Sit for a moment and watch the mist roll through the tea.',
    t.parcel === 'delivered'
      ? 'Rana Shanto sent his thanks!'
      : t.parcel === 'active'
        ? 'Rana Shanto has a yellow stall on the left at Jaintapur Bazar.'
        : 'Would you take this packet of tea to Rana Shanto at Jaintapur Bazar? He’ll pay you 350.',
    t.parcel === 'delivered'
      ? 'The tea smells like home. Stay for lunch?'
      : 'Try the local beef curry with satkora. The citrus rind gives it a sharp, fragrant bite.',
    'Leave your phone at the outlet. I’ll take a look at the suspension.',
    'Welcome to Jaflong. Follow the stones south to the Piyain sign, or brew tea and watch the boats from here.',
    t.tent
      ? 'The lantern is lit. Rest as long as you like.'
      : 'A level clearing above the river. Your kit includes a tent and a chair.',
  ]
  panel(
    places[i].label,
    (t.time > 1000 && ![3, 7, 8].includes(i) ? 'Evening, traveller! ' : '') +
      messages[i],
    resume,
    t.money + ' credits · ' + t.bag.length + '/8 slots',
  )
  if (cast[i] >= 0) $('choices').querySelector('h2')!.before(portrait(cast[i]))
  const action = (label: string, fn: () => void) => button(label, fn, 'primary')
  function buy(item: string, cost: number) {
    button(item + ' · ' + cost, () => {
      if (item === 'Fuel' && t.fuel >= 100) return toast('Tank full')
      if (!pay(t, cost, item === 'Fuel' ? undefined : item))
        return toast('Check your balance and free slots')
      if (item === 'Fuel') t.fuel = 100
      if (item === 'Water') mark('stock')
      resume()
      toast(item + ' purchased · ' + t.money + ' left')
    })
  }
  if (i === 0)
    action('Plan the route', () => {
      mark('plan')
      map()
    })
  if (i === 1 || i === 5) {
    if (i === 5) buy('Satkora curry', 145)
    buy('Water', 30)
    buy(i === 1 ? 'Snack' : 'Meal', i === 1 ? 55 : 115)
    buy('Fuel', 220)
  }
  if (i === 2) {
    if (t.bag.includes('Fresh leaves'))
      action('Brew fresh leaves · Free', () => {
        t.bag[t.bag.indexOf('Fresh leaves')] = 'Tea'
        resume()
        toast('Tea brewed · Find the viewpoint bench')
      })
    buy('Seven-layer tea', 80)
    buy('Tea', 40)
    buy('Coffee', 65)
    button('Ask about the ridge', () =>
      panel(
        'Anila',
        'The old bridge is closed. Keep right at the split for pavement, or follow the gravel straight ahead. Low range helps on wet clay.',
        () => meet(2),
      ),
    )
  }
  if (i === 4 && t.parcel === 'open') {
    action('Accept parcel', () => {
      if (!pay(t, 0, 'Parcel')) return toast('Free one slot first')
      t.parcel = 'active'
      resume()
    })
    button('Decline', () => {
      t.parcel = 'declined'
      resume()
    })
  }
  if (i === 5 && t.parcel === 'active')
    action('Deliver parcel · +350', () => {
      if (deliver(t)) mark('parcel')
      meet(5)
    })
  if (i === 6) {
    action('Charge phone · Free', () => {
      t.phone = 100
      mark('charge')
      resume()
    })
    button('Repair · ' + repairPrice(), () => repairNow(resume))
  }
  if ([3, 7, 8].includes(i)) {
    if (i === 8) {
      if (!t.free) buy('Fuel', 220)
      action(t.tent ? 'Pack up' : 'Set up camp', () => {
        t.tent = !t.tent
        resume()
      })
      if (t.tent)
        action('Sleep until morning', () => {
          if (t.time >= 405) t.day++
          t.time = 405
          t.food = t.water = 100
          t.mode = 'walk'
          mark('sleep')
          resume()
          toast('Day ' + t.day + ' · Saved at Bichanakandi Camp')
        })
    }
    if (i !== 8 || t.tent) {
      if (t.mode !== 'sit')
        button('Sit down', () => {
          t.mode = 'sit'
          t.pa = -Math.PI / 2
          yaw = 0
          resume()
        })
      else {
        const cup = t.bag.findIndex((s) =>
          ['Tea', 'Coffee', 'Seven-layer tea'].includes(s),
        )
        if (cup >= 0 || i !== 3)
          action(cup >= 0 ? 'Sip ' + t.bag[cup] : 'Brew & sip camp tea', () => {
            if (cup >= 0) {
              if (t.bag[cup] === 'Seven-layer tea') mark('seven')
              t.bag.splice(cup, 1)
            }
            t.water = 100
            mark(i === 3 ? 'tea' : i === 7 ? 'river' : 'brew')
            resume()
          })
        button('Take photo', photo)
        button('Stand up', () => {
          t.mode = 'walk'
          resume()
        })
      }
    }
  }
  button('Leave', resume)
}
function interact() {
  if (
    t.mode === 'sit' &&
    t.camp &&
    Math.abs(t.pd - t.camp) < 5 &&
    t.px > road(t.camp)
  ) {
    t.mode = 'walk'
    resume()
    return
  }

  if (t.mode === 'boat') {
    if (!land(t))
      return toast(
        nearLanding(t) ? 'Stop first' : 'Approach the bank beside the road',
      )
    yaw = pitch = 0
    resume()
    toast('Moored · Walk uphill to the road')
    return
  }
  if (board(t)) {
    auto = false
    cam = yaw = pitch = 0
    resume()
    toast(
      matchMedia('(pointer: coarse)').matches
        ? 'Arrows to steer · Stop near the bank'
        : 'W/S move · A/D turn · Space to stop · E to land',
    )
    return
  }
  if (t.mode === 'drive') {
    if (Math.abs(t.v) > 0.65) return toast('Brake to a stop first')
    if (turnAround(t)) {
      auto = false
      yaw = pitch = 0
      resume()
      toast(t.d > 0 ? 'Return via Hakaluki Haor' : 'North to Bichanakandi')
      return
    }
    for (const side of [-1, 1, 0]) {
      const x =
          t.x + (side ? side * 1.92 * Math.cos(t.a) : -2.7 * Math.sin(t.a)),
        d = t.d - (side ? side * 1.92 * Math.sin(t.a) : 2.7 * Math.cos(t.a))
      if (d > boundary(t) || !clear(x, d, 0.3)) continue
      t.px = x
      t.pd = d
      t.pa = t.a
      t.mode = 'walk'
      t.winch = -1
      t.slip = 0
      door(opt.fx)
      t.v = 0
      yaw = pitch = 0
      const k = zone()
      if (Math.hypot(t.d - km[k], t.x - road(km[k])) < 22) {
        mark('visit' + k)
        if (k === 3) mark('ridge')
      }
      resume()
      toast(
        matchMedia('(pointer: coarse)').matches
          ? 'Joystick to walk · Drag to look · ↻ to turn'
          : 'Drag to orbit · V to face camera · Shift to run',
      )
      return
    }
    return toast('Move to an open spot')
  }
  const n = nearest()
  if (n === -2) {
    door(opt.fx)
    t.mode = 'drive'
    yaw = pitch = 0
    resume()
  } else if (n >= 0) meet(n)
  else toast('Walk closer to interact')
}
function inSeat() {
  return !lightweight && t.mode === 'drive' && cam === 2
}
function camera() {
  cam = cam >= 3 ? 0 : (cam + 1) % 3
  if (inSeat()) toast('Drag to look · V or double tap to centre')
  yaw = pitch = 0
  update()
}
function bind() {
  const key = (e: KeyboardEvent) =>
    (
      ({
        ArrowLeft: 'left',
        ArrowRight: 'right',
        ArrowUp: 'forward',
        ArrowDown: 'back',
      }) as Record<string, string>
    )[e.key] ||
    Object.keys(opt.keys).find(
      (k) => (opt.keys as any)[k] === e.key.toLowerCase(),
    ) ||
    ''
  window.onkeydown = (e) => {
    if (!running) return
    if (e.key === 'Escape') {
      if (!e.repeat) paused ? $('close')?.click() : pause()
      return
    }
    if (paused || e.repeat) return
    if (t.mode === 'drive' && !key(e)) {
      if (e.key === '[' || e.key === ']')
        return wheelView(e.key === '[' ? 3 : 4)
      if (e.key.toLowerCase() === 'x') return winch()
      if (e.key.toLowerCase() === 't') return trailPanel()
      if (e.key.toLowerCase() === 'b') {
        t.locked = !t.locked
        toast(t.locked ? 'Differential locked' : 'Differential open')
        return
      }
    }
    if (inSeat() && e.key.toLowerCase() === 'v') {
      yaw = pitch = 0
      return
    }
    if (e.key.toLowerCase() === 'j') return explore()
    if (e.key.toLowerCase() === 'g' && t.mode === 'drive') return glove()
    if (e.key === 'Shift') {
      held.add('sprint')
      return
    }
    if (t.mode === 'boat' && e.key.toLowerCase() === 'v') {
      yaw = yaw === 0 ? Math.PI : 0
      return
    }
    if (t.mode !== 'drive' && e.key.toLowerCase() === 'v') {
      t.pa += Math.PI
      return
    }
    const k = key(e)
    if (!k) return
    e.preventDefault()
    held.add(k)
    if (k === 'interact') interact()
    if (k === 'camera') t.mode === 'drive' ? camera() : photo()
    if (k === 'map') map()
    if (k === 'low' && t.mode === 'drive') {
      cycleRange(t)
      toast(
        t.crawl
          ? 'Crawl · 8 km/h'
          : t.low
            ? '4L · Low range'
            : '4H · Road range',
      )
      controls()
    }
    if (k === 'lights' && t.mode !== 'boat') {
      t.lights = !t.lights
      toast(t.lights ? 'Lights on' : 'Lights off')
    }
  }
  window.onkeyup = (e) => held.delete(e.key === 'Shift' ? 'sprint' : key(e))
  window.onblur = window.onorientationchange = () => {
    if (running && !paused) pause()
  }
  document.onvisibilitychange = () => {
    if (document.hidden && running && !paused) pause()
  }
  const c = canvas()
  let lastX = 0,
    lastY = 0
  let tapped = -500,
    tapX = 0,
    tapY = 0
  c.onpointerdown = (e) => {
    if (
      !paused &&
      inSeat() &&
      e.timeStamp - tapped < 320 &&
      Math.hypot(e.clientX - tapX, e.clientY - tapY) < 24
    )
      yaw = pitch = 0
    tapped = e.timeStamp
    tapX = e.clientX
    tapY = e.clientY
    lastX = e.clientX
    lastY = e.clientY
    if (!paused) c.setPointerCapture(e.pointerId)
  }
  c.onpointermove = (e) => {
    if (paused || !c.hasPointerCapture(e.pointerId)) return
    const dx = (e.clientX - lastX) * 0.000065 * opt.sensitivity
    if (t.mode === 'drive' || t.mode === 'boat') yaw += dx
    else t.pa += dx
    pitch = inSeat()
      ? clamp(pitch - (e.clientY - lastY) * 0.005, -1.32, 1.7)
      : clamp(pitch - (e.clientY - lastY) * 0.003, -0.52, 0.48)
    lastX = e.clientX
    lastY = e.clientY
  }
  c.onlostpointercapture = () => {
    if (inSeat()) return
    if (t.mode === 'drive' || t.mode === 'boat') yaw = pitch = 0
  }
  c.addEventListener(
    'webglcontextlost',
    (e) => {
      e.preventDefault()
      panel(
        'Graphics interrupted',
        'Your progress was saved. Reload to restore the renderer.',
        () => location.reload(),
      )
      button('Reload', () => location.reload())
    },
    { once: true },
  )
}
function controlsInput() {
  const value = (k: string) => Number(held.has(k))
  const throttle =
      (auto && !held.has('back') ? 1 : value('forward')) - value('back'),
    turn = value('right') - value('left')
  return { throttle, turn, brake: held.has('brake') }
}
function tick() {
  const { throttle, turn, brake } = controlsInput()
  const edge = boundary(t)
  step(t, throttle, turn, brake, 1 / 60, opt.vehicle)
  // Brake only towards a locked chapter. Reversing away stays unrestricted.
  if (t.mode === 'drive' && t.d < edge && t.d > prior.d && edge - t.d < 80) {
    const limit = Math.sqrt(10 * (edge - t.d))
    if (Math.abs(t.v) > limit) t.v = Math.sign(t.v) * limit
  }
  if (t.mode === 'walk')
    walk(
      t,
      turn + stickX,
      throttle + stickY,
      runningOnFoot || held.has('sprint'),
    )
  if (focusD() > edge) {
    if (t.mode === 'drive') {
      t.x = prior.x
      t.d = prior.d
      t.distance = prior.distance
      t.v = 0
      t.winch = -1
      auto = false
    } else {
      t.px = prior.px
      t.pd = prior.pd
      t.boatSpeed = 0
    }
  }
  for (const hit of traffic.update(t, prior, opt.vehicle, 1 / 60, edge)) {
    auto = false
    impactSound(hit.strength, opt.fx)
    const severity = hit.strength > .52 ? 'Heavy collision' :
      hit.strength > .18 ? 'Collision' : 'Light contact'
    toast(severity + (hit.damage ? ' · Condition ' + Math.ceil(t.condition) + '%' :
      hit.strength > .18 ? ' · Body damage' : ' · Scrape'))
  }
}
let samples: number[] = []
function loop(now: number) {
  if (!running) return
  requestAnimationFrame(loop)
  if (paused) return
  if (now > last) samples.push(now - last)
  if (samples.length === 60) {
    samples.sort((a, b) => a - b)
    const p95 = samples[56]
    if (p95 > 55) scaleResolution(0.72)
    else if (p95 < 24) scaleResolution(1)
    samples = []
  }
  const elapsed = Math.max(0, (now - last) / 1000)
  const dt = Math.min(elapsed, 0.15)
  // Cap physics after slow frames without dropping elapsed play time.
  advanceClock(t, elapsed - dt)
  carry += dt
  last = now
  while (carry >= 1 / 60) {
    carry -= 1 / 60
    prior = previousPose(t)
    tick()
  }
  const { throttle, brake } = controlsInput()
  render(
    samplePose(t, prior, carry * 60),
    cam,
    yaw,
    pitch,
    brake || throttle * t.v < 0,
    false,
    dt,
    binocular,
    inSeat() ? navigation() : '',
    traffic,
  )
  const shore = channel(focusD())
  mix(
    t.mode === 'drive'
      ? {
          v: t.v,
          slip: t.slip,
          pedal: throttle,
          brake,
          vehicle: opt.vehicle,
          cabin: inSeat(),
          low: t.low,
          fuel:
            t.fuel > 0 && depthAt(t.x, t.d, rainAt(t)) <= wading[opt.vehicle],
        }
      : undefined,
    dt,
    rainAt(t),
    !['Asphalt', 'Wet road'].includes(surface(t.x, t.d, rainAt(t))),
    t.mode === 'boat'
      ? 1
      : shore
        ? clamp(1 - ((t.mode === 'drive' ? t.x : t.px) - shore.near) / 13, 0, 1)
        : 0,
  )
  if (frame++ % 3 === 0 || cam === 2) update()
  if (now - saveAt > 8000) {
    saveAt = now
    save()
  }
}
export async function launch(state: Trip) {
  await setup()
  binocular = false
  t = state
  const migrated = focusD() > boundary(t) || t.d > boundary(t)
  if (migrated) {
    t.d = t.x = t.pd = t.px = t.v = t.a = t.boatSpeed = 0
    t.mode = 'drive'
    t.winch = -1
    t.gps = -1
  }
  traffic.reset(t, opt.vehicle)
  cam = yaw = pitch = carry = 0
  running = true
  bind()
  resume()
  render(t, cam, 0, 0, false, true, 1 / 60, false, '', traffic)
  requestAnimationFrame(loop)
  if (migrated)
    return toast(
      'Story updated · Back at Surma for your first assignment. Your journal and belongings are safe.',
    )
  toast(
    matchMedia('(pointer: coarse)').matches
      ? 'Hold arrows to move · P to brake · Drag to look'
      : 'WASD to move · Space to brake · E to interact · Drag to look',
  )
}
