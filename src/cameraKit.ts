import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// Compact weather-sealed body and interlocking focus, zoom and hood rings.
// Model coordinates are metres, lens looking along the character's local +Z.
export function cameraKit(
  torso: T.Group,
  arms: { shoulder: T.Group; elbow: T.Group }[],
) {
  const body = new T.Group()
  body.name = 'Field camera'
  torso.add(body)
  const metal = (color: number, roughness = 0.49, metalness = 0.34) =>
    new T.MeshStandardMaterial({ color, roughness, metalness })
  const black = metal(0x191d22),
    rubber = metal(0x101215, 0.86, 0.04),
    steel = metal(0x777f82, 0.27, 0.72),
    brass = metal(0xe49536, 0.26),
    glass = metal(0x153849, 0.13, 0.42)
  function part(
    g: T.BufferGeometry,
    m: T.Material,
    x: number,
    y: number,
    z: number,
  ) {
    const mesh = new T.Mesh(g, m)
    mesh.position.set(x, y, z)
    body.add(mesh)
    return mesh
  }
  const box = (
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r = 0.002,
  ) => part(new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z)
  function ring(m: T.Material, z: number, r: number, d: number) {
    const a = part(new T.CylinderGeometry(r, r, d, 36), m, 0.012, 0, z)
    a.rotation.x = Math.PI / 2
  }
  box(black, 0, 0, 0, 0.166, 0.104, 0.068, 0.012)
  box(rubber, -0.066, -0.003, 0.021, 0.051, 0.113, 0.097, 0.016)
  box(black, 0.012, 0.056, -0.005, 0.064, 0.038, 0.068, 0.009)
  box(steel, 0.012, 0.076, -0.01, 0.026, 0.004, 0.024)
  box(rubber, 0.012, 0.053, -0.046, 0.045, 0.034, 0.02, 0.006)
  box(glass, 0.012, 0.053, -0.057, 0.03, 0.019, 0.003)
  box(steel, 0.009, -0.005, -0.035, 0.102, 0.066, 0.004)
  box(glass, 0.009, -0.005, -0.038, 0.097, 0.061, 0.003)
  for (const x of [-0.061, 0.061]) {
    part(
      new T.CylinderGeometry(0.016, 0.016, 0.014, 20),
      black,
      x,
      0.056,
      -0.009,
    )
    part(
      new T.CylinderGeometry(0.012, 0.012, 0.002, 20),
      steel,
      x,
      0.064,
      -0.009,
    )
  }
  part(
    new T.CylinderGeometry(0.009, 0.009, 0.006, 16),
    brass,
    -0.065,
    0.056,
    0.046,
  )
  for (let i = 0; i < 4; i++)
    box(steel, -0.061, 0.02 - i * 0.016, -0.036, 0.008, 0.006, 0.004)
  ring(steel, 0.038, 0.048, 0.012)
  ring(black, 0.102, 0.045, 0.126)
  ring(rubber, 0.071, 0.049, 0.038)
  ring(brass, 0.094, 0.046, 0.004)
  ring(rubber, 0.125, 0.048, 0.04)
  ring(steel, 0.148, 0.047, 0.003)
  ring(black, 0.16, 0.052, 0.02)
  ring(glass, 0.171, 0.045, 0.004)
  ring(metal(0x0a192d, 0.14), 0.174, 0.033, 0.003)
  ring(metal(0x10101d, 0.24), 0.176, 0.017, 0.002)
  part(
    new T.SphereGeometry(0.007, 12, 8),
    new T.MeshBasicMaterial({ color: 0x8bcdd7 }),
    0.03,
    0.022,
    0.177,
  ).scale.z = 0.2
  for (const z of [0.071, 0.125])
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 6
      part(
        new T.BoxGeometry(0.003, 0.002, 0.033),
        black,
        0.012 + 0.049 * Math.sin(a),
        0.049 * Math.cos(a),
        z,
      ).rotation.z = -a
    }
  // Solve the two arm segments toward the grip and under the lens.
  const down = new T.Vector3(0, -1, 0)
  function reach(i: number, x: number, y: number, z: number) {
    const { shoulder, elbow } = arms[i]
    const hand = new T.Vector3(x, y, z)
      .applyQuaternion(body.quaternion)
      .add(body.position)
    const line = hand.clone().sub(shoulder.position),
      distance = Math.min(0.596, line.length())
    line.normalize()
    const pole = new T.Vector3(i ? 1 : -1, -1.3, 0.15)
    pole.addScaledVector(line, -pole.dot(line)).normalize()
    const along = (0.29 ** 2 - 0.31 ** 2 + distance ** 2) / (2 * distance)
    const arm = line
      .multiplyScalar(along)
      .addScaledVector(pole, Math.sqrt(Math.max(0, 0.29 ** 2 - along ** 2)))
    const fore = hand.sub(shoulder.position).sub(arm)
    shoulder.quaternion.setFromUnitVectors(down, arm.normalize())
    elbow.quaternion.setFromUnitVectors(
      down,
      fore.applyQuaternion(shoulder.quaternion.clone().invert()).normalize(),
    )
  }
  return (raise: number, stride: number, phase: number, sit: boolean) => {
    const low = sit ? 0.28 : -0.11
    const z = sit ? 0.34 : 0.22 + 0.09 * stride * Math.cos(phase)
    body.position.set(
      -0.235 + 0.195 * raise,
      low + (0.637 - low) * raise,
      z + (0.18 - z) * raise + 0.18 * Math.sin(raise * Math.PI),
    )
    body.rotation.set(
      (1 - raise) * (sit ? 0.08 : 0.62),
      -0.18 * (1 - raise),
      0.08 * (1 - raise),
    )
    reach(0, -0.098, 0.01, 0.038)
    if (raise > 0 || sit) {
      const shoulder = arms[1].shoulder,
        elbow = arms[1].elbow
      const before = shoulder.quaternion.clone(),
        lower = elbow.quaternion.clone()
      reach(1, 0.033, -0.065, 0.108)
      if (!sit) {
        const weight = T.MathUtils.smoothstep(raise, 0, 0.52)
        shoulder.quaternion.slerp(before, 1 - weight)
        elbow.quaternion.slerp(lower, 1 - weight)
      }
    }
  }
}
