import { dialY } from './profile.js';
import * as T from './lib/three.module.js';
// Distances are in island units; both the lit surfaces and airborne dust use the same wave.
const wave = `
float radiusAt(float t){return (t-.12)*13.4+48.*pow(max(t-.59,0.),2.);}
float bellDistance(vec3 world){vec3 q=(world-vec3(-.94,${dialY},-1.53))*vec3(1.,.68,1.);return length(q)-1.30;}
float soft(float x){return exp(-x*x);}
`;
export const echoGLSL =
  wave +
  `
uniform vec3 eye;
vec3 resonance(vec3 rgb,vec3 world,float p,float edge,float water){
  float strength=smoothstep(0.,.105,p)*(1.-smoothstep(.76,1.,p));
  vec3 v=world-vec3(-.94,${dialY},-1.53);
  float face=length(vec2(min(abs(v.x),abs(v.z)),v.y));
  float dial=soft((max(abs(v.x),abs(v.z))-1.31)/.26);
  float strike=soft((p-.134)/.104);
  float q=bellDistance(world)-radiusAt(p);
  float pulse=soft(q/1.06);
  float light=dot(rgb,vec3(.23,.66,.11));
  vec3 gold=vec3(1.,.67,.235),aqua=vec3(.24,.95,1.);
  vec3 glow=gold*dial*strike*(.11*soft(face/.77)+.76*soft((face-.605)/.068));
  // A glint follows relief and glass rather than painting a line across the image.
  float response=(1.-.8*strike*dial*soft(face/.69))*(1.-.43*strike);
  glow+=gold*response*pulse*(.094+.31*edge+.20*smoothstep(.54,.91,light));
  glow+=vec3(1.,.89,.49)*response*soft(q/.23)*(.038+.18*edge);
  float jet=length(world.xz-vec2(0.,4.54));
  glow+=aqua*soft((p-.51)/.135)*soft(jet/.86)*smoothstep(.94,1.53,world.y)*.48;
  if(water>.5){
    float wobble=.045*sin(world.x*4.+world.z*5.+p*19.)+.034*sin(11.*world.z);
    float u=q+wobble;
    float ripple=.67*soft(u/.096)+.36*soft((u+.36)/.063)+.17*soft((u+.87)/.049);
    glow=mix(glow,aqua*.23*pulse+mix(gold,aqua,.53)*ripple,.93);
  }
  float shade=soft((p-.46)/.29);
  rgb*=mix(vec3(1.),vec3(.73,.78,.91),shade*strength);
  return rgb+glow*strength;
}`;

