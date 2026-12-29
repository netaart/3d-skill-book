export const north118 = `
vec3 veil118(vec2 direction,float elev,float t){
 // One long fold and a faint secondary veil. Continuous around the orbit;
 // no column noise or independently scrolling texture layers.
 float a=atan(direction.x,-direction.y)+.26;
 float phase=t*.086;
 float arc=.088+.041*sin(5.*a+.56*sin(phase))+.016*sin(11.*a-.6*cos(phase));
 float y=elev-arc;
 float span=.056+.021*cos(4.*a+phase*.47);
 float core=exp(-pow(abs(y)/(y<0.?.024:span),2.));
 float veil=exp(-pow(abs(y-.045)/(.113+span*.42),2.));
 float fold=y-.096-.038*sin(6.*a+.7*sin(phase));
 float echo=exp(-pow(abs(fold)/.043,2.));
 float light=.68+.25*cos(6.*a+phase)+.07*sin(16.*a-phase);
 vec3 ribbon=mix(vec3(.104,.713,.531),vec3(.064,.423,.568),smoothstep(.0,.104,y));
 vec3 curtain=ribbon*(.78*core+.13*veil)*light;
 curtain+=vec3(.184,.195,.436)*(.42*echo+.16*veil);
 return curtain*smoothstep(-.018,.052,elev);
}
vec3 fjord118(vec3 p,vec3 ray,float z,bool wet,float line,float y,float lamp){
 float t=seconds;vec2 u=normalize(ray.xz+.001);float h=ray.y/max(.01,length(ray.xz));
 if(z>218.){
  vec3 air=mix(vec3(.049,.145,.216),vec3(.025,.036,.116),smoothstep(-.03,.281,h));
  vec2 sky=vec2(atan(u.x,-u.y),atan(h))*vec2(95.493,96.);
  vec2 cell=floor(sky);float k=seed(cell);
  vec2 star=fract(sky)-.25-.5*vec2(seed(cell+3.),seed(cell+8.));
  float light=smoothstep(.944,.998,k)*exp(-145.*dot(star,star));
  return air+veil118(u,h,t)+light*vec3(.55,.66,.79);
 }
 if(wet){
  vec2 q=p.xz;float a=noise(q*vec2(.32,1.94)+t*.27);
  float b=noise(q*vec2(1.32,6.5)+t*.41+1.4*a);
  vec4 plate=texture2D(image,v);
  float cover=clamp((plate.a-.503)/.166,0.,1.);
  vec3 sea=vec3(.016,.075,.145)+vec3(.02,.07,.089)*(.64*a+.36*b);
  vec3 reflectedRay=reflect(ray,normalize(vec3(.029*(a-.5),1.,.072*(b-.5))));
  vec3 skyTint=veil118(normalize(reflectedRay.xz+.0001),reflectedRay.y/max(.01,length(reflectedRay.xz)),t);
  sea+=skyTint*(.49+.35*b);
  // Mirror coverage is independent of albedo: dark hulls must not turn gold.
  sea=mix(sea,plate.rgb*vec3(.77,.83,.87)+vec3(.008,.025,.053),cover*.94);
  return sea+vec3(.345,.73,.724)*(1.-smoothstep(.27,.5,plate.a));
 }
 vec3 N=normalize(cross(dFdx(p),dFdy(p))+vec3(.000001));
 vec3 walls=mix(vec3(.025,.036,.092),vec3(.354,.469,.563),y*.69+y*y*.26);
 walls+=vec3(.098,.53,.448)*(.44+.28*N.x)*smoothstep(.05,.78,N.y+.24*noise(p.xz*3.));
 walls+=vec3(1.,.49,.17)*.72*exp(-.58*length(p-vec3(.0,1.1,4.54)));
 return mix(walls*(1.-.29*line),vec3(1.,.744,.338),lamp);
}
// Broad two-ink shapes: filter local tone before thresholding. Leave the water
// as unprinted paper except for a small number of reflected cuts.
vec3 blockprint118(vec3 p,float z,bool wet,float y,vec3 ink,vec3 paper){
 float r=length(p.xz);
 if(z>218.)return paper;
 if(wet){
  float mask=texture2D(image,v).a;
  float row=floor(p.z*3.74+.32*sin(.71*p.x)+.29*noise(p.xz*.71));
  float wave=noise(vec2(p.x*.97,row)+seconds*.072);
  float fade=1.-smoothstep(7.6,15.8,r);
  float amount=smoothstep(.563,.684,mask)*smoothstep(.55,.67,wave)*fade;
  return mix(paper,ink,amount);
 }
 float sum=y*.6,total=.6;
 float depthGap=0.;
 for(int i=0;i<12;i++){
  float a=float(i)*2.4;
  vec2 tap=v+px*vec2(cos(a),sin(a))*sqrt(float(i)+.5)*clamp(.00166/px.y,.78,2.35);
  float other=depth(tap);
  if(i<5)depthGap=max(depthGap,other-z);
  float w=1.-smoothstep(.06,.18,abs(other-z)/max(2.,z));
  sum+=w*dot(sqrt(max(vec3(0.),texture2D(image,tap).rgb)),vec3(.26,.62,.12));total+=w;
 }
 float tone=sum/total;
 float cut=mix(.428,.489,smoothstep(.8,4.,p.y));
 float dark=1.-smoothstep(cut-.032,cut+.032,tone);
 float roof=round(texture2D(image,v).a*255.);
 if(p.y>7.95&&r<4.)dark=1.;

 if(roof==214.)dark=0.;
 if(p.y>.73&&r<8.)dark=max(dark,smoothstep(.045,.092,depthGap/max(z,2.)));
 if(r>16.)dark*=.48;
 return mix(paper,ink,dark);
}
`;
