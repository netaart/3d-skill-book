import { V, cos, sin, tau, wood, brass } from './kit.js';
import * as T from './lib/three.module.js';
const flat = [Math.PI / 2, 0, 0],
  iron = 0x40505a,
  rim = 0xa3a491,
  oak = [0xa65c36, 0x9b4f2c, 0xad643c, 0xbb7142],
  gold = 0xd99739;
export function dockCargo(b) {
  const X = 1.664,
    Z = 8.18,
    Y = 0.454;
  const point = (h, r = 0, a = 0) => V(X + r * cos(a), Y + h, Z + r * sin(a));
  const radius = (h) => 0.134 + 0.024 * sin((h / 0.362) * Math.PI);
  // Coopered barrel: separate curved staves, sunken plank lid and riveted hoops.
  for (let i = 0; i < 22; i++) {
    const a = (i * tau) / 22,
      e = ((i + 0.964) * tau) / 22,
      P = (j, t) => point((0.362 * j) / 6, radius((0.362 * j) / 6), t);
    for (let j = 0; j < 6; j++) b.quad(P(j, a), P(j + 1, a), P(j + 1, e), P(j, e), oak[i % 4]);
    b.quad(P(6, a), point(0.362, 0.118, a), point(0.362, 0.118, e), P(6, e), 0xde9458);
  }
  b.rod(point(0.002), point(0.35), 0.132, 0x49291d, 0.132, 40);
  for (let j = -3; j <= 3; j++) {
    const x = 0.0334 * j,
      s = Math.sqrt(0.116 ** 2 - x * x);
    b.box(V(X + x, Y + 0.351, Z), [0.032, 0.006, 2 * s], oak[(j + 4) % 4]);
  }
  b.ring(point(0.355), 0.12, 0.006, wood, flat, 36);
  b.rod(point(0.353, 0.067, 1), point(0.364, 0.067, 1), 0.021, brass, 0.02, 18);
  for (const h of [0.033, 0.111, 0.249, 0.326]) {
    const r = radius(h) + 0.005;
    b.rod(point(h - 0.012), point(h + 0.012), r, iron, r, 40);
    for (const dh of [-0.011, 0.011]) b.ring(point(h + dh), r, 0.0018, rim, flat, 32);
    for (let j = 0; j < 10; j++)
      b.orb(point(h, r + 0.001, (j * tau) / 10), [0.004, 0.004, 0.004], gold);
  }
  // A slatted citrus crate replaces the faceted treasure prop.
  const q = (x, h, z) => V(2.46 + x, Y + h, 7.982 + z);
  const board = (x, h, z, w, d, l, c) => b.box(q(x, h, z), [w, d, l], c);
  board(0, 0.015, 0, 0.32, 0.03, 0.32, wood);
  for (const k of [-1, 1])
    for (const s of [-1, 1]) board(0.136 * k, 0.112, 0.136 * s, 0.033, 0.224, 0.033, wood);
  for (const k of [-1, 1])
    for (let j = 0; j < 4; j++) {
      const h = 0.037 + j * 0.051;
      board(0, h, k * 0.158, 0.336, 0.043, 0.015, [0xbb7041, 0xca8652, 0xb26938, 0xd99858][j]);
      board(k * 0.158, h, 0, 0.015, 0.043, 0.301, j % 2 ? 0xa75e34 : 0xc77b48);
      for (const side of [-1, 1]) {
        b.orb(q(side * 0.136, h, k * 0.167), [0.005, 0.005, 0.003], iron);
        b.orb(q(k * 0.167, h, side * 0.136), [0.003, 0.005, 0.005], iron);
      }
    }
  board(0, 0.119, 0, 0.292, 0.028, 0.295, 0x6b4229);
  const sphere = new T.SphereGeometry(1, 12, 9);
  for (let j = 0; j < 2; j++)
    for (let x = 0; x < 3 - j; x++)
      for (let z = 0; z < 3 - j; z++) {
        const p = q((x - 1 + j * 0.5) * 0.096, 0.174 + 0.073 * j, (z - 1 + j * 0.5) * 0.096);
        b.geo(sphere, p, [0.049, 0.047, 0.049], [0xf08112, 0xffad19, 0xee6510][(x + j + z) % 3]);
        b.geo(sphere, p.clone().add(V(0.008, 0.045, 0)), [0.023, 0.005, 0.011], 0x508139, [
          0.2,
          x * 3 + z,
          0.28,
        ]);
      }
  board(0, 0.13, 0.169, 0.128, 0.081, 0.005, 0xffe0a9);
  b.rod(q(0, 0.131, 0.171), q(0, 0.131, 0.174), 0.026, 0xd95821, 0.026, 16);
  b.box(q(0.013, 0.158, 0.175), [0.026, 0.009, 0.003], 0x427940, [0, 0, 0.38]);
}
export function mooring(x, z, b) {
  const p = (y) => V(x, y, z);
  b.rod(p(-0.44), p(0.771), 0.088, wood, 0.072, 22);
  b.rod(p(0.753), p(0.772), 0.074, 0xbc7346, 0.071, 24);
  for (const r of [0.022, 0.039, 0.052]) b.ring(p(0.773), r, 0.0016, brass, flat, 24);
  for (const y of [0.505, 0.726]) {
    b.rod(p(y), p(y + 0.021), 0.081, iron, 0.08, 24);
    b.ring(p(y + 0.021), 0.08, 0.002, rim, flat, 24);
  }
  for (let k = 0; k < 2; k++) {
    const pts = [];
    for (let j = 0; j <= 156; j++) {
      const t = j / 156,
        a = tau * 3.6 * t,
        u = a * 9 + k * Math.PI,
        r = 0.086 + 0.006 * cos(u);
      pts.push(V(x + cos(a) * r, 0.582 + t * 0.116 + 0.006 * sin(u), z + sin(a) * r));
    }
    b.path(pts, 0.009, k ? 0xd99c52 : 0xffd389, 5, 180);
  }
}
