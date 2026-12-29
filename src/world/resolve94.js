import { harmonies136 } from './harmonies136.js';
import { plates128 } from './plates128.js';
import { gild128 } from './gild128.js';
import { north118 } from './north118.js';
import { folio101 } from './folio101.js';
export const resolve94 = `
${folio101}
${north118}
${plates128}
${gild128}
uniform vec3 pigments94[5];
float stripe94(float x,float width){return 1.-smoothstep(width,width+.05,abs(fract(x)-.5));}
float star94(vec2 q,float t){vec2 b=floor(q);float r=seed(b);vec2 f=abs(fract(q)-.5);return step(.91,r)*(.69+.31*sin(r*78.+t))*exp(-13.*min(f.x,f.y)-6.*max(f.x,f.y));}
float petal94(vec2 q){vec2 f=fract(q)-.5;float a=atan(f.y,f.x+.00001);return 1.-smoothstep(.01,.05,abs(length(f)-.25-.116*cos(a*6.)));}
${harmonies136}
vec3 collection94(int k,vec3 c,vec3 p,float z,float line,bool wet){
 vec3 D=pigments94[0],L=pigments94[1],A=pigments94[2],W=pigments94[3],S=pigments94[4];
 float t=seconds;vec3 ray=normalize(p-eye);bool sky=z>218.;wet=wet&&!sky;bool land=!sky&&!wet;
 vec2 st=(v-.5)*vec2(px.y/px.x,1.);vec3 normal=normalize(cross(dFdx(p),dFdy(p))+vec3(1e-8));
 vec2 face=abs(normal.y)>.74?p.xz:abs(normal.z)>abs(normal.x)?p.xy:p.zy;
 vec2 q=sky?ray.xy*30.:wet?p.xz:face;
 float y=dot(c,vec3(.26,.63,.11));float red=smoothstep(.055,.18,c.r-max(c.g,c.b));float leaf=smoothstep(.01,.085,c.g-max(c.r,c.b));
 float light=lantern(texture2D(image,v));float n=noise(q*3.);float grain=seed(floor(p.xz*81.+p.y*vec2(19.,-13.)))-.5;
 float h=smoothstep(-.025,.25,ray.y);float farFog=smoothstep(15.,75.,length(p.xz));
 float shore=1.-smoothstep(10.,38.,length(p.xz));
 float wave=mix(.47,noise(q*vec2(.86,3.2)+vec2(t*.35,t*.62)+noise(q*.64)*2.),wet?shore:1.);float f=clamp((y-.17)*1.31,0.,1.);
 float edge=max(line,.66*smoothstep(.1,.39,length(fwidth(c))));float a=clamp(f*.98+.11,0.,1.);
 vec3 bg=mix(mix(S,L,.36),S,h);vec3 surf=mix(W*.58,W*1.19,clamp(f+.22*(wave-.42),0.,1.));
 vec3 obj=mix(D,mix(L,A,red),a);vec3 b=sky?bg:wet?surf:obj;
 vec3 gold=vec3(1.,.76,.29);vec3 spec=.54+.45*cos(vec3(0.,2.1,4.2)+q.x*1.9+q.y*.83+ray.x*12.);
 vec2 tile=fract(q*2.)-.5; float seams=max(stripe94(q.x*2.+.5,.016),stripe94(q.y*2.+.5,.016));
 float fleck=seed(floor(q*2.)); float stars=star94(st*49.,t);
 // Slackwater and DMG-01 adapted from hogwarts-atlas-works/works-looks.js
 if(k==1){
  if(sky)return mix(vec3(.82,.94,.98),S,h);
  if(wet){vec2 r=q*1.25;float ca=pow(max(0.,1.-abs(noise(r+t*vec2(.25,.1))-noise(r*1.7-t*vec2(.18,-.22)))*2.2),9.);
   return mix(mix(vec3(.047,.486,.589),W,1.-smoothstep(6.,22.,length(p.xz)))+vec3(.75,1.,.9)*ca*.34*shore, c,.32);}
  return mix(c*1.08,mix(obj,mix(vec3(.11,.36,.17),vec3(.65,.85,.31),a),leaf),.52);
 }
 if(k==27||k==28)return indexed101(k);
 if(k==2||k==22){
  float cellSize=max(1.,round(1./(px.y*(k==28?64.:k==22?270.:k==27?145.:208.))));vec2 g=floor(gl_FragCoord.xy/cellSize);vec2 uv=(g+.5)*px*cellSize;
  vec4 r=texture2D(image,uv);vec3 rgb=sqrt(max(r.rgb,vec3(0.)));float d=depth(uv);float e=step(d*1.062,max(depth(uv+vec2(px.x,0.)*cellSize),depth(uv+vec2(0.,px.y)*cellSize)));
  float l=dot(rgb,vec3(.27,.63,.1));float dith=mod(g.x+g.y,2.)-.5;
  if(k==2){if(d>218.)return L;if(r.a<.75)return mix(W,A,.83*smoothstep(.526,.674,r.a));float j=floor(clamp(l*1.21+.01+dith*.052-e*.37,0.,.999)*4.);return j<1.?D:j<2.?A:j<3.?W:L;}
  vec3 col=d>218.?S:r.a<.75?W*(l+.53):mix(D,rgb.r>rgb.g+.11?A:rgb.g>rgb.r+.03?vec3(.43,.74,.26):L,l);
  if(k==22)return floor((mix(col,rgb,.53)+.02*dith)*16.)/16.;
  return k==27?mix(floor(col*5.)/5.,D,e):floor(col*8.)/8.;
 }
 if(k==3||k==4||k==10||k==20||k==23||k==24||k==25||k==26||k==32||k==37||k==43||k==45||k==46||k==49)return harmony136(k,p,normal,ray,q,z,line,wet);
 if(k==5||k==7||k==33||k==50||k==51)return plate128(k,p,normal,ray,z,wet,line);
 if(k==8)return drawing101(p,ray,z,wet,a);
 if(k==9){if(sky)return bg+stars;float shine=smoothstep(.49,.77,noise(vec2(p.x*1.6,p.z*.072)+n*.34))*smoothstep(.55,.88,wave);return wet?surf*.69+A*shine:mix(mix(D,L,a*a*.88),A,max(light,edge*.21));}
 if(k==11)return fjord118(p,ray,z,wet,line,y,light);
 if(k==12)return page128(p,normal,ray,z,wet,line);
 if(k==13){float vine=petal94(q*1.55)+stripe94(p.y*1.29,.028);vec3 glaze=mix(L,D,clamp(.46*(1.-f)+red*.8+leaf*.45,0.,1.));
  return sky?bg:wet?mix(surf,L,.38)+.09*wave:mix(glaze,mix(D,L,red),clamp(vine*.87+edge*.43,0.,1.))+.24*pow(a,9.);}
 if(k==14||k==40||k==38){vec2 u=q*(wet?.56:k==14?1.35:2.6);u+=.15*sin(u.yx*2.);vec2 i=floor(u),r=fract(u);float first=9.,second=9.,cellID=0.;
  for(int j=-1;j<=1;j++)for(int m=-1;m<=1;m++){vec2 off=vec2(float(j),float(m));float id=seed(i+off);vec2 dr=off+.15+.7*vec2(id,seed(i+off+4.7))-r;float dist=dot(dr,dr);if(dist<first){second=first;first=dist;cellID=id;}else second=min(second,dist);}
  float border=1.-smoothstep(.015,.092,second-first);vec3 jewel=cellID<.26?A:cellID<.5?W:cellID<.76?L:vec3(.35,.24,.83);
  if(k==38){
   vec3 mist=vec3(.722,.842,.945);
   if(sky)return mix(mist,S,smoothstep(-.095,.29,ray.y));
   if(wet){
    vec3 floe=mix(surf*.77,mix(surf,jewel,.23)*(1.-.48*border),shore);
    float frost=smoothstep(.5,.88,noise(p.xz*.52)+.23*(cellID-.5));
    floe=mix(floe,vec3(.813,.926,.99),.26*frost*shore);
    return mix(floe,mist,smoothstep(24.,139.,length(p.xz)));
   }
   vec3 ice=mix(b*vec3(.79,.85,.94),vec3(.78,1.,1.),max(.86*edge,.32*border))+.075*cellID;
   float cap=smoothstep(.37,.88,normal.y+.29*(noise(p.xz*1.9)-.5));
   vec3 powder=mix(vec3(.679,.796,.947),vec3(1.,.997,.983),.7*a+.3*normal.y);
   return mix(ice,powder,.83*cap*(1.-line*.66));
  }
  if(wet)return mix(surf*.77,mix(surf,jewel,.23)*(1.-.48*border),shore);
  if(k==40)return sky?S:wet?surf:mix(mix(b,jewel,.2),gold,max(edge,border*.82));
  return mix(mix(b,jewel,land?.58:.29)*(.65+.64*f),D,max(edge,.94*border));}
 if(k==15){
  if(sky)return bg;
  // Keep the exact centre texel. Fibres and grazing light are surface detail.
  vec3 fleece=sqrt(max(texture2D(image,v).rgb,vec3(.00001)));
  float value=dot(fleece,vec3(.26,.63,.11));
  vec3 dye=mix(D,L,smoothstep(.075,.965,value));
  dye=mix(dye,A,smoothstep(.06,.28,fleece.r-fleece.g)*.78);
  dye=mix(dye,vec3(.35,.56,.345)*(.53+.85*value),smoothstep(.018,.105,fleece.g-fleece.r));
  if(wet)return mix(W*.61,vec3(.733,.871,.812),value*.86);
  vec2 cloth=face+vec2(noise(face*2.7),noise(face*3.4))*.081;
  float nap=noise(cloth*vec2(17.,36.))-.5;
  float weave=noise(cloth*vec2(57.,28.))-.5;
  float resolved=1.-smoothstep(.035,.132,length(fwidth(face)));
  float fibre=(.108*nap+.089*weave)*resolved+.022*grain;
  float velvet=pow(1.-clamp(abs(dot(normal,ray)),0.,1.),2.7);
  vec3 felt=mix(dye,fleece,.46)+fibre+.097*velvet*vec3(1.,.832,.665);
  return mix(felt,vec3(1.,.768,.352),light*.68);

 }
 if(k==21){
  if(sky){float h=ray.y+.02;return mix(vec3(.94,.894,.804),S,smoothstep(-.04,.33,h));}
  if(wet){vec2 plane=p.xz*vec2(.52,.87);float facet=seed(floor(plane)+step(fract(plane.x),fract(plane.y))*17.);return surf*(.94+.09*facet);}
  float facet=floor(5.*max(0.,dot(normal,normalize(vec3(-.42,.78,.51)))))/5.;
  return floor(mix(b,c,.46)*8.)/8.+.12*(facet-.35);
 }
 if(k==30)return dune101(p,ray,c,z,line);
 if(k==48){vec2 off=px*st*5.;vec3 cam=vec3(sqrt(texture2D(image,v+off).r),c.g,sqrt(texture2D(image,v-off).b));float scan=.06*sin((p.x*.71+p.z*.93)*2.3);float bodyGrain=seed(floor(p.xz*72.))-.5;return mix(cam,b,.3)*(1.-.97*dot(st,st))+scan+bodyGrain*.13;}
 return b;
}
`;
