// Starbell palette plate, using the six-step 16-bit swatches of the style atlas.
import * as T from './lib/three.module.js';
const rows = [
  '272a60 414989 796c9e b98f92 ecb97d ffe8ad', // stone
  '3a1750 71224f b33349 e4583a ff8f45 ffd070', // clay
  '251433 4c233f 7d3639 b86337 ea9d4e ffd17a', // timber
  '0d2a4e 124a60 1b7566 2fa25c 69c94f b6e85a', // leaves
  '132554 244274 287493 32b0bb 73dfcf deffe9', // copper
  '083054 094b71 076780 108499 2eabb4 77d8cf', // water
  '472251 853164 c44d78 f38493 ffb1b5 ffe7cc', // blossom
  '532338 9e4431 e47927 ffaa35 ffdd6d fff8bd', // lights
  '1f1c40 3a2956 695077 987294 c399a0 f4d9b5', // slate
  '24488a 4177be 64addd 8bd9eb b6eeeb fff4ce',
];
export function palette() {
  const data = Uint8Array.from(
    rows
      .join(' ')
      .split(' ')
      .flatMap((hex) => {
        let n = parseInt(hex, 16);
        return [n >> 16, (n >> 8) & 255, n & 255, 255];
      }),
  );
  const tex = new T.DataTexture(data, 6, rows.length);
  tex.needsUpdate = true;
  return tex;
}
export const printGLSL = `
uniform sampler2D swatches;
uniform vec3 waterEye;
uniform float style,cell,seconds;
uniform mat4 invProj;
uniform mat3 rotationWorld;
float seed(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 ramp(float row,float k){return texture2D(swatches,vec2((clamp(floor(k),0.,5.)+.5)/6.,(row+.5)/10.)).rgb;}
vec3 printPixel(vec2 uv){
 vec2 stepUV=px*cell;
 vec2 id=floor(uv/stepUV),q=(id+.5)*stepUV;
 float d=depth(q);
 vec4 mid=texture2D(image,q);
 vec3 s=mid.rgb;
 float peak=0.,edge=0.;
 for(int i=0;i<4;i++){
   vec2 delta=i<2?vec2(i==0?1.:-1.,0.):vec2(0.,i==2?1.:-1.);
   vec2 at=q+delta*stepUV;
   float other=depth(at);
   peak=max(peak,other-d);
   edge=max(edge,d-other);
   s+=texture2D(image,q+delta*stepUV*.31).rgb*.225;
 }
 vec3 c=sqrt(max(vec3(0.),s/1.9));
 float l=dot(c,vec3(.275,.615,.11));
 float grid=mod(id.x+mod(id.y,2.),2.)-.5;
 float grain=.23*grid;
 if(d>219.){
   vec3 ray=normalize(rotationWorld*(invProj*vec4(q*2.-1.,1.,1.)).xyz);
   float h=ray.y;
   vec3 sky=ramp(9.,4.25-3.0*smoothstep(.035,.85,h)+grain*.44);
   float a=atan(ray.z,ray.x)*1.91;
   float x=fract(a)-.5,y=(h-.085-seed(vec2(floor(a),2.))*.19)*3.9;
   float p=length(vec2(x+.12,y)*vec2(1.,1.31))-.14;
   p=min(p,length(vec2(x-.035,y+.07))-.19);
   p=min(p,length(vec2(x-.23,y+.1))-.103);
   p=max(p,-.16-y);
   if(p<0.)sky=y<-.119?vec3(.75,.873,.98):vec3(1.,.969,.864);
   if(p<.006&&p>0.)sky=vec3(.63,.79,.91);
   return sky;
 }
 if(mid.a<.75){
    // Intersect the pixel centre ray with y=0. Avoid depth quantisation
    // and keep both palette breakup and highlights attached to the sea.
    vec3 dir=rotationWorld*(invProj*vec4(q*2.-1.,1.,1.)).xyz;
    vec3 offset=dir*(waterEye.y/max(.000001,-dir.y));
    vec2 sea=waterEye.xz+offset.xz;
    float range=length(offset);
    float fade=1.-smoothstep(30.,52.,range);
    vec2 tile=sea*vec2(2.8,7.5);
    tile.x+=.33*sin(sea.y*2.1)+.24*seconds;
    float fleck=seed(floor(tile))-.5;
    float v=l*8.74-1.19+.15*fleck*fade;
    vec3 ink=ramp(5.,v);
    float reef=smoothstep(.033,.143,c.g-c.b);
    vec3 turquoise=mix(vec3(.018,.38,.41),vec3(.23,.83,.59),clamp((floor(l*13.)-4.)*.192,0.,1.));
    ink=mix(ink,turquoise,reef);
    ink=mix(ink,ramp(9.,1.9+4.*(l-.4)),smoothstep(36.,82.,range));
    ink=mix(ink,ramp(9.,4.25+grain*.44),smoothstep(72.,182.,range));
    if(l>.63 && range<45.)ink=mix(vec3(.54,.91,.81),vec3(.96,1.,.94),smoothstep(.66,.851,l));
    if(fleck>.477 && l>.24 && l<.52){
      vec2 local=abs(fract(tile)-.5);
      float sparkle=(1.-smoothstep(.19,.44,local.x))*(1.-smoothstep(.10,.31,local.y));
      ink=mix(ink,vec3(.86,1.,.96),.77*sparkle*fade);
    }
    if(edge>1. && range<47.)ink*=.70;
    return ink;
 }
 float row=0.,k=l*6.+grain;
 float hot=c.r-c.g,cool=c.b-c.r;
 if(c.g>c.r*1.035 && c.g>c.b*1.10){row=3.;k=l*6.65+grain;}
 else if(c.b>c.r*1.08 && c.g>c.r*1.08){row=4.;k=l*6.1+grain;}
 else if(hot>.064 && c.b>c.g*.87 && c.r>.41){row=6.;k=l*6.24+grain;}
 else if(c.g>c.b*1.40 && c.r>.70 && c.g>.475){row=7.;}
 else if(hot>.135 && c.r>.43){row=1.;k=l*6.38+grain;}
 else if(hot>.045 && l<.51){row=2.;k=l*6.24+grain;}
 else if(l<.37||cool>.04){row=8.;}
 vec3 rgb=ramp(row,k);
 float line=smoothstep(.018,.057,peak/max(2.,d));
 float outer=smoothstep(.042,.13,edge/max(2.,d));
 float silhouette=max(line*.84,outer*.46)*(1.-smoothstep(36.,66.,d));
 rgb=mix(rgb,vec3(.097,.083,.214),silhouette*(1.-.52*smoothstep(.65,.94,l)));
 return mix(rgb,vec3(.5,.798,.94),.9*smoothstep(35.,81.,d));
}`;
