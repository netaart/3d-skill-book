import * as T from '../lib/three.module.js';
import { solid, plants, light } from '../kit.js';
// Remember the vertex spans before Batch.finish sorts detail indices. No
// rebuilding the village, resetting its RNG, or reloading any GLBs on swaps.
const spans = new Map();
export function remember(name, build) {
  const ranges = [solid, plants, light].map((batch) => [batch.p.length / 3]);
  const result = build();
  [solid, plants, light].forEach((batch, i) => ranges[i].push(batch.p.length / 3));
  spans.set(name, ranges);
  return result;
}
export function sharedPart(name, sources, scene) {
  const root = new T.Group();
  root.name = 'shared-' + name;
  root.visible = false;
  scene.add(root);
  spans.get(name).forEach(([lo, hi], i) => {
    if (hi <= lo) return;
    const src = sources[i],
      base = src.geometry,
      g = new T.BufferGeometry();
    // New index list, same vertex buffers. Filtering the reordered buffer also
    // keeps tiny fasteners, the clock ticks, flowers and balusters in the view.
    for (const [key, attr] of Object.entries(base.attributes)) g.setAttribute(key, attr);
    const ids = base.index.array.filter((index) => index >= lo && index < hi);
    g.setIndex(new T.BufferAttribute(ids, 1));
    let mat = src.material;
    if (name === 'tower') {
      // The two upper courses lean as one continuous spire; the clock stays put.
      // Only its local position and colour data differ. Keep original topology.
      for (const [key, attr] of Object.entries(base.attributes)) {
        const array = attr.array.subarray(lo * attr.itemSize, hi * attr.itemSize);
        g.setAttribute(
          key,
          new T.BufferAttribute(
            key === 'position' || key === 'color' ? array.slice() : array,
            attr.itemSize,
          ),
        );
      }
      for (let j = 0; j < ids.length; j++) ids[j] -= lo;
      const { position: p, color: c } = g.attributes;
      for (let j = 0; j < p.count; j++) {
        const y = p.getY(j),
          t = Math.max(0, (y - 7.82) / 4.28);
        if (t > 0) {
          p.setXYZ(j, p.getX(j) + 1.21 * t * t - 0.24 * t, 7.82 + (y - 7.82) * 0.815, p.getZ(j));
          if (c.getZ(j) > c.getX(j) * 1.15) {
            const v = 0.84 + c.getY(j);
            c.setXYZ(j, 0.647 * v, 0.119 * v, 0.043 * v);
          }
        }
      }
      if (i !== 2) mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
    }
    const m = new T.Mesh(g, mat);
    m.castShadow = src.castShadow;
    m.receiveShadow = src.receiveShadow;
    m.layers.set(1);
    root.add(m);
  });
  return root;
}