// One depth-aware point batch for glints on the dials, local lamp halos and rising flecks.
export function echoes(renderer, depth) {
  const positions = [],
    attrs = [];
  let seed = 612;
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const add = (x, y, z, size, kind) => {
    positions.push(x, y, z);
    attrs.push(size, kind, rand());
  };
  for (let j = 0; j < 4; j++) {
    let a = (j * Math.PI) / 2;
    add(-0.94 + 1.43 * Math.sin(a), dialY, -1.53 + 1.43 * Math.cos(a), 4.8, 1);
  }
  for (let s of [-1, 1])
    for (let [x, z] of [
      [4.58, 3.59],
      [4.58, 5.29],
      [3.7, 6.72],
    ])
      add(x * s, 1.47, z, 2.32, 2);
  add(0, 1.84, 4.54, 3.25, 3);
  for (let i = 0; i < 395; i++) {
    const a = rand() * Math.PI * 2,
      r = rand(),
      f = rand();
    if (i < 57)
      add(
        -0.94 + 1.51 * Math.sin(a),
        dialY + 1.32 * (f - 0.5),
        -1.53 + 1.51 * Math.cos(a),
        0.23 + 0.34 * r,
        0,
      );
    else if (i < 111)
      add(
        Math.cos(a) * (0.36 + f * 0.53),
        1.12 + 0.4 * r,
        4.54 + Math.sin(a) * (0.36 + f * 0.53),
        0.38,
        0,
      );
    else if (i < 253)
      add((rand() - 0.5) * 9.6, 1.02 + f * 1.52, 2.28 + r * 4.83, 0.22 + 0.42 * rand(), 0);
    else if (i < 348)
      add(
        Math.cos(a) * (2.7 + 2 * r),
        1.7 + f * 5.13,
        Math.sin(a) * (2 + r) - 0.69,
        0.23 + 0.4 * rand(),
        0,
      );
    else add(Math.cos(a) * (6 + 5 * r), 0.2, Math.sin(a) * (7 + 4 * f), 0.35 + 0.23 * r, 0);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  g.setAttribute('spec', new T.Float32BufferAttribute(attrs, 3));
  const u = { p: { value: 0 }, size: { value: new T.Vector2() }, zbuf: { value: depth } };
  const mat = new T.ShaderMaterial({
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    depthTest: false,
    uniforms: u,
    vertexShader: `attribute vec3 spec;uniform float p;uniform vec2 size;varying vec3 color;varying float kind,dist;
    ${wave}
    void main(){
      vec3 pos=position;kind=spec.y;float h=spec.z;
      // Gate secondary lights with the same expanding sphere as the palette.
      float waveTime=p/1.76+.36;
      float radius=(waveTime-.15)*2.84+74.*pow(waveTime-.36,2.);
      vec3 offset=pos-vec3(-.94,${dialY},-.179);
      float t=radius-length(offset);
      float mag=smoothstep(0.,.095,p)*(1.-smoothstep(.76,1.,p))*smoothstep(.12,.52,t);
      // Keep glints local to the clock and town, never pre-light offshore objects.
      mag*=1.-smoothstep(5.3,6.5,length(offset.xz));
      if(kind<.5){
        float life=clamp((t+1.06-h*1.57)/4.6,0.,1.);
        float a=h*25.+life*2.8;
        pos+=vec3(cos(a)*.53,.56+1.48*h,sin(a)*.53)*life;
        mag*=sin(3.14159*life)*(1.-life*.38);
      }else if(kind<1.5)mag*=soft((p-.136)/.099)*.68;
      else if(kind<2.5)mag*=soft(t/1.87)*.75;
      else mag*=soft((p-.53)/.115)*.76;
      vec4 mv=modelViewMatrix*vec4(pos,1.);dist=-mv.z;
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp(size.y*projectionMatrix[1][1]*spec.x*.5/max(dist,.2),4.,kind<.5?29.:264.);
      color=(kind>2.5?vec3(.34,1.,1.):mix(vec3(1.,.55,.12),vec3(1.,.95,.62),h))*mag*smoothstep(.35,1.6,dist);
    }`,
    fragmentShader: `uniform sampler2D zbuf;uniform vec2 size;varying vec3 color;varying float kind,dist;
    void main(){
      float z=.08/(1.-texture2D(zbuf,gl_FragCoord.xy/size).x*.999666667);
      float visible=1.-smoothstep(.01,kind<.5?.14:.74,dist-z);
      vec2 v=abs(gl_PointCoord*2.-1.);float r=length(v);
      float g=exp(-r*r*5.)*.66+exp(-r*6.)*.7;
      if(kind>.5&&kind<1.5)g*=.58*smoothstep(.14,.34,r);
      if(kind>2.5)g*=.56;
      if(kind<.5)g=exp(-r*r*49.)*1.52+exp(-r*r*6.)*.34+exp(-min(v.x,v.y)*27.-r*3.);
      gl_FragColor=vec4(color*g*visible*(1.-smoothstep(.75,1.,r)),1.);
    }`,
  });
  const dust = new T.Points(g, mat);
  dust.frustumCulled = false;
  return (cam, p, w, h) => {
    if (p <= 0 || p >= 1) return;
    u.size.value.set(w, h);
    u.p.value = p;
    const clear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.render(dust, cam);
    renderer.autoClear = clear;
  };
}
