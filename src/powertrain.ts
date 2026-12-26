// Signed speed in m/s, throttle in {-1,0,1}. These ratios are tuned for
// the game's 24 m/s top speed and 0.46 m wheels, not a specific vehicle.
const standard = [370, 245, 164, 116]
const sport = [462, 307, 213, 160, 123, 102, 86, 72, 61]
export class Engine {
  readonly v8: boolean
  constructor(v8 = false) {
    this.v8 = v8
    this.rpm = v8 ? 700 : 840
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
    const ratios = this.v8 ? sport : standard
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
      while (
        this.gear < ratios.length - 1 &&
        speed * ratios[this.gear] > (this.v8 ? 3950 : 2680)
      )
        this.gear++
      while (
        this.gear > 0 &&
        speed * ratios[this.gear] < (this.v8 ? 1710 : 1260)
      )
        this.gear--
      if (this.gear > before) this.shift = 0.135
    }
    const coupled = speed * (low ? 425 : reverse ? 341 : ratios[this.gear])
    // Converter slip lets revs climb under load before the wheels catch up.
    // Under sustained braking, avoid a rev blip on every rapid downshift.
    const launch = (this.v8 ? 1380 : 1150) + coupled * 0.33
    const requested = pulling ? Math.max(launch, coupled + 105) : coupled
    const target = Math.max(
      this.v8 ? 700 : 840,
      Math.min(stopping ? this.rpm : this.v8 ? 5800 : 3380, requested),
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
