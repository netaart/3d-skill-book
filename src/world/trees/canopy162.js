import * as T from '../lib/three.module.js';
import { V, tau, sin, cos } from '../kit.js';
import { rng } from '../palette77/base/field.js';
// Closed crowns with a curled lip, lobed shoulders and a pinched apex.
// Reuse indexed hulls; keep the little sprays in the same island batch.
const hulls = new Map();
function hull(mode, variant, small) {
  const key = mode + ':' + variant + ':' + small;
  if (hulls.has(key)) return hulls.get(key);
  const n = small ? 12 : mode === 'graphic' ? 16 : 30,
    m = small ? 6 : 12;
  const g = new T.SphereGeometry(1, n, m),
    p = g.attributes.position;
  for (let j = 0; j <= m; j++)
    for (let i = 0; i <= n; i++) {
      const t = 1 - j / m,
        a = (tau * i) / n,
        v = variant + 0.61 * t,
        side = sin(a * 5 + v) + 0.47 * sin(8 * a - v) + 0.32 * cos(3 * a + v);
      const rim =
        mode === 'fir'
          ? Math.pow(1 - t, 0.83) * Math.min(1, t * 6)
          : Math.pow(sin(Math.PI * t), 0.59) * (1.31 - 0.59 * t);
      const w = rim * (1 + side * (mode === 'fir' ? 0.127 : 0.094));
      const y = 2 * t - 1 + rim * (0.13 * sin(3 * a + v) + 0.09 * cos(a + v) + 0.091 * side);
      p.setXYZ(
        j * (n + 1) + i,
        w * cos(a) + 0.21 * t * t * sin(v),
        y,
        w * sin(a) + 0.13 * t * t * cos(v),
      );
    }
  g.computeVertexNormals();
  const N = g.attributes.normal;
  for (let j = 0; j <= m; j++) {
    const i = j * (n + 1),
      s = V()
        .fromBufferAttribute(N, i)
        .add(V().fromBufferAttribute(N, i + n))
        .normalize();
    N.setXYZ(i, s.x, s.y, s.z);
    N.setXYZ(i + n, s.x, s.y, s.z);
  }
  hulls.set(key, g);
  return g;
}
const colours = {
  17: [0x532634, 0x872640, 0xb2343f, 0xcd513b, 0xff9951],
  18: [0x12564d, 0x207b46, 0x4b9c36, 0x87bb32, 0xc7dc58],
  22: [0x19554a, 0x317552, 0x529c55, 0x8bbc56, 0xd2de74],
  25: [0x283d47, 0x435954, 0x697858, 0xa69b55, 0xd4b863],
};
export function shoreTree(b, x, z, h, id) {
  const rand = rng(927 + Math.round(31 * x + 187 * z)),
    far = h < 2,
    side = x < 0 ? -1 : 1;
  const paint = colours[id],
    pine = id === 25 || (id === 18 && z < -1.2),
    ink = id === 18,
    wood = id === 17 ? 0x4d2431 : 0x56362d;
  const lean = side * (0.041 + rand() * 0.091),
    phase = rand() * tau;
  const P = (u, t, w) => V(x + h * (u + lean * t), 0.414 + h * t, z + h * w);
  const axis = (t) => P(0.049 * sin(7 * t + 0.16) * t, t, 0.044 * sin(5 * t) * t);
  const path = (p, r) => b.path(p, (t) => h * r * (1 - 0.85 * t), wood, far ? 4 : 7, far ? 4 : 10);
  path([axis(-0.128), axis(0.22), axis(0.45), axis(0.71), axis(0.99)], pine ? 0.045 : 0.052);
  if (!far)
    for (let j = 0; j < 5; j++)
      path(
        [
          axis(0.23),
          P(0.042 * cos(1.26 * j), 0.092, 0.042 * sin(1.26 * j)),
          P(0.132 * cos(1.26 * j), -0.036, 0.132 * sin(1.26 * j)),
        ],
        0.031,
      );
  if (pine) {
    const count = far ? 3 : 5;
    for (let j = 0; j < count; j++) {
      const t = j / (count - 1),
        y = 0.43 + 0.454 * t,
        w = h * (0.31 - 0.167 * t),
        a = j * 2.4 + phase;
      const mid = axis(y);
      b.geo(
        hull('fir', j % 3, far),
        mid,
        [w, 0.209 * h, w * 0.94],
        paint[1 + Math.floor(t * 2)],
        [0.02, a, -lean * 0.63],
        0.48,
      );
      if (!far)
        for (let k = 0; k < 7; k++) {
          const theta = a + k * 0.9,
            d = 0.66 * w,
            s = w * (0.28 + 0.19 * rand());
          const tip = mid
            .clone()
            .add(V(d * cos(theta), h * (-0.119 + 0.044 * rand()), d * sin(theta)));
          b.geo(
            hull('leaf', k % 3, true),
            tip,
            [s * 1.3, 0.42 * s, s * 0.82],
            paint[1 + Math.floor(t * 2)],
            [0.05, -theta, -0.19, 'YXZ'],
            0.42,
          );
        }
    }
    return;
  }
  const n = far ? 4 : 9;
  for (let j = 0; j < n; j++) {
    const t = j / (n - 1),
      a = phase + 2.4 * j,
      w = h * (0.133 + 0.051 * rand()) * (far ? 1.26 : 1),
      d = h * (0.214 + 0.087 * rand()) * (1 - 0.79 * t * t);
    const p = axis(0.245 + 0.31 * t),
      q = axis(0.49 + 0.426 * t + 0.085 * rand()).add(V(d * cos(a), 0, d * sin(a)));
    const joint = p
      .clone()
      .lerp(q, 0.46)
      .add(V(0.038 * h * side, -h * 0.057, 0));
    path(
      [p, joint, q.clone().add(V(-0.22 * d * cos(a), -0.095 * h, -0.22 * d * sin(a))), q],
      0.029 - 0.01 * t,
    );
    const thick = id === 17 ? 0.49 : ink ? 0.62 : 0.73;
    const tint = 1 + Math.floor(2 * t + 0.43 * rand());
    b.geo(
      hull(ink ? 'graphic' : 'leaf', j % 3, far),
      q,
      [w * 1.2, w * thick, w],
      paint[tint],
      [0.12 * cos(a), a, -0.15 * side],
      0.45,
    );
    if (far) continue;
    for (let k = 0; k < 10; k++) {
      const turn = k * 2.4 + a,
        u = 0.79 + 0.28 * rand(),
        y = rand() * 0.65 - 0.18;
      const ctr = q.clone().add(V(w * u * cos(turn), w * y * thick, w * 0.89 * u * sin(turn)));
      const r = w * (0.265 + 0.231 * rand());
      b.geo(
        hull('leaf', k % 3, true),
        ctr,
        [r, r * thick, r * 0.82],
        paint[Math.min(4, tint + (y > 0.21 ? 1 : 0))],
        [0.18, turn, 0.25 * sin(turn)],
        0.29,
      );
      if (ink) continue;
      for (let i = 0; i < 6; i++) {
        const theta = turn + 2.4 * i,
          l = r * (0.34 + 0.34 * rand()),
          v = V(cos(theta), 0.13 + 0.6 * rand(), sin(theta)),
          s = V(-sin(theta), 0, cos(theta));
        const foot = ctr.clone().addScaledVector(v, 0.58 * r),
          tip = foot.clone().addScaledVector(v, l);
        const mid = foot
          .clone()
          .lerp(tip, 0.46)
          .add(V(0, 0.17 * l, 0));
        const dye = paint[Math.min(4, tint + (i % 3 ? 1 : 0))];
        for (const sign of [-1, 1])
          b.tri(foot, mid.clone().addScaledVector(s, 0.33 * l * sign), tip, dye);
      }
    }
  }
}
// Broad folded clay leaves and animated inked silhouettes share no orb lobes.
export function toyTree(b, x, z, y, h, warm, rubber) {
  const dir = x > 0 ? 1 : -1,
    a = x * 0.72 + z * 0.66,
    far = h < 2,
    wood = rubber ? 0x8f4b2e : 0x945139;
  const palette = rubber
    ? warm
      ? [0xca5c29, 0xee8b2c, 0xffcb55]
      : [0x3b7350, 0x84a53d, 0xbfd553]
    : warm
      ? [0xc65768, 0xeb857b, 0xffb586]
      : [0x347666, 0x73a25a, 0xb8cc6c];
  const P = (u, v, w = 0) => V(x + h * (u + dir * 0.081 * v), y + h * v, z + h * w);
  b.path(
    [
      P(0, -0.085),
      P(-0.039 * dir, 0.22),
      P(0.045 * dir, 0.46),
      P(-0.033 * dir, 0.735),
      P(0.014, 0.952),
    ],
    (t) => h * (0.064 - 0.053 * t),
    wood,
    9,
    14,
  );
  const fir = !rubber && !warm;
  for (let j = 0; j < (fir ? 3 : 5); j++) {
    const t = j / (fir ? 2 : 4),
      theta = a + j * 2.4,
      d = fir ? 0 : 0.226 * (1 - t * t),
      v = 0.537 + 0.354 * t;
    const c = P(d * cos(theta), v, d * sin(theta));
    if (!fir)
      b.path(
        [P(0.01, 0.24 + t * 0.24), P(0.79 * d * cos(theta), v - 0.154, 0.81 * d * sin(theta)), c],
        (t) => (0.035 - 0.025 * t) * h,
        wood,
        7,
        8,
      );
    const w = h * (fir ? 0.316 - 0.155 * t : 0.179 + 0.026 * sin(theta));
    b.geo(
      hull(fir ? 'fir' : 'toy', j % 3, far),
      c,
      [w, w * (fir ? 0.94 + 0.33 * t : 0.71), w * 0.92],
      palette[Math.floor(2 * t + 0.41)],
      [0.07, theta, -dir * 0.106],
      0.4,
    );
    if (far) continue;
    for (let l = 0; l < 5; l++) {
      const f = theta + (tau * l) / 5,
        spot = c.clone().add(V(0.79 * w * cos(f), -0.19 * w, 0.73 * w * sin(f)));
      if (!fir)
        b.geo(
          hull('toy', l % 3, true),
          spot,
          [w * 0.42, w * 0.36, w * 0.37],
          palette[Math.min(2, Math.floor(2 * t) + (l % 2))],
          [0, f, 0.18],
          0.28,
        );
      if (!rubber && l % 2 === 1) {
        const stud = fir
          ? c.clone().add(V(0.64 * w * cos(f), -0.51 * w, 0.61 * w * sin(f)))
          : spot.clone().add(V(0, w * 0.061, 0.16 * w));
        b.rod(c, stud, 0.029 * w, wood, 0.013 * w, 5);
        b.orb(stud, [0.085 * w, 0.112 * w, 0.085 * w], warm ? 0xffefc0 : 0xfdbb42, [], 2);
      }
    }
  }
}
