import * as T from './lib/three.module.js';
import {
  V,
  Y,
  solid as b,
  plants as f,
  light as l,
  Batch,
  H,
  rand as R,
  pick,
  cos,
  sin,
  tau,
  gold,
  wood,
  brass,
  ebony,
  lights,
  moss,
} from './kit.js';
export const stones = [];
export function banks() {
  // Low saxifrage rosettes, moss pads and speckled lichens.
  for (let [p, r, h] of stones) {
    for (let i = 0; i < 12; i++) {
      let t = i * 2.4,
        q = p.clone().add(V(cos(t) * r * 0.6, h * (0.886 + 0.09 * sin(3 * t)), sin(t) * r * 0.54)),
        s = r * R(0.089, 0.214);
      f.orb(
        q,
        [s, s * 0.59, s],
        pick([
          [0x889d46, 0xbf7d27],
          [0x728736, 0x956127],
          [0x96a34a, 0xbd8130],
        ]),
        [0, t, 0],
        2,
      );
      if (i % 3 === 0) {
        for (let j = 0; j < 6; j++) {
          let a = (j * tau) / 6 + t,
            u = V(cos(a), 0, sin(a)),
            w = V(-u.z, 0, u.x).multiplyScalar(0.041),
            m = q.clone().addScaledVector(u, 0.08);
          m.y += 0.087;
          f.quad(
            q,
            m.clone().add(w),
            q.clone().add(V(u.x * 0.152, 0.15, u.z * 0.152)),
            m.clone().sub(w),
            pick([
              [0x6c9940, 0xc26e2c],
              [0xacc94b, 0xffb035],
              [0x8ba543, 0x9e4e29],
            ]),
          );
        }
        if (r > 0.45)
          f.orb(
            q.clone().addScaledVector(Y, 0.136),
            [0.055, 0.061, 0.055],
            pick([0xffc735, 0xfff0c4, 0xfebda1]),
            [],
            2,
          );
      }
    }
  }
  for (const [x, z] of [
    [-4.99, 3.67],
    [-4.563, 1.85],
    [4.85, 1.632],
    [4.96, 4.09],
    [-4.96, -0.65],
    [1.77, -4.22],
    [-3.63, -3.06],
  ]) {
    for (let i = 0; i < 33; i++) {
      const q = V(x + R(-0.37, 0.36), -0.082, z + R(-0.38, 0.38)),
        a = R(0, tau),
        u = V(cos(a), 0, sin(a)),
        v = V(-u.z, 0, u.x).multiplyScalar(0.033),
        h = R(0.25, 0.82),
        t = q.clone().addScaledVector(u, R(0.13, 0.31));
      t.y = h;
      let m = t.clone().lerp(q, 0.47);
      m.y += h * 0.165;
      f.quad(
        q,
        m.clone().add(v),
        t,
        m.clone().sub(v),
        pick([moss, [0xb2c15c, 0xd59f35], [0x739646, 0xa86339]]),
      );
      if (i % 7 === 0) {
        t.lerp(q, 0.41);
        t.y = h + 0.12;
        f.rod(q, t, 0.012, 0x89a447, 0.009, 4);
        f.rod(t, t.clone().add(V(0.024, 0.154, 0)), 0.035, 0x974626, 0.024, 6);
      }
    }
  }
}
