import { routeMark } from './route.ts'
import { shutter } from './sound'
import { opt, commit, icon } from './main'
import {
  assess,
  chapters,
  earned,
  frontier,
  zoneAt,
  type Exposure,
  type Frame,
} from './assignments'
import { canvas, compose, lightweight } from './world'
import { clamp, stops, type Trip } from './trip'
import { write } from './save'

export function viewfinder(
  t: Trip,
  onClose: (zone: number, complete: boolean, message: string) => void,
) {
  const z = zoneAt(t.pd),
    host = document.createElement('section')
  const e: Exposure = {
    lens: 'Standard',
    zoom: 1,
    auto: true,
    focus: 9,
    aperture: 5.6,
    speed: 250,
    iso: 200,
    ev: 0,
    balance: 5400,
    filter: 'Natural',
    heading: t.pa,
    tilt: lightweight ? 0 : -0.085,
  }
  host.id = 'finder'
  host.innerHTML = `<canvas id="proof"></canvas><div class="thirds"></div><div class="level"></div>
 <header><button aria-label="Close camera">×</button><span>${stops[z]} · ${t.free ? 'Free Drive' : earned(t, z).length + '/3'}</span><button>Grid</button><button>Level</button><button>Adjust</button><button id="cameraAudio"></button></header>
 <aside hidden></aside>
 <footer><select aria-label="Lens"><option>Wide</option><option selected>Standard</option><option>Tele</option></select><label>Zoom<input type="range" aria-label="Zoom" min="1" max="4" value="1" step=".1"></label><button id="shutter" aria-label="Shutter"></button><button id="auto">Auto</button><select aria-label="Filter"><option>Natural</option><option>Amber</option><option>Rain</option><option>Silver</option></select></footer>
 <output>Drag to frame · Space to shoot</output>`
  document.body.append(host)
  const proof = host.querySelector('canvas')!,
    ctx = proof.getContext('2d')!,
    pane = host.querySelector('aside')!,
    status = host.querySelector('output')!
  const source = canvas()
  proof.width = source.width
  proof.height = source.height
  let busy = false,
    dirty = true,
    raf = 0
  let depth = 9
  function develop(hits?: ReturnType<typeof compose>) {
    if (hits) depth = hits.sort((a, b) => a.center - b.center)[0]?.dist ?? 9
    if (e.auto) {
      e.focus = clamp(Math.round(depth), 1, 60)
      pane.querySelector('input')!.value = String(e.focus)
      pane.querySelector('b')!.textContent = String(e.focus)
    }
    const manual = !e.auto
    const light =
      2 ** e.ev *
      (manual
        ? Math.sqrt(((e.iso / 200) * 250) / e.speed) * (5.6 / e.aperture)
        : 1)
    const blur = manual
      ? Math.min(
          5,
          (Math.abs(depth - e.focus) * 0.18 * 3) / e.aperture +
            Math.max(0, 60 / e.speed - 1) * 0.38,
        )
      : 0
    const tone =
      e.filter === 'Amber'
        ? 'sepia(.33) saturate(1.32)'
        : e.filter === 'Rain'
          ? 'hue-rotate(14deg) saturate(.74) contrast(1.12)'
          : e.filter === 'Silver'
            ? 'grayscale(1) contrast(1.17)'
            : 'saturate(1.03)'
    ctx.filter =
      'brightness(' + clamp(light, 0.14, 3) + ') blur(' + blur + 'px) ' + tone
    ctx.drawImage(source, 0, 0)
    ctx.filter = 'none'
    const warm = (e.balance - 5400) / 4600
    ctx.fillStyle =
      warm > 0
        ? 'rgba(255,150,40,' + warm * 0.26 + ')'
        : 'rgba(45,128,255,' + Math.abs(warm) * 0.27 + ')'
    ctx.fillRect(0, 0, proof.width, proof.height)
    if (manual && e.iso > 400) {
      const pixels = ctx.getImageData(0, 0, proof.width, proof.height)
      for (let i = 0; i < pixels.data.length; i += 4) {
        const n = (Math.random() - 0.5) * Math.sqrt(e.iso / 400) * 7
        for (let j = 0; j < 3; j++) pixels.data[i + j] += n
      }
      ctx.putImageData(pixels, 0, 0)
    }
  }
  function redraw() {
    if (busy || raf) return
    raf = requestAnimationFrame(() => {
      raf = 0
      develop(dirty ? compose(t, e) : undefined)
      dirty = false
      host.style.setProperty(
        '--horizon',
        clamp(50 + e.tilt * 72 * e.zoom, 6, 94) + '%',
      )
      status.textContent =
        e.lens +
        ' · ' +
        e.zoom.toFixed(1) +
        '× · ' +
        (e.auto
          ? 'Auto'
          : e.focus +
            ' m · f/' +
            e.aperture +
            ' · 1/' +
            e.speed +
            ' · ISO ' +
            e.iso)
    })
  }
  function move(dx: number, dy: number) {
    e.heading += (dx * 0.005) / e.zoom
    e.tilt = clamp(e.tilt - (dy * 0.004) / e.zoom, -0.94, 1.15)
    dirty = true
    redraw()
  }
  let x = 0,
    y = 0
  proof.onpointerdown = (a) => {
    proof.setPointerCapture(a.pointerId)
    x = a.clientX
    y = a.clientY
  }
  proof.onpointermove = (a) => {
    if (proof.hasPointerCapture(a.pointerId)) {
      move(a.clientX - x, a.clientY - y)
      x = a.clientX
      y = a.clientY
    }
  }
  function finish(complete = false, msg = '') {
    cancelAnimationFrame(raf)
    window.removeEventListener('keydown', key, true)
    host.remove()
    onClose(z, complete, msg)
  }
  async function shoot() {
    if (busy) return
    busy = true
    shutter(opt.fx)
    host.classList.add('firing')
    const curtain = new Promise((resolve) => setTimeout(resolve, 145))
    cancelAnimationFrame(raf)
    raf = 0
    const count = earned(t, z).length
    try {
      const hits = compose(t, e, true)
      develop(hits)
      const small = document.createElement('canvas')
      small.width = 14
      small.height = 10
      const preview = small.getContext('2d')!
      preview.drawImage(source, 0, 0, 14, 10)
      let hash = ''
      const buf = preview.getImageData(0, 0, 14, 10).data
      for (let k = 0; k < buf.length; k += 4)
        hash += (buf[k + 1] >> 4).toString(16)
      const { task, message } = assess(t, z, hits, hash)
      const id = crypto.randomUUID()
      const frame: Frame = {
        id,
        hash,
        zone: z,
        task,
        x: t.px,
        d: t.pd,
        time: t.time,
        day: t.day,
        settings: { ...e },
        lite: lightweight,
      }
      const complete = count === 2 && task >= 0
      const next = {
        ...t,
        roll: [...t.roll, frame],
        flags: [...t.flags],
        notes: [...t.notes],
      }
      const mark = (v: string) => {
        if (!next.flags.includes(v)) next.flags.push(v)
      }
      mark('photo')
      if (Math.abs(t.pd - routeMark(6350)) < 80 && t.time >= 300 && t.time <= 390)
        mark('sunrise')
      if (complete) {
        mark('photo-' + z)
        mark('visit' + z)
        next.notes.push(
          'Day ' +
            t.day +
            ' · ' +
            stops[z] +
            ' — ' +
            chapters[z].map((m) => m.title).join(' / '),
        )
        if (frontier(next) === stops.length) mark('sylhet-photographer')
      }
      await write(next, {
        [id]: {
          original: source.toDataURL('image/jpeg', 0.95),
          print: proof.toDataURL('image/jpeg', 0.91),
        },
      })
      Object.assign(t, next)
      await curtain
      finish(complete, message)
    } catch (err) {
      console.error(err)
      busy = false
      host.classList.remove('firing')
      status.textContent = 'Could not save photo · Check local storage'
    }
  }
  function key(a: KeyboardEvent) {
    // Enter/Space on a focused control activates that control, never the
    // global shutter. Handle it once here to avoid browser-specific bubbling
    // or Space key-up behavior while the paused game's handlers are installed.
    const focusedButton =
      a.target instanceof HTMLElement ? a.target.closest('button') : null
    if (focusedButton && (a.key === ' ' || a.key === 'Enter')) {
      a.preventDefault()
      a.stopPropagation()
      if (!busy && !a.repeat) focusedButton.click()
      return
    }
    if (
      !busy && a.key !== 'Escape' &&
      (a.target instanceof HTMLInputElement || a.target instanceof HTMLSelectElement)
    ) return
    a.stopPropagation()
    if (busy) {
      a.preventDefault()
      return
    }
    if (a.key === 'Escape') return finish()
    if (a.key === ' ' || a.key === 'Enter' || a.key.toLowerCase() === 'c') {
      a.preventDefault()
      if (!a.repeat) void shoot()
    }
    if (a.key.startsWith('Arrow')) {
      a.preventDefault()
      move(
        a.key === 'ArrowLeft' ? -24 : a.key === 'ArrowRight' ? 24 : 0,
        a.key === 'ArrowDown' ? 20 : a.key === 'ArrowUp' ? -20 : 0,
      )
    }
  }
  window.addEventListener('keydown', key, true)
  const [exit, grid, level, adj] = host.querySelectorAll(
    'header button',
  ) as NodeListOf<HTMLButtonElement>
  const audio = host.querySelector<HTMLButtonElement>('#cameraAudio')!
  function audioState() {
    audio.innerHTML = icon(opt.sound ? 'Volume2' : 'VolumeX')
    audio.title = opt.sound ? 'Mute game sound' : 'Enable game sound'
    audio.setAttribute('aria-label', audio.title)
  }
  audioState()
  audio.onclick = () => {
    opt.sound = !opt.sound
    commit()
    audioState()
  }
  exit.onclick = () => {
    if (!busy) finish()
  }
  grid.onclick = () => {
    host.classList.toggle('gridOn')
    grid.classList.toggle('lit')
  }
  level.onclick = () => {
    host.classList.toggle('levelOn')
    level.classList.toggle('lit')
  }
  adj.onclick = () => (pane.hidden = !pane.hidden)
  const auto = host.querySelector<HTMLButtonElement>('#auto')!
  auto.onclick = () => {
    e.auto = !e.auto
    auto.textContent = e.auto ? 'Auto' : 'Manual'
    pane.hidden = e.auto
    redraw()
  }
  host.querySelector<HTMLButtonElement>('#shutter')!.onclick = shoot
  const [lens, filter] = host.querySelectorAll('select')
  lens.onchange = () => {
    e.lens = lens.value
    dirty = true
    redraw()
  }
  filter.onchange = () => {
    e.filter = filter.value
    redraw()
  }
  const zoom = host.querySelector('input')!
  zoom.oninput = () => {
    e.zoom = +zoom.value
    dirty = true
    redraw()
  }
  for (const [k, title, min, max, step] of [
    ['focus', 'Focus · m', 1, 60, 1],
    ['aperture', 'Aperture · f', 1.4, 16, 0.1],
    ['speed', 'Shutter · 1/', 8, 2000, 1],
    ['iso', 'ISO', 100, 3200, 50],
    ['ev', 'Exposure · EV', -2, 2, 0.1],
    ['balance', 'White balance · K', 2600, 8800, 100],
  ] as const) {
    const label = document.createElement('label')
    label.innerHTML =
      title +
      ' <b>' +
      e[k] +
      '</b><input aria-label="' +
      title +
      '" type="range" min="' +
      min +
      '" max="' +
      max +
      '" step="' +
      step +
      '" value="' +
      e[k] +
      '">'
    const r = label.querySelector('input')!
    r.oninput = () => {
      e[k] = +r.value
      label.querySelector('b')!.textContent = r.value
      if (k !== 'ev' && k !== 'balance') {
        e.auto = false
        auto.textContent = 'Manual'
      }
      redraw()
    }
    pane.append(label)
  }
  redraw()
}
