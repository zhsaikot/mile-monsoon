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
} from 'lucide'
import { fresh, restore, type Trip } from './trip'
import { read, write } from './save'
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
}
export const icon = (n: keyof typeof icons) => createElement(icons[n]).outerHTML
export const menu = document.querySelector('#menu') as HTMLElement,
  hud = document.querySelector('#hud') as HTMLElement
export const $ = (id: string) => document.getElementById(id)!
export const opt = {
  quality: 'Medium',
  sound: false,
  engine: 45,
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
const loops = [0, 1, 2].map((i) => {
  const a = new Audio(['./0.mp3', './1.mp3', './2.mp3'][i])
  a.loop = true
  a.preservesPitch = false
  return a
})
export function mix(speed = -1, rain = false) {
  loops[0].playbackRate = 0.8 + Math.abs(speed) * 0.043
  loops[0].volume = speed < 0 ? 0 : opt.engine / 120
  loops[1].volume = opt.nature / (rain ? 500 : 120)
  loops[2].volume = rain ? opt.nature / 110 : 0
}
function commit() {
  try {
    localStorage.options = JSON.stringify(opt)
  } catch {}
  document.documentElement.style.fontSize = opt.scale + '%'
  loops.forEach((a) => (opt.sound ? a.play().catch(() => {}) : a.pause()))
}
mix()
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
    '<div class="shade"><section class="panel" id="choices"><div class="row"><small>' +
      tag +
      '</small><button id="close" aria-label="Close" class="round">' +
      icon('X') +
      '</button></div><h2>' +
      title +
      '</h2></section></div>',
  )
  $('close').onclick = back
  if (desc) {
    const p = document.createElement('p')
    p.textContent = desc
    $('choices').append(p)
  }
}
export function settings(back: () => void) {
  dialog('Settings', back)
  const entries: any = {
    sound: 'Sound',
    engine: 'Engine',
    nature: 'Ambience',
    quality: 'Graphics',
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
async function manage(back: () => void) {
  dialog(
    'Local saves',
    back,
    'Importing, restoring or resetting ends your current session.',
  )
  const save = await read().catch(() => undefined)
  if (save)
    button('Export journey', () =>
      download(
        'data:application/json;charset=utf-8,' +
          encodeURIComponent(JSON.stringify(save)),
        'journey.json',
      ),
    )
  button('Import journey', () => {
    const f = document.createElement('input')
    f.type = 'file'
    f.accept = '.json'
    f.onchange = async () => {
      try {
        const t = restore(await f.files![0].text())
        if (confirm('Replace current journey?')) {
          await write(t)
          location.reload()
        }
      } catch {
        toast('Cannot load this save')
      }
    }
    f.click()
  })
  button('Restore previous save', async () => {
    const b = await read(true)
    if (!b) return toast('No backup yet')
    if (confirm('Restore previous save?')) {
      await write(b)
      location.reload()
    }
  })
  button('Reset journey', async () => {
    if (confirm('Delete journey and backup?')) {
      await write()
      location.reload()
    }
  })
}
export async function home() {
  hud.innerHTML = ''
  mix()
  const saved = await read().catch(() => undefined)
  menu.innerHTML = `<main class="home"><div class="hero">
 <svg class="badge" viewBox="0 0 120 44" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2.6"><path d="M1 39h16L44 9l13 14L76 4l29 35h14M34 21l10-3 6 5 5-2M40 40L63 18l7 4 6-7 8 6 6 1M22 42h78M64 39l11-12 11 12"/><circle cx="32" cy="10" r="6" fill="currentColor" stroke="none"/></svg>
 <h1><div>Mile <span>&amp;</span></div><div>Monsoon</div></h1>
 <div class="sub">THE OVERLAND DIARIES</div><div class="actions" id="actions"></div></div>
 <div class="tools" id="tools"></div><div class="foot">V 1.0 <i></i> CHAPTER 01 &nbsp; / &nbsp; RIVER TO RIDGE</div>
 <div class="location"><div><strong>Rivergate Station</strong>24°53′ N &nbsp; 91°52′ E</div><svg viewBox="0 0 60 60" fill="none" stroke="currentColor"><circle cx="30" cy="32" r="21" stroke-dasharray="1 3"/><circle cx="30" cy="32" r="18"/><path d="M30 9l4 20 18 3-18 3-4 20-4-20-18-3 18-3Z"/><path fill="currentColor" d="M30 9l4 20-4 3-4-3Z"/><text x="30" y="7" text-anchor="middle" font-size="8" fill="currentColor" stroke="none">N</text></svg></div></main>`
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
    if (!saved) return go()
    dialog('Start fresh?', home, 'Your current save will be replaced.')
    button('Start trip', go, 'primary')
  }
  act(saved ? 'BookOpen' : 'Play', 'New Journey', () => begin(false), !saved)
  act('Disc3', 'Free Drive', () => begin(true))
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
    const game = await import('./game')
    await game.launch(t)
  } catch (e) {
    console.error(e)
    dialog('Unable to start', home, String(e))
    button('Back', home)
  }
}
if (import.meta.env.PROD && 'serviceWorker' in navigator)
  navigator.serviceWorker
    .register('./sw.js')
    .catch(() => toast('Offline cache unavailable'))
home()
