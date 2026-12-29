import * as T from './lib/three.module.js';
let print;
// One asymmetric spray of prunus in dilute and concentrated cobalt.
export function plumPrint() {
  if (print) return print;
  const c = document.createElement('canvas');
  c.width = c.height = 768;
  const g = c.getContext('2d');
  g.scale(1.5, 1.5);
  g.fillStyle = 'black';
  g.fillRect(0, 0, 512, 512);
  let state = 141;
  const rand = () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  function pigment(v) {
    g.fillStyle = g.strokeStyle = `rgba(255,255,255,${v})`;
  }
  function stroke(path, v) {
    pigment(v);
    g.fill(new Path2D(path));
  }
  stroke(
    'M10 464 Q55 407 107 389 L139 345 Q202 326 233 269 L296 226 Q352 151 337 88 Q363 151 308 233 L248 279 Q202 338 148 357 L123 403 Q79 414 22 481Z',
    0.94,
  );
  stroke(
    'M38 445L115 394 145 353 171 342 148 362 126 411Z M220 296Q251 249 309 226L238 288Z',
    0.42,
  );
  stroke(
    'M103 397Q136 341 110 278L130 236Q138 192 114 139Q151 186 137 240L120 279Q144 345 117 395Z M131 226Q127 184 72 177Q122 171 137 209Z',
    0.83,
  );
  stroke(
    'M161 344Q227 315 287 339L345 329Q382 335 433 305L351 337 288 349Q218 332 170 352Z M282 341Q325 312 317 274Q338 313 286 347Z',
    0.88,
  );
  stroke(
    'M307 215Q353 175 403 174L475 118 412 181Q347 195 303 230Z M337 160Q302 128 298 72Q300 109 343 148Z M401 180L420 107 409 180Z',
    0.77,
  );
  const oval = (x, y, w, h, a, v) => {
    pigment(v);
    g.beginPath();
    g.ellipse(x, y, w, h, a, 0, Math.PI * 2);
    g.fill();
  };
  for (const [x, y, a, s] of [
    [117, 306, 3.7, 1],
    [122, 308, 4.4, 0.79],
    [147, 353, 5, 0.73],
    [210, 314, 4.35, 0.94],
    [276, 252, 5, 1],
    [268, 258, 0.25, 0.84],
    [322, 193, 3.9, 0.88],
    [365, 185, -0.8, 0.56],
    [355, 332, 0.7, 0.78],
    [113, 184, 3.8, 0.55],
    [340, 134, -1.1, 0.69],
  ]) {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.scale(s, s);
    stroke('M0 0Q19 -28 68 -9 Q35 16 0 0', 0.68 + rand() * 0.3);
    stroke('M0 0Q27 -8 54 -7L28 -3Z', 0.67);
    g.restore();
  }
  for (const [x, y, r] of [
    [126, 242, 29],
    [172, 220, 15],
    [76, 177, 11],
    [114, 135, 8],
    [193, 325, 20],
    [252, 268, 33],
    [212, 240, 12],
    [305, 208, 16],
    [341, 146, 26],
    [299, 76, 9],
    [339, 87, 7],
    [411, 171, 19],
    [421, 110, 8],
    [469, 124, 6],
    [315, 293, 17],
    [366, 331, 26],
    [410, 318, 10],
    [80, 403, 14],
  ]) {
    if (r < 12) {
      oval(x, y, r * 0.76, r, 0.4, 0.89);
      continue;
    }
    const turn = rand() * 6;
    for (let i = 0; i < 5; i++) {
      const a = turn + 1.257 * i + rand() * 0.16,
        X = x + 0.62 * r * Math.cos(a),
        Y = y + 0.62 * r * Math.sin(a);
      oval(X, Y, r * (0.48 + 0.24 * rand()), r * 0.49, a, 0.89);
      g.fillStyle = `rgb(${Math.floor(42 + rand() * 93)} 0 0)`;
      g.beginPath();
      g.ellipse(X, Y, 0.43 * r, 0.35 * r, a, 0, 6.284);
      g.fill();
    }
    oval(x, y, 0.25 * r, 0.22 * r, 0, 1);
    for (let i = 0; i < 9; i++)
      oval(x + 0.36 * r * Math.sin(i * 0.7), y + 0.36 * r * Math.cos(i * 0.7), 1.5, 1.5, 0, 1);
  }
  print = new T.CanvasTexture(c);
  return print;
}
// Encode only the pale canvas in the G-buffer. UVs come from the rest mesh,
// before the boat's translation, heading, pitch and roll are applied.
function swallows() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = 'black';
  g.fillRect(0, 0, 512, 512);
  for (const [x, y, a, k] of [
    [210, 235, -0.33, 1],
    [341, 161, 0.21, 0.61],
  ]) {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.scale(k, k);
    g.fillStyle = 'white';
    g.fill(
      new Path2D(
        'M-97 -51Q-35 -51 -4 -9Q7 -22 16 -13L30 -14 16 -6Q64 -39 99 -24Q49 -18 21 15L1 19 -39 56 -21 21 -72 31 -21 6Q-46 -30 -97 -51Z',
      ),
    );
    g.restore();
  }
  return new T.CanvasTexture(c);
}
export function sailPrint(mesh) {
  const birds = swallows();
  const m = mesh.material,
    base = m.onBeforeCompile,
    enabled = { value: false };
  m.onBeforeCompile = (s) => {
    base(s);
    s.uniforms.paintSails = enabled;
    s.uniforms.plum106 = { value: plumPrint() };
    s.uniforms.birds106 = { value: birds };
    s.vertexShader =
      'varying vec2 cloth106;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\n cloth106=position.xy;',
      );
    s.fragmentShader =
      'uniform bool paintSails; uniform sampler2D plum106,birds106; varying vec2 cloth106;\n' +
      s.fragmentShader.replace(
        'gl_FragColor.a=pigmentId;',
        `gl_FragColor.a=pigmentId;
   if(paintSails && abs(pigmentId*255.-242.)<.5 && cloth106.y>.79){
    vec2 uv=(cloth106-vec2(-.63,1.31))/vec2(1.61,2.35);
    if(cloth106.x<-.68)uv=vec2((-cloth106.x-.78)/1.22,(cloth106.y-.92)/1.5);
    if(cloth106.x>1.02)uv=vec2((cloth106.x-1.23)/1.48,(cloth106.y-1.07)/1.72);
    float stain=cloth106.x<-.68?texture2D(birds106,uv).r:texture2D(plum106,uv).r;
    gl_FragColor.a=(193.+8.*stain)/255.;
   }`,
      );
  };
  m.customProgramCacheKey = () => 'plum-sail-106';
  return enabled;
}
