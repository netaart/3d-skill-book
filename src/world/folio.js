// Port of screenDabs and the tri-planar phosphor field from hogwarts-glow-lab.
export const folio = `
float screenDabs(vec2 p, float footprint, float px, vec2 stretch, float warp) {
  float lod = log2(max(footprint * px, 1e-4));
  float l0 = floor(lod), f = lod - l0;
  vec2 q0 = p * exp2(-l0) * stretch, q1 = q0 * .5;
  float n0 = noise(q0 + noise(q0 * .5 + 3.7) * warp);
  float n1 = noise(q1 + noise(q1 * .5 + 3.7) * warp);
  float n = mix(n0, n1, f);
  // Re-expand the contrast lost by averaging two octaves mid-fade.
  return clamp(.5 + (n - .5) * (1. + .55 * (1. - abs(f * 2. - 1.))), 0., 1.);
}
vec3 rand3(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);return fract((a.xxy+a.yzz)*a.zyx);}
 vec3 sparks(vec2 q,float footprint){
  vec3 r=rand3(mod(floor(q),1024.));
  float flash=step(.977,r.z), rad=min(.45,(.125+.165*r.x+.1*flash)*1.0);
  float d=length(fract(q)-.5-(r.xy-.5)*min(.69,1.-2.*rad));
  float aa=clamp(footprint*.46,.03,.48);
  float spot=1.-smoothstep(rad*.43-aa,rad+aa,d);
  float tw=.78+.22*sin(seconds*(1.3+r.x*2.7)+r.x*91.);
  vec3 glow=mix(vec3(.035,.91,.49),vec3(.57,1.,.89),r.z*r.z)*tw*(.36+.85*r.z+flash*2.)*spot;
  return mix(glow,vec3(.028,.115,.079)*min(1.0*1.0,2.),smoothstep(.38,1.1,footprint));
 }
 vec3 layer(vec3 p,vec3 w,float scale,float px){p*=scale;float a=px*scale;return w.x*sparks(p.zy,a)+w.y*sparks(p.xz,a)+w.z*sparks(p.xy,a);}
`;
