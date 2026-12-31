import { Engine } from './powertrain'
import { exhaustV8 } from './v8'
let v8: ReturnType<typeof exhaustV8> | undefined,
  master: DynamicsCompressorNode | undefined
import { engineVoice } from './voice'
let voice: ReturnType<typeof engineVoice> | undefined
const clips = [
  './0.mp3',
  './1.mp3',
  './2.mp3',
  './3.mp3',
  './4.mp3',
  null, // Retired footstep loop. Keep the other clip IDs stable.
  './6.mp3',
  './7.mp3',
  './8.mp3',
]
// Crossfade the end into the beginning. The two engine offsets match
// similar phases measured in each decoded recording.
function loop(buffer: AudioBuffer, index: number) {
  const hz = buffer.sampleRate
  // Keep the 6.18 s exhaust knock and early tire thumps outside playback.
  const [from, to] =
    index === 8
      ? [0.382354, 5.38]
      : index === 3
        ? [3.830938, 7.87]
        : [index === 0 ? 0.283229 : 0.05, buffer.duration - 0.05]
  const start = Math.round(from * hz)
  const end = Math.round(to * hz)
  const n = Math.round(0.1 * hz)
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const data = buffer.getChannelData(c)
    for (let k = 0; k < n; k++) {
      const t = 0.5 - 0.5 * Math.cos((Math.PI * k) / (n - 1))
      data[end - n + k] = data[end - n + k] * (1 - t) + data[start + k] * t
    }
  }
  return { start: (start + n) / hz, end: end / hz }
}
let ctx: AudioContext | undefined
let exhaust: BiquadFilterNode | undefined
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
    master = bus
    bus.connect(ac.destination)
    clips.forEach(async (url, i) => {
      if (!url) return
      try {
        const buffer = await ac.decodeAudioData(
          await (await fetch(url)).arrayBuffer(),
        )
        buffers[i] = buffer
        if (i === 6) return
        const source = ac.createBufferSource(),
          volume = ac.createGain()
        const region = loop(buffer, i)
        source.loopStart = region.start
        source.loopEnd = region.end
        source.buffer = buffer
        source.loop = true
        volume.gain.value = 0
        if (i === 8) {
          exhaust = ac.createBiquadFilter()
          exhaust.type = 'lowpass'
          exhaust.Q.value = -3
          source.connect(exhaust).connect(volume).connect(bus)
        } else source.connect(volume).connect(bus)
        source.start(0, region.start)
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
  ch.volume.gain.setTargetAtTime(
    levels[i],
    ctx.currentTime,
    i === 8 || i === 0 ? 0.022 : 0.054,
  )
  ch.source.playbackRate.setTargetAtTime(rates[i], ctx.currentTime, 0.022)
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
// Original one-shot synthetic impact: metal scrape plus a short damped thud.
export function impactSound(strength: number, fx: number) {
  if (!ctx || !enabled || !master || fx <= 0) return
  const ac = ctx, now = ac.currentTime, power = Math.min(1, Math.max(.04,strength))
  const len = .16 + power*.24, buffer = ac.createBuffer(1, Math.ceil(ac.sampleRate*len), ac.sampleRate)
  const samples = buffer.getChannelData(0)
  let seed = 149
  for(let i=0;i<samples.length;i++){
    const t=i/ac.sampleRate
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const n=seed/4294967296*2-1
    samples[i]=(.43*n*Math.exp(-t*(12-power*5))+
      .57*Math.sin(2*Math.PI*(77*t-78*t*t))*Math.exp(-t*18))*Math.min(1,t*350)
  }
  const src=ac.createBufferSource(), filter=ac.createBiquadFilter(), gain=ac.createGain()
  src.buffer=buffer; filter.type='lowpass'; filter.frequency.value=900+power*2400
  gain.gain.setValueAtTime((fx/100)*(.2+power*.32),now)
  gain.gain.exponentialRampToValueAtTime(.0001,now+len)
  src.connect(filter).connect(gain).connect(master)
  src.start()
  src.onended=()=>{src.disconnect();filter.disconnect();gain.disconnect()}
}
let motor = new Engine()
export function gearLabel(v: number, low: boolean) {
  return motor.display(v, low)
}
export interface DriveInput {
  slip?: number
  vehicle?: number
  cabin?: boolean
  v: number
  pedal: number
  brake: boolean
  low: boolean
  fuel: boolean
}
export function updateSound(
  engine: number,
  nature: number,
  fx: number,
  drive?: DriveInput,
  dt = 0,
  wet = false,
  rough = false,
  river = 0,
) {
  const id = drive?.vehicle ?? 0,
    sport = id === 1
  if (id !== motor.id || (!drive && (motor.rpm !== 840 || motor.gear !== 0)))
    motor = new Engine(id)
  const { speed, load, rpm, blend, stopping } = motor.update(
    (drive?.v ?? 0) +
      Math.sign(drive?.v || drive?.pedal || 1) * (drive?.slip ?? 0) * 5,
    drive?.pedal ?? 0,
    drive?.brake ?? false,
    drive?.low ?? false,
    !!drive?.fuel,
    dt,
  )
  const level = drive?.fuel ? engine / 45 : 0
  if (enabled && ctx && master) {
    if (drive && !sport && voice?.id !== id) {
      voice?.stop()
      voice = engineVoice(ctx, master, id)
    }
    voice?.update(rpm, load, drive && !sport ? level : 0, !!drive?.cabin)
    if (sport && !v8) v8 = exhaustV8(ctx, master)
    v8?.(rpm, load, sport ? level : 0, !!drive?.cabin)
  }
  // Keep a quieter layer of recorded mechanics under the V8 exhaust.
  const gain =
    level *
    (sport
      ? drive?.cabin
        ? 0.21
        : 0.31
      : id === 7
        ? 0
        : id === 0
          ? 0.54
          : 0.16)
  // Rolling noise follows wheel speed even with the engine off. Increase
  // contact noise only under braking, never trigger a periodic skid sample.
  const roll = Math.min(1, speed / 14) ** 0.76 * (stopping ? 1.52 : 1)
  // The cabin attenuates the waterfront, especially at road speed.
  const outside = drive ? 0.05 / (1 + speed * 0.18) : 1
  if (enabled && exhaust && ctx)
    exhaust.frequency.setTargetAtTime(
      1100 + 1.1 * rpm + load * 4000,
      ctx.currentTime,
      0.036,
    )
  const fade = (blend * Math.PI) / 2
  levels = [
    gain * Math.cos(fade) * (0.69 + 0.29 * load),
    (outside * nature) / (wet ? 29 : 11),
    wet ? nature / (drive ? 190 : 85) : 0,
    rough ? 0 : (roll * fx) / 155,
    rough ? (roll * fx) / 132 : 0,
    0,
    0,
    (river * outside * nature) / 49,
    gain * Math.sin(fade) * (0.23 + 0.56 * load) * (0.8 + (0.2 * rpm) / 2700),
  ]
  // The two recordings have dominant harmonics near 56 and 116 Hz.
  // Keep their pitch aligned throughout the crossfade.
  rates = [
    Math.min(1.8, rpm / 840),
    1,
    1,
    0.7 + speed * 0.022,
    0.78 + speed * 0.028,
    1,
    1,
    1,
    rpm / 1740,
  ]
  if (enabled) channels.forEach((_, i) => apply(i))
}
export const engineRPM = () => motor.rpm

// Short mechanical impacts: opening curtain, closing curtain and latch.
export function shutter(level: number) {
  if (!enabled || !ctx || !master || level <= 0) return
  const rate = ctx.sampleRate,
    b = ctx.createBuffer(1, Math.ceil(0.19 * rate), rate)
  const samples = b.getChannelData(0)
  let seed = 82
  for (const [start, strength, freq, decay] of [
    [0, 0.63, 780, 0.01],
    [0.009, 0.34, 2200, 0.004],
    [0.062, 0.79, 465, 0.017],
    [0.078, 0.49, 1250, 0.008],
    [0.116, 0.16, 965, 0.01],
  ]) {
    for (let i = Math.round(start * rate); i < samples.length; i++) {
      const t = i / rate - start
      seed = (seed * 16807) % 2147483647
      samples[i] +=
        strength *
        Math.exp(-t / decay) *
        (0.43 * Math.sin(2 * Math.PI * freq * t) +
          0.22 * Math.sin(2 * Math.PI * freq * 1.46 * t) +
          (seed / 2147483647 - 0.5) * 1.6)
    }
  }
  const src = ctx.createBufferSource(),
    gain = ctx.createGain()
  src.buffer = b
  gain.gain.value = level / 120
  src.connect(gain).connect(master)
  src.start()
}
