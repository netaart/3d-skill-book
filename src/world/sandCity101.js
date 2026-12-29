import { height139, caravan139 } from './caravan139.js';
import * as T from './lib/three.module.js';
import { Batch, V, cos, sin, tau } from './kit.js';
import { rng } from './palette77/base/field.js';
import { stairHeight } from './profile.js';
// Desert town. The central stair, clock and walkable heights follow the harbour plan.
export function sandCity() {
  const root = new T.Group(),
    b = new Batch(),
    random = rng(101),
    cream = 0xffdf9c,
    clay = 0xcd6c38,
    shade = 0x663735,
    blue = 0x188287,
    brass = 0xf6ad35;
  const rod = (x, z, y, h, r, c, r2 = r, n = 24) => b.rod(V(x, y, z), V(x, h, z), r, c, r2, n);
  const box = (x, y, z, w, h, d, c) => b.box(V(x, y, z), [w, h, d], c);
  function arch(x, y, z, w, h, c, angle = 0) {
    const p = (u, k) => V(x + cos(angle) * u, y + k, z - sin(angle) * u);
    for (let j = -6; j < 6; j++) {
      const rim = (i) => h * (0.68 + 0.32 * Math.pow(1 - Math.abs(i) / 6, 0.57));
      const a = (j * w) / 12,
        e = ((j + 1) * w) / 12;
      b.quad(p(a, 0), p(e, 0), p(e, rim(j + 1)), p(a, rim(j)), c);
    }
  }
  function cupola(x, z, y, r) {
    const profile = [
      [0, 0.85],
      [0.1, 0.85],
      [0.12, 0.92],
      [0.21, 0.92],
      [0.37, 1],
      [0.54, 1.02],
      [0.72, 0.96],
      [0.9, 0.82],
      [1.1, 0.53],
      [1.29, 0.22],
      [1.46, 0.046],
    ];
    for (let j = 1; j < profile.length; j++) {
      const [v, a] = profile[j - 1],
        [u, d] = profile[j];
      rod(x, z, y + r * v, y + r * u, a * r, j < 3 || j === 9 ? brass : blue, d * r, 32);
    }
    for (let i = 0; i < 16; i++) {
      const a = (i * tau) / 16,
        points = profile
          .slice(3)
          .map(([v, w]) =>
            V(x + (w + 0.012) * r * sin(a), y + v * r, z + (w + 0.012) * r * cos(a)),
          );
      b.path(points, 0.015 * r, brass, 5, 12);
    }
    rod(x, z, y + 1.41 * r, y + 1.86 * r, r * 0.045, brass, 0.011);
    b.orb(V(x, y + 1.57 * r, z), [0.088 * r, 0.105 * r, 0.088 * r], brass);
  }
  function minaret(x, z, h) {
    rod(x, z, 0.18, h, 0.46, cream, 0.34, 12);
    for (let v of [h * 0.54, h * 0.84, h]) {
      rod(x, z, v - 0.21, v, 0.35, clay, 0.565, 12);
      rod(x, z, v, v + 0.08, 0.573, brass, 0.573, 12);
      for (let j = 0; j < 12; j++)
        rod(
          x + 0.495 * sin((j * tau) / 12),
          z + 0.495 * cos((j * tau) / 12),
          v,
          v + 0.23,
          0.036,
          cream,
        );
      b.ring(V(x, v + 0.223, z), 0.506, 0.036, cream, [Math.PI / 2, 0, 0], 12);
    }
    rod(x, z, h + 0.04, h + 0.78, 0.32, cream);
    rod(x, z, h + 0.78, h + 2.22, 0.446, blue, 0.015, 16);
    rod(x, z, h + 2.2, h + 2.48, 0.048, brass, 0.006);
  }
  function hall(x, z, w, d, h, main) {
    box(x, h * 0.5, z, w, h, d, cream);
    box(x, h, z, w + 0.24, 0.14, d + 0.24, clay);
    box(x, h - 0.22, z, w + 0.17, 0.072, d + 0.17, blue);
    for (let face = 0; face < 4; face++) {
      const a = (face * tau) / 4,
        side = face % 2 ? d : w,
        offset = (face % 2 ? w : d) * 0.5;
      const pt = (u, r) => [x + sin(a) * r + cos(a) * u, z + cos(a) * r - sin(a) * u];
      for (let i = -3; i <= 3; i++) {
        const [xx, zz] = pt((i * side) / 7, offset);
        box(xx, h + 0.14, zz, 0.17, 0.29, 0.17, cream);
      }
      for (const row of main ? [1.22, 3.03, 5.92] : [0.77, h - 1.29])
        for (let j = -1; j <= 1; j++) {
          const [xx, zz] = pt(j * side * 0.294, offset + 0.012);
          arch(xx, row, zz, side * 0.22, main && row === 1.22 ? 1.55 : 0.91, clay, a);
          arch(
            xx + 0.018 * sin(a),
            row,
            zz + 0.018 * cos(a),
            side * 0.155,
            main && row === 1.22 ? 1.42 : 0.8,
            shade,
            a,
          );
        }
      for (let k = -5; k <= 5; k++) {
        const [u, v] = pt((k * side) / 12, offset + 0.065);
        b.box(V(u, h - 0.39, v), [0.09, 0.09, 0.033], k % 2 ? blue : clay, [0, a, 0.785, 'YXZ']);
      }
      for (const k of [-1, 1]) {
        const [u, v] = pt(k * (side * 0.5 - 0.062), offset);
        rod(u, v, 0.73, h - 0.14, 0.074, 0xeeb871, 0.072, 8);
      }
      if (main) {
        const [xx, zz] = pt(0, offset);
        for (const [r, c, l] of [
          [0.757, blue, 0.065],
          [0.688, brass, 0.08],
          [0.622, 0xffedbe, 0.099],
        ])
          b.rod(V(xx, 5.242, zz), V(xx + l * sin(a), 5.242, zz + l * cos(a)), r, c, r, 48);
      }
    }
    cupola(x, z, h + 0.05, w * 0.42);
  }
  hall(-0.94, -1.53, 2.42, 2.42, 7.38, true);
  hall(1.84, -1.87, 2.49, 2.66, 4.14, false);
  hall(-3.31, 0.17, 1.89, 2.06, 2.99, false);
  hall(2.33, 0.74, 2.21, 1.98, 2.95, false);
  minaret(-4.07, -2.22, 4.94);
  minaret(3.87, -2.09, 5.48);
  box(-0.94, 0.66, -1.53, 3.11, 1.36, 3.02, clay);
  for (let i = 0; i < 7; i++) {
    let z = -0.14 + i * 0.301;
    box(-0.94, stairHeight(z) - 0.13, z, 1.56, 0.255, 0.332, cream);
  }
  for (const side of [-1, 1]) {
    box(side * 3.9, 2.54, 4.31, 0.92, 0.21, 4.32, clay);
    for (let j = 0; j < 5; j++) {
      rod(side * 3.9, 2.32 + j, 0.47, 2.51, 0.145, cream);
      rod(side * 3.9, 2.32 + j, 2.23, 2.48, 0.143, brass, 0.25);
    }
  }
  // Scalloped arcade intrados, cloth stall awnings and shaded colonnades.
  for (const s of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const z = 2.82 + j;
      for (let k = 0; k < 16; k++) {
        const P = (i, d) => {
          const a = (i * Math.PI) / 16;
          return V(s * 3.9, 1.85 + (0.51 + d) * sin(a), z + (0.5 + d) * cos(a));
        };
        b.quad(P(k, 0), P(k + 1, 0), P(k + 1, 0.124), P(k, 0.124), k % 2 ? cream : clay);
        b.rod(P(k, 0.032), P(k + 1, 0.032), 0.075, cream, 0.075, 7);
      }
      if (j !== 1)
        for (let i = 0; i < 5; i++) {
          const x = s * (3.38 + 0.22 * i);
          b.box(V(x, 2.69, z), [0.218, 0.054, 1.013], i % 2 ? cream : s > 0 ? 0xac4534 : blue);
        }
    }
    for (let i = 0; i < 6; i++) {
      const x = s * (2.62 + 0.36 * random()),
        z = 2.9 + random() * 3.1;
      rod(x, z, 0.75, 1.08, 0.14, clay, 0.203, 12);
      rod(x, z, 1.08, 1.19, 0.203, clay, 0.097, 12);
      rod(x, z, 1.19, 1.24, 0.124, brass);
    }
  }
  for (let k = 0; k < 8; k++) {
    const a = (k * tau) / 8;
    box(1.14 * cos(a), 0.79, 4.47 + 1.14 * sin(a), 0.44, 0.027, 0.44, blue);
  }
  rod(0, 4.47, 0.75, 0.989, 1.09, clay, 1.09, 16);
  rod(0, 4.47, 0.986, 1.015, 0.967, blue, 0.967, 16);
  rod(0, 4.47, 1, 1.38, 0.21, cream, 0.12);
  rod(0, 4.47, 1.36, 1.51, 0.22, brass, 0.54);
  rod(0, 4.47, 1.51, 1.534, 0.498, blue);
  // Palm fans and date clusters at the oasis edge.
  for (const [x, z, h] of [
    [-5.1, 2.92, 3.2],
    [5, 2.13, 4.1],
    [-3.3, 6.59, 2.27],
    [4.12, 6.65, 2.48],
    [-5.42, -0.52, 3.92],
    [2, -4.68, 4.73],
    [-8, 6, 2.2],
    [8.4, -4, 2.86],
  ]) {
    rod(x, z, 0.05, h, 0.155, 0x954d2e, 0.084, 8);
    for (let j = 0; j < 13; j++) {
      const a = j * 2.4,
        len = 0.72 + random() * 0.82;
      const f = (u, d) =>
        V(
          x + len * u * cos(a) + d * sin(a),
          h + u * (1.03 + 0.5 * sin(j)) - u * u * 1.46 - 0.37 * Math.abs(d),
          z + u * len * sin(a) - d * cos(a),
        );
      for (let k = 0; k < 6; k++)
        for (let s of [-1, 1]) {
          const u = k / 6,
            v = u + 1 / 6;
          b.quad(
            f(u, 0),
            f(u, s * 0.17 * sin(u * 3.14)),
            f(v, s * 0.17 * sin(v * 3.14)),
            f(v, 0),
            j % 2 ? 0x477759 : 0x859641,
          );
        }
    }
  }
  const town = b.finish(root);
  town.layers.set(1);
  root.userData.coast = town.geometry;
  const sheet = new T.PlaneGeometry(184, 184, 240, 240);
  sheet.rotateX(-Math.PI / 2);
  const P = sheet.attributes.position;
  for (let i = 0; i < P.count; i++) P.setY(i, height139(P.getX(i), P.getZ(i)));
  sheet.computeVertexNormals();
  const mat = new T.MeshLambertMaterial({ color: 0xffbc71, side: T.DoubleSide });
  mat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      '#include <opaque_fragment>\n gl_FragColor.a=209./255.;',
    );
  };
  mat.customProgramCacheKey = () => 'dune139';
  const dunes = new T.Mesh(sheet, mat);
  root.add(dunes);
  dunes.layers.set(1);
  dunes.receiveShadow = true;
  caravan139(root);
  return root;
}
