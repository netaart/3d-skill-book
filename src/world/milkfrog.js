import * as T from './lib/three.module.js';
import { mergeGeometries } from './lib/utils/BufferGeometryUtils.js';
import { V, solid as b, tau, cos, sin } from './kit.js';
import { center } from './layout.js';

// Sculpture coordinates: feet at 0, crown at 630, face along +Z.
export function milkFrogGeometry({ portrait = true } = {}) {
  const parts = [],
    yellow = 0xffbd32,
    honey = 0xd58b26,
    umber = 0x71502a,
    sole = 0x604125;
  function add(g, paint) {
    const p = g.attributes.position,
      colors = [];
    for (let i = 0; i < p.count; i++) {
      const c =
        typeof paint === 'function' ? paint(p.getX(i), p.getY(i), p.getZ(i)) : new T.Color(paint);
      colors.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    if (!g.attributes.uv)
      g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(p.count * 2), 2));
    parts.push(g);
  }
  function oval(x, y, z, w, h, d, col, angle = 0, pitch = 0) {
    add(
      new T.SphereGeometry(1, 16, 12)
        .scale(w, h, d)
        .rotateX(pitch)
        .rotateY(angle)
        .translate(x, y, z),
      col,
    );
  }
  function loft(rows, steps, n, col) {
    const pos = [],
      idx = [];
    const curves = [1, 2, 3, 4].map(
      (k) =>
        new T.CatmullRomCurve3(
          rows.map((a) => V(a[0], a[k], 0)),
          false,
          'catmullrom',
          0.46,
        ),
    );
    for (let j = 0; j <= steps; j++) {
      const [width, depth, cx, cz] = curves.map((c) => c.getPoint(j / steps));
      for (let i = 0; i < n; i++) {
        const a = (tau * i) / n;
        pos.push(cx.y + width.y * sin(a), width.x, cz.y + depth.y * cos(a));
        const v = j * n + i,
          w = j * n + ((i + 1) % n);
        if (j < steps) idx.push(v, w, v + n, w, w + n, v + n);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    add(g, col);
  }
  const blend = (a, b, t) => new T.Color(a).lerp(new T.Color(b), T.MathUtils.clamp(t, 0, 1));
  const smooth = (v, l, h) => T.MathUtils.smoothstep(v, l, h);
  loft(
    [
      [168, 0, 0, 0, 0],
      [177, 64, 78, 0, -1],
      [198, 107, 115, 0, -4],
      [243, 135, 145, 0, 0],
      [303, 145, 163, 0, 3],
      [356, 139, 154, 0, 4],
      [410, 119, 123, 0, 3],
      [461, 100, 97, 0, -1],
      [500, 80, 78, 0, 1],
      [532, 69, 68, 0, 11],
      [558, 72, 75, 0, 24],
      [577, 68, 69, 0, 27],
      [607, 51, 52, 0, 27],
      [625, 27, 29, 0, 26],
      [630, 0, 0, 0, 26],
    ],
    58,
    64,
    (x, y, z) => {
      const patch = (x / 113) ** 2 + ((y - 353) / 108) ** 2;
      const base = blend(0xf5a22b, 0xffcf44, smooth(y, 190, 590));
      return base.lerp(new T.Color(0xffdf9c), z > 45 ? 1 - smooth(patch, 0.94, 1.06) : 0);
    },
  );
  function tube(points, radii, col, n = 22) {
    const curve = new T.CatmullRomCurve3(points.map((a) => V(...a)));
    const g = new T.TubeGeometry(curve, n, 1, 12, false),
      p = g.attributes.position,
      normal = g.attributes.normal;
    for (let i = 0; i <= n; i++) {
      const u = (i / n) * (radii.length - 1),
        j = Math.min(radii.length - 2, Math.floor(u)),
        r = T.MathUtils.lerp(radii[j], radii[j + 1], u - j);
      const at = curve.getPointAt(i / n);
      for (let k = i * 13; k < (i + 1) * 13; k++) {
        const v = V().fromBufferAttribute(normal, k).multiplyScalar(r).add(at);
        p.setXYZ(k, v.x, v.y, v.z);
      }
    }
    add(g, col);
  }
  for (const s of [-1, 1]) {
    loft(
      [
        [22, 15, 15, 61 * s, -10],
        [48, 14, 14, 61 * s, -10],
        [87, 28, 29, 59 * s, -6],
        [134, 44, 45, 56 * s, 0],
        [182, 49, 50, 55 * s, 1],
        [223, 45, 43, 57 * s, 1],
        [243, 0, 0, 57 * s, 1],
      ],
      23,
      22,
      (x, y) => blend(umber, yellow, smooth(y, 27, 132)),
    );
    const foot = (x, y, z) =>
      blend(sole, honey, 0.92 * smooth(y, 0, 37) * (1 - 0.66 * smooth(z, 30, 85)));
    oval(66 * s, 17, 24, 33, 17, 65, foot, s * 0.22);
    for (let j = -1; j <= 1; j++)
      oval(
        s * (77 + j * 19),
        12,
        68 - 5 * Math.abs(j),
        12,
        12,
        30 - 4 * Math.abs(j),
        foot,
        s * (0.22 + j * 0.09),
      );
    // Tapered elbows curl around the belly, with three fingers and a raised thumb.
    tube(
      [
        [85 * s, 455, 7],
        [111 * s, 414, 32],
        [119 * s, 370, 77],
        [97 * s, 348, 114],
        [57 * s, 335, 151],
        [40 * s, 332, 163],
      ],
      [7, 30, 37, 37, 30, 22],
      (x, y, z) => blend(umber, yellow, smooth(Math.abs(x), 45, 86)),
      30,
    );
    oval(42 * s, 332, 159, 23, 26, 15, umber, s * 0.27);
    for (let j = -1; j <= 1; j++) {
      const y = 330 + j * 14;
      tube(
        [
          [50 * s, y + 4, 160],
          [35 * s, y, 168],
          [(18 + Math.abs(j) * 4) * s, y - 2, 170],
        ],
        [9, 8, 6],
        umber,
        9,
      );
      oval((18 + Math.abs(j) * 4) * s, y - 2, 170, 6.3, 6.4, 6.4, umber);
    }
    tube(
      [
        [52 * s, 344, 150],
        [47 * s, 354, 153],
        [34 * s, 361, 159],
      ],
      [10, 9, 6.8],
      umber,
      9,
    );
    oval(34 * s, 361, 159, 7, 7, 7, umber);
    // Shallow inlays aligned to the sloping cheek, not stacked eyeballs.
    if (!portrait) continue;
    const a = s * 0.65;
    oval(s * 36.4, 589, 74.8, 19.2, 18.5, 7, 0xffdb65, a, -0.43);
    oval(s * 37.1, 589.5, 75.7, 17.3, 16.8, 6.9, 0x98be57, a, -0.43);
    oval(s * 39, 589.7, 78.6, 10.7, 10.8, 5, 0x101923, a, -0.43);
    oval(s * 41 - 2.2, 595.3, 81.2 + s * 1.6, 1.9, 1.9, 1.2, 0xfffce7, a, -0.43);
  }
  if (portrait)
    tube(
      [
        [-26, 558, 93],
        [-14, 558, 98],
        [0, 558, 100],
        [14, 558, 98],
        [26, 558, 93],
      ],
      [0.65, 1.9, 2.1, 1.9, 0.65],
      0x492b20,
      16,
    );
  return mergeGeometries(parts);
}
export function milkFrog(scene) {
  const statue = new T.Mesh(
    milkFrogGeometry(),
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.035 }),
  );
  statue.scale.setScalar(0.00286);
  statue.rotation.y = -0.32;
  statue.position.set(0, 1.19, center - 0.043);
  statue.castShadow = statue.receiveShadow = true;
  statue.layers.set(1);
  scene.add(statue);
  const pt = (y) => V(0, y, center),
    teal = 0x225564,
    gilt = 0xe8aa48;
  for (const [y, h, r, t, c] of [
    [0.81, 0.89, 0.85, 0.84, teal],
    [0.89, 0.935, 0.81, 0.77, gilt],
    [0.935, 1.106, 0.735, 0.69, teal],
    [1.106, 1.15, 0.72, 0.75, gilt],
    [1.15, 1.19, 0.75, 0.73, 0xf2d6a1],
  ])
    b.rod(pt(y), pt(h), r, c, t, 48);
  b.ring(pt(0.82), 1.07, 0.026, 0x976e39, [Math.PI / 2, 0, 0], 48);
  for (let j = 0; j < 16; j++) {
    const a = (j * tau) / 16;
    b.box(V(0.712 * sin(a), 1.023, center + 0.712 * cos(a)), [0.077, 0.077, 0.021], gilt, [
      0,
      a,
      0.785,
      'YXZ',
    ]);
  }
}
