import * as T from './lib/three.module.js';
// Slice the coast at the water plane once per set. A two-pass chamfer distance
// transform gives one cheap sample per fragment even for very craggy banks.
export function shoreline(geometry) {
  const n = 512,
    S = n / 24,
    d = new Float32Array(n * n).fill(999),
    a = geometry.attributes.position.array,
    ix = geometry.index.array;
  const pixel = (x, z) => {
    const i = Math.floor(x * S + n / 2),
      j = Math.floor((z - 2) * S + n / 2);
    if (i >= 0 && i < n && j >= 0 && j < n) d[j * n + i] = 0;
  };
  const line = (x, z, u, v) => {
    const count = Math.ceil(Math.hypot(x - u, z - v) * S * 2) || 1;
    for (let i = 0; i <= count; i++) pixel(x + ((u - x) * i) / count, z + ((v - z) * i) / count);
  };
  const cut = new Float32Array(6);
  for (let i = 0; i < ix.length; i += 3) {
    const A = 3 * ix[i],
      B = 3 * ix[i + 1],
      C = 3 * ix[i + 2];
    if (a[A + 1] > 0 === a[B + 1] > 0 && a[A + 1] > 0 === a[C + 1] > 0) continue;
    let k = 0;
    for (let j = 0; j < 3; j++) {
      const l = 3 * ix[i + j],
        r = 3 * ix[i + ((j + 1) % 3)],
        h = a[l + 1],
        H = a[r + 1];
      if (h > 0 === H > 0) continue;
      const t = h / (h - H);
      cut[k++] = a[l] + (a[r] - a[l]) * t;
      cut[k++] = a[l + 2] + (a[r + 2] - a[l + 2]) * t;
    }
    if (k === 4) line(...cut.subarray(0, 4));
  }
  // The market pier is a separate Blender mesh. Its pilings share the same anchors.
  for (const x of [1.552, 2.614]) for (const z of [7.53, 8.72, 9.92]) pixel(x, z);
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) pixel(-2.36 + 0.619 * s, 7.1 + j * 0.83);
  for (let j = 0; j < 8; j++) {
    const t = ((j - 0.5) * Math.PI) / 4;
    pixel(-2.36 + 1.029 * Math.sin(t), 9.85 - 1.029 * Math.cos(t));
  }
  for (const step of [1, -1])
    for (let y = 1; y < n - 1; y++)
      for (let x = 1; x < n - 1; x++) {
        const i = step > 0 ? y * n + x : n * n - 1 - y * n - x,
          j = i - step * n;
        d[i] = Math.min(d[i], d[i - step] + 1, d[j] + 1, d[j - 1] + 1.414, d[j + 1] + 1.414);
      }
  const bytes = Uint8Array.from(d, (v) => Math.min(255, Math.round((v * 255) / (S * 5))));
  const tex = new T.DataTexture(bytes, n, n, T.RedFormat);
  tex.minFilter = tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
// Seamless shallow-water cellular light pattern and submerged pebble shading.
export function bedTile() {
  const N = 256,
    M = 9,
    bytes = new Uint8Array(N * N * 4);
  let s = 912;
  const rng = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  const points = Array.from({ length: M * M }, () => [
    0.14 + rng() * 0.72,
    0.14 + rng() * 0.72,
    rng(),
  ]);
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const x = (i * M) / N,
        z = (j * M) / N;
      let first = 10,
        second = 10,
        lit = 0,
        pebble = 0;
      for (let a = Math.floor(x) - 1; a <= Math.floor(x) + 1; a++)
        for (let b = Math.floor(z) - 1; b <= Math.floor(z) + 1; b++) {
          const [u, v, k] = points[((a + M) % M) + M * ((b + M) % M)],
            dx = x - a - u,
            dz = z - b - v,
            q = dx * dx + dz * dz;
          if (q < first) {
            second = first;
            first = q;
            lit = 0.5 - 0.58 * (dx + dz);
            pebble = k;
          } else if (q < second) second = q;
        }
      const f = Math.sqrt(second) - Math.sqrt(first),
        id = 4 * (j * N + i);
      bytes[id] = 255 * Math.exp(-f * 12);
      bytes[id + 1] =
        255 * Math.max(0, Math.min(1, lit * (0.46 + 0.54 * pebble) * Math.min(1, f * 6)));
      bytes[id + 2] = 255 * pebble;
      bytes[id + 3] = 255;
    }
  const tex = new T.DataTexture(bytes, N, N);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipMapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
export const coastalGLSL = `
uniform vec4 vessel;
uniform float speed;
uniform sampler2D banks,bed;
uniform vec4 history[15];
uniform vec2 wakeAxis[15];
uniform float pixelSea;
float swell(vec2 p,float t){return .046*sin(dot(p,vec2(1.53,.82))+1.56*t)+.032*sin(dot(p,vec2(-.97,1.77))-1.84*t)+.014*sin(dot(p,vec2(2.45,2.13))+.92*t);}
float bowWave(vec2 p,float t,float n,float m){
 vec2 delta=p-vessel.xy;
 if(dot(delta,delta)>96.)return 0.;
 float aft=-dot(delta,vessel.zw),side=abs(dot(delta,vec2(-vessel.w,vessel.z)));
 float hull=(1.-smoothstep(.028,.121,abs(side-(.46-.153*aft*aft)+.08*(n-.5))))*smoothstep(-1.71,-1.1,aft)*(1.-smoothstep(.14,.69,aft))*speed;
 // Broken subsurface foam and scattered bubbles, not a second solid white V.
 float wash=0.;
 for(int i=0;i<15;i++){
   vec4 mark=history[i];
   if(mark.w<.002)continue;
   vec2 fwd=wakeAxis[i],local=p-mark.xy;
   float along=dot(local,fwd);
   if(abs(along)>.58)continue;
   float across=dot(local,vec2(-fwd.y,fwd.x));
   float key=(t-mark.z)*14.33+sign(across)*1.9;
   float radius=.49+mark.z*(.312+.054*sin(key))+.046*sin(mark.z*4.+key);
   float offset=abs(across)-radius+.36*along;
   float jitter=(n-.5)*.19+(m-.5)*.21;
   float len=.37+.07*cos(key*1.6);
   vec2 q=vec2((along+jitter*.44)/len,(offset+jitter)/(.16+.048*mark.z));
   float broken=1.-smoothstep(.04,1.23,dot(q,q));
   float froth=smoothstep(.41,.76,.58*m+.42*n);
   float bubbles=(1.-smoothstep(.0,.41,abs(offset+.21+jitter)))*smoothstep(.66,.84,m);
   float curl=broken*(.104+.66*froth)+bubbles*.58*(1.-smoothstep(.19,.46,abs(along)));
   wash=max(wash,curl*pow(mark.w,.71));
 }
 return max(.58*hull,wash);
}
`;
