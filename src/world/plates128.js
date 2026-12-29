// Implements the substrate-specific rules from twotone/shading.js, works-looks
// (Ink Tide / Last Star), aw-control and aw-kentucky, at harbour world scale.
export const plates128 = `
uniform highp sampler2DShadow sunDepth101;
uniform mat4 sunMatrix101;
float visibility139(vec3 p){
 vec4 q=sunMatrix101*vec4(p,1.);
 if(q.w<=0.)return 0.;
 vec3 pos=q.xyz/q.w;
 if(any(lessThan(pos,vec3(.001)))||any(greaterThan(pos,vec3(.999))))return 0.;
 return texture(sunDepth101,vec3(pos.xy,pos.z-.00037));
}
float stroke128(float x,float w){return 1.-smoothstep(w,w+max(.012,fwidth(x)),abs(x));}
vec3 plate128(int k,vec3 p,vec3 N,vec3 ray,float z,bool wet,float line){
 vec4 sample128=texture2D(image,v);vec3 pigment=sqrt(max(sample128.rgb,vec3(.0)));
 float y=dot(pigment,vec3(.28,.61,.11)),tag=round(sample128.a*255.);
 float d=length(p.xz),t=seconds;
 float h=ray.y;vec2 axis=normalize(ray.xz+.0001);
 float sun=dot(N,normalize(vec3(-.62,.87,.46)));
 float reflected=smoothstep(.508,.676,sample128.a),foam=1.-smoothstep(.27,.48,sample128.a);
 bool sky=z>218.,roof=tag==231.||tag==243.,windowPane=tag==214.,leaf=pigment.g>max(pigment.r,pigment.b)*1.06;
 if(k==7){
  vec3 paper=vec3(.965,.908,.745),royal=vec3(.258,.278,.655),deep=vec3(.131,.121,.312);
  if(sky)return royal;
  if(wet){float roll=noise(p.xz*vec2(.46,2.7)+vec2(t*.06,t*.15));
   vec3 dye=mix(royal,deep,.46*step(.56,reflected+.32*roll));
   return mix(dye,paper,max(foam,step(.942,roll)*.5));}
  if(tag==210.)return sample128.rgb;
  if(windowPane)return abs(p.y-5.242)<.71&&length(p.xz-vec2(-.94,-1.53))<1.51?paper:deep;
  if(d>8.&&p.y>.89)return mix(royal,paper,smoothstep(.35,.39,y));
  return mix(deep,paper,smoothstep(.378,.428,y));
 }
 if(k==5){
  vec3 white=vec3(1.,.987,.931),navy=vec3(.09,.11,.25);
  if(sky){float clouds=noise(axis*8.+vec2(t*.014,h*13.))+.26*noise(axis*21.+h*24.);
   vec3 skyTint=mix(vec3(.976,.915,.791),vec3(.245,.613,.838),smoothstep(.0,.37,h));
   return mix(skyTint,white,smoothstep(.68,.71,clouds)*smoothstep(.012,.094,h));}
  if(wet){
   vec2 q=p.xz;float a=noise(q*.294+vec2(t*.104,-t*.083));
   float b=noise(q*vec2(.37,1.31)+vec2(t*.055,-t*.246)+a*1.24);
   float shoal=1.-smoothstep(5.,17.,d+.89*a);
   vec3 sea=mix(vec3(.105,.338,.536),vec3(.125,.702,.714),.15+.65*shoal+.2*a);
   sea=mix(sea,vec3(.095,.506,.694),.54*smoothstep(.49,.56,b));
   sea=mix(sea,vec3(.067,.283,.433),reflected*.71);
   float crests=smoothstep(.86,.93,b)*smoothstep(.58,.83,a);
   float cut=.62*smoothstep(.868,.975,noise(q*vec2(.58,3.72)+a*.93+t*.26));
   return mix(sea,white,max(foam,max(cut,.53*crests))*(1.-smoothstep(16.,36.,d)));
  }
  float key=smoothstep(.39,.48,y+.14*sun);
  vec3 paint=mix(vec3(.437,.55,.673),vec3(1.,.951,.819),key);
  if(roof)paint=mix(vec3(.646,.207,.163),vec3(.94,.373,.19),smoothstep(.15,.25,sun));
  else if(leaf||tag==222.)paint=mix(vec3(.149,.408,.355),vec3(.519,.715,.397),key);
  else if(y<.31)paint=mix(navy,vec3(.482,.294,.189),.52*key);
  else if(p.y<1.24&&d<7.19)paint=mix(vec3(.245,.418,.388),vec3(.731,.777,.524),key);
  else if(y<.51)paint=mix(paint,vec3(.337,.476,.549),.38);
  if(windowPane)paint=vec3(1.,.753,.233);
  return mix(paint,navy,.36*line);
 }
 if(k==33){
  vec3 glow=vec3(.769,.875,1.),base=vec3(.029,.067,.173);
  if(sky){
   vec3 air=mix(vec3(.152,.237,.397),base,smoothstep(-.04,.29,h));
   float a=atan(axis.x,-axis.y),e=asin(clamp(h,-1.,1.));
   vec2 st=vec2(a*95.493,e*95.493),cell=floor(st);
   float star=seed(cell);vec2 xy=fract(st)-.25-.5*vec2(seed(cell+5.),seed(cell+7.));
   air+=glow*smoothstep(.938,.995,star)*exp(-111.*dot(xy,xy));
   // An angular seven-star chart, clipped to the actual sky, never the lake.
   vec2 chart=vec2(a+.26,e+.106);
   vec2 prev=vec2(-.407,.202);
   for(int i=0;i<7;i++){
    vec2 pt=i==0?vec2(-.332,.229):i==1?vec2(-.27,.196):i==2?vec2(-.209,.171):i==3?vec2(-.154,.201):i==4?vec2(-.105,.194):i==5?vec2(-.11,.15):vec2(-.209,.171);
    vec2 ab=pt-prev,ap=chart-prev;float dist=length(ap-ab*clamp(dot(ap,ab)/dot(ab,ab),0.,1.));
    air+=glow*(.32*exp(-dist*1130.)+exp(-length(ap)*283.));prev=pt;
   }
   return air;}
  if(wet){float swell=noise(p.xz*vec2(.41,2.36)+t*.095);float rip=noise(p.xz*vec2(.9,5.35)+swell+t*.33);
   return mix(base,vec3(.093,.229,.397),.51*y+.29*swell)*(1.-.67*reflected)+glow*(.27*foam+.33*smoothstep(.775,.93,rip)*(.23+.77*reflected));}
  vec3 ink=mix(vec3(.026,.051,.144),vec3(.214,.316,.512),y);
  return mix(ink,glow,windowPane?1.:line*.69)+glow*.068*pow(1.-clamp(abs(dot(N,ray)),0.,1.),4.);
 }
 if(k==50){
  vec3 fog=vec3(.733,.691,.642);
  if(sky){float disc=length(ray-normalize(vec3(-.59,.047,-.802)));
   float cloud=noise(ray.xz*8.+h*12.)*.051+noise(vec2(ray.x*9.,h*63.))*.028;
   vec3 air=mix(fog,vec3(.258,.321,.36),smoothstep(-.03,.39,h))+cloud;
   air+=vec3(.26,.04,.012)*exp(-11.*disc);
   return mix(air,vec3(.89,.126,.078),1.-smoothstep(.05,.0512,disc));}
  if(wet){float w=noise(p.xz*vec2(.77,6.)+t*.17);
   vec3 sea=mix(vec3(.045,.077,.1),vec3(.45,.54,.56),.75*y+.14*w)*(1.-.46*reflected);
   sea+=vec3(.6,.075,.023)*exp(-abs(ray.x+.59+.044*(w-.5))*41.)*smoothstep(.32,.81,w);
   return mix(sea,fog,.63*smoothstep(12.,82.,d));}
  if(windowPane)return vec3(1.,.118,.052);
  // Preserve contrast on the pilot even where its circuit passes beyond the fog cutoff.
  if(tag==207.){
   vec3 hull=mix(vec3(.043,.059,.075),vec3(.91,.872,.772),smoothstep(.11,.82,y));
   return mix(hull,vec3(.71,.101,.047),smoothstep(.085,.24,pigment.r-pigment.g));
  }
  if(d>12.)return mix(vec3(.146,.189,.208)+y*.31,fog,.82*smoothstep(12.,84.,d));
  vec2 wall=abs(N.y)>.78?p.xz:(abs(N.x)>abs(N.z)?p.zy:p.xy);
  vec2 uv=wall/vec2(1.24,.65),cell=floor(uv),f=fract(uv);
  float grain=noise(wall*72.)-.5,porosity=noise(wall*13.)-.5;
  float streak=noise(wall*vec2(22.,1.38)+noise(wall*4.)*.26);
  float panel=(seed(cell)-.5)*.049;
  vec2 seam=min(f,1.-f),aa=clamp(fwidth(uv),.001,.45);
  vec2 gap=1.-smoothstep(vec2(.002),.005+aa*.76,seam);
  float joint=max(gap.x,gap.y)*min(1.,.024/max(aa.x,aa.y));
  float tie=length((abs(f-.5)-vec2(.33,.26))*vec2(1.24,.65));
  float sockets=(1.-smoothstep(.009,.022+.35*aa.y,tie))*min(1.,.072/aa.y);
  float value=clamp(1.29*y-.287+.22*sun+.037*p.y/10.,0.,1.);
  float patina=grain*.085+porosity*.061+panel-.075*joint-.166*sockets+.084*(streak-.56)+.065*(noise(wall*2.6)-.5);
  vec3 col=mix(vec3(.052,.068,.084),vec3(.915,.855,.738),value)+patina*smoothstep(.08,.52,y);
  col*=.76+.24*smoothstep(.29,1.52,p.y);
  col+=vec3(.72,.061,.012)*exp(-abs(p.x-.68)*4.-abs(p.z+.53)*2.5)*smoothstep(.8,1.9,p.y)*(1.-smoothstep(9.,10.,p.y));
  col+=vec3(.58,.046,.015)*exp(-length((p-vec3(-.53,2.66,1.03))*vec3(1.5,1.,1.))*1.75);
  return mix(col,fog,.13*smoothstep(17.,38.,z));
 }
 // Spotlight in world space. A finite cone ends on the tower apron;
 // integrate the lit air only as far as the first visible surface.
 vec3 dark=vec3(.018,.028,.062),honey=vec3(1.,.701,.318);
 vec3 lamp=vec3(-.67,14.45,1.73);
 float up=clamp((lamp.y-p.y)/13.63,0.,1.);
 float radial=length((p.xz-lamp.xz)*vec2(1.,.94));
 float footprint=max(.16,up*4.63);
 float pool=(1.-smoothstep(footprint*.66,footprint,radial))*smoothstep(0.,.22,up);
 float direct=max(.0,dot(N,normalize(lamp-p)));
 vec3 stage=dark;
 if(sky)stage=mix(vec3(.096,.145,.224),dark,smoothstep(-.035,.19,h));
 else if(wet)stage=mix(dark,vec3(.065,.137,.178),.46*y)+.09*honey*reflected;
 else{
  vec3 ambient=vec3(.044,.072,.117)+vec3(.125,.135,.183)*y;
  float spill=exp(-radial*radial*.064-abs(p.y-1.)*.14);
  float fill=(.14+.47*y+.49*direct)*(.28+.72*visibility139(p+N*.012));
  stage=mix(ambient,vec3(1.,.787,.42)*fill,pool*.84)+honey*.178*spill;
  if(windowPane)stage=mix(stage,honey,.93);
 }
 float hit=dot(lamp-eye,ray);float farT=min(length(p-eye),hit+16.);
 float nearT=max(0.,hit-16.);float ds=max(0.,farT-nearT)/32.;
 float beam=0.;
 if(ds>0.)for(int i=0;i<32;i++){
  vec3 pos=eye+ray*(nearT+ds*(float(i)+.5));
  float t0=(lamp.y-pos.y)/13.63;
  float rad=max(.01,4.63*t0);
  float fall=1.-smoothstep(.55,1.,length(pos.xz-lamp.xz)/rad);
  if(fall>.001&&t0>0.&&t0<1.025)beam+=visibility139(pos)*ds*fall*smoothstep(.005,.135,t0)*(1.-smoothstep(.96,1.025,t0))*(.045+.032/(.12+t0));
 }
 return stage+honey*(1.-exp(-beam))*.46;
}
`;
