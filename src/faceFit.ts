// Only fetch the local MediaPipe runtime when the user asks to fit a portrait.
type Point = { x: number; y: number; z: number }
type Tracker = {
  setOptions(o: object): void
  onResults(fn: (v: { multiFaceLandmarks?: Point[][] }) => void): void
  send(input: { image: HTMLCanvasElement }): Promise<void>
  reset(): void
}
let tracker: Promise<Tracker> | undefined
function load() {
  return new Promise<Tracker>((ok, no) => {
    const script = document.createElement('script')
    const path = (file: string) =>
      new URL('./mesh/' + file, document.baseURI).href
    script.src = path('face_mesh.js')
    script.onerror = no
    script.onload = () => {
      try {
        const Face = (
          window as unknown as { FaceMesh: new (o: object) => Tracker }
        ).FaceMesh
        const mesh = new Face({ locateFile: path })
        mesh.setOptions({
          maxNumFaces: 1,
          refineLandmarks: false,
          minDetectionConfidence: 0.48,
          selfieMode: false,
        })
        ok(mesh)
      } catch (e) {
        no(e)
      }
    }
    document.head.append(script)
  })
}
export const landmarks = [
  33, 133, 362, 263, 1, 13, 152, 234, 454, 10, 61, 291, 172, 397, 70, 300,
]
let queue = Promise.resolve()
export function detectFace(img: HTMLImageElement) {
  const work = queue.then(async () => {
    const mesh = await (tracker ??= load())
    const input = document.createElement('canvas')
    const scale = Math.min(1, 896 / Math.max(img.width, img.height))
    input.width = Math.round(img.width * scale)
    input.height = Math.round(img.height * scale)
    input.getContext('2d')!.drawImage(img, 0, 0, input.width, input.height)
    let points: Point[] = []
    mesh.onResults((v) => {
      points = v.multiFaceLandmarks?.[0] ?? []
    })
    mesh.reset()
    await mesh.send({ image: input })
    if (!points.length) return
    const p = landmarks.map((i) => [
      points[i].x * img.width,
      points[i].y * img.height,
      points[i].z * img.width,
    ])
    const angle = Math.atan2(p[3][1] - p[0][1], p[3][0] - p[0][0])
    const cx = (p[0][0] + p[3][0]) / 2,
      cy = (p[0][1] + p[3][1]) / 2
    const k = 124 / Math.hypot(p[3][1] - p[0][1], p[3][0] - p[0][0])
    if (!Number.isFinite(k) || Math.abs(angle) > 0.7) return
    const c = Math.cos(angle),
      s = Math.sin(angle)
    return {
      cx,
      cy,
      angle,
      k,
      points: p.map(([x, y, z]) => [
        (200 + k * ((x - cx) * c + (y - cy) * s)) / 400,
        (174 + k * ((y - cy) * c - (x - cx) * s)) / 400,
        (k * z) / 400,
      ]),
    }
  })
  queue = work.then(
    () => {},
    () => {
      tracker = undefined
    },
  )
  return work
}
// Median skin sample from both cheeks. Exclude the eyes, nostrils and mouth.
export function sampleSkin(c: HTMLCanvasElement) {
  const ctx = c.getContext('2d')!,
    rgb: number[][] = [[], [], []]
  for (const x of [136, 264]) {
    const a = ctx.getImageData(x - 10, 210, 20, 24).data
    for (let i = 0; i < a.length; i += 4)
      if (a[i] > a[i + 2] && a[i] > 34 && a[i] < 250)
        rgb.forEach((v, j) => v.push(a[i + j]))
  }
  if (rgb[0].length < 45) return '#975f49'
  return (
    '#' +
    rgb
      .map((v) =>
        v
          .sort((a, b) => a - b)
          [v.length >> 1].toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}
