import { V, solid as b, light as l, tau, cos, sin, gold, brass, wood } from './kit.js';
const lead = 0x293446,
  copper = 0x55777d,
  stone = 0xe3c79d,
  cream = 0xffe7bb;
const slate = [0x354865, 0x3a516b, 0x48617b, 0x304358, 0x3e566f];
// The main roof is a square broach with an octagonal needle above the shoulders.
import { roofSpan } from './product98.js';
export function roof(P, a) {
  const start = b.p.length;
  const beam = (p, q, r, c) => b.rod(p, q, r, c, r, 6);
  const cap = (x, h, z, w, d, t, c) => b.box(P(x, h, z), [w, d, t], c, [0, a, 0]);
  const eave = (y, w, c) => cap(0, y, w, 2 * w + 0.05, 0.066, 0.084, c);
  eave(7.312, 1.329, lead);
  eave(7.377, 1.33, copper);
  // Courses overlap at the lower edge. Cut corners grow as the hip rises.
  const levels = [
    [7.39, 1.37, 1.37],
    [7.62, 1.144, 0.904],
    [7.95, 1.006, 0.53],
    [8.18, 0.934, 0.387],
    [9.2, 0.584, 0.242],
    [10.7, 0.126, 0.052],
    [11.11, 0.026, 0.011],
  ];
  for (let j = 1; j < levels.length; j++) {
    const lo = levels[j - 1],
      hi = levels[j],
      n = Math.ceil((hi[0] - lo[0]) / 0.108);
    for (let row = 0; row < n; row++) {
      function at(t, side, u) {
        const mix = (i) => lo[i] + (hi[i] - lo[i]) * t;
        const y = mix(0),
          w = mix(1),
          k = mix(2),
          lip = t === row / n ? 0.011 : 0;
        return side ? P(k + (w - k) * u, y, w + lip - (w - k) * u) : P((2 * u - 1) * k, y, w + lip);
      }
      const t = row / n,
        h = (row + 1) / n;
      for (let side = 0; side < 2; side++) {
        const count = Math.max(1, Math.ceil(at(t, side, 0).distanceTo(at(t, side, 1)) / 0.145));
        for (let i = 0; i < count; i++) {
          const u = i / count,
            v = (i + 1) / count;
          b.quad(
            at(t, side, u),
            at(t, side, v),
            at(h, side, v),
            at(h, side, u),
            slate[(i * 3 + row * 7 + j) % 5],
            0.94 + 0.09 * sin(i * 71 + row * 41),
          );
        }
      }
    }
    for (const s of [-1, 1])
      beam(P(s * lo[2], lo[0], lo[1] + 0.009), P(s * hi[2], hi[0], hi[1] + 0.009), 0.018, copper);
  }
  roofSpan(b, start, 1);
  // A gabled dormer with twin lancets and a small round light.
  const peak = P(0, 8.54, 1.205);
  cap(0, 7.79, 1.07, 0.59, 0.515, 0.285, stone);
  b.tri(P(-0.3, 8.04, 1.216), P(0.3, 8.04, 1.216), peak, cream);
  for (const s of [-1, 1]) {
    const x = s * 0.122;
    cap(x, 7.827, 1.226, 0.2, 0.428, 0.043, lead);
    l.box(P(x, 7.81, 1.251), [0.13, 0.323, 0.014], 0xffc267, [0, a, 0]);
    b.tri(P(x - 0.1, 8.04, 1.25), P(x + 0.1, 8.04, 1.25), P(x, 8.152, 1.25), lead);
    l.tri(P(x - 0.065, 7.97, 1.258), P(x + 0.065, 7.97, 1.258), P(x, 8.099, 1.258), 0xffd782);
    cap(x, 7.857, 1.266, 0.157, 0.022, 0.022, wood);
    b.quad(
      P(s * 0.394, 7.936, 1.304),
      P(0, 8.577, 1.304),
      P(0, 8.577, 0.686),
      P(s * 0.394, 7.936, 0.686),
      lead,
    );
    beam(P(s * 0.394, 7.936, 1.31), P(0, 8.577, 1.31), 0.031, copper);
  }
  cap(0, 7.57, 1.232, 0.695, 0.076, 0.163, cream);
  b.rod(P(0, 8.213, 1.188), P(0, 8.213, 1.257), 0.064, lead, 0.064, 16);
  b.ring(P(0, 8.213, 1.258), 0.061, 0.009, gold, [0, a, 0], 18);
  // Sandstone corner turrets and pitched lead caps.
  const pt = (y) => P(1.096, y, 1.096);
  for (const [y, r, h, q, c] of [
    [7.34, 0.238, 7.51, 0.203, stone],
    [7.51, 0.196, 7.98, 0.19, cream],
    [7.98, 0.226, 8.06, 0.233, stone],
    [8.06, 0.263, 8.14, 0.211, lead],
    [8.14, 0.211, 8.43, 0.126, slate[1]],
    [8.43, 0.126, 9.04, 0.014, slate[0]],
  ])
    b.rod(pt(y), pt(h), r, c, q, 8);
  for (let i = 0; i < 8; i++) {
    const t = (i * tau) / 8,
      post = (y, r) => P(1.096 + sin(t) * r, y, 1.096 + cos(t) * r);
    beam(post(7.566, 0.193), post(7.902, 0.193), 0.031, lead);
    beam(post(8.12, 0.216), post(9.04, 0.01), 0.009, copper);
  }
  b.orb(pt(9.044), [0.054, 0.063, 0.054], gold);
  b.rod(pt(9.06), pt(9.26), 0.021, brass, 0.004);
  // Narrow carved mouldings frame the original clock without covering its face.
  for (const s of [-1, 1]) {
    for (let j = 0; j < 5; j++)
      cap(s * 0.982, 4.006 + 0.303 * j, 1.148, 0.211, 0.292, 0.124, j % 2 ? cream : stone);
    for (let j = 0; j < 4; j++)
      cap(s * (0.2 + 0.194 * j), 5.566, 1.214, 0.126, 0.137, 0.136, stone);
    for (const y of [3.88, 5.46]) {
      const p = P(s * 0.744, y + (y < 4 ? 0.17 : -0.16), 1.194);
      b.box(p, [0.137, 0.137, 0.061], lead, [0, a, 0.785, 'YXZ']);
      b.box(P(s * 0.744, p.y, 1.237), [0.077, 0.077, 0.033], gold, [0, a, 0.785, 'YXZ']);
    }
  }
  b.ring(P(0, 4.682, 1.194), 0.715, 0.021, brass, [0, a, 0], 64);
}
export function vane(axis, turn) {
  b.rod(axis(10.98), axis(11.65), 0.035, brass, 0.014, 12);
  b.orb(axis(11.123), [0.105, 0.12, 0.105], gold);
  b.orb(axis(11.65), [0.045, 0.051, 0.045], gold);
  turn.position.copy(axis(11.438));
}
