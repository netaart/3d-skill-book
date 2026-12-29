// Reused sculpting and palette functions from clay-material, clay-plate and neon-plate.
export const atlasPigments = `
const vec3 CLAY_SUN = normalize(vec3(-.66, .95, .49));

float clayHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

// 指纹：圆角方格里的同心环，x = 脊线（±1），y = 覆盖（0/1）。
// 只有约一半的格子有指纹，其余留作拇指压窝，避免满屏程序化花纹。
vec2 clayPrint(vec2 p, float seed) {
  vec2 c = floor(p), f = fract(p) - .5;
  float h = clayHash(c + seed * 17.3);
  vec2 q = f - (vec2(clayHash(c + 3.1 + seed), clayHash(c + 7.7 + seed)) - .5) * .30;
  float ang = h * 6.2831853;
  q = mat2(cos(ang), -sin(ang), sin(ang), cos(ang)) * q;
  q.x *= .70;
  float a = atan(q.y, q.x);
  float r = length(q);
  float warp = .045 * sin(a * 2. + h * 8.) + .022 * sin(a * 5.3 + 2.1);
  float phase = (r + warp) * 36.;
  float ridge = sin(phase + h * 13.);
  float aa = fwidth(phase);
  ridge *= 1. - smoothstep(2.0, 4.6, aa);
  float core = 1. - smoothstep(0., .05, abs(r - .17 + .035 * sin(a * 2. + h * 5.)));
  ridge *= 1. - .45 * core;
  float loop = 1. - smoothstep(.30, .47, r + warp * .5);
  float occ = loop * step(.42, clayHash(c + seed * 5.1 + 2.3));
  return vec2(ridge * occ, occ);
}

// 三向投影，让墙面、屋顶、坡地、山体都有同一尺度的指印。
vec2 clayPrint3(vec3 w, vec3 n) {
  vec3 wt = pow(abs(n), vec3(4.));
  wt /= max(wt.x + wt.y + wt.z, .0001);
  vec2 a = clayPrint(w.zy * .17, 1.), b = clayPrint(w.xz * .17, 2.), c = clayPrint(w.xy * .17, 3.);
  return a * wt.x + b * wt.y + c * wt.z;
}

// 手掌与刮刀留下的大尺度起伏（同时用于明暗和色差）。
float clayPit(vec3 w) {
  return noise(w.xz * 1.7 + w.y * vec2(.7, .4)) * .50
       + noise(w.xy * 3.3 + w.z * vec2(.5, .9)) * .30
       + noise(w.zy * 6.1 + w.x * .6) * .20;
}

// 哑光陶土光照：包裹式明暗 + 冷天光 + 暖反弹光 + 柔边反光。
vec3 clayLight(vec3 albedo, vec3 n, float direct,vec3 vWorld) {
  vec3 L = CLAY_SUN;
  float wrap = clamp((dot(n, L) + .46) / 1.46, 0., 1.);
  wrap = wrap * wrap * (3. - 2. * wrap);
  vec3 amb = mix(vec3(.46, .42, .39), vec3(.58, .68, .75), clamp(n.y * .55 + .45, 0., 1.));
  vec3 col = albedo * (amb * .62 + vec3(1.09, 1.01, .88) * wrap * mix(.24, 1.02, direct));
  vec3 V = normalize(eye - vWorld);
  float rim = pow(1. - max(dot(n, V), 0.), 2.8);
  col += albedo * rim * vec3(.32, .29, .23) * (.30 + .70 * direct);
  vec3 H = normalize(L + V);
  col += vec3(1., .94, .83) * pow(max(dot(n, H), 0.), 26.) * .055 * direct;
  return col;
}

float cloudLobe(vec2 p, vec2 c, float seed) {
  vec2 q = (p - c) * vec2(1., 2.0);
  float d = 1e9;
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    vec2 o = vec2((fi - 2.) * .33 + .16 * sin(seed + fi * 1.7), .10 * sin(seed * 1.3 + fi * 2.2));
    float r = .26 + .07 * sin(seed * 2.1 + fi);
    d = min(d, length(q - o) - r);
  }
  return -d;
}
float cloudField(vec2 p) {
  float d = -1.;
  d = max(d, cloudLobe(p, vec2(-1.55, .16), 1.3));
  d = max(d, cloudLobe(p, vec2(-1.05, .30), 4.1));
  d = max(d, cloudLobe(p, vec2(-.50, .15), 7.7));
  d = max(d, cloudLobe(p, vec2(.45, .34), 2.3));
  d = max(d, cloudLobe(p, vec2(1.55, .18), 9.2));
  d = max(d, cloudLobe(p, vec2(-.90, .78), 6.2));
  d = max(d, cloudLobe(p, vec2(.90, .74), 2.9));
  return d;
}

vec3 claySky(vec3 ray) {
  float h = ray.y;
  float az = atan(ray.z, ray.x);
  vec3 horizon = vec3(.94, .885, .78);
  vec3 mid = vec3(.74, .85, .86);
  vec3 zenith = vec3(.46, .65, .75);
  vec3 col = mix(horizon, mid, smoothstep(-.01, .11, h));
  col = mix(col, zenith, smoothstep(.06, .55, h));
  // 左后方摄影棚暖光
  float glow = pow(max(0., dot(normalize(vec3(ray.x, max(ray.y, .01), ray.z)), normalize(vec3(.35, .08, -.93)))), 3.);
  col = mix(col, vec3(1., .90, .72), glow * .26);
  // 手压云
  vec2 p = vec2(az * .85, h * 2.4);
  float f = cloudField(p);
  float fLight = cloudField(p + vec2(-.035, .055));
  float cov = smoothstep(0., .055, f);
  float litC = clamp((fLight - f) * 9. + .55, 0., 1.);
  vec3 ccol = mix(vec3(.73, .74, .76), vec3(.99, .955, .885), litC);
  ccol += vec3(.030, .026, .024) * smoothstep(.03, .10, fLight);
  float edge = smoothstep(0., .02, f) * (1. - smoothstep(.02, .07, f));
  ccol = mix(ccol, ccol * vec3(.82, .81, .79), edge * .38);
  col = mix(col, ccol, cov * .93);
  return col;
}

vec3 nhex(float r, float g, float b) { return vec3(r, g, b) / 255.; }

// 深靛暗部与青 / 粉发光色
const vec3 C_VOID   = vec3(.008, .004, .045);
const vec3 C_DEEP   = vec3(.030, .014, .130);
const vec3 C_INDIGO = vec3(.078, .042, .300);
const vec3 C_VIOLET = vec3(.310, .170, .780);
const vec3 C_CYAN   = vec3(.220, .950, 1.000);
const vec3 C_PINK   = vec3(1.000, .230, .640);
const vec3 C_ROSE   = vec3(1.000, .580, .880);
const vec3 C_WHITE  = vec3(.860, .990, 1.000);

vec3 ramp4(vec3 a, vec3 b, vec3 c, vec3 d, float t) {
  vec3 r = mix(a, b, smoothstep(.0, .34, t));
  r = mix(r, c, smoothstep(.32, .70, t));
  r = mix(r, d, smoothstep(.68, 1.0, t));
  return r;
}

// 像素夜空：靛紫渐变、阶梯地平辉光、像素星、切条像素月与块状云。
vec3 neonSky(vec3 ray, float night) {
  float h = clamp(ray.y, -.08, 1.);
  vec3 horizon = mix(nhex(62., 14., 102.), nhex(94., 20., 126.), .4);
  vec3 mid = nhex(28., 10., 88.);
  vec3 zenith = nhex(5., 2., 30.);
  vec3 col = mix(horizon, mid, smoothstep(-.03, .28, h));
  col = mix(col, zenith, smoothstep(.25, .85, h));

  vec2 azv = normalize(ray.xz + vec2(1e-4));
  float azPink = max(0., dot(azv, normalize(vec2(.52, -.78))));
  float azCyan = max(0., dot(azv, normalize(vec2(-.70, .40))));
  col += vec3(.42, .055, .27) * pow(azPink, 4.) * exp(-max(ray.y, 0.) * 5.5) * (.75 + .45 * night);
  col += vec3(.02, .17, .25) * pow(azCyan, 4.) * exp(-max(ray.y, 0.) * 7.) * (.60 + .40 * night);

  // 地平线色阶：硬边分层，避免平滑渐变
  float band = floor(h * 22.) / 22.;
  col = mix(col, mix(horizon, mid, smoothstep(-.03, .28, band)), .34 * (1. - smoothstep(.04, .24, h)));

  // 像素月：圆盘 + 横向切条 + 青色光晕
  vec3 md = normalize(vec3(.028, .008, -1.));
  float mdot = dot(ray, md);
  float ang = acos(clamp(mdot, -1., 1.));
  float moon = 1. - smoothstep(.034, .038, ang);
  float cut = step(.42, fract((ray.y - md.y + .02) * 165.));
  vec3 moonCol = mix(nhex(176., 250., 255.), nhex(255., 158., 226.), smoothstep(.40, .62, ray.x));
  col = mix(col, moonCol * (1.02 + .30 * night), moon * mix(1., cut, .42));
  col += vec3(.10, .32, .48) * (1. - smoothstep(.040, .20, ang)) * .60;

  // 像素星：按视线方向量化成方块
  vec3 q = floor(ray * 230.);
  float st = seed(q.xy + q.z * 17.7 + q.x * .3);
  float star = step(.9965, st) * smoothstep(.0, .12, h) * smoothstep(.0, .17, ang);
  col += star * mix(C_CYAN, C_ROSE, step(.9995, st)) * (.42 + .4 * night);

  // 块状像素云
  vec2 p = ray.xz / max(ray.y + .24, .14);
  p = p * vec2(.85, 1.15) + vec2(2.4, -1.1);
  float n = noise(floor(p * 2.6) / 2.6) * .55
          + noise(floor(p * 5.8) / 5.8 + 4.7) * .30
          + noise(floor(p * 11.5) / 11.5 + 9.3) * .15;
  float body = smoothstep(.535, .555, n) * smoothstep(.0, .16, ray.y) * (1. - smoothstep(.52, .82, ray.y));
  float lit = smoothstep(.585, .61, n);
  vec3 cc = mix(nhex(24., 11., 64.), nhex(48., 20., 96.), lit);
  cc = mix(cc, nhex(84., 196., 240.), smoothstep(.615, .655, n) * .26);
  cc += vec3(.26, .04, .18) * (1. - lit) * .25;
  col = mix(col, cc, body * .86);
  return col;
}

`;
