import { motors } from './powertrain'

// Two revolutions at 1800 RPM. Bake the exhaust pulses in the crank
// domain, then filter at fixed cabin frequencies in the audio domain.
export function engineVoice(ac: AudioContext, bus: AudioNode, id: number) {
  const { cylinders, tone, noise, insulation } = motors[id]
  const period = 3200,
    buffer = ac.createBuffer(1, period * 40, 48000)
  const pcm = buffer.getChannelData(0)
  let seed = 27 + id
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0
    return seed / 2147483648
  }
  for (let n = 0; n < 40 * cylinders; n++) {
    // Alternate exhaust paths. The two Wrangler banks have different travel times.
    const bank = id === 2 && n % 2 === 1
    const start = Math.round(
      (n * period) / cylinders + random() * noise * 32 + (bank ? 91 : 0),
    )
    const amp =
      (1 + random() * (id === 4 ? 0.07 : 0.19)) *
      (n % 2 ? 1 : 0.68 + id * 0.024)
    let air = 0
    for (let k = 0; k < 2400; k++) {
      const t = k / 48000,
        a = 2 * Math.PI * t * tone
      air += 0.27 * (random() - air)
      const clatter = id === 0 || id === 6 || id === 7
      const pulse =
        (clatter ? 0.39 : 0.11) * Math.sin(a * 7.1) * Math.exp(-t * 410) +
        Math.sin(a) * Math.exp(-t * (id === 7 ? 66 : 107)) +
        (0.18 + noise * 0.46) * Math.sin(a * 2.13) * Math.exp(-t * 158) +
        (0.12 + noise * 0.35) * Math.sin(a * 4.7) * Math.exp(-t * 234) +
        1.36 * noise * air * Math.min(1, k / 24) * Math.exp(-t * 130)
      pcm[(pcm.length + start + k) % pcm.length] += amp * pulse
    }
  }
  for (let i = 0; i < pcm.length; i++)
    pcm[i] = Math.tanh(pcm[i] * (id === 7 ? 2.6 : 1.65))
  const source = ac.createBufferSource(),
    bass = ac.createBiquadFilter(),
    filter = ac.createBiquadFilter(),
    gain = ac.createGain()
  bass.type = 'highpass'
  bass.frequency.value = 26
  bass.Q.value = -3
  filter.Q.value = -3
  source.loop = true
  source.buffer = buffer
  gain.gain.value = 0
  source.connect(bass).connect(filter).connect(gain).connect(bus)
  source.start()
  return {
    id,
    stop() {
      gain.gain.setTargetAtTime(0, ac.currentTime, 0.013)
      source.stop(ac.currentTime + 0.09)
      source.onended = () => gain.disconnect()
    },
    update(rpm: number, load: number, level: number, cabin: boolean) {
      const now = ac.currentTime,
        mute = cabin ? insulation : 1
      source.playbackRate.setTargetAtTime(rpm / 1800, now, 0.022)
      filter.frequency.setTargetAtTime(
        (340 + rpm * 0.27 + load * tone * 18) * mute,
        now,
        0.04,
      )
      gain.gain.setTargetAtTime(
        level *
          mute *
          (id === 7 ? 1.45 : id === 4 ? 0.72 : 1) *
          (0.094 + 0.242 * load),
        now,
        0.025,
      )
    },
  }
}
