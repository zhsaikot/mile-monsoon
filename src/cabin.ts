import { rainAt, type Trip } from './trip'
import { garage } from './garage'

const dash = document.createElement('canvas')
dash.className = 'cabin'
const c = dash.getContext('2d')!
const pi = Math.PI
export function cabin(
  host: HTMLElement,
  t: Trip,
  id: number,
  gear: string,
  route: string,
) {
  if (dash.parentElement !== host) host.replaceChildren(dash)
  const w = innerWidth,
    h = innerHeight,
    u = Math.min(w / 980, h / 530),
    dpi = Math.min(1.5, devicePixelRatio)
  if (
    dash.width !== Math.floor(w * dpi) ||
    dash.height !== Math.floor(h * dpi)
  ) {
    dash.width = w * dpi
    dash.height = h * dpi
  }
  c.setTransform(dpi, 0, 0, dpi, 0, 0)
  c.clearRect(0, 0, w, h)
  function rect(
    x: number,
    y: number,
    b: number,
    l: number,
    r: number,
    color: string | CanvasGradient,
  ) {
    c.fillStyle = color
    c.beginPath()
    c.roundRect(x, y, b, l, r)
    c.fill()
  }
  function line(
    x: number,
    y: number,
    X: number,
    Y: number,
    width: number,
    color: string | CanvasGradient,
  ) {
    c.strokeStyle = color
    c.lineWidth = width
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(X, Y)
    c.stroke()
  }
  function arc(
    x: number,
    y: number,
    r: number,
    s: number,
    e: number,
    b: number,
    color: string | CanvasGradient,
  ) {
    c.strokeStyle = color
    c.lineWidth = b
    c.beginPath()
    c.arc(x, y, r, s, e)
    c.stroke()
  }
  function text(
    label: string,
    x: number,
    y: number,
    size: number,
    col = '#fff8e6',
    max = 230,
  ) {
    c.font = 'bold ' + size + 'px sans-serif'
    c.textAlign = 'center'
    c.fillStyle = col
    c.fillText(label, x, y, max)
  }
  const dashY = h * 0.681
  if (rainAt(t)) {
    for (let j = 0; j < 2; j++) {
      const angle = 0.24 + (0.5 - 0.5 * Math.cos(t.riverClock * 5.7)) * 1.86
      const x = w * (0.36 + j * 0.46),
        y = dashY + 8
      const dx = -Math.cos(angle),
        dy = -Math.sin(angle),
        len = Math.min(w * 0.32, h * 0.56)
      line(x, y, x + dx * len * 0.62, y + dy * len * 0.62, 6 * u, '#24262a')
      line(
        x + dx * len * 0.24,
        y + dy * len * 0.24,
        x + dx * len,
        y + dy * len,
        8 * u,
        '#0d1214',
      )
    }
  }
  for (const s of [-1, 1]) {
    const x = s === 1 ? w : 0
    line(x - s * w * 0.13, 0, x + s * 9, dashY, 37 * u, '#14191c')
    line(x - s * w * 0.15, 0, x - s * 8, dashY, 5 * u, '#776f63')
  }
  const leather = c.createLinearGradient(0, dashY - 10, 0, h)
  for (const [k, v] of [
    '#616263',
    '#202429',
    '#0b0e11',
    '#292626',
    '#100e0d',
  ].entries())
    leather.addColorStop(k / 4, v)
  rect(-10, dashY, w + 20, h * 0.39, 16, leather)
  rect(0, dashY + 64 * u, w, 3 * u, 1, '#bd8c5d')
  rect(0, dashY + 69 * u, w, 2 * u, 1, '#77d1d3')
  c.save()
  c.translate(w * 0.55, dashY)
  c.scale(u, u)
  const silver = c.createLinearGradient(0, -40, 0, 146)
  silver.addColorStop(0, '#535456')
  silver.addColorStop(0.34, '#e5e4e0')
  silver.addColorStop(0.67, '#55565b')
  silver.addColorStop(1, '#948980')
  rect(-352, -41, 572, 112, 12, silver)
  rect(-349, -38, 566, 106, 10, '#091015')
  rect(-339, -29, 287, 86, 7, '#172a2b')
  text(route || 'SYLHET    /    BANGLADESH', -194, 2, 15, '#ffd294', 265)
  text(
    'FUEL  ' +
      Math.ceil(t.fuel) +
      '%     •     ' +
      (t.charging ? '⚡ ' : '') +
      'PHONE  ' +
      Math.round(t.phone) +
      '%',
    -194,
    31,
    13,
  )
  for (let i = 0; i < 4; i++) {
    const x = -291 + i * 65
    arc(x, 106, 25, 0, pi * 2, 5, silver)
    for (let n = -1; n <= 1; n++)
      line(x - 18, 106 + n * 8, x + 18, 106 + n * 8, 3, '#656768')
  }
  for (const x of [18, 150]) {
    const v = x === 18 ? Math.abs(t.v) * 3.6 : t.fuel
    arc(x, 16, 41, pi * 0.77, pi * 2.23, 3, '#72deed')
    for (let i = 0; i < 21; i++) {
      const a = pi * (0.77 + (1.46 * i) / 20),
        r = i % 5 ? 36 : 32
      line(
        x + Math.cos(a) * 39,
        16 + Math.sin(a) * 39,
        x + Math.cos(a) * r,
        16 + Math.sin(a) * r,
        1.5,
        '#e8e6d6',
      )
    }
    const a = pi * (0.77 + (1.46 * v) / 100)
    line(
      x + Math.cos(a) * 24,
      16 + Math.sin(a) * 24,
      x + Math.cos(a) * 40,
      16 + Math.sin(a) * 40,
      3,
      '#ff7041',
    )
    text(String(Math.round(v)), x, 19, 23)
    text(x === 18 ? 'km/h' : 'fuel %', x, 34, 10)
  }
  text(gear, 84, 21, 19, '#ffcb76')
  c.translate(85, 139)
  c.scale(0.76, 0.76)
  c.rotate(t.steer * 1.3)
  arc(0, 0, 119, 0, 2 * pi, 23, '#0b0c0e')
  arc(0, 0, 124, 0, 2 * pi, 3, silver)
  arc(0, 0, 108, 0, 2 * pi, 1, '#ab7352')
  rect(-10, -129, 20, 21, 2, '#a95531')
  for (const a of [0, pi, pi * 0.5]) {
    c.save()
    c.rotate(a)
    rect(31, -11, 81, 27, 6, silver)
    rect(43, -8, 58, 18, 4, '#141b20')
    for (let k = 0; k < 3; k++) rect(51 + k * 16, -5, 8, 4, 2, '#dad1b9')
    c.restore()
  }
  rect(-44, -41, 88, 84, 34, '#1b1e20')
  arc(0, 0, 22, 0, pi * 2, 2, silver)
  if (id === 1)
    for (let i = 0; i < 3; i++) {
      const a = (i * pi * 2) / 3
      line(0, 0, 21 * Math.sin(a), -21 * Math.cos(a), 3, '#eaeaea')
    }
  else text(garage[id][1], 0, 4, 12, '#fff', 40)
  c.restore()
}
