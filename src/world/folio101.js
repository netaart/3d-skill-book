// Reconstruct horizon from actual view direction, not screen-space bands.
export const folio101 = `
float strata101(vec3 ray,float span){vec2 ax=normalize(ray.xz+.00001);return ray.y/max(.01,length(ray.xz))+eye.y/rangeAt(ax,span);}
float hills101(vec3 ray,float h){vec2 ax=normalize(ray.xz+.000001);float layer=0.;
 for(int i=0;i<5;i++){float k=float(i);vec2 q=ax*(5.+k*1.51)+k*15.;float crest=.02+.049*k+.135*(noise(q)-.45)+.03*(noise(q*3.)-.5);layer+=smoothstep(-.004,.004,crest-h)*.2;}
 return layer;}
vec3 dusk101(vec3 p,vec3 ray,float z,bool wet){
 float h=strata101(ray,54.);float hills=hills101(ray,h);float range=length(p.xz);
 float sun=length(ray-normalize(vec3(-.55,-.135,-1.)));
 vec3 haze=vec3(.901,.888,.822),dark=vec3(.047,.063,.082);
 vec3 back=mix(haze,vec3(.443,.524,.554),smoothstep(.07,.52,h))+.13*exp(-6.*sun);
 back+=vec3(.16,.145,.102)*(1.-smoothstep(.045,.049,sun));
 back=mix(back,vec3(.211,.297,.324),hills*.91);
 if(z>218.)return back;
 if(wet){float ripple=noise(p.xz*vec2(.52,3.)+seconds*.12);
  vec3 lake=mix(vec3(.236,.29,.312),vec3(.684,.71,.683),smoothstep(4.,31.,range));
  lake+=.092*(ripple-.5)+.17*exp(-13.*abs(ray.x+.461))*ripple;
  float ref=smoothstep(.516,.682,texture2D(image,v).a);lake*=1.-.55*ref;
  return mix(lake,back,smoothstep(33.,57.,range));}
 float layer=dot(p.xz,normalize(eye.xz+.0001));float mist=(1.-smoothstep(-5.,5.,layer));
 vec3 base=dark+vec3(.067,.088,.092)*mist+.072*(1.-smoothstep(.4,2.3,p.y))*mist;
 return mix(base,haze,smoothstep(8.,35.,range)*.82);
}
float lead101(vec2 uv,float z){
 float x=0.;vec3 mid=texture2D(image,uv).rgb;float inside=0.;
 for(int i=0;i<4;i++){
  vec2 dir=i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(-1,0):vec2(0,-1);
  vec2 q=uv+dir*px*clamp(.00126/px.y,.82,1.8);
  x=max(x,(depth(q)-z)/max(z,2.));inside=max(inside,length(mid-texture2D(image,q).rgb));
 }
 return max(smoothstep(.013,.084,x),.46*smoothstep(.22,.7,inside));
}
vec3 drawing101(vec3 p,vec3 ray,float z,bool wet,float shade){
 vec2 paper=v*vec2(px.y/px.x,1.);float tooth=noise(paper*485.)-.5;
 vec3 ivory=vec3(.992,.972,.917)+.022*tooth;float amount=0.;float r=length(p.xz);
 if(z>218.||wet){float h=strata101(ray,60.);vec2 axis=normalize(ray.xz+.001);
  for(int i=0;i<4;i++){float j=float(i);float peak=.017+.044*j+.089*(noise(axis*(7.+j)+j*11.)-.52)+.018*(noise(axis*28.)-.5);
   amount+=.22*(1.-smoothstep(.0,.0035,abs(h-peak)))*smoothstep(32.,54.,r);}
  if(wet){vec2 q=p.xz;float t=length(q*vec2(.87,1.)-vec2(0.,2.))+.24*noise(q*.71);
   float d=abs(fract(t*1.51)-.5);float stroke=1.-smoothstep(.008,.008+max(.03,fwidth(t)),d);
   amount+=.27*stroke*smoothstep(.37,.73,noise(q*.65))*(1.-smoothstep(8.,19.,r));}
 }else{
  vec2 drift=vec2(noise(paper*44.),noise(paper*31.+5.))-.5;
  float lead=lead101(v,z);vec2 u=v+(drift*2.+vec2(1.,-.74))*px;
  float alt=lead101(u,depth(u));float hatch=sin((paper.x+.66*paper.y)*875.+noise(paper*72.)*2.);
  amount=.68*lead+.195*alt+(.064+.087*smoothstep(.3,.84,hatch))*(1.-shade);
  amount*=1.-.72*smoothstep(10.,25.,r);
 }
 return mix(ivory,vec3(.195,.161,.144),clamp(amount*(.94+.18*tooth),0.,1.));
}
vec3 indexed101(int k){
 bool eight=k==27;
 float cell=max(1.,round(1./(px.y*(eight?246.:149.))));vec2 grid=floor(gl_FragCoord.xy/cell);vec2 uv=(grid+.5)*px*cell;
 vec2 radius=cell*px;vec4 pix=texture2D(image,uv);float z=depth(uv);
 vec3 rgb=pix.rgb*2.;float count=2.,border=0.;
 for(int i=0;i<4;i++){
  vec2 d=i==0?vec2(1,0):i==1?vec2(0,1):i==2?vec2(-1,0):vec2(0,-1);
  vec2 q=uv+radius*d*.38;if(abs(depth(q)-z)<.75){rgb+=texture2D(image,q).rgb;count+=1.;}
  border=max(border,(depth(uv+radius*d)-z)/max(z,1.));
 }
 rgb=sqrt(max(rgb/count,vec3(0.)));float y=dot(rgb,vec3(.27,.64,.09));
 vec3 ray=normalize(rotationWorld*(invProj*vec4(uv*2.-1.,1.,1.)).xyz);float h=strata101(ray,62.);
 float t=floor(clamp(y*1.23,0.,.999)*4.)/3.;vec3 ink=eight?vec3(.081,.106,.218):vec3(.09,.13,.178);
 if(pix.a<.75||z>218.){
  if(h>-.025){float hills=hills101(ray,h);return mix(eight?vec3(.71,.868,.994):vec3(.59,.64,.701),eight?vec3(.099,.193,.421):vec3(.15,.226,.283),floor(hills*5.+.45)/5.);}
  float glint=step(.88,seed(vec2(floor(grid.x/5.),grid.y)));float reflectivity=step(.555,pix.a);
  vec3 lake=eight?vec3(.255,.534,.813):vec3(.166,.281,.335);
  return lake*(1.-reflectivity*.36)+glint*(eight?.17:.048)+vec3(.094)*step(.67,t);
 }
 bool warm=rgb.r>rgb.g*1.28;bool leaf=rgb.g>rgb.r*1.03&&rgb.g>rgb.b;
 vec3 lit=leaf?vec3(.62,.825,.26):warm?vec3(.962,.357,.149):rgb.b>rgb.r*1.16?vec3(.32,.425,.616):vec3(1.,.841,.542);
 vec3 color=mix(ink,lit,.075+.925*t);
 if(!eight)color=mix(ink,mix(rgb,lit,.37),.24+.57*t)*vec3(.74,.84,.91);
 if(abs(pix.a-.84)<.015)color=vec3(1.,.82,.26);
 if(border>(eight?.055:.119))color=mix(color,ink,eight?.93:.58);
 return floor(color*22.+.5)/22.;
}
vec3 dune101(vec3 p,vec3 ray,vec3 c,float z,float line){
 vec3 sun=normalize(vec3(-.516,.071,-.87));float radius=length(ray-sun);
 vec3 haze=vec3(1.,.822,.59);vec3 sky=mix(haze,vec3(.259,.594,.708),smoothstep(-.012,.3,ray.y));
 if(z>218.){
  vec2 axis=normalize(ray.xz+.0001);
  sky+=vec3(1.,.79,.42)*(.12*exp(-radius*7.)+.614*(1.-smoothstep(.049,.052,radius)));
  for(int j=0;j<2;j++){
   float i=float(j);vec2 u=axis*(9.+i*5.)+i*17.;
   float crest=.018-.028*i+.095*(noise(u)-.48)+.018*noise(u*3.);
   float slope=ray.y/max(.01,length(ray.xz))+eye.y/rangeAt(axis,116.+52.*(1.-i));
   vec3 dust=mix(vec3(.934,.655,.452),haze,.81*(1.-smoothstep(.0,.052,slope)));
   sky=mix(sky,dust,1.-smoothstep(crest-.006,crest,slope));
  }
  return sky;
 }
 float d=length(p.xz);vec4 sample139=texture2D(image,v);vec3 raw=sqrt(max(sample139.rgb,vec3(.0)));float l=dot(raw,vec3(.28,.64,.08));
 vec3 result=raw*vec3(1.063,1.01,.962)+vec3(.032,.014,.012);
 if(abs(sample139.a*255.-209.)<.55){
  vec3 N=normalize(cross(dFdx(p),dFdy(p))+vec3(1e-6));
  float slope=dot(N,normalize(vec3(-.83,.44,-.45)));
  vec3 shadow=vec3(.783,.385,.205),lit=vec3(1.,.812,.484);
  float shape=.57*smoothstep(.14,.63,slope)+.43*smoothstep(.18,.94,l);
  result=mix(shadow,lit,shape);
  float detail=1.-smoothstep(.067,.254,length(fwidth(p.xz)));
  float ripple=sin(14.*p.z+5.3*p.x+3.1*sin(.72*p.x+.35*p.z)+1.3*noise(p.xz*.49));
  result+=vec3(.029,.032,.019)*ripple*detail*smoothstep(4.,10.,d)+.033*(seed(floor(p.xz*79.+p.y*vec2(23.,-17.)))-.5);
  result*=.77+.23*smoothstep(.21,.76,l);
  if(d<8.)result*=.96+.04*smoothstep(.014,.117,abs(abs(p.x)-.68-.14*sin(p.z)));
 }else{
  if(raw.b>raw.r*1.33)result=mix(vec3(.026,.226,.281),vec3(.124,.692,.642),smoothstep(.16,.68,raw.g));
  result=mix(result,vec3(.328,.123,.098),line*.37);
 }
 return mix(result,haze,smoothstep(19.,85.,d)*.94);
}
`;
