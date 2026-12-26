// Signed speed in m/s, throttle in {-1,0,1}. These ratios are tuned for
// the game's 24 m/s top speed and 0.46 m wheels, not a specific vehicle.
const standard = [370, 245, 164, 116]
const sport = [462, 307, 213, 160, 123, 102, 86, 72, 61]
// Ratios are RPM per m/s. Short gearing keeps changes audible at road-trip speeds.
function tune(
  idle: number,
  up: number,
  down: number,
  launch: number,
  ratios: number[],
  cylinders: number,
  tone: number,
  noise: number,
  insulation: number,
) {
  return { idle, up, down, launch, ratios, cylinders, tone, noise, insulation }
}
export const motors = [
  tune(840, 2680, 1260, 1150, standard, 4, 86, 0.68, 0.74), // Tamar diesel
  tune(700, 3950, 1710, 1380, sport, 8, 71, 1.05, 0.78),
  tune(
    740,
    3720,
    1480,
    1420,
    [490, 320, 212, 158, 123, 99],
    6,
    112,
    0.31,
    0.76,
  ),
  tune(
    890,
    5150,
    2090,
    1800,
    [595, 390, 265, 192, 149, 111],
    4,
    159,
    0.5,
    0.69,
  ),
  tune(650, 3050, 1200, 1120, [415, 260, 180, 132, 98, 80], 6, 91, 0.16, 0.46),
  tune(810, 3480, 1430, 1340, [435, 272, 186, 133, 98], 4, 124, 0.34, 0.77),
  tune(960, 4740, 1980, 1720, [690, 435, 291, 208, 163], 3, 190, 0.6, 0.86),
  tune(1320, 4450, 1850, 2000, [850, 522, 341, 224], 1, 146, 0.85, 0.98),
]
export class Engine {
  readonly id: number
  constructor(id = 0) {
    this.id = id
    this.rpm = motors[id].idle
  }
  gear = 0
  rpm = 840
  shift = 0
  display(v: number, low: boolean) {
    if (v < -0.1) return 'R'
    if (low) return '4L'
    return Math.abs(v) < 0.14 ? 'P' : 'D' + (this.gear + 1)
  }
  update(
    v: number,
    pedal: number,
    brake: boolean,
    low: boolean,
    fuel: boolean,
    dt: number,
  ) {
    const { ratios, idle, up, down, launch: slip } = motors[this.id]
    const speed = Math.abs(v)
    const stopping = brake || v * pedal < 0
    const pulling = fuel && !stopping && pedal !== 0
    const reverse = v < 0 || (v === 0 && pedal < 0)
    this.shift = Math.max(0, this.shift - dt)
    if (low || reverse || speed < 1) {
      this.gear = 0
      this.shift = 0
    } else if (!this.shift) {
      const before = this.gear
      // Separate shift thresholds prevent hunting near a gear boundary.
      while (this.gear < ratios.length - 1 && speed * ratios[this.gear] > up)
        this.gear++
      while (this.gear > 0 && speed * ratios[this.gear] < down) this.gear--
      if (this.gear > before) this.shift = 0.135
    }
    const coupled = speed * (low ? 425 : reverse ? 341 : ratios[this.gear])
    // Converter slip lets revs climb under load before the wheels catch up.
    // Under sustained braking, avoid a rev blip on every rapid downshift.
    const launch = slip + coupled * 0.33
    const requested = pulling ? Math.max(launch, coupled + 105) : coupled
    const target = Math.max(
      idle,
      Math.min(
        stopping ? this.rpm : this.id === 1 ? 5800 : up + 700,
        requested,
      ),
    )
    this.rpm +=
      (target - this.rpm) *
      -Math.expm1(-dt / (stopping ? 0.052 : target > this.rpm ? 0.092 : 0.075))
    const blend = Math.min(1, Math.max(0, (this.rpm - 900) / 570))
    // Brief torque cut followed by progressive re-engagement.
    const load = pulling
      ? 1 - 0.52 * Math.min(1, this.shift / 0.1)
      : stopping
        ? 0.08
        : 0.23
    return { rpm: this.rpm, load, blend, stopping, speed }
  }
}
