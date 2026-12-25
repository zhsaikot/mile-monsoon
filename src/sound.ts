// Only play the recorded clips. Gain ramps avoid clicks across surfaces and gear changes.
const clips = [
  './0.mp3',
  './1.mp3',
  './2.mp3',
  './3.mp3',
  './4.mp3',
  './5.mp3',
  './6.mp3',
  './7.mp3',
  './8.mp3',
]
let ctx: AudioContext | undefined
const buffers: AudioBuffer[] = []
const channels: { source: AudioBufferSourceNode; volume: GainNode }[] = []
let enabled = false,
  levels = clips.map(() => 0),
  rates = clips.map(() => 1)
export function enableSound(on: boolean) {
  enabled = on
  if (!on) {
    void ctx?.suspend()
    return
  }
  if (!window.AudioContext) return
  if (!ctx) {
    const ac = (ctx = new AudioContext())
    const bus = ac.createDynamicsCompressor()
    bus.threshold.value = -8
    bus.knee.value = 6
    bus.ratio.value = 12
    bus.connect(ac.destination)
    clips.forEach(async (url, i) => {
      try {
        const buffer = await ac.decodeAudioData(
          await (await fetch(url)).arrayBuffer(),
        )
        buffers[i] = buffer
        if (i === 6) return
        const source = ac.createBufferSource(),
          volume = ac.createGain()
        source.buffer = buffer
        source.loop = true
        volume.gain.value = 0
        source.connect(volume).connect(bus)
        source.start()
        channels[i] = { source, volume }
        apply(i)
      } catch {
        console.warn('Sound unavailable', i)
      }
    })
  }
  void ctx.resume().catch(() => {})
}
function apply(i: number) {
  const ch = channels[i]
  if (!ch || !ctx) return
  ch.volume.gain.setTargetAtTime(levels[i], ctx.currentTime, 0.075)
  ch.source.playbackRate.setTargetAtTime(rates[i], ctx.currentTime, 0.095)
}
export function door(level: number) {
  if (!ctx || !enabled || !buffers[6]) return
  const src = ctx.createBufferSource(),
    vol = ctx.createGain()
  src.buffer = buffers[6]
  vol.gain.value = level / 55
  src.connect(vol).connect(ctx.destination)
  src.start()
}
export function updateSound(
  engine: number,
  nature: number,
  fx: number,
  speed: number,
  wet: boolean,
  rough: boolean,
  walking: number,
  river: boolean,
  gas: boolean,
  low: boolean,
) {
  const driving = speed >= 0,
    v = Math.max(0, speed)
  const load = Math.min(1, v / 8 + (gas ? 0.31 : 0)),
    roll = Math.min(1, v / 9)
  const gear = low ? 0 : Math.min(4, Math.floor(v / 5))
  levels = [
    driving ? (engine / 74) * (1 - 0.79 * load) : 0,
    nature / (wet ? 29 : 11),
    wet ? nature / 75 : 0,
    rough ? 0 : (roll * fx) / 143,
    rough ? (roll * fx) / 82 : 0,
    walking ? fx / 7 : 0,
    0,
    river ? nature / 10 : 0,
    (load * engine) / 65,
  ]
  rates = [
    0.85 + load * 0.41,
    1,
    1,
    0.72 + v * 0.028,
    0.8 + v * 0.041,
    walking > 3 ? 1.63 : 1,
    1,
    1,
    0.7 + (v - gear * 5) * 0.074 + (gas ? 0.14 : 0),
  ]
  if (enabled) channels.forEach((_, i) => apply(i))
}
