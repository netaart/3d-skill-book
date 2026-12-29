import * as T from './lib/three.module.js';
import { Batch, V, tau, cos, sin } from './kit.js';
import { rng } from './palette77/base/field.js';
import { additions } from './collection.js';
// Haze, broken rock in shadow, sunlit folds, strand, forest, canopy, distant water.
const palettes = {
  pastel: 'ffe3cd 666893 d5aad1 ffe4b7 416b79 9ac39b 8bb9d6',
  mint: 'ddeddf 3c6880 9fc9ba eedab0 205762 82ad6c 80bdc4',
  royal: 'fff0bb 1f1c56 383386 262368 191948 332c86 35329e',
  lapis: 'ebdab3 536766 809d85 d5b46c 1e5239 629658 293e80',
  steel: '858484 292c32 52575a 505458 26272a 3c4143 33383b',
  stage: '192a3d 070e1d 182737 233344 071018 0f212c 0c202e',
  lagoon: 'f9e5c1 345c73 72acaf f4d799 20575a 608c69 659eb9',
  tide: 'b3cee9 344c8c 6e81c6 f3dfb3 205e69 5ea67b 338ec1',
  blue: 'e4ecf0 445783 9db6dd e7dabe 275477 6e96a1 7da6ca',
  warm: 'ffe8be 70536e d49479 f7d4a6 584053 c78356 d89c7e',
  frost: 'deefff 435e9b 9acdfc e2f4ff 31588a b5e5ff 81add8',
  ionian: 'f9fbff c3cde4 e0e7f7 f8fbff 91a4cf dfe7f4 b9caf2',
  pool: 'fff3e8 c7bed5 ebd5de fffafa afccca c5e6dc a3dbd9',
  vanilla: 'fff0d8 b69e8c dec3a4 f8e6c9 7f9276 afbe91 91bcb9',
  polar: '29516a 08152c 1b3555 477084 08182d 205256 16354e',
  drawing: 'fffefa 768ab2 becee3 eaf0f5 3c5d91 8eacd2 dce7f2',
  ink: 'f8f6ed 284578 87a2cd ebeced 23437b 829abe a3bfd8',
  rose: 'ffeabf 985679 e9a996 ffdbaa 824e69 e68f92 e3a3a4',
  storm: '405464 0b1a29 263746 48576a 06121c 0e2c34 1c303d',
  night: '444775 141c3c 394479 716188 101c36 275075 253568',
  dusk: 'be7f90 443054 88597c ea9f86 352449 675979 544577',
  teal: 'bacba6 253f2b 648550 889668 173b27 527846 486d53',
  glow: '163a41 071c27 104446 40856e 0d3331 22534b 0a2735',
  spore: '41787b 0d2636 244e51 375958 091f28 154741 295060',
  festival: 'f3daba 865152 df9b5f d8a567 834946 b56541 7b929c',
  autumn: 'f7d7a5 795059 c2895c f2c681 69432f c47434 789899',
  plum: '654984 201638 493275 836398 171936 46407a 252455',
  bronze: '7d4937 231526 6a382c c4844d 1c1424 533342 392332',
  reed: 'efdfbb 4b5b45 96a177 cab47f 364936 769161 699081',
  cocoa: 'f8e0ba 86604b e9b47d ffd59a 8e5942 d59a57 b7c8b4',
};
const groups = {
  autumn: [2],
  festival: [72, 73],
  bronze: [93],
  plum: [68, 97],
  pastel: [47],
  royal: [55],
  lapis: [60],
  steel: [98],
  stage: [99],
  tide: [46],
  lagoon: [53],
  mint: [67, 64, 16, 22, 24, 49, 63, 69, 71, 85, 89],
  blue: [18, 21, 40, 43, 52, 70, 92, 96],
  warm: [17, 20, 45],
  frost: [86],
  ink: [61],
  drawing: [51],
  polar: [59],
  rose: [84],
  ionian: [77],
  pool: [95],
  vanilla: [],
  night: [4, 26, 57, 81],
  dusk: [62, 80],
  teal: [90],
  spore: [88, 58],
  glow: [91],
  cocoa: [83, 87],
  reed: [94],
};
const book = new Map();
for (const [name, ids] of Object.entries(groups))
  for (const id of ids)
    book.set(
      id,
      palettes[name].split(' ').map((h) => new T.Color(parseInt(h, 16)).convertLinearToSRGB()),
    );
