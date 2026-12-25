// Signed speed in m/s, throttle in {-1,0,1}. These ratios are tuned for
// the game's 24 m/s top speed and 0.46 m wheels, not a specific vehicle.
const ratios = [370, 245, 164, 116]
export class Engine {
  gear = 0
  rpm = 840
  shift = 0
  update(
    v: number,
    pedal: number,
    brake: boolean,
    low: boolean,
    fuel: boolean,
    dt: number,
  ) {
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
      while (this.gear < ratios.length - 1 && speed * ratios[this.gear] > 2680)
        this.gear++
      while (this.gear > 0 && speed * ratios[this.gear] < 1260) this.gear--
      if (this.gear > before) this.shift = 0.135
    }
    const coupled = speed * (low ? 425 : reverse ? 341 : ratios[this.gear])
    const target = Math.min(
      3380,
      Math.max(pulling ? 1280 : 840, coupled + (pulling ? 105 : 0)),
    )
    this.rpm +=
      (target - this.rpm) *
      -Math.expm1(-dt / (stopping ? 0.052 : target > this.rpm ? 0.092 : 0.075))
    const blend = Math.min(1, Math.max(0, (this.rpm - 900) / 570))
    const load = pulling ? (this.shift > 0 ? 0.34 : 1) : stopping ? 0.055 : 0.19
    return { rpm: this.rpm, load, blend, stopping, speed }
  }
}
