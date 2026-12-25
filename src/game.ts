import {
  lightweight,
  scaleResolution,
  setup,
  render,
  canvas,
  places,
} from './world'
import {
  road,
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
  clear,
  type Trip,
} from './trip'
import {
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
  ['plan', 'Check the map with Rafi'],
  ['stock', 'Buy water from Mina'],
  ['tea', 'Sip tea at the viewpoint'],
  ['parcel', 'Carry Nila’s parcel to Hasan'],
  ['ridge', 'Park and get out at Hill Market'],
  ['charge', 'Charge at Salim’s workshop'],
  ['river', 'Sit for tea at Bluebank'],
  ['sleep', 'Pitch camp and sleep'],
]
const names = [
  'Rafi',
  'Mina',
  'Lali',
  'Viewpoint bench',
  'Nila',
  'Hasan',
  'Salim',
  'Bluebank bench',
  'Lantern Camp',
]
const distance = (x: number, d: number) => Math.hypot(t.px - x, t.pd - d)
const clock = () =>
  String(Math.floor(t.time / 60)).padStart(2, '0') +
  ':' +
  String(Math.floor(t.time % 60)).padStart(2, '0')
const zone = () =>
  km.reduce(
    (best, d, i) => (Math.abs(t.d - d) < Math.abs(t.d - km[best]) ? i : best),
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
function objective() {
  if (t.condition < 40) return 'Condition low · Visit Salim'
  if (!t.fuel) return 'Out of fuel · Pause → Recover'
  if (t.free) return 'Free Drive · Explore the valley'
  if (t.mode === 'walk') {
    const p = places.reduce((a, b) =>
      distance(a.x, a.d) < distance(b.x, b.d) ? a : b,
    )
    return distance(p.x, p.d) < 24
      ? p.label + ' · ' + Math.round(distance(p.x, p.d)) + ' m'
      : '4×4 · ' + Math.round(distance(t.x, t.d)) + ' m'
  }
  if (t.mode === 'sit') return 'Enjoy the view'
  if (t.d < 30 && !has('plan')) return 'Park & exit · Visit Rafi on the left'
  if (t.d > 475 && t.d < 665) return 'Left · Cedar track   /   Right · Paved'
  if (t.d > 660 && t.d < 1000) return 'Hill Market ahead · L for low range'
  if (t.d > 1750)
    return has('sleep')
      ? 'Journey complete · Explore freely'
      : 'Camp on the left · Exit to set up'
  const i = [1, 3, 4, 5].find((k) => km[k] + 14 >= t.d) ?? 5
  return (
    stops[i] +
    ' · ' +
    (km[i] > t.d + 12
      ? Math.round(km[i] - t.d) + ' m'
      : i === 3 && t.parcel === 'active'
        ? 'Deliver to Hasan'
        : 'Park & explore')
  )
}
function controls() {
  hud.innerHTML =
    '<div class="nav"></div><div class="cluster" id="buttons"></div><div class="meters"></div><div id="cockpit"></div><div class="touch" id="left" style="left:2vw"></div><div class="touch" id="right" style="right:2vw"></div>'
  const add = (
    name: Parameters<typeof icon>[0],
    label: string,
    fn: () => void,
  ) => {
    const b = button(icon(name), fn, 'round', $('buttons'))
    b.title = label
    b.setAttribute('aria-label', label)
  }
  add('Map', 'Map', map)
  add('BookOpen', 'Diary', diary)
  add('Backpack', 'Inventory', bag)
  if (t.mode === 'drive') add('Camera', 'Camera', camera)
  else add('Camera', 'Take photo', photo)
  add('Pause', 'Pause', pause)
  const prompt = button('', interact, 'prompt', hud)
  prompt.id = 'prompt'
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
  if (t.mode === 'drive') {
    const hand = button('P', () => {}, '', $('right'))
    hand.title = 'Hold to brake'
    hand.onpointerdown = (e) => {
      auto = false
      hand.setPointerCapture(e.pointerId)
      held.add('brake')
    }
    hand.onlostpointercapture = () => held.delete('brake')
    button(
      t.low ? '4L' : '4H',
      () => {
        t.low = !t.low
        controls()
      },
      '',
      $('left'),
    )
    if (opt.auto)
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
function update() {
  const drive = t.mode === 'drive',
    deg = Math.round(
      ((((drive ? t.a : t.pa) + yaw) * 180) / Math.PI + 3600) % 360,
    ),
    dir = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW', 'N'][
      Math.round(deg / 45)
    ]
  const speed = Math.round(Math.abs(t.v) * 3.6),
    gear =
      t.v < -0.1
        ? 'R'
        : t.low
          ? '4L'
          : speed < 1
            ? 'P'
            : 'D' + Math.min(5, 1 + Math.floor(speed / 18))
  hud.querySelector('.nav')!.innerHTML =
    '<small>Day ' +
    t.day +
    ' · ' +
    clock() +
    ' &nbsp; ' +
    dir +
    ' ' +
    deg +
    '° · ' +
    (rainAt(t) ? 'Rain' : stops[zone()]) +
    '</small><br>' +
    objective()
  hud.querySelector('.meters')!.innerHTML = drive
    ? '<b>' +
      speed +
      '</b><small>km/h · ' +
      gear +
      '<br>' +
      surface(t.x, t.d, rainAt(t)) +
      ' · Fuel ' +
      Math.ceil(t.fuel) +
      '%</small>'
    : '<small>Cash ' + t.money + ' · ' + Math.ceil(t.phone) + '% ☏</small>'
  const n = nearest(),
    pr = $('prompt')
  pr.hidden = false
  pr.style.display = 'flex'
  const msg = drive
    ? Math.abs(t.v) < 0.65
      ? 'Exit 4×4'
      : ''
    : t.mode === 'sit'
      ? 'At the bench'
      : n === -2
        ? 'Enter 4×4'
        : n >= 0
          ? names[n]
          : ''
  if (msg) pr.textContent = opt.keys.interact.toUpperCase() + '  ·  ' + msg
  else pr.style.display = 'none'
  $('cockpit').classList.toggle('wet', rainAt(t))
  const content =
    lightweight || !drive || !cam
      ? ''
      : cam === 1
        ? '<div class="hood"></div>'
        : '<div class="dashboard"><b>' + speed + '</b><b>' + gear + '</b></div>'
  if ($('cockpit').innerHTML !== content) $('cockpit').innerHTML = content
}
function stop() {
  paused = true
  held.clear()
  auto = false
  mix()
  save()
}
function resume() {
  menu.innerHTML = ''
  paused = false
  last = performance.now()
  held.clear()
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
  panel('Paused', stops[zone()] + ' · Day ' + t.day + ' · ' + clock())
  button('Resume', resume, 'primary')
  button('Map & route', map)
  button('Journey diary', diary)
  button('Backpack & vehicle', bag)
  button(
    'Recover 4×4 · ' + (t.free || !t.fuel ? 'Free' : Math.min(50, t.money)),
    () => {
      recover(t)
      yaw = pitch = 0
      resume()
    },
  )
  button('Settings', () => settings(pause))
  button('Save & return to title', async () => {
    running = false
    await write(t).catch(() => toast('Save failed'))
    home()
  })
}
function map() {
  panel(
    t.phone ? 'Route map' : 'Paper map',
    '1.8 km northbound · Estimated range ' +
      (t.fuel / 26).toFixed(1) +
      ' km\nCedar Ridge splits at 510 m. The paved road bends east. The shorter western track turns muddy in rain.',
  )
  const c = document.createElement('canvas')
  c.id = 'map'
  c.width = 760
  c.height = 480
  $('choices').append(c)
  const g = c.getContext('2d')!
  const X = (x: number) => 140 + x * 1.57,
    Y = (d: number) => 437 - d * 0.226
  for (const path of [base, road]) {
    g.beginPath()
    for (let d = 0; d <= 1770; d += 5) g.lineTo(X(path(d)), Y(d))
    g.lineWidth = 8
    g.strokeStyle = path === road ? '#305448' : '#b0773d'
    g.stroke()
  }
  km.forEach((d, i) => {
    g.fillStyle = '#203c34'
    g.beginPath()
    g.arc(X(road(d)), Y(d), 10, 0, 7)
    g.fill()
    g.font = 'bold 25px sans-serif'
    g.fillText(stops[i] + '   ' + d + ' m', 365, Y(d) + 9)
  })
  g.fillStyle = '#e45111'
  g.beginPath()
  g.arc(X(t.x), Y(t.d), 14, 0, 7)
  g.fill()
  button('Back to the valley', resume, 'primary')
}
function diary() {
  panel(
    'Journey diary',
    (t.distance / 1000).toFixed(2) +
      ' km travelled · ' +
      t.flags.filter((s) => s.startsWith('visit')).length +
      ' stops\n\n' +
      missions
        .map(
          ([k, v]) =>
            (has(k)
              ? '✓ '
              : k === 'parcel' && t.parcel === 'declined'
                ? 'Skipped · '
                : '○ ') + v,
        )
        .join('\n') +
      '\n\n' +
      t.notes.join('\n'),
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
function photo() {
  if (t.phone < 2) return toast('Charge your phone first')
  t.phone -= 2
  mark('photo')
  download(
    canvas().toDataURL('image/jpeg', 0.92),
    'valley-' + Date.now() + '.jpg',
  )
  resume()
  toast('Photo captured')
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
    button(s === 'Parcel' ? 'Parcel · for Hasan' : 'Use ' + s, () => {
      if (s === 'Parcel') return
      t.bag.splice(i, 1)
      if (s === 'Snack' || s === 'Meal') t.food = Math.min(100, t.food + 48)
      else t.water = Math.min(100, t.water + 44)
      bag()
    }),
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
  const hub = [0, 0, 1, 1, 1, 3, 3, 4, 5][i]
  mark('visit' + hub)
  if (hub === 3) mark('ridge')
  const messages = [
    'Morning ferry’s just gone. Trace the road north on my map. You’ll smell the tea before you see the café.',
    'Water for the climb? Take a snack too. My brother runs the workshop up at the market.',
    'These leaves came from the top row. Take your cup to the bench just north of here.',
    'Sit for a moment and watch the mist roll through the tea.',
    t.parcel === 'delivered'
      ? 'Hasan sent his thanks!'
      : t.parcel === 'active'
        ? 'Hasan has a yellow stall on the left at Hill Market.'
        : 'Would you take this packet of tea to Hasan at Hill Market? He’ll pay you 350.',
    t.parcel === 'delivered'
      ? 'The tea smells like home. Stay for lunch?'
      : 'Come in out of the weather. The rice is still warm.',
    'Leave your phone at the outlet. I’ll take a look at the suspension.',
    'The water is slow here. A good place to put the kettle on.',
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
    buy('Water', 30)
    buy(i === 1 ? 'Snack' : 'Meal', i === 1 ? 55 : 115)
    buy('Fuel', 220)
  }
  if (i === 2) {
    buy('Tea', 40)
    buy('Coffee', 65)
    button('Ask about the ridge', () =>
      panel(
        'Lali',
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
    button('Repair · 160', () => {
      if (t.condition === 100) return toast('Already in good condition')
      if (!pay(t, 160)) return toast('Not enough credits')
      t.condition = 100
      resume()
    })
  }
  if ([3, 7, 8].includes(i)) {
    if (i === 8) {
      action(t.tent ? 'Pack up' : 'Set up camp', () => {
        t.tent = !t.tent
        resume()
      })
      if (t.tent)
        action('Sleep until morning', () => {
          t.time = 405
          t.day++
          t.food = t.water = 100
          t.mode = 'walk'
          mark('sleep')
          resume()
          toast('Day ' + t.day + ' · Saved at Lantern Camp')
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
        const cup = t.bag.findIndex((s) => ['Tea', 'Coffee'].includes(s))
        if (cup >= 0 || i !== 3)
          action(cup >= 0 ? 'Sip ' + t.bag[cup] : 'Brew & sip camp tea', () => {
            if (cup >= 0) t.bag.splice(cup, 1)
            t.water = 100
            t.time = Math.min(1439, t.time + 14)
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
  if (t.mode === 'drive') {
    if (Math.abs(t.v) > 0.65) return toast('Brake to a stop first')
    for (const side of [-1, 1, 0]) {
      const x =
          t.x + (side ? side * 1.92 * Math.cos(t.a) : -2.7 * Math.sin(t.a)),
        d = t.d - (side ? side * 1.92 * Math.sin(t.a) : 2.7 * Math.cos(t.a))
      if (!clear(x, d, 0.3)) continue
      t.px = x
      t.pd = d
      t.pa = t.a
      t.mode = 'walk'
      t.v = 0
      yaw = pitch = 0
      const k = zone()
      if (Math.abs(t.d - km[k]) < 22) {
        mark('visit' + k)
        if (k === 3) mark('ridge')
      }
      resume()
      return
    }
    return toast('Move to an open spot')
  }
  const n = nearest()
  if (n === -2) {
    t.mode = 'drive'
    yaw = pitch = 0
    resume()
  } else if (n >= 0) meet(n)
  else toast('Walk closer to interact')
}
function camera() {
  cam = (cam + 1) % 3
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
    const k = key(e)
    if (!k) return
    e.preventDefault()
    held.add(k)
    if (k === 'interact') interact()
    if (k === 'camera') t.mode === 'drive' ? camera() : photo()
    if (k === 'map') map()
    if (k === 'low') {
      t.low = !t.low
      controls()
    }
    if (k === 'lights') {
      t.lights = !t.lights
      toast(t.lights ? 'Lights on' : 'Lights off')
    }
  }
  window.onkeyup = (e) => held.delete(key(e))
  window.onblur = window.onorientationchange = () => {
    if (running && !paused) pause()
  }
  document.onvisibilitychange = () => {
    if (document.hidden && running && !paused) pause()
  }
  const c = canvas()
  c.onpointerdown = (e) => {
    if (!paused) c.setPointerCapture(e.pointerId)
  }
  c.onpointermove = (e) => {
    if (paused || !c.hasPointerCapture(e.pointerId)) return
    const dx = e.movementX * 0.00005 * opt.sensitivity
    if (t.mode === 'drive') yaw += dx
    else t.pa += dx
    pitch = clamp(pitch - e.movementY * 0.003, -0.52, 0.55)
  }
  c.onlostpointercapture = () => {
    if (t.mode === 'drive') yaw = pitch = 0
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
function tick() {
  const value = (k: string) => Number(held.has(k))
  const throttle =
      (auto && !held.has('back') ? 1 : value('forward')) - value('back'),
    turn = value('right') - value('left')
  step(t, throttle, turn, held.has('brake'))
  if (t.mode !== 'walk') return
  const c = Math.cos(t.pa),
    s = Math.sin(t.pa),
    x = t.px + (c * turn + s * throttle) * 0.073,
    d = t.pd + (c * throttle - s * turn) * 0.073
  const dx = x - t.x,
    dd = d - t.d
  if (t.tent && Math.hypot(x - places[8].x + 2, d - 1774) < 2.25) return
  if (
    clear(x, d, 0.27) &&
    (Math.abs(dx * Math.cos(t.a) - dd * Math.sin(t.a)) > 1.32 ||
      Math.abs(dx * Math.sin(t.a) + dd * Math.cos(t.a)) > 2.55)
  ) {
    t.px = x
    t.pd = d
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
  carry += Math.min(0.15, (now - last) / 1000)
  last = now
  while (carry >= 1 / 60) {
    carry -= 1 / 60
    tick()
  }
  render(t, cam, yaw, pitch, held.has('brake') || held.has('back'))
  if (frame++ % 4 === 0) {
    update()
    mix(t.mode === 'drive' ? Math.abs(t.v) : -1, rainAt(t))
  }
  if (now - saveAt > 8000) {
    saveAt = now
    save()
  }
}
export function launch(state: Trip) {
  setup()
  t = state
  cam = yaw = pitch = carry = 0
  running = true
  bind()
  resume()
  render(t, cam, 0, 0, false, true)
  requestAnimationFrame(loop)
  toast(
    matchMedia('(pointer: coarse)').matches
      ? 'Hold arrows to move · P to brake · Drag to look'
      : 'WASD to move · Space to brake · E to interact · Drag to look',
  )
}
