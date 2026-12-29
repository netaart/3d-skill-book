import { crowns, clayTree } from './trees/toys.js';
import * as T from './lib/three.module.js';
import { Batch, V, sin, cos, tau } from './kit.js';
import { plans } from './plans.js';
import { dialY, stairHeight } from './profile.js';
// Rounded, slightly irregular coils and pressed slabs. Retain the original plans.
// A hand-shaped toy sloop, sharing the outside cruise and the waterline.
export function clayBoat() {
  const boat = new T.Group(),
    b = new Batch(),
    red = 0xd94b2b,
    cream = 0xffdfa4,
    navy = 0x235263;
  b.orb(V(0, 0.165, 0), [1.87, 0.503, 0.62], red);
  b.orb(V(0, 0.444, 0), [1.78, 0.225, 0.634], navy);
  b.orb(V(0, 0.541, 0), [1.651, 0.179, 0.569], cream);
  b.rod(V(0, 0.55, 0), V(0, 3.68, 0), 0.069, 0x733729, 0.06, 12);
  b.orb(V(0, 3.68, 0), [0.092, 0.101, 0.092], 0xffb42b);
  b.tri(V(0.038, 3.62, 0), V(0.715, 3.47, 0), V(0.038, 3.307, 0), red);
  for (const s of [-1, 1]) {
    for (let i = -1; i <= 1; i++) {
      const p = V(0.63 * i, 0.33, s * (0.601 - 0.045 * Math.abs(i)));
      b.orb(p, [0.124, 0.124, 0.071], cream);
      b.orb(p.clone().add(V(0, 0, s * 0.034)), [0.074, 0.074, 0.064], navy);
    }
    const P = (u, t) =>
      V(
        s * (0.092 + u * 1.466 * (1 - 0.84 * t)),
        0.885 + t * (s < 0 ? 2.26 : 1.904) + 0.096 * u,
        0.31 * sin(u * Math.PI) * (1 - 0.69 * t) + 0.12 * sin(t * 3.14),
      );
    for (let j = 0; j < 10; j++)
      for (let i = 0; i < 10; i++) {
        const a = i / 10,
          c = a + 0.1,
          t = j / 10,
          h = t + 0.1;
        b.quad(P(a, t), P(c, t), P(c, h), P(a, h), j === 1 || j === 8 ? red : cream);
        if (j === 0 || j === 9) b.rod(P(a, j ? 1 : 0), P(c, j ? 1 : 0), 0.03, 0xe39336);
        if (i === 9) b.rod(P(1, t), P(1, h), 0.033, cream);
      }
  }
  b.finish(boat, false, false);
  return boat;
}
export function clayTown() {
  const root = new T.Group(),
    b = new Batch();
  const ivory = 0xffe0ac,
    loaf = 0xe3a272,
    rust = 0xbc4834,
    poppy = 0xe15d3a,
    lagoon = 0x277c84,
    ink = 0x284452,
    wood = 0x8b4937,
    gold = 0xffbd42,
    leaf = 0x6b984d;
  let state = 72;
  const r = () => (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296;
  const ball = (x, y, z, w, h, d, c) => b.orb(V(x, y, z), [w, h, d], c);
  const slab = (x, y, z, w, h, d, c, rot = []) => b.box(V(x, y, z), [w, h, d], c, rot, true);
  const post = (x, z, y, Y, w, c, W = w) => b.rod(V(x, y, z), V(x, Y, z), w, c, W, 16);
  const coil = (x, y, z, w, t, c) => b.ring(V(x, y, z), w, t, c, [Math.PI / 2, 0, 0], 40);
  function bloom(x, y, z, k) {
    const c = [ivory, 0xff9a87, gold, 0xf35952][Math.floor(r() * 4)];
    for (let i = 0; i < 5; i++)
      ball(
        x + k * cos((i * tau) / 5),
        y + k * sin((i * tau) / 5),
        z,
        k * 0.8,
        k * 0.81,
        k * 0.54,
        c,
      );
    ball(x, y, z + k * 0.36, k * 0.68, k * 0.68, k * 0.64, gold);
  }
  function bush(x, y, z, k) {
    for (let j = -1; j <= 1; j++)
      b.geo(
        crowns[j === 0 ? 0 : 1],
        V(x + j * k * 0.29, y + k * (j ? 0.09 : 0.17), z + k * (r() - 0.5) * 0.22),
        [0.39 * k, (0.39 + 0.14 * r()) * k, 0.38 * k],
        j === 0 ? 0x8ba954 : leaf,
        [0, x + j, -0.21 * j],
        0.22,
      );
    if (r() < 0.52) bloom(x, y + 0.37 * k, z + 0.32 * k, k * 0.101);
  }
  const tree = (...args) => clayTree(b, ...args);
  ball(0, -0.17, 0.44, 5.35, 0.953, 5.12, leaf);
  slab(0, 0.22, 4.337, 9.026, 1.08, 5.52, loaf);
  slab(0, 0.67, 4.333, 9.18, 0.282, 5.42, ivory);
  for (let i = 0; i < 26; i++) {
    const x = (i - 12.5) * 0.342;
    slab(x, 0.39, 7.012, 0.331, 0.559, 0.18, i % 3 ? 0xce8869 : 0xb77562);
    if (Math.abs(x + 2.36) > 0.8 && Math.abs(x - 2.08) > 0.8) {
      for (let k = 0; k < 3 + (i % 3); k++)
        ball(
          x + 0.079 * cos(k * 2),
          0.741 - 0.076 * k,
          7.128,
          0.132,
          0.121,
          0.093,
          k % 2 ? 0x66914b : leaf,
        );
      if (i % 2) bloom(x, 0.637, 7.224, 0.069);
    }
  }
  for (const [x, z] of [
    [-4.512, 6.772],
    [4.463, 6.619],
    [-4.529, 5.921],
    [4.485, 5.706],
  ]) {
    ball(x, 0.239, z, 0.493, 0.487, 0.582, 0x9f7c6b);
    bush(x, 0.597, z, 0.642);
  }
  for (let i = 0; i < 34; i++) {
    const x = 5.12 * cos((i * tau) / 34),
      z = 0.5 + 4.88 * sin((i * tau) / 34);
    if (z > 2.5 && Math.abs(x) < 4.5) continue;
    const k = 0.34 + 0.314 * r();
    ball(x, 0.17, z, k, k * 0.79, k, i % 2 ? 0x847a77 : 0xb39882);
    ball(x, 0.503, z, k * 0.97, 0.31, k * 0.97, leaf);
  }
  for (let j = 0; j <= 6; j++) {
    const z = -0.14 + 0.301 * j;
    slab(-0.94, stairHeight(z) - 0.156, z, 1.56, 0.312, 0.36, ivory);
  }
  slab(-0.94, 0.822, -1.62, 3.86, 1.387, 3.611, leaf);
  function pane(P, a, u, y, z, w, h, door = false) {
    const shape = (d, W, H, c) => b.box(P(u, y, z + d), [W, H, 0.109], c, [0, a, 0], true);
    shape(0.035, w, h, wood);
    shape(0.088, w * 0.78, h * 0.856, door ? lagoon : gold);
    if (!door) {
      shape(0.121, 0.045, h * 0.91, wood);
      shape(0.128, w * 0.89, 0.05, wood);
    } else b.orb(P(u + w * 0.235, y, z + 0.18), [0.058, 0.058, 0.058], gold);
    b.box(P(u, y - h * 0.5, z + 0.084), [w + 0.126, 0.085, 0.207], rust, [0, a, 0], true);
  }
  for (const [x, z, a, w, d, e, h, kind, k, lift] of plans) {
    const W = w * k,
      D = d * k,
      H = (e - 0.68) * k + lift,
      Y = H + 0.68,
      R = h * k;
    const P = (u, y, v) => V(x + u * cos(a) + v * sin(a), y, z + v * cos(a) - u * sin(a));
    if (z < 0) {
      slab(x, 0.262, z, W + 0.14, 0.931, D + 0.16, loaf, [0, a, 0]);
      const p = P(0, 0.29, D / 2 + 0.153);
      slab(p.x, 0.29, p.z, 0.91, 0.91, 0.53, loaf, [0, a, 0]);
      slab(p.x, 0.733, p.z, 0.977, 0.12, 0.572, ivory, [0, a, 0]);
    }
    slab(x, 0.68 + H / 2, z, W, H, D, kind === 2 ? 0xffc77d : ivory, [0, a, 0]);
    for (const s of [-1, 1]) {
      const A = a + (s < 0 ? Math.PI : 0);
      b.tri(
        P(-W * 0.48, Y - 0.154, s * D * 0.48),
        P(W * 0.48, Y - 0.154, s * D * 0.48),
        P(0, Y + R, s * D * 0.48),
        ivory,
      );
      for (const t of [-1, 1])
        pane(P, A, t * 0.287 * W, Y - 0.51 * H, s * D * 0.51, 0.203 * W, 0.32 * H);
      const side = (u, v, p) => P(-s * p, v, s * u);
      pane(side, a - (s * Math.PI) / 2, 0, Y - 0.5 * H, W * 0.5, 0.35 * D, 0.331 * H);
      const top = kind === 1 ? lagoon : poppy;
      const run = W * 0.5 + 0.185,
        drop = (run * R) / (W * 0.5),
        L = Math.hypot(run, drop);
      b.box(
        P(s * run * 0.5, Y + R - drop * 0.5, 0),
        [L + 0.062, 0.164, D + 0.389],
        top,
        [0, a, -s * Math.atan2(drop, run), 'YXZ'],
        true,
      );
      const n = Math.ceil(D / 0.226);
      for (let j = 0; j <= n; j++) {
        const v = (D + 0.318) * (j / n - 0.5);
        b.rod(
          P(0, Y + R + 0.054, v),
          P(s * run, Y + R - drop + 0.054, v),
          0.095,
          j % 2 ? top : kind === 1 ? 0x398f89 : 0xd04a31,
          0.116,
          10,
        );
        b.orb(P(s * run, Y + R - drop + 0.054, v), [0.115, 0.124, 0.114], top);
      }
      b.orb(P(0, Y + 0.29 * R, s * D * 0.491), [0.145 * W, 0.145 * W, 0.086], wood);
      b.orb(P(0, Y + 0.29 * R, s * (D * 0.491 + 0.054)), [0.098 * W, 0.098 * W, 0.077], gold);
    }
    pane(P, a, 0, 0.817 + 0.25 * H, D * 0.5, 0.225 * W, 0.5 * H, true);
    b.rod(
      P(0, Y + R + 0.067, -D * 0.5 - 0.209),
      P(0, Y + R + 0.067, D * 0.5 + 0.209),
      0.137,
      kind === 1 ? ink : rust,
    );
    b.box(P(-0.279 * W, Y + R - 0.106, -D * 0.27), [0.374, 1.119, 0.37], rust, [0, a, 0], true);
    b.box(P(-0.279 * W, Y + R + 0.435, -D * 0.27), [0.48, 0.173, 0.475], ivory, [0, a, 0], true);
  }
  const X = -0.94,
    Z = -1.53;
  slab(X, 3.74, Z, 2.37, 5.202, 2.37, ivory);
  slab(X, 7.012, Z, 2.19, 1.707, 2.19, loaf);
  for (const [y, w, c] of [
    [1.56, 2.68, loaf],
    [3.115, 2.437, poppy],
    [4.213, 2.554, lagoon],
    [6.194, 2.68, rust],
    [6.373, 2.821, ivory],
    [7.817, 2.93, lagoon],
  ])
    slab(X, y, Z, w, 0.199, w, c);
  function cap(x, z, y, h, w) {
    for (let j = 0; j < 9; j++) {
      const a = j / 9,
        d = (j + 1) / 9,
        R = (q) => w * (1 - q) ** 1.18 + 0.033 * w;
      post(x, z, y + a * h, y + d * h, R(a), [0x275d76, 0x337889, 0x3d8691][j % 3], R(d));
      coil(x, y + a * h, z, R(a), 0.044 * w, 0x417f87);
    }
    ball(x, y + h, z, 0.092 * w, 0.13 * w, 0.092 * w, gold);
  }
  cap(X, Z, 7.858, 3.73, 1.323);
  for (let i = 0; i < 4; i++) {
    const a = (i * tau) / 4,
      P = (u, v, d) => V(X + u * cos(a) + d * sin(a), v, Z + d * cos(a) - u * sin(a));
    const at = P(1.037, 7.91, 1.037);
    post(at.x, at.z, 7.8, 8.315, 0.259, ivory);
    cap(at.x, at.z, 8.315, 1.044, 0.29);
    for (const [depth, r, c] of [
      [1.15, 0.904, wood],
      [1.204, 0.821, gold],
      [1.248, 0.737, lagoon],
    ])
      b.rod(P(0, dialY, depth), P(0, dialY, depth + 0.073), r, c, r, 40);
    b.ring(P(0, dialY, 1.313), 0.733, 0.039, ivory, [0, a, 0], 40);
    for (let j = 0; j < 12; j++)
      b.orb(
        P(0.589 * sin((j * tau) / 12), dialY + 0.589 * cos((j * tau) / 12), 1.327),
        [0.044, 0.044, 0.035],
        ivory,
      );
    b.orb(P(0, dialY, 1.375), [0.079, 0.079, 0.079], gold);
    pane(P, a, 0, 2.275, 1.19, 0.881, 1.414, true);
    for (let j = -1; j <= 1; j++) {
      pane(P, a, j * 0.54, 3.685, 1.19, 0.35, 0.691);
      pane(P, a, j * 0.619, 7.096, 1.094, 0.399, 0.901);
    }
  }
  for (const [x, z, k, p] of [
    [3.975, 0.45, 3.81, true],
    [-4.104, 0.268, 3.35, false],
    [2.514, -3.017, 5.116, false],
    [-3.391, -2.131, 4.43, true],
    [0.31, -3.3, 4.92, true],
    [-4.18, 4.76, 1.824, false],
    [4.13, 4.18, 1.595, false],
  ])
    tree(x, z, 0.68, k, p);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 11; i++)
      bush(s * (3.775 + r() * 0.364), 0.85, 2.31 + 0.383 * i, 0.603 + 0.31 * r());
    for (let i = 0; i < 6; i++) bush(s * (3.39 + i * 0.15), 0.83, 6.757 - 0.116 * i, 0.604);
    for (let i = 0; i < 6; i++) {
      const x = s * 3.116,
        z = 2.437 + i * 0.17;
      slab(x, 2.049, z, 0.97, 0.117, 0.19, i % 2 ? ivory : rust);
      ball(x - s * 0.42, 1.99, z, 0.103, 0.127, 0.103, i % 2 ? ivory : rust);
    }
    slab(s * 3.116, 1.137, 2.865, 0.753, 0.65, 1.024, loaf);
    for (const z of [2.487, 3.279]) post(s * 3.116, z, 1.239, 2.051, 0.06, wood);
  }
  for (let j = 0; j < 6; j++) bush(-1.141 + j * 0.418, 0.838, 6.782, 0.523);
  for (const [x, z] of [
    [-1.441, 6.736],
    [1.294, 6.744],
    [-3.445, 6.323],
    [3.28, 6.52],
  ]) {
    post(x, z, 0.8, 1.616, 0.062, ink);
    ball(x, 1.645, z, 0.13, 0.17, 0.13, gold);
    ball(x, 1.8, z, 0.177, 0.089, 0.177, rust);
  }
  post(0, 4.54, 0.803, 1.197, 0.81, lagoon, 0.726);
  coil(0, 1.19, 4.54, 0.716, 0.062, gold);
  coil(0, 0.833, 4.54, 1.227, 0.063, rust);
  for (let i = 0; i < 14; i++)
    slab(-2.36, 0.726, 7.091 + i * 0.15, 1.31, 0.154, 0.155, i % 2 ? loaf : wood);
  post(-2.36, 9.85, 0.33, 0.795, 1.12, wood);
  coil(-2.36, 0.792, 9.85, 1.112, 0.071, ivory);
  for (let j = 0; j < 8; j++) {
    const x = -2.36 + 1.034 * cos((j * tau) / 8),
      z = 9.85 + 1.034 * sin((j * tau) / 8);
    post(x, z, -0.23, 2.386, 0.059, rust);
    ball(x, 1.03, z, 0.091, 0.16, 0.091, ivory);
    if (j !== 5 && j !== 6)
      b.rod(
        V(x, 1.125, z),
        V(-2.36 + 1.034 * cos(((j + 1) * tau) / 8), 1.125, 9.85 + 1.034 * sin(((j + 1) * tau) / 8)),
        0.037,
        gold,
      );
  }
  post(-2.36, 9.85, 2.295, 3.015, 1.29, lagoon, 0.108);
  coil(-2.36, 2.313, 9.85, 1.269, 0.077, lagoon);
  ball(-2.36, 3.073, 9.85, 0.134, 0.159, 0.134, gold);
  for (const [x, z] of [
    [-16, -14],
    [13, -23],
    [22, 1],
    [-16, 16],
    [18, 25],
  ]) {
    ball(x, 0.018, z, 2.28, 0.51, 1.64, leaf);
    if (x === -16 && z < 0) {
      for (let i = 0; i < 5; i++)
        post(
          x,
          z,
          0.443 + 0.381 * i,
          0.84 + 0.381 * i,
          0.401 - 0.038 * i,
          i % 2 ? rust : ivory,
          0.363 - 0.038 * i,
        );
      ball(x, 2.497, z, 0.316, 0.305, 0.316, gold);
      ball(x, 2.771, z, 0.412, 0.201, 0.412, rust);
    } else tree(x, z, 0.414, 1.8, false);
    tree(x + 0.821, z + 0.053, 0.287, 1.234, false);
  }
  const mesh = b.finish(root);
  mesh.layers.set(1);
  root.userData.coast = mesh.geometry;
  return root;
}
