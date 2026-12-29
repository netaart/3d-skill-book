import { dialY } from './profile.js';
export const astrolabe = `
uniform float spell;
float halo(float x,float w){return w*w/(x*x+w*w);}
vec3 enchant(vec3 world,vec3 oldColor,vec3 newColor,float edge){
  vec3 center=vec3(-.94,${dialY},-.179);
  vec3 offset=world-center;
  float t=abs(spell),sgn=sign(spell);
  float power=smoothstep(0.,.135,t);
  vec3 sun=vec3(1.,.61,.19),ice=vec3(.19,.92,1.);
  vec3 tint=mix(ice,sun,.5+.5*sgn);
  float dist=length(offset);
  float speed=max(0.,t-.36);
  // True island units. Continue the same wave offshore, rather than assigning
  // distant objects a shorter arrival distance or fading the sky on a timer.
  float radius=(t-.15)*2.84+74.*speed*speed;
  // Keep the water crest in world units. After the distant islands the
  // atmospheric tail is evaluated in seconds, not exponential metres.
  float offshore=max(0.,min(t,.997)-.79);
  float joinRadius=(.79-.15)*2.84+74.*.43*.43;
  float joinSpeed=2.84+148.*.43;
  if(offshore>0.)radius=joinRadius+joinSpeed*(exp(offshore*22.45)-1.)/22.45;
  vec3 viewDir=normalize(world-eye);
  // Outside the village, a visible surface is not allowed to reveal earlier
  // than the point directly under it OR the sea ring along this camera ray.
  // Keep the clock, spire and nearby facades on their actual 3-D surfaces.
  float groundDist=length(vec3(offset.x,-center.y,offset.z));
  float shore=smoothstep(6.5,10.,length(offset.xz));
  vec3 seaPoint=eye+viewDir*(eye.y/max(.0001,-viewDir.y));
  float seaDist=length(seaPoint-center);
  float viewGate=smoothstep(.055,.23,-viewDir.y)*smoothstep(2.,7.,eye.y);
  float arrival=mix(dist,max(dist,groundDist),shore);
  arrival=mix(arrival,max(arrival,seaDist),viewGate*shore);
  // The far sea approaches a common horizon. A ray's elevation above the
  // distant bank determines when high sky follows, without moving the ranges.
  float reach=length(eye.xz-center.xz)+74.;
  float elevation=viewDir.y+eye.y/reach*length(viewDir.xz);
  float upper=smoothstep(-.055,.42,elevation);
  float farDepth=smoothstep(28.,92.,arrival);
  arrival=min(arrival,92.);
  float width=.052+.043*arrival+.00052*pow(max(0.,arrival-20.),2.);
  float q=(arrival-radius)/width;
  if(q>0. && dist>1.8)return oldColor;
  // Invert the offshore speed law to get the exact crest crossing time.
  // Never change a pixel before that crossing. Soften only what trails it.
  float start=.79+log(1.+max(0.,arrival-joinRadius)*22.45/joinSpeed)/22.45;
  float haze=smoothstep(24.,54.,arrival);
  float lift=farDepth*upper;
  float end=mix(start+.066,1.086+.047*upper,farDepth);
  float airBlend=smoothstep(start+.054*lift,end,t);
  float blend=mix(smoothstep(0.,1.65*width,radius-arrival),airBlend,haze);
  vec3 rgb=mix(oldColor,newColor,blend);
  float crest=halo(q+.32,.34)*.68+halo(q+1.02,1.13)*.25;
  vec3 glow=tint*(crest*(.62+.57*edge)+.115*halo(q+3.3,.62))
            +vec3(1.,.97,.84)*halo(q+.32,.215)*.61;
  glow*= (1.-smoothstep(-.32,.0,q))*smoothstep(-6.,-4.,q)
         *(1.-smoothstep(19.,53.,arrival));
  // Project the clockwork onto the plane just in front of the hands.
  vec3 ray=world-eye;
  float k=(eye.z-center.z-.085)/max(.0001,-ray.z);
  vec2 p=(eye-center+k*ray).xy;
  float r=length(p);
  if(k>0. && k<1.035 && r<1.66 && t<.69){
    float a=atan(p.x,p.y+.00001);
    float sweep=fract(a*sgn/6.2831853+1.);
    float lit=1.-smoothstep(t*4.6-.09,t*4.6,sweep);
    float fade=1.-smoothstep(.46,.69,t);
    float orbit=.738+.067*smoothstep(.12,.47,t);
    float rot=a+sgn*t*2.95;
    float theta=mod(rot+.261799,.523599)-.261799;
    vec2 point=vec2(sin(theta)*r,cos(theta)*r-orbit);
    vec2 m=abs(point);
    float diamond=halo(m.x*1.6+m.y-.069,.005);
    float star=halo(m.x,.005)*halo(m.y,.048)+halo(m.y,.005)*halo(m.x,.027);
    float rim=halo(r-orbit,.0035)+.64*halo(r-orbit-.039,.0025);
    float ticks=halo(r-.513,.039)*pow(max(0.,cos(a*12.)),14.);
    float arc=halo(r-.608,.007)+.28*halo(r-.612,.04)+ticks;
    float inner=halo(r-.425,.004)*(.6+.4*cos(6.*a-33.*t));
    float shine=halo(p.x,.009)*halo(p.y,.145)+halo(p.y,.009)*halo(p.x,.19);
    glow+=fade*(tint*(.75*lit*arc+inner+.53*rim+.68*diamond+.15*halo(r-orbit,.054))
         +vec3(1.,.95,.72)*(star+.58*shine+.58*halo(r,.069)));
    for(int i=0;i<3;i++){
      float f=float(i),angle=rot*(13.+f*6.)+f*17.;
      float sz=.86+f*.096+.078*sin(5.*a+f+t*16.);
      glow+=fade*mix(ice,sun,f*.5)*halo(r-sz,.009)*pow(max(0.,cos(angle)),18.);
    }
  }
  return rgb+power*glow;
}`;

