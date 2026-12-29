import * as T from '../lib/three.module.js';
// Channels: loaded pigment, warm/cool variation, raised edge of the knife.
export function atlas(random) {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 14600; i++) {
    const x = random() * 1024,
      y = random() * 1024,
      w = (i < 1600 ? 124 : 54) * (0.2 + random()),
      h = w * (0.1 + 0.36 * random()),
      a = 0.68 * Math.sin(x * 0.01227 + y * 0.006136) + random() * 0.64 - 0.32;
    const color = `rgb(${random() * 255},${random() * 255},128)`;
    const marks = Array.from({ length: 8 }, () => random());
    for (let u of [0, x < 512 ? 1024 : -1024])
      for (let v of [0, y < 512 ? 1024 : -1024]) {
        if (x + u < -w || x + u > 1024 + w || y + v < -w || y + v > 1024 + w) continue;
        g.save();
        g.translate(x + u, y + v);
        g.rotate(a);
        g.scale(w, h);
        g.globalAlpha = i < 1600 ? 0.86 : 0.56;
        g.fillStyle = color;
        g.beginPath();
        g.moveTo(-0.56, 0);
        g.lineTo(-0.39, -0.4);
        g.lineTo(0.13, -0.52);
        g.lineTo(0.53, -0.27);
        g.lineTo(0.42, 0.32);
        g.lineTo(-0.2, 0.47);
        g.closePath();
        g.fill();
        for (let j = 0; j < 8; j++) {
          g.globalAlpha = 0.18 + marks[j] * 0.32;
          g.fillStyle = j % 2 ? '#d5caff' : '#352900';
          g.fillRect(
            -0.64 + marks[j] * 0.36,
            j * 0.105 - 0.42,
            0.26 + marks[(j + 3) % 8] * 0.54,
            0.026,
          );
        }
        g.restore();
      }
  }
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
const common = `
uniform sampler2D oil;
uniform float dusk;
varying vec3 world;
vec3 paint(vec2 uv){return texture2D(oil,uv).rgb-.5;}
float rnd(vec2 p){vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
float noise(vec2 p){vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);return mix(mix(rnd(a),rnd(a+vec2(1,0)),b.x),mix(rnd(a+vec2(0,1)),rnd(a+1.),b.x),b.y)-.5;}
float field(vec2 p){return noise(p)+.52*noise(2.3*p+31.)+.28*noise(5.7*p);}
`;
const recipes = {
  ground: `vec2 q=P.xz;
 vec3 knife=paint(q*.18);vec3 wash=paint(q*.048+knife.xy*.009);
 float broken=field(q*.73+wash.xy*.35)+wash.r*1.33+knife.r*1.14+.39*field(q*6.);
 float warm=field(q*.48+7.)+wash.g*.63;
 vec3 col=mix(vec3(.091,.091,.049),vec3(.347,.192,.046),smoothstep(-.45,.52,warm));
 float road=length(vec2(q.x+.62-.39*(q.y-2.),max(0.,abs(q.y-3.)-1.1)));
 col=mix(col,vec3(.386,.29,.12),1.-smoothstep(.18,1.42,road+.65*broken));
 float contact=min(length(q-vec2(.55,3.3)),min(length(q-vec2(1.72,2.)),length(q-vec2(-4.65,1.3))));
 float ao=min(smoothstep(0.,.85,contact),smoothstep(0.,.68,length(max(abs(q)-vec2(2.,1.4),0.))));
 float bank=length((q-vec2(4.9,-4.3))/vec2(6.3,2.75));
 diffuseColor.rgb=col*clamp(1.+1.05*broken,.29,2.)*(.44+.56*ao)*(.56+.44*smoothstep(1.,1.18,bank+.06*broken));`,
  wall: `vec2 q=vec2(P.x+P.z,P.y);vec3 knife=paint(q*.49);vec3 wash=paint(q*.136);
 float age=field(q*3.+knife.xy*.54)+wash.r*.87+knife.g*.58;
 float damp=smoothstep(.12,.62,.38-P.y*.46+age*.45);
 diffuseColor.rgb=mix(vec3(.65,.532,.307),vec3(.135,.094,.068),max(damp,smoothstep(.27,.7,age)))*(.95+knife.r*1.11+.62*wash.g)*(.42+.58*smoothstep(.01,.57,2.27-P.y));`,
  roof: `vec2 q=vec2(P.x,P.z*1.25);vec3 knife=paint(q*.31);float patina=field(q*3.+knife.xy*.4)+knife.g*.65;
 diffuseColor.rgb*=mix(vec3(1.),vec3(1.97,.91,.48),smoothstep(.2,.52,patina))*(1.+knife.r*.69+patina*.39);`,
  leaf: `vec2 q=vec2(P.x+P.z*.4,P.y+P.z*.38);vec3 knife=paint(q*.42);
 float autumn=field(q*1.6)+.62*knife.r+.37*(P.y-3.);
 diffuseColor.rgb*=mix(vec3(.051,.068,.043),vec3(.438,.249,.037),smoothstep(-.5,.65,autumn))*(1.+1.39*knife.g);`,
  wood: `vec2 q=vec2(P.x+P.z,P.y);vec3 cut=paint(q*vec2(1.1,.22));diffuseColor.rgb*=1.+.92*cut.r+.57*field(q*vec2(36.,3.));`,
  cloth: `vec3 cut=paint(vec2(P.x+.7*P.z,P.y)*vec2(1.7,.55));diffuseColor.rgb*=1.+.66*cut.r+.28*cut.g;`,
  lake: `vec2 q=vec2(P.x-.39*P.z,P.z+.39*P.x);vec3 stroke=paint(q*vec2(.065,.38));
 float refl=field(q*vec2(.63,2.)+stroke.xy*.4)+stroke.r*.63;
 diffuseColor.rgb=mix(vec3(.057,.083,.085),vec3(.24,.304,.228),smoothstep(-.56,.52,refl))+smoothstep(.215,.47,stroke.g+.38*refl)*vec3(.29,.28,.217);`,
  mountains: `vec2 q=vec2(P.x-.89*P.y,P.y-.39*P.z);
 vec3 cut=paint(q*vec2(.09,.031));vec3 slash=paint(q*vec2(.26,.096));
 float val=field(q*vec2(.5,.24)+.42*cut.xy)+cut.r*1.47+slash.r*.97;
 float heat=field(q*.28+3.)+.61*cut.g;
 vec3 col=mix(vec3(.033,.078,.082),vec3(.148,.138,.085),smoothstep(-.36,.55,heat));
 col*=clamp(.91+.96*val,.36,2.2);col+=vec3(.13,.14,.133)*smoothstep(.20,.52,slash.g+.35*val);
 diffuseColor.rgb=mix(col,vec3(.264,.303,.29),.084+.238*smoothstep(22.,30.,-P.z)+.17*(1.-smoothstep(.1,2.2,P.y)))*(1.-dusk*.8);`,
  sky: `vec3 d=normalize(P-cameraPosition);vec2 q=vec2(atan(d.x,-d.z),d.y)*9.;
 vec3 cut=paint(q*.066);vec3 edge=paint(q*.216);
 float cloud=field(q*vec2(.81,1.6)+cut.xy*.51)+.69*cut.r+.39*edge.g+(.087-d.y)*5.;
 diffuseColor.rgb=mix(mix(vec3(.178,.182,.17),vec3(.747,.65,.478),smoothstep(-.83,.76,cloud)),mix(vec3(.014,.024,.048),vec3(.098,.14,.155),smoothstep(-.62,.84,cloud)),dusk);`,
};
export function studio(oil, dusk) {
  const cache = new Map();
  return function mat(type, color = 0xffffff) {
    const id = type + color;
    if (cache.has(id)) return cache.get(id);
    const basic = ['sky', 'mountains'].includes(type);
    const m = new (basic ? T.MeshBasicMaterial : T.MeshStandardMaterial)({
      color,
      side: T.DoubleSide,
      fog: !basic,
    });
    m.customProgramCacheKey = () => type;
    m.onBeforeCompile = (s) => {
      s.uniforms.oil = { value: oil };
      s.uniforms.dusk = dusk;
      s.vertexShader =
        'varying vec3 world;\n' +
        s.vertexShader.replace(
          '#include <project_vertex>',
          `#include <project_vertex>
    vec4 pt=vec4(transformed,1.);
    #ifdef USE_INSTANCING
    pt=instanceMatrix*pt;
    #endif
    world=(modelMatrix*pt).xyz;`,
        );
      s.fragmentShader =
        common +
        s.fragmentShader.replace(
          '#include <color_fragment>',
          `#include <color_fragment>\n{vec3 P=world;${recipes[type]}}`,
        );
    };
    cache.set(id, m);
    return m;
  };
}
export const impasto = `uniform sampler2D tDiffuse,oil;uniform vec2 resolution;varying vec2 vUv;
vec3 ink(vec2 q){return sqrt(max(vec3(.0),texture2D(tDiffuse,q).rgb));}
float value(vec2 q){return dot(ink(q),vec3(.28,.57,.15));}
void main(){
 vec2 p=gl_FragCoord.xy,px=1./resolution;
 vec3 load=texture2D(oil,p/690.).rgb-.5;
 vec3 dry=texture2D(oil,p/233.).rgb-.5;
 vec2 q=vUv+px*(load.xy*5.+dry.xy*3.1);
 vec2 dx=vec2(px.x*3.,0.),dy=vec2(0.,px.y*3.);
 vec2 grad=vec2(value(q+dx)-value(q-dx),value(q+dy)-value(q-dy));
 float edge=length(grad);float a=.5+load.g*2.;
 vec2 t=normalize(vec2(-grad.y,grad.x)+vec2(cos(a),sin(a))*.043);
 vec2 along=t*px*(10.+load.r*7.);vec2 across=vec2(-t.y,t.x)*px*4.8;
 vec3 src=ink(q),sum=vec3(0.);float total=0.;
 for(int k=0;k<4;k++){
  vec2 u=k<2?along:-along,v=(k==0||k==2)?across:-across;
  vec3 b=ink(q+u*.43),c=ink(q+u*.86+v*.28),d=ink(q+v*.78),e=ink(q+u*.38+v*.62);
  vec3 avg=(src+b+c+d+e)*.2;
  vec3 varc=(src*src+b*b+c*c+d*d+e*e)*.2-avg*avg;
  float w=1./(.00048+abs(dot(varc,vec3(.35))));w*=w;
  sum+=avg*w;total+=w;
 }
 vec3 col=mix(src,sum/total,.685-.39*smoothstep(.08,.33,edge));
 float ridge=texture2D(oil,(p+vec2(0.,1.2))/690.).b-load.b-.5;
 float tooth=fract(52.982*fract(dot(p,vec2(.06711,.005837))))-.5;
 float weave=sin(p.x*2.6+.48*sin(p.y*2.))*sin(p.y*2.77);
 col*=1.+.271*load.r+.179*dry.r+.72*ridge+.024*weave;
 col+=.028*tooth+.019*dry.g+vec3(.048,.047,.042);
 col=mix(col,vec3(dot(col,vec3(.27,.6,.13))),.19);
 col*=.986-.23*dot(vUv-.5,vUv-.5);
 gl_FragColor=vec4(col*col,1.);
}`;
