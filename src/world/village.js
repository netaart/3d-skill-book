import { remember } from './palette77/shared.js';
import { plans } from './plans.js';
import { towerRise } from './profile.js';
import { campanile } from './tower.js';
import { roofSpan } from './product98.js';
import { dress } from './shops.js';
import {
  V,
  Y,
  C,
  Batch,
  solid as b,
  light as glow,
  plants as f,
  lights,
  wood,
  ebony,
  brass,
  gold,
  lamp,
  sin,
  cos,
  tau,
  rand as R,
  pick,
  H,
} from './kit.js';
import * as T from './lib/three.module.js';
// Material slots share the layout; season changes the palette, not the footprint.
const chalk = [0xffe8c2, 0xe8c493],
  cream = [0xfff0cd, 0xfce1b0],
  limestone = [0xc8b793, 0xbb9776],
  basalt = [0x807575, 0x645561],
  beam = [0x694030, 0x552934],
  pine = [0x28716b, 0x61374d],
  metal = [0x265c65, 0x364368],
  copper = [0xc76137, 0x47628a],
  glass = [0x214660, 0x473145],
  golden = [0xffca66, 0xffaa3c];
function house(x, z, a, w, d, e, rise, kind) {
  const P = (u, y, v) => V(x + u * cos(a) + v * sin(a), y, z - u * sin(a) + v * cos(a)),
    B = (u, y, v, size, c) => b.box(P(u, y, v), size, c, [0, a, 0]);
  const red = kind === 1 ? [0x586b87, 0x843e3d] : copper;
  B(0, 0.777, 0, [w + 0.08, 1.552, d + 0.08], basalt);
  B(0, (1.51 + e) / 2, 0, [w, e - 1.51, d], kind === 2 ? cream : chalk);
  for (let s of [-1, 1]) {
    b.tri(P(-w / 2, e, (s * d) / 2), P(w / 2, e, (s * d) / 2), P(0, e + rise, (s * d) / 2), cream);
    B(0, e - 0.053, s * d * 0.5, [w + 0.12, 0.11, 0.12], beam);
    B(0, 1.69, s * d * 0.5, [w + 0.08, 0.126, 0.1], wood);
    for (let side of [-1, 1])
      B(side * (w * 0.5 - 0.021), (1.46 + e) / 2, s * d * 0.5, [0.128, e - 1.4, 0.139], beam);
    for (let h of [1.66, e - 0.06]) B((s * w) / 2, h, 0, [0.103, 0.12, d + 0.12], beam);
    const run = w * 0.5 + 0.194,
      dy = (rise * run) / (w * 0.5),
      peak = e + rise,
      roof = (u, t, lift = 0) => P(s * u * run, peak - u * dy + lift, t * (d * 0.5 + 0.191));
    const tileStart = b.p.length;
    b.quad(roof(0, -1), roof(1, -1), roof(1, 1), roof(0, 1), red);
    for (let j of [-1, 1]) {
      b.rod(roof(0, j), roof(1, j), 0.073, beam, 0.073, 6);
      b.rod(roof(0, j, 0.047), roof(1, j, 0.047), 0.041, red, 0.041, 7);
      b.rod(P(s * w * 0.405, e, (j * d) / 2), P(0, peak, (j * d) / 2), 0.057, wood);
    }
    for (let j = 1; j < 11; j++) {
      const v = j * 0.183 - 0.995;
      b.rod(roof(0, v, 0.026), roof(1, v, 0.026), 0.013, red, 0.019, 4);
    }
    const rows = Math.round(Math.hypot(run, dy) / 0.193),
      n = 12;
    for (let k = 1; k <= rows; k++) {
      const u = k / rows;
      b.rod(roof(u, -1, 0.02), roof(u, 1, 0.02), 0.024, red, 0.024, 5);
      for (let i = 0; i < n; i++) {
        let left = -1 + (i * 2) / n,
          right = left + 2 / n;
        b.quad(
          roof(u - 1 / rows, left, 0.009),
          roof(u, left, 0.036),
          roof(u, right, 0.036),
          roof(u - 1 / rows, right, 0.009),
          red,
          R(0.81, 1.13),
        );
      }
    }
    roofSpan(b, tileStart, x < 0 ? 1 : 2);
    b.rod(roof(1, -1), roof(1, 1), 0.075, beam);
    for (let v of [-0.27, 0.27]) {
      const U = (u, y, t) => P(s * (w * 0.5 + t), y, d * v + u),
        h = e - 0.71;
      b.box(U(0, h, 0), [0.115, 0.676, 0.49], beam, [0, a, 0]);
      glow.box(U(0, h, 0.062), [0.024, 0.54, 0.402], golden, [0, a, 0]);
      for (const y of [h, h - 0.34]) b.box(U(0, y, 0.085), [0.074, 0.047, 0.568], wood, [0, a, 0]);
      b.box(U(0, h, 0.085), [0.05, 0.58, 0.034], wood, [0, a, 0]);
    }
  }
  const ridgeStart = b.p.length;
  b.rod(P(0, e + rise, -d / 2 - 0.24), P(0, e + rise, d / 2 + 0.24), 0.079, red);
  roofSpan(b, ridgeStart, x < 0 ? 1 : 2);
  for (let s of [-1, 1]) {
    const D = (d / 2) * s;
    for (let u of [-w * 0.237, w * 0.237]) {
      const h = e - 0.69;
      B(u, h, D, [0.52, 0.702, 0.104], beam);
      glow.box(P(u, h, D + 0.058 * s), [0.402, 0.592, 0.024], golden, [0, a, 0]);
      B(u, h, D + 0.089 * s, [0.038, 0.63, 0.043], wood);
      B(u, h, D + 0.089 * s, [0.47, 0.045, 0.044], wood);
      B(u, h - 0.388, D + 0.124 * s, [0.63, 0.136, 0.223], wood);
      for (let j = 0; j < 9; j++) {
        const point = P(u + R(-0.25, 0.25), h - 0.282 + R(0, 0.072), D + 0.144 * s);
        f.orb(point, [0.083, 0.071, 0.093], pick([0x5a872f, 0x859c31]), [], 2);
        f.orb(
          point.clone().addScaledVector(Y, 0.058),
          [0.047, 0.045, 0.046],
          pick([0xff4562, 0xffde71, 0xfffbdd]),
          [],
          2,
        );
      }
    }
    b.rod(P(0, e + 0.28, D), P(0, e + 0.28, D + 0.072 * s), 0.221, beam, 0.221, 16);
    glow.rod(
      P(0, e + 0.28, D + 0.071 * s),
      P(0, e + 0.28, D + 0.081 * s),
      0.153,
      golden,
      0.153,
      16,
    );
    B(0, e + 0.28, D + 0.09 * s, [0.032, 0.32, 0.024], wood);
    B(0, e + 0.28, D + 0.09 * s, [0.324, 0.032, 0.024], wood);
  }
  dress(P, B, w, d, e, kind);
  const cx = w * 0.204,
    cz = -d * 0.17;
  B(cx, e + rise - 0.125, cz, [0.321, 1.33, 0.35], 0x9f644e);
  for (let h of [0.19, 0.45, 0.545]) B(cx, e + rise + h, cz, [0.391, 0.073, 0.42], limestone);
  for (let i of [-1, 1])
    b.rod(
      P(cx + 0.087 * i, e + rise + 0.56, cz),
      P(cx + 0.087 * i, e + rise + 0.771, cz),
      0.063,
      0x714135,
      0.084,
      9,
    );
  if (kind === 2) {
    for (let j = 0; j < 9; j++) {
      let u = (j - 4) * 0.225,
        c = j % 2 ? cream : pine;
      b.box(P(u, 2.36, d * 0.5 + 0.241), [0.224, 0.066, 0.587], c, [0.32, a, 0, 'YXZ']);
      B(u, 2.212, d * 0.5 + 0.509, [0.223, 0.107, 0.052], c);
    }
    for (let u of [-0.9, 0.9]) B(u, 1.55, d * 0.5 + 0.504, [0.065, 1.4, 0.065], wood);
  }
}
// Distinct building volumes, same human-scale window and door trim.
export function village(scene) {
  const towerParts = [b, glow, f].map((m) => [m, m.p.length]);
  const first = scene.children.length;
  const tick = remember('tower', () => campanile(scene));
  for (const [m, i] of towerParts) for (let j = i + 1; j < m.p.length; j += 3) m.p[j] += towerRise;
  for (const node of scene.children.slice(first)) node.position.y += towerRise;
  const add = (x, z, a, w, d, e, r, k, scale = 1, rise = 0) => {
    const start = lights.length,
      parts = [b, glow, f].map((m) => [m, m.p.length]);
    house(x, z, a, w, d, e, r, k);
    for (let [m, i] of parts)
      for (; i < m.p.length; i += 3) {
        m.p[i] = x + (m.p[i] - x) * scale;
        m.p[i + 1] = rise + 0.68 + (m.p[i + 1] - 0.68) * scale;
        m.p[i + 2] = z + (m.p[i + 2] - z) * scale;
      }
    for (let i = start; i < lights.length; i++) {
      const p = lights[i][0];
      p.x = x + (p.x - x) * scale;
      p.y = rise + 0.68 + (p.y - 0.68) * scale;
      p.z = z + (p.z - z) * scale;
      lights[i][1] *= scale;
    }
  };
  for (const plan of plans) add(...plan);
  return tick;
}
