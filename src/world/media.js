import { sunlight101 } from './sunlight101.js';
import { craft100 } from './material100.js';
import { product98 } from './product98.js';
import { studio95 } from './studio95.js';
import { resolve94 } from './resolve94.js';
import { rainGLSL } from './weather83.js';
import { harbourGLSL } from './harbour81.js';
import { atlas77GLSL } from './atlas77.js';
import { paperPlate } from './paperPlate.js';
import { reel } from './reel.js';
import { editions } from './editions.js';
// Display palettes: cel shading and a world-anchored moonlit harbour.
import { inkGLSL } from './scroll.js';
import { gouacheGLSL } from './gouache.js';
import { atmosphere } from './atmosphere.js';
// A wave now resolves one world per pass; compile only its family.
export function mediaGLSL(family) {
  return `

${gouacheGLSL}
uniform float flash;
uniform vec3 media;
// Signed angular separation, unique over the whole orbit, including the rear sky.
float skyOffset(vec2 axis,float west){
 vec2 body=vec2(-west,-sqrt(1.-west*west));
 return atan(axis.x*body.y-axis.y*body.x,dot(axis,body));
}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(seed(i),seed(i+vec2(1,0)),f.x),mix(seed(i+vec2(0,1)),seed(i+1.),f.x),f.y);}
float celW(float x){return clamp(fwidth(x)*.34,.008,.055);}
float lantern(vec4 sampleColor){return (1.-smoothstep(.022,.064,abs(sampleColor.a-.84)))*smoothstep(.25,.83,sampleColor.r);}
vec3 celRamp(vec3 L,vec3 M,vec3 S,vec3 D,float x){
 float w=celW(x);
 vec3 c=mix(D,S,smoothstep(-.42-w,-.42+w,x));
 c=mix(c,M,smoothstep(.02-w,.02+w,x));
 return mix(c,L,smoothstep(.36-w,.36+w,x));
}
${atmosphere}
${inkGLSL}
${family === 1 ? paperPlate + editions + reel : ''}
${family === 8 ? sunlight101 : family === 7 ? craft100 : family === 6 ? product98 : family === 5 ? studio95 : family === 4 ? resolve94 : family === 1 ? '' : rainGLSL}
${family === 2 ? atlas77GLSL : ''}
${
  family === 3
    ? `float grain77(vec2 q){return noise(q)*.57+noise(q*2.1)*.29+noise(q*5.4)*.14;}
${harbourGLSL}`
    : ''
}
vec3 medium(float id,vec3 c,vec3 p,float z,float line,bool wet){
 ${
   family === 8
     ? 'return sunHarbour(c,p,z,wet);'
     : family === 7
       ? 'return handMade(int(id),c,p,z,line,wet);'
       : family === 6
         ? 'return productShot(p,z,line,wet);'
         : family === 5
           ? 'return finish95(int(id),c,p,z,line,wet);'
           : family === 4
             ? 'return collection94(int(id)-48,c,p,z,line,wet);'
             : family === 3
               ? 'return harbour81(id,c,p,z,line,wet);'
               : family === 2
                 ? 'return newWorld(id,c,p,z,line,wet);'
                 : `
 if(id<.5)return c;
 if(id<1.5)return printPixel(v);
 float y=dot(c,vec3(.27,.64,.09));
 if(id>12.5)return rubberReel(p,z,wet);
 if(id>11.5)return arcade();
 if(id>10.5)return sculpted(p,z,wet);
 if(id>=7.)return applyLight(id,c,p,z,line,wet,y);
 if(id<2.5){
   vec3 sunset=mix(vec3(.996,.841,.644),vec3(.459,.639,.786),smoothstep(-.036,.31,normalize(p-eye).y));
   if(z>219.)return sunset;
   if(wet){
    float tide=noise(p.xz*vec2(.56,3.46)+seconds*.14);float mask=texture2D(image,v).a;
    vec3 water=mix(vec3(.123,.317,.383),vec3(.586,.757,.719),.32*tide+.49*y);
    return mix(water,vec3(.984,.679,.331),smoothstep(.51,.73,mask)*.47+.35*smoothstep(.82,.96,tide));
   }
   return mix(c*vec3(1.09,.936,.85)+vec3(.044,.003,.033),sunset,smoothstep(42.,115.,z)*.56);
 }
 if(id<3.5){
  if(z>218.)return ranges(id,normalize(p-eye),c,999.);
  if(wet){
    float farWater=smoothstep(10.,30.,length(p.xz));
    float t=1.83*(min(.65,y)-.58);
    vec3 sea=mix(vec3(.137,.383,.579),vec3(.348,.71,.731),smoothstep(-.71,.12,t));
    sea+=vec3(.36,.32,.29)*smoothstep(.608,.821,y);
    sea=mix(mix(sea,c,.22),vec3(.394,.696,.784)+.09*(c-.52),farWater);
    if(length(p.xz)>29.)return ranges(id,normalize(p-eye),sea,length(p-eye));
    return sea;
  }
  vec3 hue=c-vec3(y);
  vec3 col=celRamp(vec3(1.,.969,.87),vec3(.786,.764,.724),vec3(.45,.47,.54),vec3(.196,.215,.346),1.83*(y-.586))+hue*1.27;
  col=mix(col,c,wet?.18:.33);
  col=mix(col,vec3(.085,.10,.19),line*.81);
  return mix(col,vec3(.72,.85,.90),smoothstep(35.,103.,z));
 }
 if(id>4.5){
  if(id<5.5)return scroll(p,z,wet);
  return paperFinish(p,z,line,wet);
 }
 vec3 dir=normalize(p-eye),moonDir=normalize(vec3(.23,.175,-1.));
 vec3 haze=vec3(.218,.276,.486);
 if(z>219.){
  float d=length(dir-moonDir);
  float upper=smoothstep(.012,.32,dir.y);
  vec3 sky=mix(haze,vec3(.034,.048,.186),smoothstep(0.,.43,dir.y));
  vec2 grid=vec2(atan(dir.z,dir.x),asin(dir.y))*91.;
  float star=seed(floor(grid));
  sky+=smoothstep(.0,.082,dir.y)*vec3(.79,.9,1.)*smoothstep(.961,1.,star)*(1.-smoothstep(.02,.17,length(fract(grid)-.5)))*(.76+.24*sin(seconds*1.7+star*320.));
  sky+=upper*vec3(.54,.66,1.)*(.3*exp(-d*8.)+.5*exp(-d*29.));
  return mix(sky,vec3(1.,.969,.82),1.-smoothstep(.042,.044,d));
 }
 vec4 raw=texture2D(image,v);
 float glow=round(raw.a*255.)==214.?smoothstep(.15,.65,raw.r):0.;
 vec3 warm=vec3(1.,.56,.14);
 if(wet){
   vec3 sea=mix(vec3(.022,.041,.148),vec3(.12,.29,.53),smoothstep(.16,.73,y));
   sea+=vec3(.07,.32,.42)*max(0.,c.g-c.r);
   float streak=abs(dir.x*moonDir.z-dir.z*moonDir.x);
   float ripple=noise(p.xz*vec2(1.6,16.)+vec2(0.,seconds*.72));
   sea+=vec3(.54,.73,1.)*exp(-streak*12.)*(.17+.74*smoothstep(.58,.98,ripple));
   sea+=vec3(.54,.88,1.)*smoothstep(.65,.93,y);
   // Let bright daylight reflections die out before the deep-water fog.
   float farSea=smoothstep(18.,57.,length(p.xz));
   vec3 waterLight=sea;
   waterLight=mix(waterLight,vec3(.122,.207,.405),farSea*.89);
   return mix(waterLight,haze,smoothstep(29.,99.,length(p.xz)));
 }
 vec3 night=c*vec3(.52,.61,.827)+vec3(.015,.025,.092);
 float pool=exp(-length(p.xz-vec2(0.,4.54))*.69)+.71*exp(-length(p.xz-vec2(-2.36,9.85)));
 night+=warm*pool*.55*c;
 night+=vec3(.04,.13,.29)*line*y;
 night+=vec3(.12,.018,.075)*max(0.,c.r-c.g);
 night=mix(night,vec3(1.,.872,.522),glow);
 return mix(night,haze,.76*smoothstep(37.,94.,z));
 `
 }
}
`;
}
