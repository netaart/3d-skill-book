// Palette, gold leaf and border from hogwarts-atlas-manuscript/manuscript-glsl.js
export const gild128 = `
const vec3 ULTRA_L=vec3(.255,.4,.7);
const vec3 EMER_D=vec3(.04,.155,.105),EMER_L=vec3(.38,.61,.33),VERM_D=vec3(.43,.085,.055);
const vec3 INK = vec3(.205, .120, .072);
const vec3 GOLD_D = vec3(.420, .255, .060);
const vec3 GOLD = vec3(.820, .620, .200);
const vec3 GOLD_L = vec3(.990, .855, .450);
const vec3 ULTRA_D = vec3(.045, .078, .245);
const vec3 ULTRA = vec3(.115, .215, .510);
const vec3 VERM = vec3(.700, .165, .105);
const vec3 EMER = vec3(.115, .345, .215);
const vec3 PAPER = vec3(.925, .846, .688);
const vec3 PAPER_L = vec3(.972, .918, .790);
float pageBand128(float x, float a, float b) {
  return smoothstep(a, a + 1.2, x) * (1. - smoothstep(b - 1.2, b, x));
}
vec3 goldLeaf(float t) {
  float v = clamp(t, 0., 1.);
  vec3 c = mix(GOLD_D, GOLD, smoothstep(.05, .58, v));
  return mix(c, GOLD_L, smoothstep(.58, .98, v));
}
// 抄本边框：双金线 + 蓝红相间细带 + 四角金箔花章（全部在画面边缘，不遮城堡）
vec4 manuscriptFrame(vec3 col, vec2 uv, vec2 cssSize) {
  vec2 pos = uv * cssSize;
  float dpx = min(min(pos.x, cssSize.x - pos.x), min(pos.y, cssSize.y - pos.y));
  float lineOuter = pageBand128(dpx, 8.0, 10.8);
  float lineInk = pageBand128(dpx, 11.3, 12.2);
  float lineInner = pageBand128(dpx, 18.2, 19.6);
  vec3 gold = goldLeaf(.74);
  col = mix(col, gold, lineOuter * .95);
  col = mix(col, INK, lineInk * .70);
  col = mix(col, goldLeaf(.62), lineInner * .88);
  // 蓝红相间的小方块饰带
  float bandZone = pageBand128(dpx, 12.6, 18.0);
  float along = (pos.x > cssSize.x * .5 ? pos.y : pos.y);
  float alongX = pos.x;
  float seg = floor((pos.x + pos.y) / 28.0);
  float insideSeg = smoothstep(.08, .14, fract((pos.x + pos.y) / 28.0)) * (1. - smoothstep(.86, .92, fract((pos.x + pos.y) / 28.0)));
  vec3 bead = mod(seg, 3.) < 1. ? ULTRA : mod(seg, 3.) < 2. ? VERM : EMER;
  col = mix(col, bead, bandZone * insideSeg * .84);
  col = mix(col, goldLeaf(.80), bandZone * (1. - insideSeg) * .70);

  // 四角圆章：金环 + 青金石底 + 朱砂心 + 金叶
  vec2 corner = min(pos, cssSize - pos);
  vec2 cc = corner - vec2(35., 35.);
  float cr = length(cc);
  float medal = 1. - smoothstep(23.5, 24.8, cr);
  float medalRing = smoothstep(19.0, 20.2, cr) * (1. - smoothstep(23.2, 24.3, cr));
  float innerRing = 1. - smoothstep(.009, .012, abs(cr - 13.5));
  float heart = 1. - smoothstep(5.0, 6.6, cr);
  vec3 medCol = mix(ULTRA_D, ULTRA, smoothstep(-24., 24., cc.y));
  medCol = mix(medCol, medCol * vec3(1.18, 1.14, 1.05), (1.-smoothstep(-18.,0.,cc.y)) * .5);
  col = mix(col, medCol, medal * .95);
  col = mix(col, goldLeaf(.82), medalRing * .97);
  col = mix(col, goldLeaf(.75), innerRing * .9);
  col = mix(col, VERM, heart * .95);
  // 四瓣金叶
  float xx = abs(cc.x), yy = abs(cc.y);
  float petal = 1. - smoothstep(1.0, 2.3, min(length(vec2(xx - 8.4, yy - 8.4)) - 4.4, length(vec2(xx - 8.4, yy + 8.4)) - 4.4));
  col = mix(col, goldLeaf(.86), petal * medal * .95);
  return vec4(col, max(max(lineOuter, lineInner), medal));
}
vec3 page128(vec3 p,vec3 N,vec3 ray,float z,bool wet,float line){
 vec4 tex=texture2D(image,v);float tag=round(tex.a*255.);
 vec3 rgb=sqrt(max(tex.rgb,vec3(0.)));float l=dot(rgb,vec3(.24,.65,.11));
 float f=smoothstep(.08,.784,l+.09*N.y);
 float radius=length(p.xz);
 if(z>218.)return mix(PAPER,PAPER_L,smoothstep(-.14,.21,ray.y));
 if(wet){
  vec2 u=p.xz;float t=seconds*.066,drift=noise(u*.28+t);
  float stroke=u.y*2.5+.21*sin(u.x*2.3+u.y)+drift*.67+t;
  float dash=smoothstep(.61,.86,noise(vec2(u.x*.83,floor(stroke)+t)));
  vec3 lake=mix(ULTRA_D,ULTRA,.51+.33*drift+.31*l);
  lake=mix(lake,ULTRA_D,.61*smoothstep(.51,.68,tex.a));
  lake=mix(lake,ULTRA_L,stroke128(fract(stroke)-.5,.027)*dash*.69*(1.-smoothstep(13.,27.,radius)));
  return mix(lake,GOLD_L,.66*(1.-smoothstep(.26,.47,tex.a)));
 }
 bool roof=tag==243.||tag==231.,leaf=tag==222.||rgb.g>rgb.r*1.08;
 vec3 paint=mix(vec3(.535,.377,.246),PAPER_L,f);
 if(roof)paint=mix(ULTRA_D,vec3(.212,.352,.685),f);
 else if(leaf||p.y<1.13&&abs(N.y)>.5)paint=mix(EMER_D,EMER_L,f);
 else if(rgb.r>rgb.g*1.52&&rgb.r>.36)paint=mix(VERM_D,VERM,f);
 else if(l<.24)paint=INK;
 if(tag==214.)paint=mix(GOLD,GOLD_L,.88);
 float rim=roof?max(.51*line,.23*stroke128(fract(p.y*3.3)-.5,.04)):0.;
 if(radius>8.&&p.y>1.&&l>.6)paint=mix(PAPER,VERM,.36);
 paint=mix(paint,INK,.41*line);paint=mix(paint,goldLeaf(.72+.17*f),rim);
 return paint;
}
vec3 illuminated128(vec3 rgb, vec3 wp){
 float ratio=clamp(max(785.*px.y,580.*px.x),.54,1.85);
 vec3 page=manuscriptFrame(rgb,v,ratio/px).rgb;
 float fibre=noise(wp.xz*38.+wp.y*vec2(17.,-11.))-.5;
 return page+.035*fibre;
}
`;
