import * as T from './lib/three.module.js';
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js';
export const V = (...p) => new T.Vector3(...p),
  Y = V(0, 1, 0),
  tau = 2 * Math.PI,
  { sin, cos, pow, abs } = Math;
let seed = 75304;
export function rand(a = 0, b = 1) {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return a + ((b - a) * seed) / 4294967296;
}
export const pick = (a) => a[Math.floor(rand(0, a.length))],
  C = (c) => new T.Color(c);
export const season = { value: 0 },
  time = { value: 0 };
const speck = new T.OctahedronGeometry(),
  cube = new T.BoxGeometry(),
  round = new RoundedBoxGeometry(1, 1, 1, 1, 0.095),
  ball = new T.SphereGeometry(1, 10, 7),
  rock = new T.DodecahedronGeometry(1),
  gem = new T.IcosahedronGeometry(1),
  cache = {};
export class Batch {
  constructor() {
    this.p = [];
    this.n = [];
    this.a = [];
    this.b = [];
    this.ix = [];
    this.micro = [];
  }
  v(p, n, c, k = 1) {
    this.p.push(p.x, p.y, p.z);
    this.n.push(n.x, n.y, n.z);
    const a = C(Array.isArray(c) ? c[0] : c);
    const b = Array.isArray(c) ? C(c[1]) : a;
    this.a.push(a.r * k, a.g * k, a.b * k);
    this.b.push(b.r * k, b.g * k, b.b * k);
  }
  tri(a, b, c, col, k = 1) {
    const i = this.p.length / 3,
      n = b.clone().sub(a).cross(c.clone().sub(a)).normalize();
    this.v(a, n, col, k);
    this.v(b, n, col, k);
    this.v(c, n, col, k);
    this.ix.push(i, i + 1, i + 2);
  }
  quad(a, b, c, d, col, k = 1) {
    const begin = this.ix.length;
    this.tri(a, b, c, col, k);
    this.tri(a, c, d, col, k);
    // Keep the underlying canopy cards and silhouette, skip small inner petals on the move.
    if (this === plants && a.y > 3 && begin % 5 !== 0) this.micro.push([begin, this.ix.length]);
  }
  geo(g, p, s, c, r = [0, 0, 0], ao = 0) {
    const m = new T.Matrix4().compose(
        p,
        r.isQuaternion ? r : new T.Quaternion().setFromEuler(new T.Euler(...r)),
        V(...s),
      ),
      nm = new T.Matrix3().getNormalMatrix(m),
      { position: P, normal: N } = g.attributes,
      off = this.p.length / 3;
    const a = C(Array.isArray(c) ? c[0] : c),
      b = Array.isArray(c) ? C(c[1]) : a;
    const q = V(),
      n = V();
    for (let i = 0; i < P.count; i++) {
      q.fromBufferAttribute(P, i).applyMatrix4(m);
      n.fromBufferAttribute(N, i).applyNormalMatrix(nm);
      this.p.push(q.x, q.y, q.z);
      this.n.push(n.x, n.y, n.z);
      const k = 1 - ao * Math.min(1, Math.max(0, 0.48 - (q.y - p.y) / s[1]));
      this.a.push(a.r * k, a.g * k, a.b * k);
      this.b.push(b.r * k, b.g * k, b.b * k);
    }
    const begin = this.ix.length;
    if (g.index) {
      for (const j of g.index.array) this.ix.push(off + j);
    } else for (let j = 0; j < P.count; j++) this.ix.push(off + j);
    if (
      (this === plants && (Math.max(...s) < 0.09 || s[0] < 0.011)) ||
      (this === solid && (Math.max(...s) < 0.085 || (s[0] < 0.016 && s[2] < 0.016)))
    )
      this.micro.push([begin, this.ix.length]);
  }
  box(p, s, c, r, soft = false) {
    this.geo(soft ? round : cube, p, s, c, r, 0.18);
  }
  orb(p, s, c, r, mode = 0) {
    const radius = Math.max(...s);
    this.geo(
      radius < 0.062
        ? speck
        : mode === 1
          ? radius < 0.12
            ? gem
            : rock
          : mode === 2 || radius < 0.094
            ? gem
            : ball,
      p,
      s,
      c,
      r,
      0.37,
    );
  }
  rod(a, b, r, c, t = r, n = 7) {
    const dir = b.clone().sub(a),
      h = dir.length(),
      key = n + ':' + Math.round((t / r) * 100);
    if (h < 0.00001) return;
    this.geo(
      (cache[key] ??= new T.CylinderGeometry(t / r, 1, 1, n)),
      a.clone().lerp(b, 0.5),
      [r, h, r],
      c,
      new T.Quaternion().setFromUnitVectors(Y, dir.normalize()),
      0.18,
    );
  }
  path(pts, r, c, n = 7, steps = 14) {
    const curve = new T.CatmullRomCurve3(pts),
      g = new T.TubeGeometry(curve, steps, 1, n, false),
      { position: p, normal: m } = g.attributes;
    for (let i = 0; i < p.count; i++) {
      const t = Math.floor(i / (n + 1)) / steps,
        h = typeof r === 'number' ? r : r(t);
      let a = curve.getPointAt(t).addScaledVector(V().fromBufferAttribute(m, i), h);
      p.setXYZ(i, a.x, a.y, a.z);
    }
    this.geo(g, V(), [1, 1, 1], c);
    g.dispose();
  }
  ring(p, r, w, c, rot = [0, 0, 0], seg = 64) {
    const g = new T.TorusGeometry(r, w, 6, seg);
    this.geo(g, p, [1, 1, 1], c, rot);
    g.dispose();
  }
  finish(parent, emit = false, shadow = true) {
    if (!this.ix.length) return;
    const g = new T.BufferGeometry();
    for (const [attr, data] of [
      ['position', this.p],
      ['normal', this.n],
      ['color', this.a],
      ['fall', this.b],
    ])
      g.setAttribute(
        attr,
        data instanceof Float32Array
          ? new T.BufferAttribute(data.subarray(0, data.length), 3)
          : new T.Float32BufferAttribute(data, 3),
      );
    // Pack directly into the final GPU index buffer. No temporary arrays of
    // millions of JS numbers. Preserve the full (structural + detail) order.
    const Index = this.p.length / 3 >= 65535 ? Uint32Array : Uint16Array;
    const indices = new Index(this.ix.length);
    if (this.micro.length) {
      let coarse = this.ix.length;
      for (const [a, b] of this.micro) coarse -= b - a;
      let next = 0,
        main = 0,
        fine = coarse;
      for (const [a, b] of this.micro) {
        while (next < a) indices[main++] = this.ix[next++];
        while (next < b) indices[fine++] = this.ix[next++];
      }
      while (next < this.ix.length) indices[main++] = this.ix[next++];
      g.userData.coarse = coarse;
      this.micro.length = 0;
    } else indices.set(this.ix);
    g.setIndex(new T.BufferAttribute(indices, 1));
    const mat = new (emit ? T.MeshBasicMaterial : T.MeshLambertMaterial)({
      vertexColors: true,
      side: T.DoubleSide,
    });
    mat.onBeforeCompile = (s) => {
      s.uniforms.season = season;
      s.vertexShader =
        'attribute vec3 fall;uniform float season;varying vec3 wp;\n' +
        s.vertexShader.replace(
          '#include <color_vertex>',
          '#include <color_vertex>\n vColor.rgb=mix(color,fall,season);wp=position;',
        );
      if (emit)
        s.fragmentShader = s.fragmentShader.replace(
          '#include <opaque_fragment>',
          '#include <opaque_fragment>\n gl_FragColor.a=.84;',
        );
      if (!emit)
        s.fragmentShader =
          'varying vec3 wp;\n' +
          s.fragmentShader.replace(
            '#include <color_fragment>',
            `#include <color_fragment>
 float fine=fract(52.982*fract(dot(floor(wp.xz*86.+wp.y*vec2(75.,-53.)),vec2(.06711,.00583))));
 float wash=sin(wp.y*17.+wp.x*11.+sin(wp.z*21.+wp.x*4.))*sin(wp.z*9.+wp.y*13.);
 diffuseColor.rgb*=1.+.045*wash+.105*(fine-.5);`,
          );
    };
    mat.customProgramCacheKey = () => (emit ? 'lit' : 'wash');
    let mesh = new T.Mesh(g, mat);
    mesh.castShadow = shadow && !emit;
    mesh.receiveShadow = !emit;
    parent.add(mesh);
    this.p = this.n = this.ix = this.a = this.b = null;
    return mesh;
  }
}
function townBatch37(count) {
  const batch = new Batch();
  function allocate(key, n, existing) {
    const v = new Float32Array(n);
    let used = 0;
    if (existing) {
      v.set(existing);
      used = existing.length;
    }
    Object.defineProperty(v, 'length', { get: () => used });
    v.push = function (x, y, z) {
      if (used + 3 > n) {
        allocate(key, Math.ceil(n * 1.25), v);
        return batch[key].push(x, y, z);
      }
      v[used++] = x;
      v[used++] = y;
      v[used++] = z;
      return used;
    };
    batch[key] = v;
  }
  for (const key of ['p', 'n', 'a', 'b']) allocate(key, count * 3);
  return batch;
}
export const solid = townBatch37(512000),
  light = new Batch(),
  plants = townBatch37(364000);
export { ground as H } from './profile.js';
export const gold = 0xd69a47,
  brass = 0x91612e,
  wood = 0x79432d,
  ebony = 0x442838,
  moss = [0x779a3c, 0xb47334],
  stone = [0x898581, 0x97857c],
  ivory = 0xffe3a3;
export const lights = [];
export function lamp(p, s = 1) {
  let a = (y) => p.clone().addScaledVector(Y, y * s);
  solid.rod(a(0), a(0.085), 0.17 * s, ebony, 0.15 * s, 8);
  light.rod(a(0.07), a(0.39), 0.117 * s, 0xffde78, 0.117 * s, 8);
  for (let i = 0; i < 4; i++) {
    let b = V(cos(i * 1.571) * 0.126 * s, 0, sin(i * 1.571) * 0.126 * s);
    solid.rod(a(0.08).add(b), a(0.39).add(b), 0.015 * s, brass);
  }
  solid.rod(a(0.37), a(0.49), 0.186 * s, ebony, 0.047 * s, 8);
  solid.orb(a(0.5), [0.042 * s, 0.055 * s, 0.042 * s], gold);
  lights.push([a(0.23), s]);
}
