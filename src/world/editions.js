import { atlasPigments } from './atlasPigments.js';
export const editions = `
${atlasPigments}
vec3 sculpted(vec3 p,float z,bool wet){
 vec3 ray=normalize(p-eye);
 float range=length(p.xz);
 vec3 haze=vec3(.826,.846,.784);
 if(z>218.||wet&&range>27.){
  vec2 axis=normalize(ray.xz+.0001);
  float u=ray.y/max(.01,length(ray.xz))+eye.y/rangeAt(axis,73.);
  vec3 air=mix(haze,claySky(normalize(vec3(axis,u+.073))),smoothstep(.0,.133,u));
  air=mix(air,vec3(.511,.757,.847),.53*smoothstep(.022,.188,u));
  for(int j=0;j<2;j++){
   float k=float(j);
   float ridge=.012+.057*noise(axis*7.+k*23.5)-k*.014;
   vec3 hill=mix(vec3(.438,.657,.61),vec3(.728,.804,.667),smoothstep(.0,.054,ridge-u));
   air=mix(air,hill,smoothstep(.0,.01,ridge-u)*smoothstep(-.015,.03,u)*.52);
  }
  if(z>218.)return air;
  haze=air;
 }
 vec3 raw=texture2D(image,v).rgb;
 float y=dot(raw,vec3(.24,.62,.14));
 if(wet){
   vec2 q=p.xz;
   float run=noise(q*vec2(.91,4.6)+.14*floor(seconds*12.)/12.);
   float roll=noise(q*.594+run*.24);
   vec3 c=mix(vec3(.135,.406,.457),vec3(.248,.718,.675),clamp(.54*roll+.16*run+.65*y,0.,1.));
   c+=vec3(.142,.127,.088)*smoothstep(.63,.79,run)*smoothstep(.38,.804,roll);
   c=mix(c,vec3(.985,.938,.798),smoothstep(.49,.846,y)*(1.-smoothstep(12.,27.,range)));
   return mix(c,haze,smoothstep(28.,68.,range));
 }
 vec3 n=normalize(cross(dFdx(p),dFdy(p))+vec3(1.e-8));
 if(dot(n,ray)>0.)n=-n;
 vec3 body=pow(max(raw,vec3(.001)),vec3(.43));
 vec3 dye=mix(body,vec3(.89,.785,.654),.095);
 float pit=clayPit(p*1.32)-.5;
 vec2 prints=clayPrint3(p*7.2,n);
 vec3 c=mix(dye,clayLight(dye,n,.66,p),.365);
 float oc=0.,edge=0.;
 for(int i=0;i<12;i++){
   float t=float(i)*2.4;
   vec2 uv=v+vec2(cos(t),sin(t))*px*(1.45+float(i)*.775);
   float delta=(z-depth(uv))/max(z,.1);
   oc+=smoothstep(.001,.01,delta)*(1.-smoothstep(.071,.37,delta));
   edge+=smoothstep(.002,.018,-delta)*(1.-smoothstep(.06,.22,-delta));
 }
 c*=1.-.34*smoothstep(.32,7.,oc);
 c+=vec3(.078,.061,.044)*smoothstep(.25,5.,edge);
 c+=vec3(.046,.034,.028)+pit*.032+prints.x*.017;
 return mix(c,haze,.79*smoothstep(13.,42.,range));
}
vec3 arcade(){
 vec2 unit=px*max(2.,cell),uv=(floor(v/unit)+.5)*unit;
 vec4 h=invProj*vec4(uv*2.-1.,1.,1.);
 vec3 ray=normalize(rotationWorld*h.xyz);
 float z=depth(uv);
 if(z>218.)return neonSky(ray,1.);
 vec4 a=texture2D(image,uv);
 vec3 p=eye+rotationWorld*(h.xyz*(z/-h.z));
 vec3 color=sqrt(max(vec3(0.),a.rgb));
 float value=dot(color,vec3(.26,.66,.08));
 float bloom=0.,outline=0.,lit=lantern(a);
 for(int i=0;i<8;i++){
   float phase=float(i)*.785398;
   vec2 off=round(vec2(cos(phase),sin(phase)))*unit;
   float edge=(depth(uv+off)-z)/max(1.,z);
   outline=max(outline,smoothstep(.015,.098,edge));
   bloom+=lantern(texture2D(image,uv+off))+.42*lantern(texture2D(image,uv+off*2.));
 }
 vec3 col;
 if(a.a<.75){
  vec2 q=eye.xz+ray.xz*eye.y/max(.0001,-ray.y);
  vec2 grid=floor(q*vec2(2.8,10.));
  float fleck=seed(grid);
  float stepLight=floor(clamp((value-.186)*1.73+.107*(fleck-.5),0.,1.)*4.99)/4.;
  col=ramp4(nhex(5.,3.,26.),nhex(17.,11.,67.),nhex(28.,62.,130.),nhex(64.,214.,242.),stepLight);
  float streak=noise(q*vec2(2.3,11.)+floor(seconds*6.)*.17);
  col+=mix(C_PINK,C_CYAN,step(.45,fleck))*smoothstep(.725,.902,streak)*.53;
  col+=C_PINK*smoothstep(.05,.27,color.r-color.g)*.73;
  col=mix(col,vec3(.095,.056,.268),smoothstep(13.,32.,length(q))*.94);
  col=mix(col,neonSky(ray,1.),smoothstep(31.,86.,length(q)));
 }else{
  float t=floor(clamp((value-.12)*1.27,0.,1.)*4.999)/4.;
  bool leaf=color.g>color.r+.023&&color.g>color.b;
  bool red=color.r>color.b+.047&&color.r>color.g+.086;
  col=leaf?ramp4(C_DEEP,vec3(.03,.15,.31),vec3(.035,.48,.555),C_CYAN,t):
       red?ramp4(C_DEEP,vec3(.32,.06,.44),C_PINK,C_ROSE,t):
       ramp4(C_DEEP,C_INDIGO,vec3(.28,.36,.88),vec3(.56,.91,1.),t);
  col=mix(col,mix(C_VIOLET,C_CYAN,step(.48,value)),outline*.56);
  col=mix(col,C_WHITE,lit*.97);
  col+=mix(C_PINK,C_CYAN,step(.3,color.g-color.r))*min(.72,bloom*.141);
  col+=C_CYAN*.142*outline*(1.-step(.48,value));
  col=mix(col,vec3(.19,.087,.411),smoothstep(14.,45.,length(p.xz))*.72);
 }
 return col;
}
`;
