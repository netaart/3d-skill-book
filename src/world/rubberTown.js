import { rubberTree } from './trees/toys.js';
import * as T from './lib/three.module.js';
import { Batch, V, sin, cos, tau } from './kit.js';
import { plans } from './plans.js';
import { stairHeight } from './profile.js';
import { airMail } from './airMail.js';
import { chorus, solo, skipper, pulse, motionGain } from './chorus.js';
// The colour of a painted cel doesn't change when the camera moves. Bake the
// two shadow tones into the vertex stream; leave moving parts off the still layer.
const ink = 0x392630,
  wood = 0x97553a,
  red = 0xd75132,
  peach = 0xf39953,
  cream = 0xffe4a6,
  white = 0xfff2cf,
  blue = 0x39717a,
  gold = 0xffbb42,
  green = 0xa5b54e,
  pine = 0x557747;
function cel(b, parent) {
  const m = b.finish(parent, false, false),
    g = m.geometry,
    { normal: n, color: c } = g.attributes;
  for (let i = 0; i < c.count; i++) {
    const d = -0.6 * n.getX(i) + 0.72 * n.getY(i) + 0.34 * n.getZ(i),
      s = d < -0.18 ? 0.58 : d < 0.26 ? 0.81 : 1;
    c.setXYZ(i, c.getX(i) * s, c.getY(i) * s, c.getZ(i) * s);
  }
  m.material.dispose();
  m.material = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide });
  return m;
}
const disc = (b, x, y, z, r, h, col) => b.rod(V(x, y, z), V(x, y + h, z), r, col, r, 32);
const ellipse = (b, x, y, z, w, h, d, c, tilt = 0) => b.orb(V(x, y, z), [w, h, d], c, [0, 0, tilt]);
const group = (parent, x, y, z) => {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
};
export function rubberTown(plane) {
  const root = new T.Group(),
    land = new Batch(),
    players = [];
  let b = land;
  const ball = (...v) => ellipse(b, ...v),
    box = (x, y, z, w, h, d, c) => b.box(V(x, y, z), [w, h, d], c, [], true);
  // Each moving batch stays rooted at its own footprint; paths and docks never wobble.
  function play(x, y, z, stretch, sway, lag) {
    const mesh = cel(b, root);
    b = land;
    mesh.geometry.translate(-x, -y, -z);
    mesh.position.set(x, y, z);
    players.push(({ phase, lift, bounce }) => {
      const h = motionGain * stretch * (0.63 * bounce + 0.37 * lift(lag));
      mesh.scale.set(1 - 0.39 * h, 1 + h, 1 - 0.22 * h);
      mesh.rotation.z = motionGain * (x < 0 ? -1 : 1) * sway * sin(phase - lag);
    });
  }
  // Rolling grass verge, scalloped stone quay, striped landing and bandstand.
  ball(0, -0.34, 0.3, 5.57, 1.26, 5.18, green);
  box(0, 0.12, 4.52, 8.98, 1.24, 5.15, wood);
  box(0, 0.68, 4.52, 9.03, 0.25, 5.18, cream);
  for (let i = -9; i <= 9; i++) {
    const x = i * 0.458;
    ball(x, 0.375, 7.04, 0.247, 0.327, 0.133, i % 2 ? peach : wood);
    if (i % 3 === 0) ball(x, 0.414, 7.16, 0.084, 0.086, 0.053, gold);
  }
  for (let i = 0; i < 7; i++) {
    const z = -0.14 + 0.301 * i;
    box(-0.94, stairHeight(z) - 0.14, z, 1.58, 0.28, 0.35, i % 2 ? cream : peach);
  }
  for (let i = 0; i < 2; i++) {
    const x = i ? -2.36 : 2.08;
    for (let j = 0; j < 14; j++)
      box(
        x,
        i ? 0.71 : 0.708 - Math.min(4, j) * 0.088,
        7.09 + 0.195 * j,
        1.14 + 0.06 * sin(j),
        0.171,
        0.2,
        j % 3 ? wood : peach,
      );
    for (const s of [-1, 1])
      for (let j = 0; j < 3; j++) {
        const z = 7.23 + 1.13 * j;
        disc(b, x + s * 0.57, -0.19, z, 0.104, 1.15, ink);
        disc(b, x + s * 0.57, 0.9, z, 0.126, 0.105, cream);
      }
  }
  disc(b, -2.36, 0.28, 9.85, 1.07, 0.51, red);
  disc(b, -2.36, 0.72, 9.85, 1.137, 0.124, cream);
  b = new Batch();
  for (let i = 0; i < 12; i++) {
    const p = (a, y, r) => V(-2.36 + cos((a * tau) / 12) * r, y, 9.85 + sin((a * tau) / 12) * r);
    if (i % 2 === 0) b.rod(p(i, 0.75, 0.96), p(i, 2.19, 0.96), 0.056, blue);
    const c = i % 2 ? cream : red;
    b.tri(p(i, 2.26, 1.31), p(i + 1, 2.26, 1.31), p(i, 3.21, 0), c);
    b.orb(p(i + 0.5, 2.223, 1.239), [0.36, 0.175, 0.135], c, [
      0,
      Math.PI / 2 - ((i + 0.5) * tau) / 12,
      0,
    ]);
  }
  ball(-2.36, 3.235, 9.85, 0.112, 0.145, 0.112, gold);
  play(-2.36, 0.78, 9.85, 0.131, 0.078, 0.44);
  for (const [y, r, c] of [
    [0.807, 0.99, blue],
    [0.88, 0.91, gold],
    [0.96, 0.834, red],
  ])
    disc(b, 0, y, 4.54, r, 0.083, c);
  for (let i = 0; i < 12; i++)
    ball(
      0.921 * cos((i * tau) / 12),
      0.923,
      4.54 + 0.921 * sin((i * tau) / 12),
      0.066,
      0.066,
      0.067,
      white,
    );
  function tree(x, z, k, f) {
    b = new Batch();
    rubberTree(b, x, z, k, f);
    play(x, 0.46, z, 0.082, 0.129, 0.73 + 0.14 * sin(x));
  }
  // Keep the entire swept volume of the alto's hat, cheeks and bow free.
  // The orange tree formerly at (-4,.46) occupied the same space as its face.
  for (const [x, z, k] of [
    [4.48, 1.02, 2.23],
    [-4.5, -1.98, 2.57],
    [3.78, -3.47, 2.12],
    [-2.82, -3.82, 2.92],
    [1.624, -3.69, 2.16],
  ]) {
    ball(x, 0.037, z, 0.84, 0.549, 0.832, green);
    tree(x, z, k, x < 0);
  }
  ball(-0.522, 0.018, -4.035, 1.626, 0.75, 1.124, green);
  for (const s of [-1, 1])
    for (let i = 0; i < 12; i++) {
      const x = s * (4.14 + 0.126 * sin(i)),
        z = 2.16 + i * 0.389 + (s < 0 && i === 1 ? 0.58 : 0);
      ball(x, 0.88, z, 0.436, 0.31 + 0.181 * sin(i * 3.8), 0.423, i % 3 ? pine : green);
      if (i % 3 === 1) {
        b = new Batch();
        b.path([V(x, 0.89, z), V(x - 0.24 * s, 1.27, z), V(x - 0.19 * s, 1.5, z)], 0.028, pine);
        for (let j = 0; j < 5; j++)
          ball(
            x - 0.19 * s + 0.13 * cos((j * tau) / 5),
            1.5 + 0.13 * sin((j * tau) / 5),
            z,
            0.092,
            0.097,
            0.075,
            white,
          );
        ball(x - 0.19 * s, 1.5, z + 0.062, 0.098, 0.098, 0.078, gold);
        play(x, 0.89, z, 0.11, 0.239, 0.58 + 0.033 * i);
      }
    }
  // Curved shop roofs, projecting striped sunshades and arched frames.
  function arch(P, a, x, y, z, w, h, c) {
    for (const [f, col] of [
      [0, ink],
      [0.069, c],
    ]) {
      const W = w - 2 * f,
        H = h - w / 2 - f;
      b.box(P(x, y + f + H / 2, z + f), [W, H, 0.111], col, [0, a, 0]);
      b.rod(
        P(x, y + h - w / 2, z + f - 0.056),
        P(x, y + h - w / 2, z + f + 0.056),
        W / 2,
        col,
        W / 2,
        22,
      );
    }
  }
  for (const [x, planZ, a, w, d, e, h, kind, k, lift] of plans.slice(2)) {
    const z = planZ < -3 ? -4.045 : planZ;
    b = new Batch();
    const W = w * k,
      D = d * k,
      H = (e - 0.68) * k + lift,
      Y = H + 0.68,
      R = h * k,
      top = kind === 1 ? blue : red;
    const P = (u, y, v) => V(x + u * cos(a) + v * sin(a), y, z + v * cos(a) - u * sin(a));
    const slab = (u, y, v, l, m, n, c) => b.box(P(u, y, v), [l, m, n], c, [0, a, 0], true);
    if (planZ < -3) {
      // Anchor the moving cottage to a fixed ledge, not the animated batch.
      land.box(V(x, 0.246, z), [W + 0.25, 0.948, D + 0.265], wood, [0, a, 0], true);
      land.box(P(0, 0.256, D * 0.5 + 0.15), [1.05, 0.977, 0.554], wood, [0, a, 0], true);
      land.box(P(0, 0.713, D * 0.5 + 0.15), [1.13, 0.119, 0.61], cream, [0, a, 0], true);
    }
    slab(0, 0.68 + H / 2, 0, W, H, D, kind === 2 ? 0xffc778 : cream);
    const L = W * 0.5 + 0.168,
      B = D * 0.5 + 0.185;
    // Bent ridge, rolled tile edge and a shallow bow down the eaves.
    const roof = (t, q) =>
      P(
        L * (t + 0.16 * (1 - t * t)),
        Y -
          0.085 +
          R *
            (1 - (Math.sqrt(t * t + 0.0289) - 0.17) / 0.84435 + 0.145 * t * t * (1 - Math.abs(t))) +
          0.061 * (q * q - 1),
        q * B,
      );
    for (let i = -10; i < 10; i++) {
      const u = i / 10,
        v = u + 0.1;
      for (let j = -3; j < 3; j++)
        b.quad(roof(u, j / 3), roof(u, (j + 1) / 3), roof(v, (j + 1) / 3), roof(v, j / 3), top);
      for (const s of [-1, 1]) {
        const A = roof(u, s),
          C = roof(v, s);
        b.quad(
          A,
          C,
          P(
            C.clone()
              .sub(V(x, 0, z))
              .dot(V(cos(a), 0, -sin(a))),
            Y - 0.16,
            s * B,
          ),
          P(L * (u + 0.16 * (1 - u * u)), Y - 0.16, s * B),
          cream,
        );
        b.rod(A, C, 0.068, ink);
      }
    }
    for (const s of [-1, 1]) {
      b.rod(roof(s, -1), roof(s, 1), 0.107, top);
      arch(P, a, s * W * 0.312, 0.94, D / 2, 0.194 * W, 0.92, blue);
      const side = (u, y, v) => P(v * s, y, -u * s);
      arch(side, a + (s * Math.PI) / 2, 0, 1.15, W * 0.5, 0.51, 0.926, blue);
    }
    arch(P, a, 0, 0.78, D * 0.5, 0.29 * W, 1.271, wood);
    b.orb(P(0.073 * W, 1.25, D * 0.5 + 0.148), [0.068, 0.068, 0.068], gold);
    b.rod(P(0.126, Y + 0.24, B), P(0.126, Y + 0.24, B + 0.086), 0.211, ink, 0.211, 24);
    b.rod(P(0.126, Y + 0.24, B + 0.08), P(0.126, Y + 0.24, B + 0.103), 0.14, gold, 0.14, 24);
    for (let i = -3; i <= 3; i++) {
      const c = i % 2 ? white : top,
        u = (i * W) / 7;
      const canopy = (v, t) =>
        P(
          u + (v * W) / 14,
          2.204 - 0.209 * t * t + 0.021 * (1 - v * v),
          D * 0.5 + 0.047 + 0.41 * t,
        );
      for (let j = 0; j < 5; j++)
        b.quad(
          canopy(-1, j / 5),
          canopy(1, j / 5),
          canopy(1, (j + 1) / 5),
          canopy(-1, (j + 1) / 5),
          c,
        );
      b.orb(canopy(0, 1), [W * 0.074, 0.108, 0.043], c, [0, a, 0]);
    }
    if (Y > 3.1)
      for (let i = -1; i <= 1; i++) {
        arch(P, a, i * 0.28 * W, 2.45, D / 2, 0.38, 0.621, blue);
        if (Y > 4) arch(P, a, i * 0.28 * W, Y - 0.856, D / 2, 0.46, 0.67, wood);
      }
    if (Y > 4) slab(0, Y - 1.026, D / 2, W + 0.08, 0.127, 0.23, red);
    const flue = x < -2 ? 0.41 : 1.085;
    slab(-0.32 * W, Y + flue - 0.725, -0.26 * D, 0.327, 1.46, 0.341, wood);
    slab(-0.32 * W, Y + flue, -0.26 * D, 0.43, 0.16, 0.432, red);
    play(x, 0.69, z, 0.125, x < -2 ? 0.076 : 0.101, 0.33 + 0.04 * x);
  }
  const sing = chorus(root, cel);
  // Painted pavement shadows and radiating inlaid tiles.
  ball(0.24, 0.807, 4.43, 1.396, 0.009, 0.955, 0xc9965f);
  for (let j = 0; j < 18; j++) {
    const a = (j * tau) / 18;
    b.box(
      V(1.59 * sin(a), 0.812, 4.54 + 1.59 * cos(a)),
      [0.39, 0.015, 0.32],
      j % 2 ? 0xe7b679 : 0xf7cf89,
      [0, a, 0],
      true,
    );
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++)
      ball(s * (2.76 + 0.322 * i), 0.812, 3.11, 0.66, 0.01, 0.407, 0xd5aa6c);
    const x = s * 3.45,
      z = 5.57;
    disc(b, x, 0.81, z, 0.217, 0.131, wood);
    disc(b, x, 0.87, z, 0.063, 1.12, ink);
    disc(b, x, 1.956, z, 0.187, 0.08, ink);
    ball(x, 2.18, z, 0.191, 0.253, 0.191, gold);
    disc(b, x, 2.36, z, 0.202, 0.062, ink);
    ball(x, 2.426, z, 0.118, 0.103, 0.118, blue);
  }
  for (const [x, z] of [
    [-16, -14],
    [13, -23],
    [22, 1],
    [-16, 16],
    [18, 25],
  ]) {
    ball(x, 0.043, z, 2.35, 0.56, 1.84, green);
    tree(x - 0.52, z, 1.95, false);
    tree(x + 0.73, z + 0.21, 1.42, true);
  }
  const mesh = cel(b, root);
  mesh.layers.set(1);
  root.userData.coast = mesh.geometry;
  const dance = solo(root, cel),
    fly = plane === 'off' ? null : airMail(root, cel, plane);
  root.userData.tick = (t) => {
    fly?.(t);
    const beat = pulse(t);
    dance(beat);
    sing(beat);
    for (const move of players) move(beat);
  };
  return root;
}
export function rubberBoat() {
  const root = new T.Group(),
    b = new Batch(),
    wheels = [],
    smoke = [];
  ellipse(b, 0, 0.178, 0, 1.94, 0.488, 0.721, ink);
  ellipse(b, 0, 0.355, 0, 1.884, 0.393, 0.733, red);
  ellipse(b, 0, 0.528, 0, 1.972, 0.222, 0.752, cream);
  b.box(V(0.05, 0.9, 0), [2.23, 0.685, 1.04], cream, [], true);
  b.box(V(0.05, 1.262, 0), [2.54, 0.17, 1.27], red, [], true);
  b.box(V(-0.452, 1.559, 0), [0.967, 0.541, 0.839], wood, [], true);
  b.box(V(-0.45, 1.89, 0), [1.21, 0.159, 1.025], blue, [], true);
  for (const s of [-1, 1]) {
    for (let j = 0; j <= 2; j++) ellipse(b, 0.414 * j, 0.929, s * 0.511, 0.136, 0.188, 0.05, blue);
    const wheel = group(root, 0.717, 0.57, 0.72 * s),
      a = new Batch();
    a.ring(V(), 0.494, 0.071, ink);
    a.ring(V(), 0.416, 0.052, red);
    for (let i = 0; i < 8; i++)
      a.rod(V(), V(0.45 * cos((i * tau) / 8), 0.45 * sin((i * tau) / 8), 0), 0.038, gold);
    ellipse(a, 0, 0, 0, 0.149, 0.149, 0.11, red);
    cel(a, wheel);
    wheels.push(wheel);
  }
  disc(b, 0.566, 1.29, 0, 0.227, 1.274, ink);
  disc(b, 0.566, 2.17, 0, 0.235, 0.151, cream);
  disc(b, 0.566, 2.39, 0, 0.304, 0.189, red);
  for (let i = 0; i < 3; i++) {
    const puff = group(root, 0, 0, 0),
      a = new Batch();
    ellipse(a, 0, 0, 0, 0.229, 0.167, 0.209, white);
    ellipse(a, 0.112, 0.091, 0, 0.142, 0.156, 0.145, white);
    cel(a, puff);
    smoke.push(puff);
  }
  const whistle = skipper(root, cel);
  cel(b, root);
  root.userData.tick = (time, distance = 0) => {
    const { t, bounce, swing } = pulse(time);
    whistle(t);
    root.scale.y = 1 + motionGain * 0.063 * bounce;
    root.rotation.z = motionGain * 0.036 * swing;
    for (const w of wheels) w.rotation.z = Math.floor(distance * 12) / 4;
    smoke.forEach((p, i) => {
      const f = (t / 1.5 + i / 3) % 1;
      p.position.set(0.566 + f * f * 1.17, 2.765 + 1.944 * f, 0.108 * sin(f * tau));
      p.scale.setScalar((0.45 + 1.55 * f) * Math.min(1, 5 * (1 - f)));
    });
  };
  return root;
}
