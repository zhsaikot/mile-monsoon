// One complete firing order per two crank revolutions. Sum pressure
// tails across the circular boundary so the pitch can vary continuously.
const baseRPM = 1500
export function bankSignal(side: number) {
  const hz = 48000,
    cycle = (120 * hz) / baseRPM,
    samples = new Float32Array(50 * cycle)
  const firing = [1, 5, 4, 8, 6, 3, 7, 2]
  let seed = 1987
  const noise = () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) | 0) / 2147483648
  for (let n = 0; n < 400; n++) {
    const near = Number(firing[n % 8] > 4) === side
    const offset =
      (n * cycle) / 8 +
      Math.round(24 * noise()) +
      (firing[n % 8] > 4 ? 83 : 0) +
      (near ? 0 : 94)
    const power =
      (near ? 1 : 0.29) *
      (firing[n % 8] > 4 ? 1.23 : 0.71) *
      (1 + 0.24 * noise())
    let turbulence = 0
    for (let j = 0; j < 3200; j++) {
      const t = j / hz,
        phase = 2 * Math.PI * t
      turbulence += 0.19 * (noise() - turbulence)
      const pressure =
        Math.sin(phase * 71) * Math.exp(-96 * t) +
        0.52 * Math.sin(phase * 151) * Math.exp(-129 * t) +
        0.33 * Math.sin(phase * 307) * Math.exp(-221 * t) +
        0.21 * Math.sin(phase * 519) * Math.exp(-303 * t) +
        1.05 * Math.min(1, j / 32) * turbulence * Math.exp(-134 * t)
      samples[(samples.length + offset + j) % samples.length] +=
        power * pressure
    }
  }
  for (let i = 0; i < samples.length; i++)
    samples[i] = Math.tanh(samples[i] * 1.4)
  return samples
}
export function exhaustV8(ac: AudioContext, bus: AudioNode) {
  const buffer = ac.createBuffer(2, 192000, 48000)
  for (let i = 0; i < 2; i++) buffer.copyToChannel(bankSignal(i), i)
  const source = ac.createBufferSource(),
    muffler = ac.createBiquadFilter(),
    dcBlock = ac.createBiquadFilter(),
    gain = ac.createGain()
  source.buffer = buffer
  source.loop = true
  gain.gain.value = 0
  muffler.type = 'lowpass'
  muffler.Q.value = -3
  dcBlock.type = 'highpass'
  dcBlock.frequency.value = 24
  dcBlock.Q.value = -3
  source.connect(dcBlock).connect(muffler).connect(gain).connect(bus)
  source.start()
  return (rpm: number, load: number, level: number, cabin: boolean) => {
    const time = ac.currentTime
    source.playbackRate.setTargetAtTime(rpm / baseRPM, time, 0.021)
    muffler.frequency.setTargetAtTime(
      (320 + rpm * 0.24 + load * 2050) * (cabin ? 0.51 : 1),
      time,
      0.052,
    )
    gain.gain.setTargetAtTime(
      level * (cabin ? 0.78 : 1) * (0.116 + 0.243 * load),
      time,
      0.025,
    )
  }
}
