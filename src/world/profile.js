import { deck, center, rails, locals, edge, extension } from './layout.js';
export const polar = (a, r) => [r * Math.cos(a), r * Math.sin(a) * 0.823];
export const ridge = (a) =>
  5.3 + 0.23 * Math.sin(3 * a + 0.24) + 0.153 * Math.cos(6 * a) + 0.106 * Math.sin(11 * a);
export const width = (a) => 0;
export const towerRise = 0.56,
  dialY = 4.682 + towerRise;
const ramp = (v) => Math.min(1, Math.max(0, v));
export function ground(x, z) {
  const r = Math.hypot(x, z / 0.823) / ridge(Math.atan2(z / 0.823, x)),
    w = Math.min(1, Math.max(0, (1.014 - r) / 0.247));
  const top =
    (0.765 + 0.054 * Math.cos(4 * x) * Math.sin(3 * z) + 0.21 * Math.max(0, -z / 4)) * w -
    0.032 -
    1.46 * Math.max(0, r - 1);
  return x > -1.97 && x < 2.72 && z > 2.11
    ? Math.min(top, street(z) - 0.063)
    : Math.min(top, 0.767 + 0.09 * Math.max(0, -z)) + hillside(x, z) * w * w;
}
function hillside(x, z) {
  // A shallow western saddle and a higher ridge behind the clock.
  const hill = (cx, cz, sx, sz) => Math.exp(-(((x - cx) / sx) ** 2 + ((z - cz) / sz) ** 2));
  const slope = ramp((1.7 - z) / 1.67);
  const back = 0.32 + 0.47 * hill(-1, -1.5, 2.3, 2.3) + 0.32 * hill(3, -1.2, 1.4, 2);
  const banks = 0.31 * hill(-3.85, 0.22, 1.25, 1.7) + 0.29 * hill(3.78, 0.63, 1.36, 1.85);
  const lawn = slope * back + banks * ramp((2.12 - z) / 0.78);
  return Math.abs(x + 0.94) < 0.92 && z > -0.36 ? Math.min(lawn, 0.64 * slope) : lawn;
}
export function stairHeight(z) {
  const row = Math.max(0, Math.min(6, Math.floor((z + 0.2905) / 0.301)));
  return 0.81 + (6 - row) * 0.12;
}
export function street(z) {
  return Math.max(0.455, 0.81 - Math.max(0, z - 4.48 - extension) * 0.69);
}
export const route = (x, z) => Math.abs(z - 2.14);
