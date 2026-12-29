import {
  V,
  Y,
  solid as b,
  light as l,
  plants as f,
  gold,
  brass,
  ebony,
  wood,
  lamp,
  lights,
  cos,
  sin,
  tau,
  rand as R,
  pick,
} from './kit.js';
const slab = [0xc8baa4, 0x968580],
  iron = 0x31394a,
  teal = [0x286065, 0x632835];
import { bakery } from './workshop.js';
export function dress(P, B, w, d, e, kind) {
  const D = d / 2;
  // Quoins and exposed gable rafters on both elevations.
  for (let s of [-1, 1]) {
    for (let j of [-1, 1]) {
      for (let i = 0; i < 6; i++)
        B(
          s * (w * 0.5 - 0.073),
          0.47 + i * 0.215,
          j * (D - 0.068),
          [i % 2 ? 0.253 : 0.294, 0.2, i % 2 ? 0.303 : 0.251],
          slab,
        );
      b.rod(
        P(j * (w * 0.5 - 0.14), e - 0.076, s * (D + 0.057)),
        P(j * (w * 0.5 - 0.04), e - 0.36, s * (D + 0.057)),
        0.039,
        wood,
        0.039,
        5,
      );
      b.rod(
        P(j * 0.32, e, s * (D + 0.027)),
        P(j * 0.32, e + (kind === 0 ? 0.73 : 0.52), s * (D + 0.027)),
        0.033,
        wood,
        0.033,
        4,
      );
    }
    B(0, 1.49, s * (D + 0.031), [w, 0.068, 0.118], slab);
    for (let i = -2; i <= 2; i++)
      B(i * w * 0.173, 1.41, s * (D + 0.059), [0.064, 0.129, 0.122], wood);
  }
  if (kind === 2) {
    bakery(P, B, D);
    // Bakery: a striped canvas, a shelf full of loaves, and a hanging pretzel sign.
    B(0, 1.62, D + 0.097, [1.64, 0.85, 0.164], wood);
    B(0, 1.65, D + 0.19, [1.55, 0.64, 0.034], iron);
    for (let i = -2; i <= 2; i++) {
      l.box(P(i * 0.298, 1.69, D + 0.212), [0.266, 0.51, 0.015], 0xffb151, [0, -0.118, 0]);
      B(i * 0.298, 1.7, D + 0.229, [0.027, 0.488, 0.025], brass);
    }
    B(0, 1.341, D + 0.39, [1.66, 0.176, 0.53], wood);
    B(0, 1.44, D + 0.41, [1.71, 0.075, 0.557], 0xd99857);
    for (let i = 0; i < 9; i++) B((i - 4) * 0.168, 1.23, D + 0.572, [0.148, 0.33, 0.069], teal);
    for (let i = -2; i <= 2; i++)
      for (let k = 0; k < 2; k++) {
        const x = 0.303 * i + 0.035 * k,
          y = 1.53 + k * 0.076,
          z = D + 0.58 - 0.176 * k;
        b.orb(
          P(x, y, z),
          [0.141, 0.093, 0.101],
          pick([0xdf8936, 0xf4ba61, 0xec9745]),
          [0, -0.118, 0],
        );
        for (let j = -1; j <= 1; j++)
          b.rod(
            P(x + 0.049 * j - 0.017, y + 0.084, z - 0.03),
            P(x + 0.049 * j + 0.017, y + 0.08, z + 0.035),
            0.009,
            0xffda8e,
            0.009,
            4,
          );
      }
    for (let s of [-1, 1]) lamp(P(0.742 * s, 1.48, D + 0.48), 0.51);
    b.rod(P(0.953, 2.7, 0.38), P(1.64, 2.7, 0.38), 0.03, iron);
    b.rod(P(1.03, 2.37, 0.38), P(1.43, 2.7, 0.38), 0.026, iron);
    for (let i of [-1, 1]) {
      b.rod(P(1.425 + i * 0.134, 2.689, 0.38), P(1.425 + i * 0.134, 2.442, 0.38), 0.012, gold);
      b.ring(P(1.425 + i * 0.091, 2.29, 0.38), 0.123, 0.032, 0xffaf43, [0, -0.118, 0], 16);
    }
    b.rod(P(1.214, 2.216, 0.38), P(1.642, 2.216, 0.38), 0.033, 0xed8f32);
  } else {
    const front = kind === 1 ? 1 : -1,
      base = kind === 1 ? 0.785 : 1.27;
    const panel = (x, y, z, s, c) => B(x, y, front * (D + z), s, c);
    panel(0, base + 0.46, 0.048, [0.678, 1.07, 0.104], ebony);
    for (let j = -2; j <= 2; j++) panel(j * 0.11, base + 0.44, 0.111, [0.102, 0.91, 0.028], teal);
    for (let y of [0.13, 0.82]) panel(0, base + y, 0.139, [0.56, 0.061, 0.045], brass);
    b.orb(P(0.182, base + 0.413, front * (D + 0.167)), [0.037, 0.037, 0.037], gold);
    for (let j = 0; j < 3; j++)
      panel(0, base - 0.1 - j * 0.115, 0.193 + j * 0.151, [0.82 + j * 0.097, 0.187, 0.271], slab);
    for (let s of [-1, 1]) {
      panel(s * 0.54, base + 0.056, 0.17, [0.22, 0.281, 0.232], 0x9f573e);
      for (let i = 0; i < 14; i++) {
        const p = P(
          s * 0.54 + R(-0.111, 0.111),
          base + R(0.21, 0.39),
          front * (D + R(0.101, 0.242)),
        );
        f.orb(p, [0.076, 0.122, 0.074], 0x82a033, [], 2);
        f.orb(
          p.clone().addScaledVector(Y, 0.103),
          [0.044, 0.049, 0.044],
          pick([0xff6085, 0xffdb75, 0xfff3c8]),
          [],
          2,
        );
      }
    }
    if (kind === 1) {
      const dial = (x, y, z) => P(x, y, D + z);
      b.rod(dial(0.758, 2.276, 0.05), dial(0.758, 2.276, 0.659), 0.024, iron);
      b.rod(dial(0.758, 2.276, 0.518), dial(0.758, 2.036, 0.518), 0.018, gold);
      b.rod(dial(0.758, 1.878, 0.49), dial(0.758, 1.878, 0.56), 0.166, brass, 0.166, 24);
      b.rod(dial(0.758, 1.878, 0.56), dial(0.758, 1.878, 0.568), 0.138, iron, 0.138, 24);
      for (let j of [-1, 1])
        b.rod(dial(0.758, 1.878, 0.578), dial(0.758 + j * 0.08, 1.938, 0.578), 0.012, gold);
      b.rod(P(-0.708, 2.003, D), P(-0.708, 2.003, D + 0.53), 0.034, wood);
      lamp(P(-0.708, 1.578, D + 0.441), 0.76);
    } else {
      for (let i = -1; i <= 1; i++) {
        B(0.394 * i, 2.235, D, [0.323, 0.721, 0.093], wood);
        B(0.394 * i, 2.235, D + 0.052, [0.229, 0.611, 0.035], iron);
        B(0.394 * i, 2.235, D + 0.071, [0.032, 0.62, 0.021], gold);
      }
      B(0, 1.803, D + 0.115, [1.351, 0.108, 0.334], wood);
    }
  }
}
