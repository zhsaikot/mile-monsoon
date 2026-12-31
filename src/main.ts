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
  CarFront,
  Monitor,
  Gauge,
  Keyboard,
  Save,
  UserRound,
  RotateCcw,
  Shirt,
  LogOut,
  Check,
  SlidersHorizontal,
  Eye,
  MousePointer2,
  Database,
  CloudSun,
  Wrench,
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
  CarFront,
  Monitor,
  Gauge,
  Keyboard,
  Save,
  UserRound,
  RotateCcw,
  Shirt,
  LogOut,
  Check,
  SlidersHorizontal,
  Eye,
  MousePointer2,
  Database,
  CloudSun,
  Wrench,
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
// Recover invalid/partial stored options field by field, without touching
// journey data or overwriting the player's valid settings.
try {
  const saved = JSON.parse(localStorage.options || '{}')
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
    if (Number.isInteger(saved.vehicle) && garage[saved.vehicle]) opt.vehicle = saved.vehicle
    if (typeof saved.paint === 'string' && /^#[0-9a-f]{6}$/i.test(saved.paint)) opt.paint = saved.paint
    if (['Low','Medium','High'].includes(saved.quality)) opt.quality = saved.quality
    if (saved.speedUnit === 'mph' || saved.speedUnit === 'km/h') opt.speedUnit = saved.speedUnit
    for (const k of ['gold','rack','carrier','sound','motion','auto'] as const)
      if (typeof saved[k] === 'boolean') opt[k] = saved[k]
    for (const k of ['engine','fx','nature','scale','sensitivity'] as const) {
      const min = k === 'scale' || k === 'sensitivity' ? 70 : 0
      const max = min === 70 ? 150 : 100
      if (typeof saved[k] === 'number' && Number.isFinite(saved[k]) && saved[k] >= min && saved[k] <= max)
        opt[k] = saved[k]
    }
    if (opt.carrier) opt.rack = true
    const defaults = {...opt.keys}
    if (saved.keys && typeof saved.keys === 'object' && !Array.isArray(saved.keys)) {
      for (const k of Object.keys(defaults) as (keyof typeof defaults)[]) {
        const value = saved.keys[k]
        if (typeof value === 'string' && value.length === 1) opt.keys[k] = value.toLowerCase()
      }
      // A partial legacy map can collide with another default key. Keep
      // independent custom bindings; revert only conflicting substitutions.
      const names = Object.keys(defaults) as (keyof typeof defaults)[]
      for (let pass=0;pass<names.length;pass++) {
        const duplicates = names.filter(k=>names.some(j=>j!==k&&opt.keys[j]===opt.keys[k]))
        if (!duplicates.length) break
        for (const k of duplicates) opt.keys[k] = defaults[k]
      }
    }
  }
} catch {}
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
type SettingsTab = 'vehicle' | 'audio' | 'graphics' | 'gameplay' | 'controls' | 'saves'
const settingsTabs: [SettingsTab, keyof typeof icons, string, string][] = [
  ['vehicle','CarFront','Garage','Choose and customise your vehicle'],
  ['audio','Volume2','Audio','Engine, effects and ambient sound'],
  ['graphics','Monitor','Graphics','Visual quality and comfort'],
  ['gameplay','Gauge','Gameplay','Driving and camera preferences'],
  ['controls','Keyboard','Controls','Custom keyboard bindings'],
  ['saves','Save','Saves','Manage your independent journeys'],
]
export function settings(back: () => void, initial: SettingsTab = 'vehicle') {
  dialog('Settings', back, '', 'Mile & Monsoon · Configuration')
  const shell = $('choices')
  shell.classList.add('settings-shell')
  const tabs = document.createElement('div')
  tabs.className = 'settings-tabs'
  tabs.setAttribute('role','tablist')
  tabs.setAttribute('aria-label','Settings categories')
  const content = document.createElement('div')
  content.className = 'settings-content'
  const panes = {} as Record<SettingsTab,HTMLElement>
  const buttons = {} as Record<SettingsTab,HTMLButtonElement>
  function choose(key: SettingsTab) {
    for(const [k] of settingsTabs) {
      panes[k].hidden = k !== key
      buttons[k].setAttribute('aria-selected',String(k===key))
      buttons[k].classList.toggle('active',k===key)
    }
  }
  for(const [key, glyph, title, description] of settingsTabs) {
    const b=button(icon(glyph)+'<span>'+title+'</span>',()=>choose(key),'settings-tab',tabs)
    b.id='settings-tab-'+key
    b.setAttribute('role','tab')
    b.setAttribute('aria-controls','settings-pane-'+key)
    b.onkeydown=e=>{
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return
      e.preventDefault()
      const i=settingsTabs.findIndex(v=>v[0]===key)
      const next=e.key==='Home'?0:e.key==='End'?settingsTabs.length-1:(i+(e.key==='ArrowLeft'?-1:1)+settingsTabs.length)%settingsTabs.length
      choose(settingsTabs[next][0]);buttons[settingsTabs[next][0]].focus()
    }
    buttons[key]=b
    const section=document.createElement('section')
    section.className='settings-pane'
    section.id='settings-pane-'+key
    section.setAttribute('role','tabpanel')
    section.setAttribute('aria-labelledby',b.id)
    section.innerHTML='<div class="settings-section-heading">'+icon(glyph)+'<div><strong>'+title+'</strong><small>'+description+'</small></div></div>'
    panes[key]=section
    content.append(section)
  }
  shell.append(tabs,content)
  const label = document.createElement('label')
  label.innerHTML = icon('CarFront') + '<span>Selected vehicle</span>'
  label.className = 'vehicle-select'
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
  panes.vehicle.append(label, gallery, trim)

  type OptionKey = 'sound'|'engine'|'fx'|'nature'|'quality'|'speedUnit'|'motion'|'scale'|'sensitivity'|'auto'
  const entries: [SettingsTab,OptionKey,keyof typeof icons,string,string][] = [
    ['audio','sound','Volume2','Sound','Enable all journey audio'],
    ['audio','engine','Gauge','Engine','Vehicle engine volume'],
    ['audio','fx','SlidersHorizontal','Tires, doors & footsteps','Movement and interaction effects'],
    ['audio','nature','CloudSun','Ambience','Rain, rivers, wildlife and wind'],
    ['graphics','quality','Monitor','Graphics quality','Balance detail and performance'],
    ['graphics','motion','Eye','Reduced motion','Reduce camera movement'],
    ['graphics','scale','SlidersHorizontal','Text size','Adjust interface text scale'],
    ['gameplay','speedUnit','Gauge','Speed units','Choose KM/H or MPH'],
    ['gameplay','sensitivity','MousePointer2','Camera sensitivity','Adjust how fast the view turns'],
    ['gameplay','auto','CarFront','Auto throttle','Enable optional hands-free driving'],
  ]
  for(const tab of ['audio','graphics','gameplay'] as const) {
    const grid=document.createElement('div')
    grid.className='settings-grid'
    panes[tab].append(grid)
    for(const [,k,glyph,title,desc] of entries.filter(e=>e[0]===tab)) {
      const v=opt[k]
      const field=document.createElement('label')
      field.className='setting-card'+(typeof v==='boolean'?' toggle-card':'')
      field.innerHTML='<span class="setting-title">'+icon(glyph)+'<span>'+title+'</span></span><small>'+desc+'</small><span class="setting-value"></span>'
      const value=field.querySelector<HTMLElement>('.setting-value')!
      let el: HTMLInputElement|HTMLSelectElement
      if(k==='quality'||k==='speedUnit') {
        const select=document.createElement('select')
        const options=k==='quality'?['Low','Medium','High']:['km/h','mph']
        for(const item of options) select.add(new Option(k==='speedUnit'?item.toUpperCase():item,item))
        select.value=String(v)
        el=select
      } else {
        const input=document.createElement('input')
        input.type=typeof v==='boolean'?'checkbox':'range'
        if(typeof v==='boolean') input.checked=v
        else {
          input.min=['scale','sensitivity'].includes(k)?'70':'0'
          input.max=['scale','sensitivity'].includes(k)?'150':'100'
          input.value=String(v)
        }
        el=input
      }
      el.id=k==='speedUnit'?'speedUnit':'option-'+k
      el.setAttribute('aria-label',title)
      function readout() {
        value.textContent=typeof v==='boolean'?((el as HTMLInputElement).checked?'ON':'OFF'):typeof v==='number'?el.value+'%':el.value.toUpperCase()
      }
      readout()
      el.oninput=()=>{
        ;(opt as any)[k]=typeof v==='number'?+el.value:typeof v==='boolean'?(el as HTMLInputElement).checked:el.value
        readout();commit();mix()
      }
      field.append(el);grid.append(field)
    }
  }
  const bindings=document.createElement('div')
  bindings.className='settings-bindings'
  panes.controls.append(bindings)
  const bindingLabels:Record<string,string>={forward:'Accelerate / walk forward',back:'Reverse / walk back',left:'Steer left',right:'Steer right',interact:'Interact',camera:'Camera',map:'Map',low:'Drive range',lights:'Lights',brake:'Brake'}
  for(const [name,key] of Object.entries(opt.keys)) {
    const b=button('',()=>arm(),'binding-tile',bindings)
    function refresh() {
      const k=(opt.keys as any)[name]
      b.innerHTML='<span>'+bindingLabels[name]+'</span><kbd>'+(k===' '?'SPACE':String(k).toUpperCase())+'</kbd>'
      b.setAttribute('aria-label',bindingLabels[name]+', '+(k===' '?'Space':k))
      b.classList.remove('binding-active')
    }
    function arm() {
      b.innerHTML='<span>'+bindingLabels[name]+'</span><kbd>PRESS KEY</kbd>'
      b.classList.add('binding-active')
      b.focus()
      b.onkeydown=e=>{
        e.preventDefault();e.stopPropagation()
        const k=e.key.toLowerCase()
        if(e.key!=='Escape'&&k.length===1&&!Object.entries(opt.keys).some(([n,v])=>n!==name&&v===k)) {
          ;(opt.keys as any)[name]=k;commit()
        }
        b.onkeydown=null;refresh()
      }
      b.onblur=()=>{b.onkeydown=null;refresh()}
    }
    refresh()
  }
  const controlNote=document.createElement('small')
  controlNote.textContent='Select a binding, then press the new key. Esc cancels. Arrow keys also work.'
  controlNote.className='settings-note'
  panes.controls.append(controlNote)
  const saveGrid=document.createElement('div');saveGrid.className='settings-grid'
  for(const [free,title,desc] of [[false,'Story saves','Your photography journey'],[true,'Free Drive saves','Your unrestricted road trip']] as const) {
    button(icon('Database')+'<span><strong>'+title+'</strong><small>'+desc+'</small></span>',()=>manage(()=>settings(back,'saves'),free),'save-tile',saveGrid)
  }
  panes.saves.append(saveGrid)
  const note=document.createElement('small')
  note.className='settings-note'
  note.textContent='Progress for Story and Free Drive is stored separately on this device.'
  panes.saves.append(note)
  const footer=document.createElement('div');footer.className='settings-footer'
  footer.innerHTML='<small>'+icon('Check')+' Changes saved automatically</small>'
  button(icon('Check')+' Done',back,'primary',footer)
  shell.append(footer)
  choose(initial)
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
  const panel = $('choices')
  button('Switch to ' + (free ? 'Story' : 'Free Drive') + ' saves', () =>
    manage(back, !free), '', panel,
  )
  const save = await read(false, free).catch(() => {
    if (panel.isConnected) toast('Save storage unavailable')
    return undefined
  })
  // A slow IndexedDB read must not add save/reset buttons to the next dialog.
  if (!panel.isConnected) return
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
      if (!panel.isConnected || !input.files?.[0]) return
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
        if (panel.isConnected && confirm('Replace ' + mode + ' save?')) {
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
    const b = await read(true, free).catch(() => undefined)
    if (!panel.isConnected) return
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
