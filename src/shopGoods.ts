import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export type Stock =
  | "guesthouse"
  | "supplies"
  | "tea"
  | "post"
  | "lunch"
  | "workshop"
  | "fruit"
  | "vegetables"
  | "spices"
  | "grocery";
export const hubStock: Partial<Record<number, Stock>> = {
  0: "guesthouse",
  1: "supplies",
  2: "tea",
  4: "post",
  5: "lunch",
  6: "workshop",
};
export const bazarStock: readonly Stock[] = [
  "fruit",
  "vegetables",
  "spices",
  "grocery",
];
export const bazarLabels = [
  "FRESH FRUIT",
  "VEGETABLES",
  "TEA & SPICES",
  "GROCERY",
];
const timber = 0xa97640,
  dark = 0x533823,
  cream = 0xeaddb9;
// All products on one counter share one vertex-coloured mesh: close-up shape
// detail without creating hundreds of separate draw calls or new downloads.
class Goods {
  pieces: T.BufferGeometry[] = [];
  add(
    g: T.BufferGeometry,
    c: number,
    x: number,
    y: number,
    z: number,
    ay = 0,
    az = 0,
    ax = 0,
  ) {
    const geo = g.index ? g.toNonIndexed() : g;
    if (geo !== g) g.dispose();
    geo.rotateX(ax).rotateY(ay).rotateZ(az).translate(x, y, z);
    if (!geo.hasAttribute("color")) {
      const count = geo.getAttribute("position").count,
        rgb = new Float32Array(count * 3);
      const color = new T.Color(c);
      for (let i = 0; i < count; i++) color.toArray(rgb, i * 3);
      geo.setAttribute("color", new T.BufferAttribute(rgb, 3));
    }
    this.pieces.push(geo);
  }
  box(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    ry = 0,
  ) {
    this.add(new T.BoxGeometry(w, h, l), c, x, y, z, ry);
  }
  oval(
    c: number,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    l: number,
    ry = 0,
    rz = 0,
    ax = 0,
    seg = 12,
  ) {
    this.add(
      new T.SphereGeometry(1, seg, 8).scale(w / 2, h / 2, l / 2),
      c,
      x,
      y,
      z,
      ry,
      rz,
      ax,
    );
  }
  cylinder(
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    h: number,
    rb = r,
    rz = 0,
    ax = 0,
  ) {
    this.add(new T.CylinderGeometry(r, rb, h, 12), c, x, y, z, 0, rz, ax);
  }
  ring(
    c: number,
    x: number,
    y: number,
    z: number,
    r: number,
    t: number,
    ax = 0,
    ay = 0,
  ) {
    this.add(new T.TorusGeometry(r, t, 5, 14), c, x, y, z, ay, 0, ax);
  }
  tray(z: number, w = 0.76, l = 0.77, x = 0) {
    this.box(timber, x, 0.035, z, w, 0.07, l);
    for (const side of [-1, 1]) {
      this.box(dark, x + side * (w / 2 - 0.023), 0.085, z, 0.046, 0.11, l);
      this.box(dark, x, 0.085, z + side * (l / 2 - 0.022), w, 0.11, 0.045);
    }
  }
  citrus(x: number, y: number, z: number, color = 0xe89a25, r = 0.095) {
    const geo = new T.SphereGeometry(1, 16, 10);
    const pos = geo.getAttribute("position");
    for (let i = 0; i < pos.count; i++) {
      const a = pos.getX(i),
        b = pos.getY(i),
        c = pos.getZ(i);
      const bump =
        1 + 0.025 * Math.sin(a * 19 + b * 11) * Math.cos(c * 23 + b * 7);
      pos.setXYZ(i, a * r * bump, b * r * 0.925 * bump, c * r * bump);
    }
    geo.computeVertexNormals();
    this.add(geo, color, x, y + r, z);
    this.cylinder(0x735233, x, y + r * 1.9, z, 0.014, 0.029, 0.018);
    this.oval(0x4d732e, x + 0.03, y + r * 1.99, z, 0.075, 0.014, 0.033, -0.35);
  }
  apple(x: number, y: number, z: number, color = 0xb42e25) {
    this.oval(color, x, y + 0.09, z, 0.19, 0.183, 0.185, 0, 0);
    this.oval(color, x - 0.035, y + 0.135, z, 0.12, 0.105, 0.12);
    this.oval(color, x + 0.035, y + 0.135, z, 0.12, 0.105, 0.12);
    this.cylinder(0x653b20, x, y + 0.19, z, 0.012, 0.045, 0.013, 0.2);
    this.oval(0x52722a, x + 0.03, y + 0.198, z, 0.08, 0.016, 0.035, -0.8);
  }
  mango(x: number, y: number, z: number) {
    this.oval(0xe4af36, x, y + 0.102, z, 0.18, 0.24, 0.15, 0.3, -0.34);
    this.oval(0x98a744, x - 0.024, y + 0.065, z, 0.14, 0.155, 0.13, 0.3, -0.34);
    this.cylinder(0x72512c, x + 0.035, y + 0.2, z, 0.011, 0.035);
  }
  // Tapered curved banana finger, with distinct dark tips.
  banana(x: number, y: number, z: number, angle: number) {
    const length = 0.4,
      radius = 0.041,
      steps = 12,
      sides = 10;
    const points: number[] = [],
      idx: number[] = [];
    const ca = Math.cos(angle),
      sa = Math.sin(angle);
    for (let i = 0; i <= steps; i++) {
      const u = i / steps,
        a = (u - 0.5) * 1.95,
        xx = Math.sin(a) * length * 0.58,
        yy = 0.055 + (1 - Math.cos(a)) * 0.17;
      const r = radius * (0.28 + 0.72 * Math.sin(Math.PI * u) ** 0.45);
      for (let j = 0; j < sides; j++) {
        const b = (j / sides) * Math.PI * 2,
          normal = Math.cos(b) * r;
        const px = xx + normal * Math.sin(a),
          pz = Math.sin(b) * r;
        points.push(
          px * ca - pz * sa,
          yy + normal * Math.cos(a),
          px * sa + pz * ca,
        );
      }
    }
    for (let i = 0; i < steps; i++)
      for (let j = 0; j < sides; j++) {
        const a = i * sides + j,
          b = i * sides + ((j + 1) % sides);
        idx.push(a, b, a + sides, b, b + sides, a + sides);
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    // Merge-compatible UVs for procedural geometry.
    g.setAttribute(
      "uv",
      new T.BufferAttribute(new Float32Array((points.length / 3) * 2), 2),
    );
    this.add(g, 0xf4ca45, x, y, z);
    for (const s of [-1, 1])
      this.oval(
        0x6f5227,
        x + s * 0.192 * ca,
        y + 0.13,
        z + s * 0.192 * sa,
        0.03,
        0.032,
        0.03,
      );
  }
  watermelon(x: number, y: number, z: number) {
    const g = new T.SphereGeometry(1, 20, 12).scale(0.16, 0.13, 0.145);
    const pos = g.getAttribute("position"),
      data = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const phase = Math.atan2(pos.getZ(i) / 0.145, pos.getX(i) / 0.16);
      const band = Math.sin(phase * 9 + pos.getY(i) * 15);
      new T.Color(band > 0.05 ? 0x3e842d : 0x1c512a).toArray(data, i * 3);
    }
    g.setAttribute("color", new T.BufferAttribute(data, 3));
    this.add(g, 0x3e842d, x, y + 0.13, z);
  }
  pineapple(x: number, y: number, z: number) {
    this.oval(0xb88b32, x, y + 0.15, z, 0.215, 0.29, 0.22, 0, 0, 0, 10);
    for (let k = 0; k < 4; k++)
      for (let n = 0; n < 7; n++) {
        const a = ((n + k * 0.5) * Math.PI * 2) / 7,
          r = 0.09 * Math.sin(((k + 1) / 5) * Math.PI) + 0.017;
        this.oval(
          0xcfaa4d,
          x + Math.cos(a) * r,
          y + 0.062 + 0.052 * k,
          z + Math.sin(a) * r,
          0.049,
          0.045,
          0.049,
          0,
          0,
          0,
          6,
        );
      }
    for (let n = 0; n < 7; n++) {
      const a = (n * Math.PI * 2) / 7;
      this.oval(
        n % 2 ? 0x527d36 : 0x285938,
        x + 0.052 * Math.cos(a),
        y + 0.34,
        z + 0.052 * Math.sin(a),
        0.055,
        0.18,
        0.04,
        -a,
        -0.41,
      );
    }
  }
  bottle(x: number, z: number, y = 0, color = 0x9ac9d6) {
    this.cylinder(color, x, y + 0.16, z, 0.064, 0.32);
    this.cylinder(0xe1ebdb, x, y + 0.18, z, 0.067, 0.11);
    this.cylinder(color, x, y + 0.33, z, 0.037, 0.045, 0.05);
    this.cylinder(0x2e72af, x, y + 0.365, z, 0.04, 0.038);
  }
  packet(
    x: number,
    z: number,
    y: number,
    c: number,
    w = 0.14,
    h = 0.25,
    l = 0.085,
  ) {
    this.box(c, x, y + h / 2, z, l, h, w);
    this.box(
      0xf4dfab,
      x + 0.5 * l + 0.002,
      y + h * 0.57,
      z,
      0.009,
      h * 0.34,
      w * 0.77,
    );
    this.box(
      dark,
      x + 0.5 * l + 0.008,
      y + h * 0.61,
      z,
      0.008,
      0.019,
      w * 0.48,
    );
  }
  can(x: number, z: number, y = 0, color = 0xbd4b31) {
    this.box(color, x, y + 0.17, z, 0.18, 0.34, 0.23);
    this.box(0x493d31, x, y + 0.36, z, 0.09, 0.04, 0.17);
    for (const off of [-0.065, 0.065])
      this.box(color, x, y + 0.34, z + off, 0.09, 0.09, 0.035);
    this.cylinder(0x292d29, x + 0.045, y + 0.35, z - 0.07, 0.032, 0.04);
    this.box(0xe2c77b, x + 0.093, y + 0.18, z, 0.01, 0.14, 0.12);
  }
  cup(x: number, z: number, y = 0, color = 0xf0ead3, tea = 0x653722) {
    this.cylinder(color, x, y + 0.085, z, 0.064, 0.17, 0.05);
    this.cylinder(tea, x, y + 0.172, z, 0.054, 0.008);
    this.ring(color, x, y + 0.095, z + 0.076, 0.042, 0.012, 0, Math.PI / 2);
    this.cylinder(0xe7e0c8, x, y + 0.015, z, 0.098, 0.025);
  }
  kettle(x: number, z: number, y = 0) {
    this.oval(0x718487, x, y + 0.19, z, 0.37, 0.35, 0.34);
    this.cylinder(0xb0b9b1, x, y + 0.35, z, 0.112, 0.045);
    this.oval(0x292b28, x, y + 0.38, z, 0.065, 0.06, 0.065);
    this.ring(0x35372e, x, y + 0.31, z - 0.14, 0.13, 0.024);
    this.cylinder(0x809598, x + 0.21, y + 0.23, z, 0.035, 0.25, 0.057, -0.84);
  }
  plate(x: number, z: number, y = 0, food = 0x9e5429) {
    this.cylinder(cream, x, y + 0.025, z, 0.155, 0.04);
    this.oval(food, x, y + 0.067, z, 0.235, 0.09, 0.235);
    for (let k = 0; k < 5; k++)
      this.oval(
        k % 2 ? 0xe5b45c : 0x734327,
        x + 0.09 * Math.cos(k * 1.26),
        y + 0.095,
        z + 0.09 * Math.sin(k * 1.26),
        0.065,
        0.045,
        0.058,
      );
  }
  finish(name: string) {
    const merged = mergeGeometries(this.pieces);
    for (const p of this.pieces) p.dispose();
    if (!merged) throw new Error("Could not batch shop props: " + name);
    const mesh = new T.Mesh(
      merged,
      new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 }),
    );
    mesh.name = name;
    mesh.receiveShadow = true;
    return mesh;
  }
}

