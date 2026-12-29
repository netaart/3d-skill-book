import * as T from './lib/three.module.js';
import { V, Batch, sin, cos, tau } from './kit.js';
import { milkFrogGeometry } from './milkfrog.js';
const wood = 0x97553a,
  ink = 0x2b1d23,
  red = 0xd33d25,
  peach = 0xf59858,
  cream = 0xffdf98,
  white = 0xfff4d2,
  teal = 0x286371,
  gold = 0xffb632;
const at = (parent, x = 0, y = 0, z = 0) => {
  const g = new T.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
};
const oval = (b, x, y, z, w, h, d, c, a = 0) => b.geo(sphere, V(x, y, z), [w, h, d], c, [0, 0, a]);
const sphere = new T.SphereGeometry(1, 22, 16);
// A cut-out sector, rather than a white dot, is the catchlight on every character.
function pair(parent, cel, x, y, z, k, style = 0) {
  const mask = at(parent, x, y, z),
    a = new Batch(),
    b = new Batch(),
    gaze = at(mask);
  mask.scale.setScalar(k);
  for (const s of [-1, 1]) {
    const u = (style === 2 ? 0.452 : 0.402) * s,
      h = style === 1 ? 0.53 : style === 2 ? 0.642 : 0.714;
    oval(a, u, 0, 0, 0.423, h, 0.134, ink, -s * 0.061);
    oval(a, u, 0, 0.036, 0.381, h - 0.055, 0.132, white, -s * 0.061);
    const shape = new T.Shape();
    shape.moveTo(0, 0);
    for (let j = 0; j <= 32; j++) {
      const t = 2.94 + (5.51 * j) / 32;
      shape.lineTo(0.209 * cos(t), h * 0.59 * sin(t));
    }
    shape.closePath();
    b.geo(new T.ShapeGeometry(shape), V(u, -0.033, 0.177), [1, 1, 1], ink);
  }
  cel(a, mask);
  cel(b, gaze);
  return (look, blink) => {
    gaze.position.x = look * 0.126;
    mask.scale.y = k * blink;
  };
}
function grin(parent, cel, x, y, z, w, kind) {
  const g = at(parent, x, y, z),
    b = new Batch();
  g.scale.setScalar(w);
  if (kind === 1) {
    oval(b, 0, 0, 0, 0.41, 0.51, 0.16, peach);
    oval(b, 0, 0, 0.091, 0.294, 0.414, 0.147, ink);
    oval(b, 0, -0.244, 0.207, 0.157, 0.094, 0.043, red);
  } else {
    // One narrow ribbon of ivory above a rounded tongue, no tooth dividers.
    const edge = (t, q) =>
      V(t, 0.31 * t * t - 0.31 + (0.068 - 0.682 * q) * (1 - t * t), 0.13 - 0.078 * t * t);
    for (let j = 0; j < 30; j++) {
      const u = j / 15 - 1,
        v = (j + 1) / 15 - 1;
      for (const [lo, hi, c] of [
        [0, 0.103, ink],
        [0.103, 0.28, white],
        [0.28, 1, ink],
      ])
        b.quad(edge(u, lo), edge(v, lo), edge(v, hi), edge(u, hi), c);
    }
    oval(b, 0.027, -0.759, 0.139, 0.342, 0.122, 0.033, 0xf45e46);
    for (const s of [-1, 1]) oval(b, 0.973 * s, 0, 0.04, 0.098, 0.05, 0.044, ink, -0.55 * s);
  }
  cel(b, g);
  return (amount) => {
    g.scale.y = w * amount;
  };
}
// Curved courses of masonry. An overhanging cheek ledge rolls into a slanted hat brim.
function course(b, rows, c, squareness = 0.72) {
  const signed = (x) => Math.sign(x) * Math.pow(Math.abs(x), squareness);
  const pt = ([y, x, r, d, tilt = 0], j) => {
    const t = (j * tau) / 40,
      s = signed(sin(t));
    return V(x + r * s, y + tilt * s, d * signed(cos(t)));
  };
  // Smooth each swept profile without rounding away the painted band edges.
  const count = rows.length > 3 ? 4 : 2;
  const profile = new T.CatmullRomCurve3(
    rows.map(([y, x, r]) => V(x, y, r)),
    false,
    'catmullrom',
    0.36,
  );
  const depth = new T.CatmullRomCurve3(
    rows.map(([, x, , d, tilt = 0]) => V(d, tilt, x)),
    false,
    'catmullrom',
    0.36,
  );
  const rings = Array.from({ length: count * (rows.length - 1) + 1 }, (_, i) => {
    const t = i / (count * (rows.length - 1)),
      a = profile.getPoint(t),
      d = depth.getPoint(t);
    return [a.y, a.x, a.z, d.x, d.y];
  });
  for (let i = 1; i < rings.length; i++)
    for (let j = 0; j < 40; j++)
      b.quad(pt(rings[i - 1], j), pt(rings[i - 1], j + 1), pt(rings[i], j + 1), pt(rings[i], j), c);
}
// Continuous cheek profile, welded rings and soft cel lighting. Keep the
// brim and collar separate so they retain their sharp, inked edges.
function cheeks(parent, rows, color) {
  const n = 64,
    m = 42,
    pos = [],
    ix = [];
  const profile = new T.CatmullRomCurve3(rows.map(([y, , r, d]) => V(r, y, d)));
  for (let j = 0; j <= m; j++) {
    const { x: r, y, z: d } = profile.getPointAt(j / m),
      tilt = rows.at(-1)[4] * T.MathUtils.smoothstep(y, 2.53, 3.04);
    const rounded = (x) => Math.sign(x) * Math.abs(x) ** 0.81;
    for (let i = 0; i < n; i++) {
      const angle = (tau * i) / n,
        u = rounded(sin(angle));
      pos.push(r * u, y + tilt * u, d * rounded(cos(angle)));
      if (j < m) {
        const a = j * n + i,
          b = j * n + ((i + 1) % n);
        ix.push(a, b, a + n, b, b + n, a + n);
      }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  const light = V(-0.6, 0.72, 0.34),
    paint = new T.Color(color),
    colors = [];
  for (let i = 0; i < pos.length / 3; i++) {
    const l = light.dot(V().fromBufferAttribute(g.attributes.normal, i));
    const s =
      0.65 +
      0.18 * T.MathUtils.smoothstep(l, -0.43, 0.01) +
      0.17 * T.MathUtils.smoothstep(l, 0.01, 0.39);
    colors.push(s * paint.r, s * paint.g, s * paint.b);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  parent.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide })));
}
// Scale only excursions from the rest pose, independently of the 100 bpm clock.
export const motionGain = 0.8;
export function pulse(time) {
  const t = (Math.floor(time * 12 + 1e-6) / 12) * (100 / 120),
    phase = t * tau,
    beat = phase * 2;
  const lift = (lag) => -0.78 * cos(beat - lag) - 0.22 * cos(2 * (beat - lag));
  return { t, phase, beat, lift, bounce: lift(0), swing: sin(phase - 0.37), bar: phase * 0.5 };
}
// Both performers have an outside arm only. Its origin is anchored to the
// shaft, so the wrist can follow through without sliding off the shoulder.
function outsideArm(pivot, cel, r, y, left) {
  const sign = left ? -1 : 1,
    arm = at(pivot, sign * (r - 0.1), y - 0.26, 0.38);
  arm.scale.x = sign;
  const hose = new Batch(),
    glove = new Batch();
  hose.path(
    [V(), V(0.55, -0.17, 0.09), V(1.18, -0.18, 0.19), V(1.67, 0.21, 0.26), V(1.88, 0.88, 0.27)],
    (t) => 0.108 + 0.026 * cos(t * tau),
    ink,
    10,
    24,
  );
  const wrist = at(arm, 1.88, 0.87, 0.27);
  oval(glove, 0, 0, 0, 0.274, 0.129, 0.194, ink);
  oval(glove, 0, 0.034, 0.024, 0.251, 0.106, 0.19, white);
  oval(glove, 0, 0.352, 0, 0.347, 0.364, 0.221, white);
  oval(glove, -0.321, 0.39, 0.034, 0.137, 0.267, 0.147, white, 0.67);
  if (left) {
    for (let j = -1; j <= 1; j++)
      oval(
        glove,
        0.236 * j,
        0.737 - 0.067 * j * j,
        0,
        0.123,
        0.324 - 0.039 * j * j,
        0.131,
        white,
        -j * 0.345,
      );
  } else {
    // A short ivory-tipped baton reads clearly even at phone scale.
    for (let j = -1; j <= 1; j++)
      oval(glove, 0.19 * j, 0.495 - 0.06 * j * j, 0.095, 0.147, 0.191, 0.157, white, -j * 0.15);
    const tip = V(0.651, 1.367, 0.249);
    glove.rod(V(-0.166, 0.134, 0.245), tip, 0.053, ink, 0.035, 10);
    oval(glove, 0.651, 1.367, 0.249, 0.083, 0.083, 0.083, white);
    oval(glove, -0.135, 0.404, 0.25, 0.196, 0.105, 0.095, white, -0.49);
  }
  for (const s of [-1, 1])
    for (const j of left ? [-1, 0, 1] : []) {
      glove.path(
        [
          V(0.102 * j, 0.242, 0.209 * s),
          V(0.114 * j, 0.333, 0.22 * s),
          V(0.13 * j, 0.427, 0.203 * s),
        ],
        0.014,
        ink,
        5,
        5,
      );
    }
  cel(hose, arm);
  cel(glove, wrist);
  return ({ phase, beat, bar, bounce }) => {
    arm.rotation.z = left
      ? 0.2 + motionGain * 0.255 * sin(phase - 0.52)
      : 0.06 + motionGain * 0.176 * sin(beat - 0.89);
    arm.scale.y = 1 + motionGain * 0.16 * bounce;
    wrist.rotation.z = left
      ? -0.19 + motionGain * 0.52 * sin(phase - 1.22)
      : -0.13 + motionGain * 0.33 * cos(beat - 0.77);
    wrist.rotation.y = motionGain * 0.19 * sin(bar);
  };
}
function singer(root, cel, x, z, base, k, role) {
  const anchor = at(root, x, base, z),
    head = at(anchor),
    b = new Batch(),
    lead = role === 0,
    left = role === 1;
  anchor.rotation.y = lead ? 0.09 : left ? 0.285 : -0.185;
  const hat = lead ? red : left ? teal : 0xd56630,
    lean = left ? -0.48 : lead ? -0.29 : 0.34;
  const wall = left ? 0xf8b964 : lead ? cream : 0xffd689;
  const chin = left ? -0.11 : lead ? -0.022 : 0.086;
  cheeks(
    head,
    [
      [-0.8, 0, 1.02, 1.03],
      [-0.08, 0, 0.99, 0.98],
      [0.22, 0, 1.32, 1.149],
      [0.58, 0, 1.51, 1.234],
      [1.22, 0, 1.56, 1.235],
      [1.64, 0, 1.43, 1.205],
      [2.53, 0, 1.29, 1.12],
      [3.04, 0, 1.37, 1.165, lean * 0.52],
    ],
    wall,
  );
  course(
    b,
    [
      [-0.04, 0, 1.11, 1.11],
      [0.14, 0, 1.37, 1.225],
      [0.26, 0, 1.365, 1.197],
    ],
    hat,
  );
  course(
    b,
    [
      [2.805, 0, 1.33, 1.145, lean * 0.59],
      [2.857, 0, 1.72, 1.541, lean],
      [2.955, 0, 1.77, 1.584, lean],
    ],
    ink,
  );
  course(
    b,
    [
      [2.945, 0, 1.77, 1.581, lean],
      [3.135, 0, 1.72, 1.54, lean],
      [3.25, 0, 1.398, 1.235, lean * 0.83],
    ],
    hat,
  );
  const bend = left ? -1 : 1;
  if (role === 2) {
    course(
      b,
      [
        [3.21, 0, 1.396, 1.246, lean * 0.84],
        [3.49, -0.035, 1.15, 1.05, 0.21],
        [4.5, -0.27, 1.308, 1.21, 0.25],
        [4.65, -0.31, 1.39, 1.29, 0.27],
        [4.71, -0.31, 0, 0],
      ],
      teal,
    );
    course(
      b,
      [
        [3.46, -0.032, 1.18, 1.082, 0.21],
        [3.82, -0.112, 1.242, 1.152, 0.216],
      ],
      red,
    );
  } else {
    course(
      b,
      [
        [3.225, 0, 1.402, 1.24, lean * 0.84],
        [3.63, bend * 0.133, 1.015, 0.945, lean * 0.37],
        [4.08, bend * 0.331, 0.703, 0.686],
        [4.6, bend * 0.47, 0.446, 0.433],
        [5.018, bend * 0.401, 0.288, 0.274],
        [5.289, bend * 0.247, 0.187, 0.174],
        [5.451, -0.087 * bend, 0.108, 0.106],
        [5.426, -0.398 * bend, 0.02, 0.025],
      ],
      hat,
    );
    oval(b, -0.43 * bend, 5.398, 0, 0.182, 0.202, 0.184, gold);
    course(
      b,
      [
        [3.284, 0.021 * bend, 1.38, 1.239, lean * 0.8],
        [3.45, 0.08 * bend, 1.235, 1.112, lean * 0.63],
      ],
      gold,
    );
  }
  // Each roof is a hat, each pair of upstairs arches is a pair of eyes.
  for (const s of [-1, 1]) {
    oval(b, s * 1.392, 1.476, 0, 0.365, 0.463, 0.605, hat);
    oval(b, s * 1.45, 1.46, 0.202, 0.288, 0.309, 0.472, peach);
    oval(b, s * 0.807, 1.459, 1.183, 0.177, 0.094, 0.063, 0xf67f54, s * 0.095);
    b.path(
      [
        V(0.106 * s, 2.352, 1.165),
        V(0.321 * s, 2.467, 1.158),
        V(0.569 * s, 2.397, 1.133),
        V(0.647 * s, 2.294, 1.114),
      ],
      (t) => 0.018 + 0.022 * sin(t * 3.142),
      ink,
    );
    if (role === 2)
      b.path(
        [
          V(0, 1.361, 1.409),
          V(0.329 * s, 1.303, 1.385),
          V(0.632 * s, 1.399, 1.303),
          V(0.723 * s, 1.536, 1.268),
          V(0.643 * s, 1.586, 1.271),
        ],
        (t) => 0.091 * (1 - 0.84 * t),
        ink,
        9,
        20,
      );
    for (const a of [0, 1, 2]) {
      const u = (a - 1) * 0.566;
      if (s === 1) oval(b, u, 1.81, -1.117, 0.177, 0.489, 0.093, teal);
      oval(b, 1.362 * s, 2.146, u, 0.071, 0.318, 0.144, teal);
    }
  }
  oval(b, 0, 1.499, 1.326, 0.145, 0.113, 0.155, ink);
  oval(b, -0.043, 1.535, 1.467, 0.034, 0.019, 0.014, white);
  for (const s of [-1, 1])
    oval(b, 0.32 * s, 0.074, 1.249, 0.353, 0.25, 0.138, lead ? teal : red, s * 0.28);
  oval(b, 0, 0.071, 1.377, 0.154, 0.173, 0.133, gold);
  const eye = pair(head, cel, 0, 1.855, 1.21, 0.72, 2);
  const mouth = grin(
    head,
    cel,
    0,
    left ? 1.022 : lead ? 1.366 : 1.205,
    1.264,
    left ? 0.676 : lead ? 0.709 : 0.593,
    left ? 1 : 0,
  );
  cel(b, head);
  return ({ t, phase, lift, bar, bounce, swing }) => {
    const spring = 0.67 * bounce + 0.33 * lift(0.48 + role * 0.16),
      reply = 0.5 + 0.5 * cos(bar - role * 2.094);
    const stretch = motionGain * spring * (0.125 + 0.052 * reply);
    head.scale.set(k * (1 - 0.39 * stretch), k * (1 + stretch), k);
    const dir = left ? -motionGain : motionGain;
    head.rotation.z =
      lean * 0.12 + dir * (0.115 + 0.023 * reply) * sin(phase - (lead ? 0.81 : 0.35));
    head.position.x = k * (chin - dir * 0.103 * swing);
    head.rotation.y = dir * 0.084 * sin(phase - 0.53);
    eye(0.91 * sin(bar + 0.53 * role), (t + 0.42 + role * 0.79) % 3.5 < 0.145 ? 0.064 : 1);
    mouth(0.744 + 0.25 * spring + 0.26 * reply);
  };
}
export function chorus(root, cel) {
  const cast = [];
  for (const [x, z, y, k, role] of [
    [-0.94, -1.53, 4.77, 1.073, 0],
    [-3.93, 0.16, 3.128, 0.71, 1],
    [2.896, -1.65, 3.842, 0.848, 2],
  ]) {
    const b = new Batch(),
      pivot = at(root, x, 0.68, z);
    const col = role === 1 ? 0xf6af50 : cream;
    const r = role === 0 ? 1.169 : k * 1.013;
    b.box(V(x, (y + 0.44) / 2, z), [2 * r, y - 0.32, 2 * r], col, [], true);
    for (const h of [1.24, y - 0.48])
      b.box(V(x, h, z), [r * 2.22, 0.184, r * 2.22], role === 2 ? red : teal, [], true);
    for (let j = 0; j < 4; j++) {
      const a = (j * tau) / 4,
        P = (u, h, d) => V(x + u * cos(a) + d * sin(a), h, z - u * sin(a) + d * cos(a));
      const door = role === 0 ? 1.54 : 0.8;
      // Double arch moulding, brass reveals and corner pilasters follow the moving shaft.
      for (const s of [-1, 1]) {
        const edge = P(s * (r - 0.109), 1.26, r - 0.012);
        b.rod(
          edge,
          P(s * (r - 0.109), y - 0.44, r - 0.012),
          0.061,
          role === 1 ? wood : gold,
          0.042,
          8,
        );
        b.rod(P(s * 0.435, door, r + 0.049), P(s * 0.435, door + 0.9, r + 0.049), 0.051, ink);
      }
      const arc = Array.from({ length: 13 }, (_, i) =>
        P(0.435 * cos((i * Math.PI) / 12), door + 0.9 + 0.435 * sin((i * Math.PI) / 12), r + 0.049),
      );
      b.path(arc, 0.052, ink, 6, 13);
      b.rod(P(0, door + 0.907, r + 0.061), P(0, door + 0.907, r + 0.092), 0.29, gold, 0.29, 20);
      for (let i = -1; i <= 1; i++)
        b.rod(
          P(0.175 * i, door + 0.645, r + 0.096),
          P(0.175 * i, door + 1.16 - 0.064 * i * i, r + 0.096),
          0.017,
          wood,
        );
      b.box(P(0, door + 0.88, r + 0.101), [0.58, 0.046, 0.023], wood, [0, a, 0]);
      b.box(P(0, door + 0.445, r), [0.78, 0.96, 0.127], wood, [0, a, 0]);
      b.rod(P(0, door + 0.903, r - 0.065), P(0, door + 0.903, r + 0.074), 0.391, wood, 0.391, 22);
      b.orb(P(0.229, door + 0.43, r + 0.103), [0.057, 0.057, 0.052], gold);
      if (!role) {
        for (const [d, R, c] of [
          [1.17, 0.775, ink],
          [1.23, 0.712, gold],
          [1.29, 0.63, white],
        ])
          b.rod(P(0, 3.716, d), P(0, 3.716, d + 0.078), R, c, R, 36);
        for (let q = 0; q < 12; q++) {
          const t = (q * tau) / 12;
          b.rod(
            P(0.486 * sin(t), 3.716 + 0.486 * cos(t), 1.381),
            P(0.571 * sin(t), 3.716 + 0.571 * cos(t), 1.381),
            0.026,
            ink,
          );
        }
        for (const t of [-1.045, 1.04])
          b.rod(P(0, 3.716, 1.392), P(0.438 * sin(t), 3.716 + 0.438 * cos(t), 1.392), 0.044, ink);
      }
    }
    const shaft = cel(b, pivot);
    shaft.position.set(-x, -0.68, -z);
    const sing = singer(pivot, cel, 0, 0, y - 0.68, k, role);
    const hand = role ? outsideArm(pivot, cel, r, y - 0.68, role === 1) : null;
    cast.push((clock) => {
      pivot.scale.y = 1 + motionGain * 0.039 * clock.bounce;
      pivot.rotation.z = motionGain * (role === 1 ? -0.032 : 0.032) * clock.swing;
      sing(clock);
      hand?.(clock);
    });
  }
  return (t) => cast.forEach((fn) => fn(t));
}
export function solo(root, cel) {
  const feet = at(root, 0, 1.04, 4.54),
    body = at(feet),
    b = new Batch();
  // Compress the shins between the ankle and belly. Translate everything above
  // the hip by the same amount, so face, folded hands and belly keep their shape.
  const g = milkFrogGeometry({ portrait: false }),
    pos = g.attributes.position;
  const shortLeg = (y) => y - 0.55 * Math.max(0, Math.min(146, y - 32));
  const drop = (190 - shortLeg(190)) * 0.00286;
  for (let i = 0; i < pos.count; i++) pos.setY(i, shortLeg(pos.getY(i)));
  g.computeVertexNormals();
  const features = at(body, 0, -drop, 0),
    face = at(features, 0, 1.655, 0.243);
  const n = g.attributes.normal,
    c = g.attributes.color;
  for (let i = 0; i < c.count; i++) {
    const d = -0.62 * n.getX(i) + 0.64 * n.getY(i) + 0.38 * n.getZ(i),
      s = d < -0.15 ? 0.63 : d < 0.24 ? 0.87 : 1;
    c.setXYZ(i, c.getX(i) * s, c.getY(i) * s, c.getZ(i) * s);
  }
  const model = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true }));
  model.scale.setScalar(0.00286);
  body.add(model);
  const eye = pair(face, cel, 0, 0.037, 0.04, 0.117, 2);
  b.path(
    [
      V(-0.091, 1.594, 0.279),
      V(-0.036, 1.56, 0.297),
      V(0.045, 1.561, 0.298),
      V(0.104, 1.596, 0.268),
    ],
    0.009,
    ink,
  );
  for (const s of [-1, 1]) oval(b, 0.129 * s, 1.603, 0.239, 0.032, 0.015, 0.015, 0xf7813e);
  cel(b, features);
  const notes = [];
  for (const s of [-1, 1]) {
    const g = at(feet),
      a = new Batch();
    oval(a, 0, 0, 0, 0.092, 0.065, 0.047, ink, 0.36);
    a.rod(V(0.083, 0, 0), V(0.083, 0.36, 0), 0.022, ink);
    a.path([V(0.083, 0.36, 0), V(0.209, 0.269, 0), V(0.212, 0.173, 0)], 0.025, ink);
    cel(a, g);
    notes.push(g);
  }
  return ({ t, phase, bar, bounce, swing }) => {
    const bob = motionGain * bounce;
    body.scale.set(1 - 0.082 * bob, 1 + 0.097 * bob, 1 - 0.045 * bob);
    body.rotation.z = motionGain * 0.103 * swing;
    body.rotation.y = motionGain * 0.17 * sin(bar + 0.9);
    eye(sin(bar), (t + 1.23) % 3.5 < 0.13 ? 0.04 : 1);
    notes.forEach((g, i) => {
      const f = (t + i * 0.5) % 1;
      g.position.set((i ? 1 : -1) * (0.648 + 0.12 * sin(f * 4)), 0.869 + f * 1.28, -0.12);
      g.rotation.z = 0.32 * sin(phase);
      g.scale.setScalar(0.001 + sin(f * 3.14159));
    });
  };
}
export function skipper(root, cel) {
  const eyes = [];
  for (const s of [-1, 1]) {
    const side = at(root, -0.507, 1.56, 0.436 * s);
    side.rotation.y = s < 0 ? Math.PI : 0;
    eyes.push(pair(side, cel, 0, 0, 0, 0.444, 1));
    const cheek = at(root, -0.612, 0.931, 0.543 * s);
    cheek.rotation.y = s < 0 ? Math.PI : 0;
    grin(cheek, cel, 0, 0.134, 0, 0.478, 0)(0.782);
  }
  const front = at(root, -0.96, 1.559, 0);
  front.rotation.y = -Math.PI / 2;
  eyes.push(pair(front, cel, 0, 0, 0, 0.419, 1));
  const nose = new Batch();
  oval(nose, -1.213, 1.269, 0, 0.176, 0.137, 0.162, red);
  cel(nose, root);
  return (t) =>
    eyes.forEach((fn, i) => fn(i === 1 ? 0.85 : -0.85, (t + 0.71) % 3.17 < 0.163 ? 0.085 : 1));
}