// Keep the substrate's own inks for graphic and print treatments.
for (const id of [50, 74]) {
  const a = additions[id - 49].rgb,
    [d, l, k, w, s] = Array.from({ length: 5 }, (_, j) => new T.Color().fromArray(a, 3 * j));
  const pale = [50, 55, 74].includes(id);
  book.set(id, [
    pale ? l : s.clone().lerp(w, 0.28),
    d,
    d.clone().lerp(pale ? l : k, 0.37),
    pale ? l : k,
    d,
    d.clone().lerp(w, 0.48),
    w.clone().lerp(d, 0.26),
  ]);
}
export const hasRanges112 = (id) => book.has(id);
export function ranges112(scene) {
  const b = new Batch(),
    rnd = rng(4326);
  // The mesh stores semantic surface indices instead of baking a single palette.
  function tri(a, c, d, role) {
    const n = c.clone().sub(a).cross(d.clone().sub(a)).normalize();
    if (n.y < 0) n.negate();
    const i = b.p.length / 3;
    for (const p of [a, c, d]) {
      b.p.push(p.x, p.y, p.z);
      b.n.push(n.x, n.y, n.z);
      b.a.push(role);
    }
    b.ix.push(i, i + 1, i + 2);
  }
  function panel(a, c, d, e, role) {
    tri(a, c, d, role);
    tri(a, d, e, role);
  }
  function coast(a, r, h) {
    return V(r * sin(a), h, -r * cos(a));
  }
  // Closed ribbons of folded terrain. Each skyline has its own valleys and
  // eroded shoulders, and each shore actually intersects the water plane.
  for (const [layer, radius, base, lift] of [
    [0, 134, 5, 11],
    [1, 95, 1.7, 9.1],
    [2, 67, -2.02, 6.1],
  ]) {
    const n = 256,
      cols = [];
    for (let j = 0; j < n; j++) {
      const a = (tau * j) / n,
        k = a + layer * 1.91;
      const crest =
        0.41 +
        0.21 * sin(k * 7) +
        0.16 * sin(k * 11 + 0.3) +
        0.15 * cos(k * 17) +
        0.067 * cos(k * 32) +
        0.034 * sin(k * 57) +
        0.04 * rnd();
      const r = radius + 5.6 * cos(k * 5) + 3.1 * sin(k * 14) + rnd() * 1.3;
      const h = base + lift * crest,
        twist = 0.046 * sin(9 * k) + 0.013 * cos(16 * k),
        foot = r - 12 - 5 * sin(k * 9) - 3 * cos(k * 17);
      cols.push([
        coast(a + twist, foot - 1, -0.7),
        coast(a + twist, foot, h * 0.11),
        coast(a + twist * 0.63, foot * 0.64 + r * 0.36, h * (0.46 + 0.14 * sin(k * 21))),
        coast(a, r, h),
        coast(a, r + 6, -1),
      ]);
    }
    for (let j = 0; j < n; j++)
      for (let i = 0; i < 4; i++) {
        const u = cols[j],
          v = cols[(j + 1) % n];
        panel(u[i], v[i], v[i + 1], u[i + 1], layer);
      }
  }
  // Small wooded points with two-level rocky shelves and irregular sandy skirts.
  const pine = (p, h) => {
    for (let j = 0; j < 5; j++) {
      const F = (k) =>
        p.clone().add(V(0.237 * h * cos((k * tau) / 5), -0.14 * h, 0.237 * h * sin((k * tau) / 5)));
      tri(F(j), F(j + 1), p.clone().add(V(0, h, 0)), 5);
    }
  };
  for (let j = 0; j < 14; j++) {
    const a = ((j + 0.18 + rnd() * 0.41) * tau) / 14,
      rad = 36 + 13 * rnd(),
      w = 2.12 + 4.25 * rnd(),
      h = 0.84 + 2.27 * rnd();
    const P = (angle, t, y) => {
      const r = 1 + 0.14 * sin(angle * 3 + j) + 0.17 * cos(angle * 5),
        x = w * t * r * cos(angle),
        z = w * 0.56 * t * r * sin(angle);
      return V(rad * sin(a) + x * cos(a) + z * sin(a), y, -rad * cos(a) + x * sin(a) - z * cos(a));
    };
    const rings = [];
    for (let i = 0; i < 22; i++) {
      const k = (tau * i) / 22,
        q = h * (0.7 + 0.24 * sin(k * 2) + 0.1 * rnd());
      rings.push([
        P(k, 1.04, -0.19),
        P(k, 1, 0.16),
        P(k, 0.86, q * 0.65),
        P(k, 0.48, q),
        P(k, 0, h * 0.9),
      ]);
    }
    for (let i = 0; i < 22; i++) {
      const U = rings[i],
        W = rings[(i + 1) % 22];
      for (let k = 0; k < 4; k++)
        panel(U[k], W[k], W[k + 1], U[k + 1], k === 0 ? 3 : k === 1 ? 2 : 4);
      if (i % 6 !== 0 && sin(i * 0.72 + j) > 0.016 && j % 5 !== 3) {
        pine(U[3], 0.64 + rnd() * 1.57);
        pine(U[2], 0.48 + rnd() * 0.81);
      }
    }
  }
  const g = new T.BufferGeometry();
  for (const [name, data, num] of [
    ['position', b.p, 3],
    ['normal', b.n, 3],
    ['kind', b.a, 1],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(data, num));
  g.setIndex(b.ix);
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      hues: { value: book.get(47) },
      ice: { value: 0 },
      profile: { value: new T.Vector4() },
    },
    vertexShader: `attribute float kind;uniform vec3 hues[7];uniform float ice;uniform vec4 profile;varying vec3 tone;
 void main(){
  float lit=clamp(dot(normal,normalize(vec3(-.81,.51,.28)))*.49+.41,0.,1.);
  float range=length(position.xz);
  vec3 rock=mix(hues[1],hues[2],.26+.34*lit);
  float mist=kind<.5?.61:kind<1.5?.31:.095;
  float peak=smoothstep(10.,16.,position.y+lit*3.);
  rock=mix(rock,hues[0],peak*(.32+ice*.56));
  tone=mix(rock,hues[0],mist+(1.-mist)*.32*exp(-max(0.,position.y)*.23));
  if(kind>2.5){
   tone=kind<3.5?hues[3]:mix(hues[4],hues[5],kind<4.5?.43+.50*lit:.05+.48*lit);
   tone=mix(tone,hues[0],smoothstep(18.,62.,range)*.37);
  }
  vec3 point=position;
  if(kind==5.&&profile.w>0.)point.y=-4.;
  else if(kind<=2.){
   float a=atan(position.x,position.z);
   float peakScale=1.+.17*cos(9.*a+profile.x)+.11*sin(13.*a-profile.x);
   point.y*=profile.y*peakScale;
  }
  float bearing=profile.x+profile.z*smoothstep(48.,109.,range);
  point.xz=mat2(cos(bearing),sin(bearing),-sin(bearing),cos(bearing))*point.xz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
 }`,
    fragmentShader: `varying vec3 tone;void main(){gl_FragColor=vec4(tone,204./255.);}`,
  });
  const mesh = new T.Mesh(g, material);
  mesh.layers.set(1);
  mesh.layers.enable(29);
  scene.add(mesh);
  mesh.visible = false;
  let current = -1;
  return (id) => {
    const next = book.has(id) ? id : -1;
    if (current === next) return false;
    current = next;
    mesh.visible = next !== -1;
    if (mesh.visible) {
      material.uniforms.hues.value = book.get(id);
      material.uniforms.ice.value = +(id === 86);
      const lift =
        id === 59
          ? 0.61
          : [2, 4, 47, 53, 64, 67, 77, 82, 95, 89, 49, 62, 57, 88].includes(id)
            ? 0.71
            : [86, 90, 61].includes(id)
              ? 1.12
              : 0.78 + 0.17 * cos(id);
      material.uniforms.profile.value.set(
        id === 47 ? 0 : id * 2.39996,
        lift,
        0.042 * sin(id),
        +[82, 84, 87, 88, 95].includes(id),
      );
    }
    return true;
  };
}
export function pastelCove112(scene) {
  const b = new Batch(),
    r = rng(747);
  // Sloping grassy headlands mask the square corners without covering the pier.
  for (const side of [-1, 1]) {
    const strip = [];
    for (let i = 0; i <= 46; i++) {
      const a = -1.4 + i * 0.067,
        x = side * (4.21 + 0.98 * cos(a)),
        z = 4.23 + 3.34 * sin(a);
      const P = (reach, y) => V(x + side * reach * cos(a), y, z + reach * sin(a));
      const d = 0.41 + 0.23 * sin(a * 6) + 0.19 * r();
      strip.push([
        P(-1.12, 0.73),
        P(-0.25, 0.91 + 0.12 * sin(a * 4)),
        P(d, 0.238),
        P(d + 0.31, -0.08),
      ]);
      if (i % 4 === 1 && i > 5 && i < 40) {
        const p = P(-0.32, 0.82),
          h = 0.36 + 0.77 * r();
        b.rod(p, p.clone().add(V(0, h, 0)), 0.042, 0x65434a, 0.039, 5);
        b.orb(p.clone().add(V(0, h, 0)), [h * 0.34, h * 0.61, h * 0.38], 0x689557, [], 1);
      }
      if (i % 3 === 1 && i > 7)
        b.orb(P(d + 0.19, 0.08), [0.34, 0.16 + 0.3 * r(), 0.34], 0xb79676, [], 1);
    }
    for (let j = 1; j < strip.length; j++)
      for (let k = 0; k < 3; k++)
        b.quad(
          strip[j - 1][k],
          strip[j][k],
          strip[j][k + 1],
          strip[j - 1][k + 1],
          k === 2 ? 0xf6d198 : 0x81ae71,
        );
  }
  const mesh = b.finish(scene);
  mesh.layers.set(1);
  return mesh;
}
export const seacolor112 = (id) => book.get(id)?.[6];
