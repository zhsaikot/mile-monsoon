import { garage } from './garage'
import { launch } from './game'
import { enableSound, updateSound } from './sound'
import './style.css'
import {
  createElement,
  Play,
  Settings,
  VolumeX,
  Volume2,
  Maximize,
  Minimize,
  ArrowRight,
  Disc3,
  X,
  Map,
  Pause,
  Camera,
  Backpack,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  LoaderCircle,
  Compass,
  Wallet,
  Fuel,
} from 'lucide'
import { fresh, restore, type Trip } from './trip'
import { read, write, picture } from './save'
const icons = {
  Play,
  Settings,
  VolumeX,
  Volume2,
  Maximize,
  Minimize,
  ArrowRight,
  Disc3,
  X,
  Map,
  Pause,
  Camera,
  Backpack,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  LoaderCircle,
  Compass,
  Wallet,
  Fuel,
}
export const icon = (n: keyof typeof icons) => createElement(icons[n]).outerHTML
export const menu = document.querySelector('#menu') as HTMLElement,
  hud = document.querySelector('#hud') as HTMLElement
export const $ = (id: string) => document.getElementById(id)!
export const opt = {
  vehicle: 0,
  paint: '#40494e',
  gold: false,
  rack: false,
  carrier: false,
  quality: 'Medium',
  speedUnit: 'km/h',
  sound: false,
  engine: 45,
  fx: 55,
  nature: 55,
  motion: false,
  scale: 100,
  sensitivity: 100,
  auto: false,
  keys: {
    forward: 'w',
    back: 's',
    left: 'a',
    right: 'd',
    interact: 'e',
    camera: 'c',
    map: 'm',
    low: 'l',
    lights: 'h',
    brake: ' ',
  },
}
try {
  Object.assign(opt, JSON.parse(localStorage.options || '{}'))
} catch {}
if (opt.speedUnit !== 'mph') opt.speedUnit = 'km/h'
if (!Number.isInteger(opt.vehicle) || !garage[opt.vehicle]) opt.vehicle = 0
export function mix(
  drive?: import('./sound').DriveInput,
  dt = 0,
  rain = false,
  rough = false,
  river = 0,
) {
  updateSound(opt.engine, opt.nature, opt.fx, drive, dt, rain, rough, river)
}
export function commit() {
  try {
    localStorage.options = JSON.stringify(opt)
  } catch {}
  document.documentElement.style.fontSize = opt.scale + '%'
  enableSound(opt.sound)
}
mix()
document.addEventListener('pointerdown', () => {
  if (opt.sound) enableSound(true)
})
commit()
let timer: number
export function toast(s: string) {
  $('toast').textContent = s
  clearTimeout(timer)
  timer = window.setTimeout(() => ($('toast').textContent = ''), 2600)
}
export function button(
  label: string,
  action: () => void,
  cls = '',
  parent: HTMLElement = $('choices'),
) {
  const b = document.createElement('button')
  b.innerHTML = label
  b.className = cls
  b.onclick = action
  parent.append(b)
  return b
}
export function dialog(
  title: string,
  back: () => void,
  desc = '',
  tag = 'Mile & Monsoon',
) {
  if (!menu.querySelector('.home')) menu.innerHTML = ''
  menu.querySelector('.shade')?.remove()
  menu.insertAdjacentHTML(
    'beforeend',
    '<div class="shade"><section class="panel" id="choices"><div class="row"><small></small><button id="close" aria-label="Close" class="round">' +
      icon('X') +
      '</button></div><h2>' +
      title +
      '</h2></section></div>',
  )
  $('choices').querySelector('small')!.textContent = tag
  $('close').onclick = back
  if (desc) {
    const p = document.createElement('p')
    p.textContent = desc
    $('choices').append(p)
  }
}
export function settings(back: () => void) {
  dialog('Settings', back)
  const label = document.createElement('label')
  label.textContent = 'Vehicle'
  const picker = document.createElement('select')
  picker.id = 'vehicle'
  garage.forEach(([name], i) => picker.add(new Option(name, String(i))))
  picker.value = String(opt.vehicle)
  const views = [
    './car0.webp',
    './car1.webp',
    './car2.webp',
    './car3.webp',
    './car4.webp',
    './car5.webp',
    './car6.webp',
    './car7.webp',
  ]
  const gallery = document.createElement('div')
  gallery.className = 'garage'
  const preview = document.createElement('img')
  const refresh = () => {
    preview.src = views[opt.vehicle]
    preview.alt = garage[opt.vehicle][0]
  }
  const trim = document.createElement('div')
  trim.className = 'trim'
  function options() {
    trim.hidden = opt.vehicle !== 1
    trim.replaceChildren()
    if (trim.hidden) return
    for (const [color, name] of [
      ['#40494e', 'Graphite'],
      ['#d9d1c5', 'Ivory'],
      ['#163c32', 'Forest'],
      ['#75261e', 'Garnet'],
    ]) {
      const b = button(
        opt.paint === color ? '✓' : '',
        () => {
          opt.paint = color
          commit()
          options()
        },
        'paint',
        trim,
      )
      b.style.background = color
      b.setAttribute('aria-label', name)
      b.title = name
    }
    for (const [key, name] of [
      ['gold', 'Bronze rims'],
      ['rack', 'Roof rack'],
      ['carrier', 'Camp box'],
    ] as const)
      button(
        (opt[key] ? '✓ ' : '') + name,
        () => {
          opt[key] = !opt[key]
          if (key === 'rack' && !opt.rack) opt.carrier = false
          if (opt.carrier) opt.rack = true
          commit()
          options()
        },
        '',
        trim,
      )
  }
  options()
  picker.onchange = () => {
    opt.vehicle = +picker.value
    options()
    commit()
    refresh()
  }
  for (const delta of [-1, 1]) {
    const arrow = button(
      icon(delta < 0 ? 'ChevronLeft' : 'ChevronRight'),
      () => {
        picker.selectedIndex =
          (opt.vehicle + delta + garage.length) % garage.length
        picker.dispatchEvent(new Event('change'))
      },
      '',
      gallery,
    )
    arrow.setAttribute(
      'aria-label',
      delta < 0 ? 'Previous vehicle' : 'Next vehicle',
    )
    if (delta < 0) gallery.append(preview)
  }
  refresh()
  label.append(picker)
  $('choices').append(label, gallery, trim)
  const entries: any = {
    sound: 'Sound',
    engine: 'Engine',
    fx: 'Tires, doors & footsteps',
    nature: 'Ambience',
    quality: 'Graphics',
    speedUnit: 'Speed units',
    motion: 'Reduced motion',
    scale: 'Text size',
    sensitivity: 'Camera sensitivity',
    auto: 'Auto throttle',
  }
  for (const k in entries) {
    const v = (opt as any)[k],
      label = document.createElement('label')
    label.innerHTML =
      entries[k] +
      (k === 'quality'
        ? '<select><option>Low</option><option>Medium</option><option>High</option></select>'
        : k === 'speedUnit'
          ? '<select id="speedUnit"><option value="km/h">KM/H</option><option value="mph">MPH</option></select>'
          : typeof v === 'boolean'
          ? '<input type="checkbox">'
          : '<input type="range" min="' +
            (['scale', 'sensitivity'].includes(k) ? 70 : 0) +
            '" max="' +
            (['scale', 'sensitivity'].includes(k) ? 150 : 100) +
            '">')
    const el = label.lastChild as HTMLInputElement
    el.checked = !!v
    el.value = v
    el.oninput = () => {
      ;(opt as any)[k] =
        typeof v === 'number'
          ? +el.value
          : typeof v === 'boolean'
            ? el.checked
            : el.value
      commit()
      mix()
    }
    $('choices').append(label)
  }
  button('Controls', () => controls(() => settings(back)))
  button('Save management', () => manage(() => settings(back)))
  button('Done', back, 'primary')
}
function controls(back: () => void) {
  dialog(
    'Controls',
    back,
    'Tap a binding and press a new key. Arrow keys also work. Esc pauses. Drag to look around.',
  )
  for (const [name, key] of Object.entries(opt.keys)) {
    const b = button(
      name.toUpperCase() + ' · ' + (key === ' ' ? 'Space' : key),
      () => {
        b.textContent = 'Press a key…'
        b.onkeydown = (e) => {
          e.preventDefault()
          e.stopPropagation()
          const k = e.key.toLowerCase()
          if (k.length === 1 && !Object.values(opt.keys).includes(k)) {
            ;(opt.keys as any)[name] = k
            commit()
          }
          controls(back)
        }
      },
    )
  }
}
export function download(url: string, name: string) {
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
}
async function manage(back: () => void, free = false) {
  const mode = free ? 'Free Drive' : 'Story'
  dialog(
    'Local saves',
    back,
    'Managing ' +
      mode +
      ' only. Importing, restoring or resetting ends this session.',
  )
  button('Switch to ' + (free ? 'Story' : 'Free Drive') + ' saves', () =>
    manage(back, !free),
  )
  const save = await read(false, free)
  if (save)
    button('Export journey', async () => {
      const images = Object.fromEntries(
        await Promise.all(
          save.roll.map(async (f) => [f.id, await picture(f.id)]),
        ),
      )
      const link = URL.createObjectURL(
        new Blob([JSON.stringify({ ...save, images })], {
          type: 'application/json',
        }),
      )
      download(link, mode + '-journey.json')
      setTimeout(() => URL.revokeObjectURL(link), 30000)
    })
  button('Import journey', () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = async () => {
      try {
        const { images, ...data } = JSON.parse(await input.files![0].text()),
          t = restore(JSON.stringify(data))
        if (t.free !== free)
          return toast('Switch to the other save slot to import this file')
        const copies: Record<string, { print: string; original: string }> = {}
        for (const frame of t.roll) {
          const pair = images[frame.id]
          if (
            ![pair.original, pair.print].every((v) =>
              /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v),
            )
          )
            throw Error()
          frame.id = crypto.randomUUID()
          copies[frame.id] = pair
        }
        if (confirm('Replace ' + mode + ' save?')) {
          await write(t, copies)
          location.reload()
        }
      } catch {
        toast('Cannot load this save')
      }
    }
    input.click()
  })
  button('Restore previous save', async () => {
    const b = await read(true, free)
    if (!b) return toast('No backup yet')
    if (confirm('Restore previous ' + mode + ' save?')) {
      await write(b)
      location.reload()
    }
  })
  button('Reset journey', async () => {
    if (confirm('Delete ' + mode + ' and its backup?')) {
      await write(undefined, {}, free)
      location.reload()
    }
  })
}
export async function home() {
  hud.innerHTML = ''
  mix()
  const [saved, ride] = await Promise.all([read(), read(false, true)]).catch(
    () => [undefined, undefined],
  )
  menu.innerHTML = `<main class="home"><div class="hero">
 <svg class="badge" viewBox="0 0 120 44" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.6"><path d="M1 39h16L44 9l13 14L76 4l29 35h14M34 21l10-3 6 5 5-2M40 40L63 18l7 4 6-7 8 6 6 1M22 42h78M64 39l11-12 11 12"/><circle cx="32" cy="10" r="6" fill="currentColor" stroke="none"/></svg>
 <h1><div>Mile <span>&amp;</span></div><div>Monsoon</div></h1>
 <div class="sub">THE PHOTOGRAPHER’S JOURNEY</div><div class="actions" id="actions"></div></div>
 <div class="tools" id="tools"></div><div class="foot">V 1.0 <i></i> SYLHET &nbsp; / &nbsp; BANGLADESH</div>
 <div class="location"><div><strong>Sylhet · সুরমা নদী</strong>24°53′ N &nbsp; 91°52′ E</div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor"><circle cx="30" cy="32" r="21" stroke-dasharray="1 3"/><circle cx="30" cy="32" r="18"/><path d="M30 9l4 20 18 3-18 3-4 20-4-20-18-3 18-3Z"/><path fill="currentColor" d="M30 9l4 20-4 3-4-3Z"/><text x="30" y="7" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">N</text></svg></div></main>`
  const act = (
    n: keyof typeof icons,
    title: string,
    cb: () => void,
    p = false,
  ) =>
    button(
      icon(n) + title + (p ? icon('ArrowRight') : ''),
      cb,
      p ? 'primary' : '',
      $('actions'),
    )
  if (saved) act('Play', 'Continue', () => start(saved), true)
  function begin(free: boolean) {
    const go = () => start(fresh(free))
    if (!(free ? ride : saved)) return go()
    dialog('Start fresh?', home, 'Only this mode’s save will be replaced.')
    button('Start trip', go, 'primary')
  }
  act(saved ? 'BookOpen' : 'Play', 'New Journey', () => begin(false), !saved)
  act('Disc3', 'Free Drive', () => {
    if (!ride) return begin(true)
    dialog('Free Drive', home, 'All roads open · Independent save')
    button('Resume Free Drive', () => start(ride), 'primary')
    button('New Free Drive', () => begin(true))
  })
  act('Settings', 'Settings', () => settings(home))
  const sound = button(
    icon(opt.sound ? 'Volume2' : 'VolumeX'),
    () => {
      opt.sound = !opt.sound
      commit()
      sound.innerHTML = icon(opt.sound ? 'Volume2' : 'VolumeX')
      sound.title = opt.sound ? 'Mute' : 'Enable sound'
    },
    '',
    $('tools'),
  )
  sound.title = opt.sound ? 'Mute' : 'Enable sound'
  const full = button(
    icon(document.fullscreenElement ? 'Minimize' : 'Maximize'),
    async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen()
        else await document.documentElement.requestFullscreen()
      } catch {
        toast('Fullscreen unavailable')
      }
    },
    '',
    $('tools'),
  )
  full.title = 'Toggle fullscreen'
}
document.onfullscreenchange = () => {
  if ($('tools'))
    $('tools').lastElementChild!.innerHTML = icon(
      document.fullscreenElement ? 'Minimize' : 'Maximize',
    )
}
async function start(t: Trip) {
  dialog('Loading valley…', home)
  try {
    await launch(t)
  } catch (e) {
    console.error(e)
    dialog('Unable to start', home, String(e))
    button('Back', home)
  }
}
if (import.meta.env.PROD && 'serviceWorker' in navigator)
  navigator.serviceWorker
    .register('./sw.js', { updateViaCache: 'none' })
    .catch(() => toast('Offline cache unavailable'))
home()
