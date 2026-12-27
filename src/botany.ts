import * as T from 'three'

// A small, locally drawn atlas. Left half is ridged bark, right half is
// transparent foliage with veins and tapering sprays. No extra download.
export function botanicalMap() {
  if (typeof document === 'undefined') return new T.Texture()
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const c = canvas.getContext('2d')!
  let seed = 2411
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  c.fillStyle = '#72533a'
  c.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 5400; i++) {
    const x = random() * 511,
      y = random() * 580 - 60
    c.strokeStyle = ['#190f09aa', '#c29d6988', '#45372cbb', '#8c796666'][i % 4]
    c.lineWidth = 0.4 + random() ** 4 * 6
    c.beginPath()
    c.moveTo(x, y)
    c.bezierCurveTo(
      x + 6,
      y + 13,
      x - 6,
      y + 32,
      x + random() * 5,
      y + random() * 95,
    )
    c.stroke()
  }
  for (let i = 0; i < 1800; i++) {
    const x = random() * 511,
      y = random() * 512
    c.fillStyle = i % 4 ? '#59633488' : '#b5b46888'
    if (Math.sin(x * 0.055 + y * 0.07) + Math.sin(y * 0.035) > 0.55)
      c.fillRect(x, y, random() * 6, random() * 6)
  }
  c.lineWidth = 3
  c.strokeStyle = '#51482a'
  for (let i = 0; i < 17; i++) {
    const x = 544 + random() * 438,
      y = 50 + random() * 328
    c.beginPath()
    c.moveTo(767, 508)
    c.quadraticCurveTo(760, 326, x, y)
    c.stroke()
    for (let j = 0; j < 22; j++) {
      const f = j / 22,
        a =
          Math.atan2(y - 476, x - 767) +
          (j % 2 ? 1 : -1) * (0.55 + random() * 0.64)
      c.save()
      c.translate(766 + (x - 766) * f, 473 + (y - 473) * f)
      c.rotate(a)
      const l = 22 + random() * 31
      c.fillStyle = ['#3c5c23', '#54752e', '#6a8a37', '#91a943', '#a5b651'][
        Math.floor(random() * 3 + f * 2)
      ]
      c.beginPath()
      c.moveTo(0, 0)
      c.bezierCurveTo(0.42 * l, -16, 0.8 * l, -6, l, 0)
      c.bezierCurveTo(0.6 * l, 9, 0.39 * l, 14, 0, 0)
      c.fill()
      c.fillStyle = '#e1d58977'
      c.fillRect(0, 0, l * 0.76, 1.2)
      c.restore()
    }
  }
  const texture = new T.CanvasTexture(canvas)
  texture.colorSpace = T.SRGBColorSpace
  texture.anisotropy = 1
  return texture
}
