import {
  original,
  photographer,
  persist,
  choices,
  type Look,
} from './appearance'
import { detectFace, sampleSkin } from './faceFit'
import { preview } from './people'
export { photographer }

export function editProfile(
  parent: HTMLElement,
  defaultPortrait: HTMLElement,
  back: () => void,
  wearingSuit = false,
) {
  const form = document.createElement('form')
  form.className = 'profileForm'
  form.innerHTML = `<label>Photographer name<input maxlength="64" required autocomplete="off" dir="auto" placeholder="Your name"></label>
 <section class="studio"><div class="view"></div><button type="button" class="wide">Full outfit</button></section>
 <div class="options"></div><div class="colours"></div>
 <div class="crop"><canvas width="400" height="400" hidden></canvas></div>
 <label>Choose portrait<input type="file" accept="image/jpeg,image/png,image/webp"></label>
 <label hidden>Drag to centre your face · Zoom<input type="range" min="1" max="5" step=".01" value="1"></label>
 <button type="button" class="fit" hidden>Fit face automatically</button>
 <small>Use a front view in even light. Frames and facial hair in your own photo remain visible. Drag the preview to turn.</small>
 <output aria-live="polite"></output><button class="primary">Save profile</button><button type="button">Use original portrait</button><button type="button">Reset name and portrait</button>`
  parent.append(form)
  const [name, file, zoom] = form.querySelectorAll('input')
  const [wide, fit, save, remove, reset] = form.querySelectorAll('button')
  const out = form.querySelector('output')!,
    canvas = form.querySelector<HTMLCanvasElement>('.crop canvas')!,
    box = canvas.parentElement!
  box.append(defaultPortrait)
  name.value = photographer.name
  let photo = photographer.image,
    img: HTMLImageElement | undefined,
    x = 0,
    y = 0,
    sequence = 0
  const draft: Look = { ...photographer }
  const stage = preview(),
    slot = form.querySelector<HTMLElement>('.view')!
  let turn = -0.16,
    full = false,
    refresh = 0
  function repaint() {
    if (refresh) return
    refresh = requestAnimationFrame(() => {
      refresh = 0
      if (!form.isConnected) return
      const style =
        draft.outfit === 'Journey outfit' && wearingSuit
          ? { ...draft, outfit: 'Blazer', shirt: '#363841' }
          : draft
      stage?.draw(style, turn, full)
    })
  }
  if (stage) {
    slot.append(stage.canvas)
    let last = 0
    slot.onpointerdown = (e) => {
      slot.setPointerCapture(e.pointerId)
      last = e.clientX
    }
    slot.onpointermove = (e) => {
      if (slot.hasPointerCapture(e.pointerId)) {
        turn += (e.clientX - last) * 0.017
        last = e.clientX
        repaint()
      }
    }
    wide.onclick = () => {
      full = !full
      wide.textContent = full ? 'Face' : 'Full outfit'
      repaint()
    }
  } else slot.parentElement!.hidden = true
  const sync: (() => void)[] = []
  function option(title: string, selector: string) {
    const l = document.createElement('label')
    l.textContent = title
    form.querySelector(selector)!.append(l)
    return l
  }
  for (const k of Object.keys(choices) as (keyof typeof choices)[]) {
    const select = document.createElement('select')
    choices[k].forEach((v) => select.add(new Option(v)))
    option(k[0].toUpperCase() + k.slice(1), '.options').append(select)
    select.onchange = () => {
      draft[k] = select.value
      if (k === 'outfit' && !full) wide.click()
      if (k !== 'outfit' && full) wide.click()
      repaint()
    }
    sync.push(() => (select.value = draft[k]))
  }
  for (const [k, title] of [
    ['skin', 'Skin'],
    ['hairColor', 'Hair & beard'],
    ['shirt', 'Top'],
    ['pants', 'Trousers'],
  ] as const) {
    const input = document.createElement('input')
    input.type = 'color'
    option(title, '.colours').append(input)
    input.oninput = () => {
      draft[k] = input.value
      if (k === 'shirt' && draft.outfit === 'Journey outfit') {
        draft.outfit = wearingSuit ? 'Blazer' : 'Crew neck'
        sync.forEach((fn) => fn())
      }
      if ((k === 'shirt' || k === 'pants') && !full) wide.click()
      repaint()
    }
    sync.push(() => (input.value = draft[k]))
  }
  function show() {
    sync.forEach((fn) => fn())
    repaint()
    fit.hidden = !img && !photo
    defaultPortrait.hidden = !!photo || !!img
    canvas.hidden = !img
    box.classList.toggle('aiming', !!img)
    box.style.backgroundImage = photo ? 'url(' + photo + ')' : ''
    zoom.parentElement!.hidden = !img
  }
  show()
  function updateTexture() {
    draft.image = canvas.toDataURL('image/jpeg', 0.92)
    draft.skin = draft.baseSkin = sampleSkin(canvas)
    sync.forEach((fn) => fn())
    repaint()
  }
  let timer = 0
  let fitted: Awaited<ReturnType<typeof detectFace>>
  function draw() {
    clearTimeout(timer)
    draft.points = []
    out.textContent = 'Manual crop · place the eyes just above the centre.'

    if (!img) return
    const scale =
      (fitted?.k ?? 400 / Math.min(img.width, img.height)) * Number(zoom.value)
    const w = img.width * scale,
      h = img.height * scale
    if (!fitted)
      x = Math.min(0, Math.max(400 - w, 200 + x - w / 2)) + w / 2 - 200
    if (!fitted)
      y = Math.min(0, Math.max(400 - h, 200 + y - h / 2)) + h / 2 - 200
    const c = canvas.getContext('2d')!
    c.fillStyle = '#193633'
    c.fillRect(0, 0, 400, 400)
    if (fitted) {
      x = Math.min(160, Math.max(-160, x))
      y = Math.min(160, Math.max(-160, y))
      c.save()
      c.translate(200 + x, 174 + y)
      c.rotate(-fitted.angle)
      c.scale(scale, scale)
      c.drawImage(img, -fitted.cx, -fitted.cy)
      c.restore()
    } else c.drawImage(img, 200 + x - w / 2, 200 + y - h / 2, w, h)
    timer = window.setTimeout(updateTexture, 120)
  }
  zoom.oninput = draw
  let px = 0,
    py = 0
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId)
    px = e.clientX
    py = e.clientY
  }
  canvas.onpointermove = (e) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return
    const k = 400 / canvas.clientWidth
    x += (e.clientX - px) * k
    y += (e.clientY - py) * k
    px = e.clientX
    py = e.clientY
    draw()
  }
  async function autoFit() {
    const ticket = ++sequence
    clearTimeout(timer)
    fit.disabled = save.disabled = true
    canvas.style.pointerEvents = 'none'
    zoom.disabled = true
    out.textContent = 'Fitting facial features on this device…'
    let timeout = 0
    try {
      if (!img) {
        const next = new Image()
        next.src = photo
        await next.decode()
        if (sequence !== ticket || !form.isConnected) return
        img = next
        show()
        canvas.getContext('2d')!.drawImage(next, 0, 0, 400, 400)
      }
      const face = await Promise.race([
        detectFace(img),
        new Promise<undefined>((resolve) => {
          timeout = window.setTimeout(resolve, 20000)
        }),
      ])
      if (sequence !== ticket || !form.isConnected) return
      if (!face) throw Error()
      const ctx = canvas.getContext('2d')!
      ctx.save()
      ctx.fillStyle = '#193633'
      ctx.fillRect(0, 0, 400, 400)
      ctx.translate(200, 174)
      ctx.rotate(-face.angle)
      ctx.scale(face.k, face.k)
      ctx.drawImage(img, -face.cx, -face.cy)
      ctx.restore()
      fitted = face
      zoom.min = '.7'
      zoom.value = '1'
      x = y = 0
      draft.points = face.points
      out.textContent =
        'Face fitted · cheek colour matched. Adjust Skin if needed.'
    } catch {
      if (sequence !== ticket || !form.isConnected) return
      out.textContent =
        'Automatic fit unavailable. Drag and zoom to align by hand.'
    } finally {
      clearTimeout(timeout)
      if (sequence === ticket) {
        updateTexture()
        enable()
      }
    }
  }
  function enable() {
    canvas.style.pointerEvents = ''
    zoom.disabled = save.disabled = fit.disabled = false
  }
  fit.onclick = autoFit
  file.onchange = async () => {
    const f = file.files?.[0]
    if (!f) return
    const seq = ++sequence,
      url = URL.createObjectURL(f)
    clearTimeout(timer)
    save.disabled = fit.disabled = true
    out.textContent = ''
    try {
      const next = new Image()
      next.src = url
      await next.decode()
      if (seq !== sequence) return
      fitted = undefined
      zoom.min = '1'
      img = next
      photo = ''
      zoom.value = '1'
      x = y = 0
      show()
      draw()
      await autoFit()
    } catch {
      out.textContent = 'Choose a readable JPG, PNG or WebP.'
    } finally {
      URL.revokeObjectURL(url)
      if (seq === sequence) enable()
    }
  }
  remove.onclick = () => {
    sequence++
    fitted = undefined
    img = undefined
    file.value = photo = ''
    out.textContent = ''
    clearTimeout(timer)
    enable()
    draft.image = ''
    draft.points = []
    draft.baseSkin = draft.skin = original.skin
    show()
  }
  reset.onclick = () => {
    remove.click()
    name.value = original.name
    Object.assign(draft, original)
    show()
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    if (save.disabled) return
    if (!name.value.trim()) {
      out.textContent = 'Enter a name'
      return
    }
    clearTimeout(timer)
    if (img && draft.image !== canvas.toDataURL('image/jpeg', 0.92))
      updateTexture()
    const next = { ...draft, name: name.value.trim() }
    try {
      persist(next)
    } catch {
      out.textContent = 'Browser storage full. Profile unchanged.'
      return
    }

    back()
  }
}
