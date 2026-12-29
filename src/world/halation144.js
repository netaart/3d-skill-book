import * as T from './lib/three.module.js';
// Store radiance of visible emitters only. Never diffuse the scene colour.
const gain = new Map([
  [4, 1.15],
  [8, 0.8],
  [9, 1.22],
  [10, 0.64],
  [57, 1.18],
  [88, 1],
  [99, 0.46],
]);
export function halation(renderer, u, screen, geometry, lamps) {
  const anchors = lamps
    .filter(([p]) => p.z > 3 && p.y > 0.43)
    .sort(([a], [b]) => b.z - a.z)
    .slice(0, 12)
    .map(([p, r]) => new T.Vector4(p.x, p.y, p.z, r));
  while (anchors.length < 12) anchors.push(new T.Vector4(0, -100, 0, 0));
  const rt = new T.WebGLRenderTarget(1, 1, {
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
    depthBuffer: false,
  });
  Object.assign(u, {
    emission144: { value: null },
    power144: { value: 0 },
    dock144: { value: anchors },
  });
  const mask = new T.Mesh(
    geometry,
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms: { image: u.image, media: u.media },
      vertexShader: `void main(){gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `uniform sampler2D image;uniform vec3 media;
 void main(){ivec2 size=textureSize(image,0);vec3 sum=vec3(0.);
 for(int j=0;j<4;j++){
  ivec2 at=ivec2(gl_FragCoord.xy)*2+ivec2(j%2,j/2);
  vec4 raw=texelFetch(image,min(at,size-1),0);float tag=round(raw.a*255.);
  if(tag==214.)sum.r+=smoothstep(.13,.67,raw.r);
  if(media.x==88.&&(tag==197.||tag==198.))sum.g+=.84;
 }
 gl_FragColor=vec4(sum*.25,1.);}`,
    }),
  );
  mask.frustumCulled = false;
  return (id, w, h, hold = false) => {
    u.power144.value = gain.get(id) || 0;
    if (!u.power144.value) {
      u.emission144.value = null;
      if (!hold && rt.width > 1) rt.setSize(1, 1);
      return;
    }
    rt.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
    renderer.setRenderTarget(rt);
    renderer.render(mask, screen);
    u.emission144.value = rt.texture;
  };
}
export const lampGLSL = `
uniform sampler2D emission144;uniform float power144;uniform vec4 dock144[12];
vec2 halo144(float lod){
 vec2 r=px*exp2(lod)*1.29;
 return .25*(textureLod(emission144,v+r,lod).rg+textureLod(emission144,v-r,lod).rg+textureLod(emission144,v+vec2(r.x,-r.y),lod).rg+textureLod(emission144,v+vec2(-r.x,r.y),lod).rg);
}
vec3 scatter144(vec3 col,vec3 p,float z,bool wet){
 float id=media.x;
 float l=clamp(log2(min(1./px.x,1./px.y)/520.),-.45,1.85);
 vec2 e=.62*halo144(.53+l)+1.49*halo144(1.99+l)+2.15*halo144(3.35+l);
 vec3 warm=id==9.?vec3(1.,.63,.22):vec3(1.,.455,.108);
 vec3 light=warm*e.r+vec3(.115,.93,.7)*e.g*.71;
 // Pier lamps: diffuse falloff on solid surfaces and broken specular paths on water.
 if(id!=99.&&z<130.&&length(p.xz)<19.){
  vec3 n=normalize(cross(dFdx(p),dFdy(p))+vec3(1e-9));
  vec3 reflected=reflect(normalize(p-eye),vec3(0.,1.,0.));float pool=0.;
  float wave=wet?noise(p.xz*vec2(3.4,16.)+vec2(seconds*.22,seconds*.77)):0.;
  for(int i=0;i<12;i++){
   vec3 d=dock144[i].xyz-p;float r=dock144[i].w;
   float q=dot(d,d);
   if(!wet){if(q<5.)pool+=r*(.18+.82*max(0.,dot(n,d)*inversesqrt(q+.001)))*max(0.,1.-q*.2)/(.59+q);}
   else if(q<47.&&d.y>.01){
    vec3 spec=normalize(d)-reflected;
    float err=length(vec3(spec.x+.17*(wave-.5),spec.y*.29,spec.z));
    pool+=r*(1.-smoothstep(.018,.173,err))*smoothstep(.36,.74,wave)/(1.+q*.084);
   }
  }
  light+=warm*min(.82,pool*(wet?1.48:.48));
 }
 return col+(1.-clamp(col,0.,1.))*(1.-exp(-power144*light));
}`;