export const bellPalettes = (f) =>
  f === 1
    ? `
    if(media.x==4.||media.x==5.||media.x==8.||media.x==9.){
      float L=dot(result,vec3(.26,.64,.10));
      float farBank=smoothstep(15.,40.,length(world.xz));
      vec3 skyDir=normalize(world-eye);
      if(media.x==4.){
        // Indigo cut paper, a crescent and apricot windows
        float light=smoothstep(.39,.8,result.r)*smoothstep(-.01,.15,result.r-result.b);
        result=mix(result*vec3(.89,.92,1.12)+vec3(.018,.002,.037),vec3(1.,.74,.36),light*.55);
        if(farBank>.01){
          vec3 sky=normalize(vec3(-.373,.044,-1.));float d=length(skyDir-sky);
          float moon=(1.-smoothstep(.049,.051,d))*smoothstep(.044,.046,length(skyDir-normalize(sky+vec3(.018,.016,0.))));
          result+=farBank*(vec3(.15,.22,.38)*(1.-smoothstep(.01,.134,d))+vec3(.94,.85,.57)*moon);
        }
      }else if(media.x==5.){
        result=(result-.52)*1.12+.52;
        result=mix(result,result*vec3(1.02,.961,.89)+vec3(.007,.009,.016),smoothstep(.25,.9,L));
        if(farBank>.01){float d=length(skyDir-normalize(vec3(-.402,.045,-1.)));
          result=mix(result,vec3(.91,.287,.122),farBank*(1.-smoothstep(.065,.067,d))*(.56+.36*L));}
      }else if(media.x==8.){
        // Cold mist behind ochre silhouettes
        vec3 fog=mix(vec3(.038,.104,.145),vec3(.71,.885,.87),smoothstep(.05,.79,L));
        float lamps=smoothstep(.47,.85,result.r)*smoothstep(.016,.205,result.r-result.b);
        result=mix(mix(result*vec3(.81,.92,1.02),fog,.32+.56*farBank),vec3(1.,.71,.31),lamps*.78);
        result+=vec3(.14,.195,.19)*farBank*(1.-smoothstep(.0,.14,abs(skyDir.y+.026)));
      }else{
        // Jade grotto, mint phosphorescence, amber cores
        float jewel=smoothstep(.08,.51,L);
        result=result*vec3(.58,1.25,.86)+vec3(.004,.094,.022)*jewel;
        result=mix(result,vec3(1.,.89,.46),smoothstep(.47,.86,L)*.87);
      }
    }
`
    : f === 4
      ? `
    if(media.x==73.){
      float bank=smoothstep(14.,34.,length(world.xz));
      vec3 dir=normalize(world-eye);
      float l=dot(result,vec3(.26,.64,.10));
      vec3 dusk=mix(vec3(.085,.032,.207),vec3(.95,.18,.355),smoothstep(.03,.59,l));
      dusk=mix(dusk,vec3(1.,.823,.498),smoothstep(.55,.94,l));
      result=mix(result,dusk,.31+.41*bank);
      if(bank>.001){
        float d=length(dir-normalize(vec3(-.257,.009,-1.)));
        float h=smoothstep(-.084,.12,dir.y);
        vec3 sky=mix(vec3(.97,.196,.37),vec3(.117,.031,.25),h);
        float bars=smoothstep(.075,.14,fract(dir.y*102.))+.0;
        vec3 sun=mix(vec3(1.,.382,.218),vec3(1.,.889,.518),h);
        sky=mix(sky,sun,(1.-smoothstep(.121,.123,d))*mix(bars,1.,smoothstep(-.034,.058,dir.y)));
        result=mix(result,sky,bank*smoothstep(-.183,-.046,dir.y)*(.34+.66*smoothstep(.19,.74,l)));
      }
    }
`
      : '';