export function counterStock(kind: Stock, length = 3.7) {
  const g = new Goods(),
    lanes = [-0.37, -0.12, 0.14, 0.39].map((n) => n * length);
  const row = (z: number, f: (x: number, z: number, k: number) => void) => {
    for (let k = 0; k < 6; k++)
      f(-0.2 + (k % 2) * 0.32, z + (Math.floor(k / 2) - 1) * 0.2, k);
  };
  if (kind === "fruit") {
    for (const z of lanes) g.tray(z, 0.8, length * 0.225);
    row(lanes[0], (x, z, k) =>
      g.citrus(x, 0.09, z, k < 3 ? 0xf3a329 : 0xefbd43),
    );
    row(lanes[1], (x, z, k) =>
      g.apple(x, 0.09, z, k % 2 ? 0xb9362c : 0xcf5140),
    );
    // Fruit rests in the wooden trays, including a banana bunch aligned
    // along the visible counter rather than pointing at the visitor.
    for (let k = 0; k < 5; k++)
      g.banana(
        -0.19 + k * 0.095,
        0.07 + Math.sin((k * Math.PI) / 4) * 0.022,
        lanes[2] + (k - 2) * 0.024,
        1.46 + (k - 2) * 0.13,
      );
    for (let k = 0; k < 2; k++) {
      g.citrus(-0.025, 0.22, lanes[0] + (k - 0.5) * 0.2, 0xf0a32e);
      g.apple(-0.025, 0.22, lanes[1] + (k - 0.5) * 0.2, 0xc94536);
    }
    g.pineapple(-0.17, 0.09, lanes[3] - 0.19);
    g.pineapple(-0.17, 0.09, lanes[3] + 0.18);
    g.watermelon(0.15, 0.09, lanes[3] + 0.08);
    g.mango(0.14, 0.09, lanes[3] - 0.22);
  } else if (kind === "vegetables") {
    for (const z of lanes) g.tray(z, 0.8, length * 0.225);
    row(lanes[0], (x, z, k) => {
      g.oval(0x8850a0, x, 0.15, z, 0.145, 0.13, 0.29, 0.5 * k);
      g.oval(0x375d2d, x, 0.19, z + 0.108, 0.09, 0.035, 0.07);
    });
    row(lanes[1], (x, z) => g.oval(0x759e47, x, 0.2, z, 0.21, 0.22, 0.22));
    row(lanes[2], (x, z, k) => {
      g.oval(0xd9b17b, x, 0.15, z, 0.16, 0.12, 0.18, 0.3 * k);
      g.oval(0xc49965, x + 0.04, 0.18, z - 0.045, 0.12, 0.11, 0.12);
    });
    row(lanes[3], (x, z) => {
      g.oval(0xbf3027, x, 0.17, z, 0.165, 0.135, 0.165);
      g.oval(0x4d7335, x, 0.238, z, 0.085, 0.02, 0.065);
    });
  } else if (kind === "spices") {
    for (const [i, z] of lanes.entries()) {
      g.tray(z, 0.77, length * 0.225);
      g.cylinder(0xcbab7b, -0.1, 0.2, z, 0.25, 0.25, 0.2);
      g.oval(
        [0xab6334, 0xe6b746, 0xad3526, 0x687845][i],
        -0.1,
        0.36,
        z,
        0.46,
        0.16,
        0.46,
      );
      g.packet(
        0.22,
        z,
        0.09,
        [0x346845, 0xb58137, 0xb34431, 0x426b80][i],
        0.22,
        0.24,
        0.12,
      );
    }
  } else if (kind === "grocery" || kind === "supplies") {
    row(lanes[0], (x, z) => g.bottle(x, z));
    row(lanes[1], (x, z, k) =>
      g.packet(x, z, 0, [0xdc5a2d, 0xc1a247, 0x2d7f71][k % 3]),
    );
    for (let k = 0; k < 5; k++)
      g.packet(
        k % 2 ? -0.17 : 0.16,
        lanes[2] + (Math.floor(k / 2) - 1) * 0.21,
        0,
        0x618e44,
        0.18,
        0.31,
        0.12,
      );
    if (kind === "supplies") {
      g.can(-0.15, lanes[3] - 0.17);
      g.can(0.13, lanes[3] + 0.16, 0, 0x4c7760);
    } else {
      g.cylinder(0xcf9a63, -0.15, 0.15, lanes[3], 0.125, 0.3);
      g.cylinder(cream, 0.15, 0.13, lanes[3] + 0.11, 0.12, 0.26);
      g.cylinder(0xf0d99a, 0.15, 0.28, lanes[3] + 0.11, 0.13, 0.035);
    }
  } else if (kind === "tea") {
    g.kettle(0, lanes[0]);
    g.cup(0.13, lanes[1] - 0.19);
    g.cup(-0.1, lanes[1] + 0.12);
    for (let j = 0; j < 7; j++)
      g.cylinder(
        [0x522c23, 0xe39b61, 0xf8d295, 0xa8562e, 0x7f3824, 0xe9b366, 0xf6e0ac][
          j
        ],
        0.12,
        0.025 + j * 0.028,
        lanes[2],
        0.054 + j * 0.0025,
        0.028,
      );
    g.cylinder(0x986d3a, -0.16, 0.16, lanes[2] + 0.19, 0.115, 0.32);
    g.packet(0.06, lanes[3] - 0.13, 0, 0x436c36, 0.25, 0.29, 0.17);
    g.packet(-0.1, lanes[3] + 0.14, 0, 0xa46336, 0.19, 0.24, 0.13);
  } else if (kind === "lunch") {
    g.plate(0, lanes[0], 0, 0x884326);
    g.plate(0, lanes[1], 0, 0xe2d7b4);
    g.kettle(-0.08, lanes[2]);
    g.bottle(0.19, lanes[2] + 0.22);
    g.can(-0.15, lanes[3] - 0.16, 0, 0x8b4c34);
    g.bottle(0.15, lanes[3] + 0.11);
  } else if (kind === "post") {
    for (let k = 0; k < 5; k++) {
      const z = lanes[k % 4] + (k === 4 ? 0.2 : 0),
        y = k === 4 ? 0.16 : 0;
      g.box(0xb18b53, 0, y + 0.075, z, 0.43, 0.15, 0.32);
      g.box(0xe4d4b2, 0, y + 0.153, z, 0.19, 0.006, 0.13);
      g.box(0x7b5a38, 0, y + 0.158, z, 0.44, 0.006, 0.024);
    }
  } else if (kind === "guesthouse") {
    g.box(0x305963, 0, 0.055, lanes[0], 0.37, 0.11, 0.27);
    g.box(cream, 0.018, 0.113, lanes[0], 0.28, 0.009, 0.23);
    g.cylinder(0x9c8254, 0, 0.028, lanes[1], 0.14, 0.056);
    g.oval(0xc4a35d, 0, 0.1, lanes[1], 0.23, 0.145, 0.23);
    g.cylinder(0x6e5732, 0, 0.19, lanes[1], 0.032, 0.05);
    for (let k = 0; k < 3; k++) {
      g.ring(
        0xd2b16b,
        -0.09 + k * 0.1,
        0.04,
        lanes[2] + k * 0.11,
        0.043,
        0.012,
        Math.PI / 2,
      );
      g.box(
        0xc8b294,
        -0.09 + k * 0.1,
        0.032,
        lanes[2] + k * 0.11 + 0.089,
        0.025,
        0.021,
        0.13,
      );
    }
    g.box(0xe4d4b6, 0, 0.065, lanes[3], 0.37, 0.13, 0.28);
  } else if (kind === "workshop") {
    // Jack, tools, oil bottle, small spare tyre. No food.
    g.box(0xa93629, 0, 0.07, lanes[0], 0.53, 0.14, 0.35);
    g.box(0xad3428, 0, 0.24, lanes[0], 0.36, 0.2, 0.16);
    g.cylinder(0x777e7a, 0, 0.39, lanes[0], 0.053, 0.18);
    for (let k = 0; k < 3; k++) {
      const z = lanes[1] + (k - 1) * 0.19;
      g.box(0x92998d, 0, 0.045, z, 0.36, 0.044, 0.041);
      g.ring(0x999e93, 0.17, 0.05, z, 0.067, 0.022, Math.PI / 2);
    }
    g.can(0, lanes[2], 0, 0x3b6780);
    g.ring(0x202622, 0, 0.239, lanes[3], 0.165, 0.074, 0, 0);
    g.ring(0x606964, 0, 0.239, lanes[3] + 0.01, 0.098, 0.018);
  }
  return g.finish("stock-" + kind);
}
// The Satkora photography assignment uses the exact same recognizable citrus
// shape; its existing basket, mission position and hit target remain unchanged.
export function citrusStock(
  x: number,
  y: number,
  z: number,
  r: number,
  count: number,
) {
  const g = new Goods();
  for (let i = 0; i < count; i++) {
    const a = i * 2.39996,
      rr = r * (i === 0 ? 0 : 0.62 * Math.sqrt(i / count));
    g.citrus(
      x + rr * Math.cos(a),
      y + 0.028 * Math.sin(i * 3),
      z + rr * Math.sin(a),
      [0xa4bc42, 0xa9ae36, 0xd2bf45, 0x7d9a32][i % 4],
      0.105,
    );
  }
  return g.finish("satkora-citrus");
}

