import { toyTree } from './canopy162.js';
import * as T from '../lib/three.module.js';
import { sin, cos } from '../kit.js';
// Pressed loaves: slightly pinched tips, broad thumb planes, continuous skin.
export const crowns = [0, 1].map((variant) => {
  const g = new T.SphereGeometry(1, 28, 18),
    p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i);
    const f =
      1 - 0.14 * y + 0.047 * sin(3 * x + variant) * cos(3 * z - y) + 0.032 * sin(4 * z + 2 * y);
    p.setXYZ(i, x * f + 0.08 * y * y, y * (1 - 0.047 * y * y) + 0.044 * sin(3 * x + z), z * f);
  }
  g.computeVertexNormals();
  return g;
});
export function clayTree(b, x, z, y, k, blush) {
  toyTree(b, x, z, y, k, blush, false);
}
export function rubberTree(b, x, z, k, f) {
  toyTree(b, x, z, 0.46, k, f, true);
}
