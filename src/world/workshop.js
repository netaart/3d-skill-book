import { solid as b, V, cos, sin, tau, wood, gold, brass, ivory, ebony } from './kit.js';
const jade = 0x22636a,
  coral = 0xc84337,
  flat = [Math.PI / 2, 0, 0];
// Local-space fittings. The seats, railings and waterline stay in world units.
export function planter(x, y, z, s, color = jade) {
  const P = (u, h, v) => V(x + s * u, y + s * h, z + s * v);
  const disk = (h, H, r, R, c) => b.rod(P(0, h, 0), P(0, H, 0), r * s, c, R * s, 16);
  disk(0, 0.06, 0.12, 0.135, brass);
  disk(0.05, 0.27, 0.131, 0.192, color);
  disk(0.256, 0.305, 0.21, 0.21, color);
  disk(0.3, 0.309, 0.182, 0.182, 0x503538);
  for (const h of [0.238, 0.307])
    b.ring(P(0, h, 0), s * (h > 0.25 ? 0.202 : 0.187), 0.009 * s, ivory, flat, 16);
  for (let j = 0; j < 13; j++) {
    const a = j * 2.4,
      p = (r, h) => P(cos(a) * r, h, sin(a) * r),
      tip = p(0.24 + 0.038 * sin(j), 0.38 + 0.11 * sin(4 * j));
    const mid = p(0.155, 0.46 + 0.06 * cos(j)),
      side = V(-sin(a), 0, cos(a)).multiplyScalar(0.068 * s);
    for (const k of [-1, 1])
      b.tri(p(0.01, 0.305), mid.clone().addScaledVector(side, k), tip, k < 0 ? 0x427653 : 0x83ab49);
    if (j >= 6) continue;
    const c = p(j === 0 ? 0 : 0.127, 0.54 + 0.069 * cos(j * 3));
    b.rod(p(0.02, 0.306), c, 0.007 * s, 0x56803b);
    for (let k = 0; k < 5; k++) {
      const t = (tau * k) / 5;
      b.orb(
        c.clone().add(V(cos(t), 0.14, sin(t)).multiplyScalar(0.047 * s)),
        [0.045 * s, 0.033 * s, 0.042 * s],
        j % 2 ? 0xff7461 : 0xfff3cd,
        [],
        2,
      );
    }
    b.orb(c.clone().add(V(0, 0.03 * s, 0)), [0.03 * s, 0.031 * s, 0.03 * s], 0xffaf25);
  }
}
export function terrace(x, z, side) {
  const pt = (y) => V(x, y, z),
    c = side > 0 ? jade : coral;
  for (const [y, h, r, t, col] of [
    [0.811, 0.85, 0.18, 0.14, jade],
    [0.85, 1.18, 0.06, 0.036, brass],
    [1.18, 1.25, 0.05, 0.19, jade],
    [1.25, 1.293, 0.299, 0.299, wood],
    [1.293, 1.31, 0.304, 0.302, ivory],
  ])
    b.rod(pt(y), pt(h), r, col, t, 24);
  b.ring(pt(1.311), 0.274, 0.008, c, flat, 28);
  for (const k of [-1, 1]) {
    const p = (h) => V(x - 0.058 * side, h, z + 0.156 * k);
    b.rod(p(1.312), p(1.329), 0.078, ivory, 0.089, 14);
    b.rod(p(1.329), p(1.41), 0.043, c, 0.061, 14);
    b.ring(p(1.41), 0.059, 0.006, gold, flat, 16);
    b.rod(p(1.404), p(1.411), 0.048, 0x622b1a, 0.052, 14);
    b.ring(p(1.37).add(V(0.061, 0, 0)), 0.029, 0.009, c, [], 12);
  }
  planter(x + 0.103 * side, 1.312, z, 0.41, c);
  planter(side * 4.24, 1.184, side > 0 ? 4.04 : 5.69, 0.92, c);
  // Two-tone fabric, scalloped valance and stitched radial seams.
  const pole = x + side * 0.208;
  b.rod(V(pole, 0.811, z), V(pole, 2.51, z), 0.018, brass);
  const q = (i, r, h) => V(pole + r * cos((i * tau) / 24), h, z + r * sin((i * tau) / 24));
  const lip = (i) => q(i, 0.693, 2.163 - 0.061 * sin(Math.PI * (i % 2) * 0.5));
  for (let i = 0; i < 72; i++) {
    const a = i / 3,
      t = (i + 1) / 3,
      cloth = Math.floor(i / 6) % 2 ? c : ivory;
    b.tri(q(0, 0, 2.48), q(a, 0.37, 2.39), q(t, 0.37, 2.39), cloth);
    b.quad(q(a, 0.37, 2.39), q(a, 0.693, 2.23), q(t, 0.693, 2.23), q(t, 0.37, 2.39), cloth);
    b.quad(q(a, 0.693, 2.23), lip(a), lip(t), q(t, 0.693, 2.23), cloth);
    b.rod(lip(a), lip(t), 0.006, 0xfbc879, 0.006, 5);
    if (i % 6 === 0) {
      b.rod(q(0, 0, 2.33), q(a, 0.69, 2.22), 0.009, brass);
      b.rod(q(0, 0, 2.485), q(a, 0.37, 2.395), 0.006, ivory);
      b.rod(q(a, 0.37, 2.395), q(a, 0.693, 2.234), 0.006, ivory);
    }
  }
  b.orb(q(0, 0, 2.506), [0.05, 0.07, 0.05], gold);
}
export function bakery(P, B, D) {
  const h = 2.745;
  B(0, h, D + 0.168, [1.49, 0.389, 0.094], wood);
  B(0, h, D + 0.225, [1.416, 0.319, 0.036], jade);
  for (const k of [-1, 1]) {
    B(0, h + k * 0.156, D + 0.25, [1.407, 0.016, 0.019], gold);
    const at = (x, y) => P(k * x, h + y, D + 0.26);
    b.rod(at(0.205, -0.063), at(0.61, 0.064), 0.01, gold);
    for (let j = 0; j < 6; j++)
      for (const d of [-1, 1]) {
        const x = 0.244 + j * 0.059,
          y = (x - 0.405) * 0.31;
        b.rod(at(x, y), at(x + 0.055, y + 0.057 * d), 0.019, ivory, 0.004, 6);
      }
    for (let j = 0; j < 4; j++)
      B(k * (0.19 + 0.161 * j), 1.204, D + 0.612, [0.038, 0.038, 0.019], gold);
  }
  for (let j = 0; j < 8; j++) {
    const tip = (i) =>
      P(
        cos((i * tau) / 8) * (i % 2 ? 0.055 : 0.146),
        h + sin((i * tau) / 8) * (i % 2 ? 0.055 : 0.146),
        D + 0.266,
      );
    b.tri(P(0, h, D + 0.319), tip(j), tip(j + 1), j % 2 ? gold : ivory);
  }
}