// Simplified overhead silhouettes for the Lite renderer. The same categories
// and counter length are used, not a separate inventory or economy.
export function stockLite(
  c: CanvasRenderingContext2D,
  kind: Stock,
  length = 3.7,
) {
  const colors: Record<Stock, string[]> = {
    guesthouse: ["#305963", "#c4a35d", "#d2b16b", "#e4d4b6"],
    supplies: ["#91c6df", "#dc5a2d", "#618e44", "#bd4b31"],
    tea: ["#789190", "#f4e5c7", "#9d5b35", "#527a3a"],
    post: ["#b78952", "#c39b63", "#b78952", "#b78b53"],
    lunch: ["#b46438", "#e2d7b4", "#789190", "#9ac9d6"],
    workshop: ["#a93629", "#92998d", "#3b6780", "#242b26"],
    fruit: ["#ec9e2e", "#bc4232", "#f1c94b", "#477a32"],
    vegetables: ["#8450a0", "#759e47", "#d9b17b", "#bf3027"],
    spices: ["#ab6334", "#e6b746", "#ad3526", "#687845"],
    grocery: ["#91c6df", "#dc5a2d", "#618e44", "#c89e70"],
  };
  const oval = (
    color: string,
    x: number,
    z: number,
    rx: number,
    rz: number,
  ) => {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, z, rx, rz, 0, 0, Math.PI * 2);
    c.fill();
  };
  for (let lane = 0; lane < 4; lane++) {
    const z = [-0.37, -0.12, 0.14, 0.39][lane] * length,
      color = colors[kind][lane];
    const produce = kind === "fruit" || kind === "vegetables";
    c.fillStyle = "#89623b";
    c.fillRect(-0.4, z - length * 0.11, 0.8, length * 0.22);
    if (kind === "fruit" && lane === 2) {
      c.strokeStyle = color;
      c.lineWidth = 0.08;
      for (let j = 0; j < 3; j++) {
        c.beginPath();
        c.arc(-0.17 + j * 0.16, z - 0.08, 0.16, 0.15, Math.PI - 0.12);
        c.stroke();
      }
    } else if (produce) {
      for (let j = 0; j < 6; j++) {
        const x = -0.2 + (j % 2) * 0.34,
          zz = z + (Math.floor(j / 2) - 1) * 0.19;
        oval(
          color,
          x,
          zz,
          0.088,
          lane === 0 && kind === "vegetables" ? 0.13 : 0.078,
        );
        oval("#43642c", x + 0.045, zz - 0.045, 0.028, 0.017);
      }
    } else if (kind === "tea" || kind === "lunch" || kind === "spices") {
      oval("#e4cfab", 0, z, 0.29, length * 0.095);
      oval(color, 0, z, 0.22, length * 0.075);
      oval("#f0e5cb", 0.27, z, 0.064, 0.067);
    } else {
      for (let j = 0; j < 3; j++) {
        c.fillStyle = color;
        c.fillRect(-0.24, z - 0.27 + j * 0.19, 0.48, 0.16);
        c.fillStyle = "#e9d9b1";
        c.fillRect(0.02, z - 0.24 + j * 0.19, 0.13, 0.09);
      }
    }
  }
}
