// Brush and four-value pigment ramp ported from hogwarts-atlas-gouache/gouache-style.js
export const gouacheGLSL = `
float gHash(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715))));
}
float gNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(gHash(i), gHash(i + vec2(1., 0.)), f.x),
             mix(gHash(i + vec2(0., 1.)), gHash(i + vec2(1., 1.)), f.x), f.y);
}
float gFbm(vec2 p) {
  return gNoise(p) * .55 + gNoise(p * 2.03 + 7.1) * .30 + gNoise(p * 4.07 - 3.3) * .15;
}
vec2 gRot(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}
float gCut(float edge, float x) {
  float w = clamp(fwidth(x) * .85, .006, .085);
  return smoothstep(edge - w, edge + w, x);
}
// 一笔的方向、长短、刷毛与破边。x = 笔身明度，y = 刷毛细纹，z = 大块走向扭曲。
vec3 gMark(vec2 p, float angle, float scale, float seed) {
  vec2 q = gRot(p, angle) * scale;
  float body = gNoise(vec2(q.x * .55, q.y * 2.65) + seed) * .62
             + gNoise(vec2(q.x * 1.15, q.y * 5.7) + seed * 3.1) * .38;
  float bristle = gNoise(vec2(q.x * 1.7, q.y * 14.0) + seed * 5.3);
  return vec3(body, bristle, fract(body * 3.7 + bristle * .63));
}
// 四阶不透明水粉色阶：深冷 → 冷影 → 暖中间调 → 受光暖亮面。
vec3 gRamp(vec3 c0, vec3 c1, vec3 c2, vec3 c3, float t, float edge) {
  float w = max(edge, .025);
  vec3 c = mix(c0, c1, smoothstep(.20 - w, .20 + w, t));
  c = mix(c, c2, smoothstep(.50 - w, .50 + w, t));
  c = mix(c, c3, smoothstep(.78 - w, .78 + w, t));
  return c;
}
`;
