import { dockCargo, mooring } from './dockCraft.js';
import { deck, center, rails, locals, edge, extension } from './layout.js';
import * as T from './lib/three.module.js';
import {
  solid as b,
  light as l,
  plants as f,
  V,
  Y,
  tau,
  rand as R,
  pick,
  sin,
  cos,
  H,
  brass,
  gold,
  wood,
  ebony,
  moss,
  stone,
  lamp,
  Batch,
} from './kit.js';
import { ridge, polar, stairHeight } from './profile.js';
import { stones } from './banks.js';
const pale = [0xdbc49c, 0xe4cdaa, 0xd5ba99, 0xcdb499, 0xe3ceaf];
export function land(dock) {
  let prior = [];
  for (let j = 0; j <= 21; j++) {
    const row = [];
    for (let i = 0; i <= 96; i++) {
      const a = (tau * i) / 96,
        [x, z] = polar(a, ((j + 0.01) * ridge(a)) / 20.28);
      row.push(V(x, H(x, z), z));
      if (i && j)
        b.quad(
          prior[i - 1],
          row[i - 1],
          row[i],
          prior[i],
          j >= 20 ? 0xe9c592 : j === 19 ? [0xbcc456, 0xe2a948] : [0x86a844, 0xba843a],
          R(0.82, 1.08),
        );
    }
    prior = row;
  }
  for (let i = 0; i < 196; i++) {
    const a = R(0, tau),
      [x, z] = polar(a, ridge(a) * R(0.887, 1.034));
    if (z > 2.22 && x > -2.18 && x < 3.09) continue;
    const size = R(0.123, 0.592),
      h = size * R(0.64, 1.49),
      p = V(x, H(x, z) - 0.071, z);
    b.orb(p, [size, h, size * 0.83], pick([0x80787a, 0x665f6a, 0xab9785]), [0.12, a, 0.08], 1);
    if (i % 4 !== 0) {
      b.orb(
        p.clone().addScaledVector(Y, h * 0.68),
        [size * 0.88, h * 0.44, size * 0.78],
        moss,
        [0.16, a, 0],
        1,
      );
      if (size > 0.31) stones.push([p, size, h]);
    }
  }
  for (let i = 0; i < 340; i++) {
    const a = R(0, tau),
      [x, z] = polar(a, ridge(a) * R(0.832, 1.047)),
      y = H(x, z),
      r = R(0.014, 0.106);
    if (y > -0.07) b.orb(V(x, y, z), [r, r * 0.55, r * 0.81], pick(pale), [0, a, 0], 2);
  }
  // Six shallow treads between the level market and the raised bell door.
  for (let j = 0; j < 8; j++) {
    const z = -0.14 + 0.301 * j,
      y = stairHeight(z);
    if (j < 6) {
      const cx = -0.94 - 0.076 * sin(j * 0.63),
        width = 1.18 + 0.05 * j;
      b.box(V(cx, y - 0.246, z), [width, 0.425, 0.304], 0x957d71);
      for (let side of [-1, 1]) {
        const x = cx + side * (width / 2 + 0.087);
        b.box(V(x, y - 0.16, z), [0.189, 0.57, 0.303], 0x968173);
        b.box(V(x, y + 0.129, z), [0.219, 0.084, 0.292], 0xe6c496);
        if (j === 4) lamp(V(x, y + 0.171, z), 0.62);
        for (let k = 0; k < 4; k++) {
          const u = x + side * (0.17 + 0.112 * k),
            v = z + 0.074 * sin(k * 14 + j),
            h = y - 0.075 - 0.067 * k;
          b.orb(V(u, h, v), [0.183, 0.212, 0.163], k % 2 ? 0x547d36 : 0x88a239, [0, k, 0], 1);
          b.orb(
            V(u, h + 0.188, v),
            [0.054, 0.059, 0.056],
            (j + k) % 2 ? 0xffae59 : 0xffe4b1,
            [],
            2,
          );
        }
      }
    }
    for (let i = -8; i <= 8; i++) {
      const x = i * 0.394 + (j % 2) * 0.195;
      if (j < 6) {
        // Keep the seeded palette sequence independent of the old staggered lanes.
        if (Math.abs(x + 1) < 0.733) {
          R();
          R();
        }
        if (i >= -4 && i <= -1) {
          const w = (1.18 + 0.05 * j) / 4;
          b.box(
            V(-0.94 - 0.076 * sin(j * 0.63) + (i + 2.5) * w, y - 0.05, z + 0.009),
            [w - 0.005, 0.1, 0.313],
            pale[(j * 3 + i + 5) % 5],
          );
        }
        continue;
      }
      if (
        !(
          (z < 2.41 && Math.abs(x + 1) < 0.733) ||
          (z >= 1.59 && z < 2.42 && x >= -3.47 && x <= 3.5) ||
          (z >= 2.4 && z < 3.56 && x >= -1.48 && x < 2.42) ||
          (z >= 3.56 && Math.abs(x - 1.98) < 0.65)
        )
      )
        continue;
      const color = pick(pale),
        tilt = R(-0.009, 0.009);
      b.box(V(x, y - 0.155, z), [0.386, 0.31, 0.297], color, [0, 0, tilt]);
      if (j > 6 && i % 3 === 1)
        for (let k = 0; k < 3; k++)
          f.orb(
            V(x + R(-0.17, 0.17), y + 0.008, z + R(-0.14, 0.14)),
            [0.045, 0.007, 0.022],
            [0xffaec3, 0xeab124],
            [0, R(0, 5), 0],
            2,
          );
    }
  }
  {
    const b = dock;
    for (let j = 0; j < 17; j++) {
      const z = 4.98 + extension + 0.166 * j;
      b.box(V(2.083, 0.389, z), [1.164, 0.128, 0.158], pick([wood, 0xb9804b, 0x97563b]), [], true);
      for (let k = 0; k < 4; k++) {
        const u = 1.61 + 0.09 * (1 + sin(j * 23 + k)),
          v = z + 0.026 * (k - 1.5);
        const end = u + 0.33 + 0.29 * (1 + sin(k * 17 + j * 9));
        const line = (t) => V(u + (end - u) * t, 0.454, v + 0.005 * sin(10 * t + j + k));
        for (let m = 0; m < 7; m++) {
          const p = line(m / 7),
            q = line((m + 1) / 7),
            w = V(0, 0, 0.0027 * sin((m + 1) * 0.39));
          b.quad(p, q, q.clone().add(w), p.clone().add(w), k % 3 ? 0x945437 : 0xb77344);
        }
      }
      for (let s of [-1, 1])
        b.orb(V(2.083 + 0.442 * s, 0.456, z), [0.016, 0.015, 0.013], ebony, [], 2);
    }
    for (let s of [-1, 1])
      for (let z of [5.13 + extension, 6.32 + extension, 7.52 + extension]) {
        const x = 2.083 + 0.531 * s;
        mooring(x, z, b);
      }
    dockCargo(b);
  }
  lamp(V(1.746, 0.459, 7.409 + extension), 0.84);
  for (let j = 0; j < 18; j++) {
    const [x, z] = polar((j * tau) / 18, R(5.94, 7.14));
    if (z > 2.3 && x > -5.1) continue;
    b.rod(V(x, 0.013, z), V(x, 0.08, z), 0.22, wood, 0.21, 8);
    lamp(V(x, 0.084, z), 0.7);
  }
}
