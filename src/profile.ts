const original = { name: 'Ziaul Hasan Saikot', image: '' }
export const photographer = { ...original }
const key = 'mm.photographer'
try {
  const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
  if (
    typeof saved?.name === 'string' &&
    saved.name.trim() &&
    typeof saved.image === 'string' &&
    (!saved.image ||
      /^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(saved.image))
  ) {
    photographer.name = saved.name.slice(0, 64)
    photographer.image = saved.image
  }
} catch {}

export function editProfile(
  parent: HTMLElement,
  defaultPortrait: HTMLElement,
  back: () => void,
) {
  const form = document.createElement('form')
  form.className = 'profileForm'
  form.innerHTML = `<label>Photographer name<input maxlength="64" required autocomplete="off" dir="auto" placeholder="Your name"></label>
 <div class="crop"><canvas width="400" height="400" hidden></canvas></div>
 <label>Choose portrait<input type="file" accept="image/jpeg,image/png,image/webp"></label>
 <label hidden>Drag to centre your face · Zoom<input type="range" min="1" max="5" step=".01" value="1"></label>
 <output></output><button class="primary">Save profile</button><button type="button">Use original portrait</button><button type="button">Reset name and portrait</button>`
  parent.append(form)
  const [name, file, zoom] = form.querySelectorAll('input')
  const [save, remove, reset] = form.querySelectorAll('button')
  const out = form.querySelector('output')!,
    canvas = form.querySelector('canvas')!,
    box = canvas.parentElement!
  box.append(defaultPortrait)
  name.value = photographer.name
  let photo = photographer.image,
    img: HTMLImageElement | undefined,
    x = 0,
    y = 0,
    sequence = 0
  function show() {
    defaultPortrait.hidden = !!photo || !!img
    canvas.hidden = !img
    box.classList.toggle('aiming', !!img)
    box.style.backgroundImage = photo ? 'url(' + photo + ')' : ''
    zoom.parentElement!.hidden = !img
  }
  show()
  function draw() {
    if (!img) return
    const scale = (400 / Math.min(img.width, img.height)) * Number(zoom.value)
    const w = img.width * scale,
      h = img.height * scale
    x = Math.min(0, Math.max(400 - w, 200 + x - w / 2)) + w / 2 - 200
    y = Math.min(0, Math.max(400 - h, 200 + y - h / 2)) + h / 2 - 200
    const c = canvas.getContext('2d')!
    c.fillStyle = '#193633'
    c.fillRect(0, 0, 400, 400)
    c.drawImage(img, 200 + x - w / 2, 200 + y - h / 2, w, h)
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
  file.onchange = async () => {
    const f = file.files?.[0]
    if (!f) return
    const seq = ++sequence,
      url = URL.createObjectURL(f)
    save.disabled = true
    out.textContent = ''
    try {
      const next = new Image()
      next.src = url
      await next.decode()
      if (seq !== sequence) return
      img = next
      photo = ''
      zoom.value = '1'
      x = y = 0
      show()
      draw()
    } catch {
      out.textContent = 'Choose a readable JPG, PNG or WebP.'
    } finally {
      URL.revokeObjectURL(url)
      if (seq === sequence) save.disabled = false
    }
  }
  remove.onclick = () => {
    sequence++
    img = undefined
    file.value = photo = ''
    out.textContent = ''
    save.disabled = false
    show()
  }
  reset.onclick = () => {
    remove.click()
    name.value = original.name
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    if (save.disabled) return
    if (!name.value.trim()) {
      out.textContent = 'Enter a name'
      return
    }
    const next = {
      name: name.value.trim(),
      image: img ? canvas.toDataURL('image/jpeg', 0.91) : photo,
    }
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      out.textContent = 'Browser storage full. Profile unchanged.'
      return
    }
    Object.assign(photographer, next)
    back()
  }
}
