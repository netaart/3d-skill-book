import * as T from './lib/three.module.js';
import { Batch, V, tau, sin, cos } from './kit.js';
import { rng } from './palette77/base/field.js';
const smooth = (x) => {
  x = Math.min(1, Math.max(0, x));
  return x * x * (3 - 2 * x);
};
// An asymmetric windward face, curved crest and short steep slipface.
export function height139(x, z) {
  const r = Math.hypot(x, z),
    fade = smooth((r - 7.65) / 10.5);
  const a = 0.28 * x + 0.15 * z + 1.42 * sin(0.14 * z) + 0.55 * cos(0.21 * x - 0.067 * z);
  const b = 0.116 * x - 0.24 * z + 0.63 * sin(x * 0.14);
  return (
    0.768 +
    fade *
      (0.36 +
        2.84 * (1 - Math.sqrt(0.513 - 0.49 * cos(a + 0.49 * sin(a - 0.95)))) +
        0.87 * sin(b) +
        0.25 * sin(0.48 * z + 0.13 * x)) *
      (0.55 + 0.81 * smooth((r - 13) / 33))
  );
}
function shipOfDesert(index) {
  const body = new Batch(),
    group = new T.Group(),
    legs = [],
    hide = [0xb06732, 0x905032, 0xc68949][index % 3],
    deep = 0x5d3426;
  const oval = (x, y, z, w, h, d, c, rot = 0) => body.orb(V(x, y, z), [w, h, d], c, [0, 0, rot]);
  oval(0, 0.978, 0, 0.705, 0.357, 0.336, hide);
  oval(-0.074, 1.26, 0, 0.318, 0.39, 0.284, hide);
  body.path(
    [V(0.342, 1.04, 0), V(0.732, 1.038, 0), V(0.925, 1.62, 0), V(1.06, 1.72, 0)],
    (t) => 0.205 - 0.112 * t,
    hide,
    9,
    16,
  );
  oval(1.139, 1.731, 0, 0.226, 0.132, 0.128, hide, -0.21);
  oval(1.291, 1.663, 0, 0.124, 0.096, 0.118, deep, -0.15);
  const blanket = index % 2 ? 0x16767a : 0xbe3322;
  for (const side of [-1, 1]) {
    oval(1.118, 1.766, side * 0.113, 0.025, 0.029, 0.021, 0x251c19);
    oval(1.012, 1.852, side * 0.066, 0.044, 0.089, 0.029, hide, 0.33);
    body.box(V(-0.081, 1.113, side * 0.324), [0.793, 0.48, 0.078], blanket, [], true);
    for (const u of [-0.319, 0.152])
      body.box(V(u, 1.074, side * 0.376), [0.13, 0.136, 0.027], 0xf7c459, [0, 0, 0.785]);
    body.box(V(-0.087, 0.927, side * 0.371), [0.784, 0.042, 0.031], 0xffcf76);
    oval(-0.36, 1.34, side * 0.24, 0.225, 0.218, 0.182, 0x71402a);
    for (const fore of [-1, 1]) {
      const leg = new Batch();
      leg.rod(V(), V(-0.037 * fore, -0.529, 0), 0.103, hide, 0.064, 8);
      leg.rod(V(-0.037 * fore, -0.529, 0), V(0.053, -0.858, 0), 0.066, hide, 0.052, 8);
      leg.orb(V(0.085, -0.864, 0), [0.104, 0.071, 0.076], deep);
      const m = leg.finish(group);
      m.position.set(fore * 0.443, 0.91, side * 0.181);
      legs.push({ m, side, fore });
    }
  }
  body.path([V(-0.549, 1.067, 0), V(-0.756, 0.872, 0), V(-0.792, 0.501, 0)], 0.032, deep, 6, 7);
  if (index === 0) {
    oval(-0.048, 1.801, 0, 0.156, 0.332, 0.165, 0x145667);
    oval(-0.04, 2.187, 0, 0.151, 0.175, 0.146, deep);
    oval(-0.064, 2.254, 0, 0.192, 0.146, 0.19, 0xfff0bc);
    body.rod(V(0.152, 1.56, 0.166), V(0.246, 2.48, 0.166), 0.019, deep, 0.014);
  }
  const torso = body.finish(group);
  const foot = new Batch();
  foot.orb(V(0, 0.009, 0), [0.848, 0.021, 0.39], 0x60351f);
  const shadow = foot.finish(group, false, false);
  group.userData.gait = (t) => {
    torso.position.y = 0.042 * sin(2 * t);
    for (const { m, side, fore } of legs)
      m.rotation.z = 0.321 * sin(t + side * 1.571 + fore * 0.43);
    shadow.position.y = 0.008;
  };
  return group;
}
export function caravan139(root) {
  const animals = [0, 1, 2].map((i) => {
    const camel = shipOfDesert(i);
    camel.scale.setScalar(i === 2 ? 0.78 : 0.97);
    root.add(camel);
    return camel;
  });
  const path = (a) => {
    const x = 13.1 * sin(a),
      z = 10.7 * cos(a) + 1.06;
    return V(x, height139(x, z), z);
  };
  root.userData.tick = (t) =>
    animals.forEach((animal, i) => {
      const a = 0.408 + 0.064 * t - 0.203 * i,
        p = path(a),
        v = path(a + 0.03).sub(path(a - 0.03));
      animal.position.copy(p);
      animal.rotation.set(0, Math.atan2(-v.z, v.x), Math.atan2(v.y, Math.hypot(v.x, v.z)), 'YXZ');
      animal.userData.gait(t * 3.46 + i * 2.1);
    });
  const sand = new Batch(),
    random = rng(139);
  for (let i = 0; i < 165; i++) {
    const a = tau * random(),
      r = 8 + random() * 25,
      x = cos(a) * r,
      z = sin(a) * r;
    if (Math.abs(Math.hypot(x / 13.1, (z - 1.06) / 10.7) - 1) < 0.125) continue;
    for (let j = 0; j < 3; j++) {
      const X = x + 0.8 * random(),
        Z = z + 0.81 * random(),
        s = 0.06 + random() * 0.23;
      sand.orb(V(X, height139(X, Z), Z), [s, s * 0.75, s * 1.25], 0xbc7745, [0.2, a, 0.44], 1);
    }
  }
  sand.finish(root, false, false).layers.set(1);
}
