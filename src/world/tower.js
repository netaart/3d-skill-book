import {
  V,
  Y,
  Batch,
  solid as b,
  light as l,
  plants as f,
  wood,
  ebony,
  brass,
  gold,
  ivory,
  cos,
  sin,
  tau,
  pick,
  lamp,
} from './kit.js';
import { roof, vane } from './spire.js';
import * as T from './lib/three.module.js';
const alabaster = [0xffedc9, 0xffdfa8],
  sand = [0xd9b88f, 0xd0a17f],
  cream = [0xffe4b8, 0xffd48b],
  blue = [0x244a57, 0x49334e],
  tile = [0x154467, 0x444678],
  jade = [0x187e91, 0x666696],
  ink = 0x283347,
  iron = 0x393545;
// Four independent faces with identical register axes. Local +Z points outside.
export function campanile(scene) {
  const X = -0.94,
    Z = -1.53,
    axis = (y) => V(X, y, Z),
    turn = new T.Group();
  scene.add(turn);
  turn.position.copy(axis(8.94));
  function course(y, h, w, c) {
    b.box(axis(y), [w, h, w], c, undefined, true);
  }
  function ring(y, r, t, c) {
    b.ring(axis(y), r, t, c, [1.5708, 0, 0], 40);
  }
  course(2.92, 5.82, 2.197, alabaster);
  course(0.75, 1.5, 2.36, sand);
  for (const a of [
    [1.52, 0.13, 2.41, cream],
    [3.62, 0.108, 2.29, sand],
    [3.72, 0.08, 2.37, cream],
    [3.82, 0.11, 2.25, blue],
    [5.57, 0.17, 2.39, cream],
    [5.72, 0.12, 2.54, wood],
    [5.82, 0.114, 2.71, blue],
    [5.902, 0.055, 2.76, gold],
    [7.1, 0.114, 2.44, cream],
    [7.21, 0.126, 2.61, blue],
    [7.295, 0.048, 2.69, gold],
  ])
    course(...a);
  const handBatches = [new Batch(), new Batch()];
  let handGroups = [];
  for (let j = 0; j < 2; j++) {
    const h = j ? 0.514 : 0.36,
      m = handBatches[j];
    m.rod(V(0, -0.11, 0), V(0, h, 0), 0.036, 0xffeeac, 0.018, 6);
    m.box(V(0, h * 0.763, 0), [0.064, 0.064, 0.016], 0xffeda3, [0, 0, 0.785]);
  }
  for (let k = 0; k < 4; k++) {
    const a = (k * tau) / 4,
      P = (x, y, z) => V(X + x * cos(a) + z * sin(a), y, Z + z * cos(a) - x * sin(a)),
      box = (x, y, z, w, h, d, c) => b.box(P(x, y, z), [w, h, d], c, [0, a, 0]);
    for (const side of [-1, 1]) {
      for (let j = 0; j < 15; j++) {
        let y = 1.669 + j * 0.257;
        box(side * 0.995, y, 1.102, j % 2 ? 0.21 : 0.283, 0.244, 0.109, j % 3 ? cream : sand);
      }
      let x = side * 0.977;
      box(x, 6.54, 0.976, 0.236, 1.238, 0.236, cream);
      for (let y of [6.035, 6.778, 6.973]) box(x, y, 0.976, 0.302, 0.08, 0.301, sand);
      for (let j = 0; j < 2; j++)
        box(side * 0.79, 4.36 + j * 0.553, 1.117, 0.065, 0.072, 0.068, gold);
    }
    for (let j = -3; j <= 3; j++) {
      box(j * 0.323, 5.446, 1.149, 0.143, 0.217, 0.158, sand);
      box(j * 0.323, 5.501, 1.185, 0.167, 0.094, 0.196, cream);
    }
    // Gold-leaf dial on a deep blue face, raised stone frame.
    for (let [r, z, c] of [
      [0.744, 1.176, sand],
      [0.676, 1.232, blue],
      [0.627, 1.27, gold],
      [0.59, 1.294, ink],
      [0.444, 1.31, 0x24566c],
    ])
      b.rod(P(0, 4.682, z - 0.109), P(0, 4.682, z), r, c, r, 48);
    for (let r of [0.424, 0.594, 0.692])
      b.ring(P(0, 4.682, 1.312), r, 0.013, r > 0.65 ? cream : gold, [0, a, 0], 48);
    for (let i = 0; i < 48; i++) {
      const t = (i * tau) / 48;
      let rot = new T.Quaternion()
        .setFromAxisAngle(Y, a)
        .multiply(new T.Quaternion().setFromAxisAngle(V(0, 0, 1), -t));
      l.box(
        P(0.513 * sin(t), 4.682 + 0.513 * cos(t), 1.324),
        [i % 4 ? 0.009 : 0.028, i % 4 ? 0.033 : 0.104, 0.016],
        0xffd982,
        rot,
      );
    }
    const g = new T.Group();
    g.position.copy(P(0, 4.682, 1.351));
    g.rotation.y = a;
    scene.add(g);
    handGroups.push(g);
    b.orb(P(0, 4.682, 1.406), [0.058, 0.058, 0.058], gold);
    // A proper opening through the belfry. The two arch skins meet under a soffit.
    for (let i = 0; i < 14; i++) {
      const pt = (u, v, z) =>
        P((u - 7) * 0.122, 6.42 + 0.566 * Math.sqrt(Math.max(0, 1 - ((u - 7) / 7) ** 2)) + v, z);
      for (let z of [0.88, 1.095])
        b.quad(
          pt(i, 0, z),
          pt(i + 1, 0, z),
          P((i - 6) * 0.122, 7.08, z),
          P((i - 7) * 0.122, 7.08, z),
          i % 2 ? sand : cream,
        );
      b.quad(pt(i, 0, 0.88), pt(i + 1, 0, 0.88), pt(i + 1, 0, 1.095), pt(i, 0, 1.095), wood);
      b.rod(pt(i, 0.015, 1.118), pt(i + 1, 0.015, 1.118), 0.048, alabaster, 0.048, 6);
    }
    for (let i = -6; i <= 6; i++)
      b.rod(P(i * 0.196, 5.94, 1.258), P(i * 0.196, 6.273, 1.258), 0.021, blue, 0.021, 5);
    box(0, 6.269, 1.258, 2.57, 0.042, 0.05, gold);
    for (let s of [-1, 1]) {
      box(s * 1.253, 6.124, 1.253, 0.079, 0.41, 0.079, wood);
      b.orb(P(s * 1.253, 6.359, 1.253), [0.062, 0.089, 0.062], gold);
    }
    // Arcades below the clock, tall central leaf with two narrow sidelights.
    for (let j = -1; j <= 1; j++) {
      let x = j * 0.49,
        w = j ? 0.143 : 0.218,
        base = k === 0 && !j ? 1.055 : 2.078,
        top = j ? 3.014 : 3.272;
      box(x, (base + top) / 2, 1.116, w * 2, top - base, 0.063, blue);
      for (let i = 0; i < 9; i++) {
        const edge = (h) =>
          P(x + w * cos((h * Math.PI) / 9), top + w * sin((h * Math.PI) / 9), 1.147);
        b.tri(P(x, top, 1.147), edge(i), edge(i + 1), blue);
        b.rod(edge(i), edge(i + 1), 0.038, sand, 0.038, 4);
      }
      for (let s of [-1, 1]) box(x + s * w, (base + top) / 2, 1.15, 0.055, top - base, 0.071, sand);
      if (k === 0 && !j) {
        box(0, 1.93, 1.158, 0.385, 1.72, 0.041, wood);
        b.orb(P(0.117, 1.825, 1.191), [0.041, 0.041, 0.041], gold);
      } else {
        l.box(P(x, (top + base) / 2, 1.161), [1.38 * w, 0.79 * (top - base), 0.018], 0xffcb68, [
          0,
          a,
          0,
        ]);
        box(x, (top + base) / 2, 1.182, 0.024, 0.82 * (top - base), 0.028, brass);
        box(x, top - 0.36, 1.18, 1.55 * w, 0.025, 0.025, wood);
      }
      box(x, base, 1.175, w * 2 + 0.116, 0.084, 0.169, cream);
    }
    roof(P, a);
  }
  const hands = handBatches.map((o) => o.finish(handGroups[0], true));
  hands[1].position.z = 0.023;
  for (let g of handGroups.slice(1)) for (let m of hands) g.add(m.clone());
  const lathe = (levels, cols) => {
    for (let j = 1; j < levels.length; j++) {
      let [y, r] = levels[j - 1],
        [h, s] = levels[j];
      b.rod(axis(y), axis(h), r, cols[j % cols.length], s, 32);
    }
  };
  lathe(
    [
      [6.21, 0.394],
      [6.265, 0.392],
      [6.334, 0.311],
      [6.665, 0.188],
      [6.73, 0.113],
      [7.09, 0.05],
    ],
    [brass, gold],
  );
  b.orb(axis(6.157), [0.086, 0.109, 0.086], brass);
  vane(axis, turn);
  const arrow = new Batch();
  arrow.rod(V(-0.435, 0, 0), V(0.364, 0, 0), 0.018, gold);
  arrow.tri(V(0.527, 0, 0), V(0.294, 0.093, 0), V(0.294, -0.093, 0), gold);
  arrow.quad(
    V(-0.446, 0.123, 0),
    V(-0.207, 0.081, 0),
    V(-0.207, -0.081, 0),
    V(-0.446, -0.123, 0),
    gold,
  );
  arrow.finish(turn, false, false);
  return (t, hours) => {
    turn.rotation.y = 0.2 + 0.24 * sin(0.45 * t);
    for (const g of handGroups) {
      g.children[0].rotation.z = (-hours * tau) / 12;
      g.children[1].rotation.z = -hours * tau;
    }
  };
}
