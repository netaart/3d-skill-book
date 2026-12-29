export const studies = {
  'works-slack': '珊瑚浅滩 · 水底光网',
  'works-bluehour': '蓝金夜港 · 琥珀灯影',
  'house-porcelain': '青花双塔 · 竹帆归舟',
  'house-stained': '玫瑰花窗 · 彩釉透光',
  'lab-snowglobe': '圆桌陈列 · 玻璃飘雪',
  'lab-vangogh': '星涡 · 厚涂短笔',
};
export const studio95 = `
uniform sampler2D shore95,plumPlate106;
uniform mat4 boatInverse107;
// Intersect one vertical cylinder in the globe's world frame, including the top.
float lathe97(vec3 origin,vec3 dir,float radius,float top,float bottom){
 float A=max(dot(dir.xz,dir.xz),1e-7),B=dot(origin.xz,dir.xz);
 float D=B*B-A*(dot(origin.xz,origin.xz)-radius*radius);
 if(D<=0.||dir.y>=0.)return 1e5;
 float start=max((-B-sqrt(D))/A,(top-origin.y)/dir.y);
 float endAt=min((-B+sqrt(D))/A,(bottom-origin.y)/dir.y);
 return start>0.&&start<=endAt?start:1e5;
}
vec3 roundTable97(vec3 background,vec3 ray,vec2 centerXZ,inout float nearest){
 vec3 o=eye-vec3(centerXZ.x,0.,centerXZ.y);
 vec3 key=normalize(vec3(-.72,.78,.32));
 // Round top, eased edge, narrow apron and pedestal. No bitmap or grain overlay.
 for(int i=0;i<5;i++){
  float radius=i==0?20.45:i==1?20.65:i==2?19.98:i==3?18.75:4.6;
  float top=i==0?-2.44:i==1?-2.69:i==2?-3.6:i==3?-3.92:-4.96;
  float bottom=i==0?-2.69:i==1?-3.6:i==2?-3.92:i==3?-4.96:-46.;
  float hit=lathe97(o,ray,radius,top,bottom);
  if(hit>=nearest)continue;
  nearest=hit;vec3 p=o+ray*hit;float r=length(p.xz);float h=(top-p.y)/(top-bottom);
  float side=dot(normalize(p.xz),key.xz);
  if(i==0&&h<.001){
   float occlusion=1.-.69*exp(-max(0.,r-14.4)*1.13);
   float castShadow=smoothstep(12.,18.,length(p.xz+key.xz*5.));
   float glow=exp(-.016*dot(p.xz-vec2(-12.,10.),p.xz-vec2(-12.,10.)));
   background=mix(vec3(.39,.215,.146),vec3(.76,.51,.317),.51+.41*side)*occlusion*(.64+.36*castShadow)+glow*vec3(.15,.117,.085);
   background+=vec3(.19,.13,.065)*smoothstep(20.25,20.45,r);
  }else{
   vec3 walnut=vec3(.38,.185,.109)*(.74+.5*side);
   background=walnut*(i==0?1.38:i==1?.98:i==2?.71:i==3?.53:.69);
   if(i==1)background+=vec3(.32,.205,.137)*exp(-8.*max(0.,h));
   if(i==2)background+=vec3(.58,.39,.18)*(.72+.25*side);
  }
 }
 return background;
}
float sq95(float x){return x*x;}
float rim95(float x,float w){float aa=max(.001,fwidth(x));return 1.-smoothstep(w,w+aa,abs(x));}
float rnd95(vec2 p){vec3 u=fract(p.xyx*vec3(.1031,.103,.0973));u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
float field95(vec2 u){vec2 i=floor(u),f=fract(u);f=f*f*(3.-2.*f);return mix(mix(rnd95(i),rnd95(i+vec2(1,0)),f.x),mix(rnd95(i+vec2(0,1)),rnd95(i+1.),f.x),f.y);}
float coast95(vec2 q){vec2 uv=(q-vec2(0.,2.))/24.+.5;return mix(texture2D(shore95,uv).r*5.,5.,smoothstep(.41,.498,max(abs(uv.x-.5),abs(uv.y-.5))));}
float lamps95(){float glow=0.;for(int j=0;j<8;j++){float a=float(j)*2.4;vec2 d=vec2(cos(a),sin(a))*px*sqrt(float(j)+.7);glow+=lantern(texture2D(image,v+1.23*d))+.6*lantern(texture2D(image,v+d*3.2));}return glow*.095;}
// Glass, water line and lathed base are intersected in island space.
vec3 dome95(vec3 ray,vec3 world,vec3 color,bool sea,float t){
 vec3 center=vec3(0.,5.15,2.35);float R=14.55;
 vec3 ro=eye-center;float b=dot(ro,ray);float disc=R*R-dot(ro,ro)+b*b;
 float hit=-b-sqrt(max(0.,disc));vec3 P=eye+ray*hit;
 vec2 screenUV=(v-.5)*vec2(px.y/px.x,1.);
 float enable=smoothstep(16.,29.,length(ro))*(1.-step(1000.,focus));
 vec3 studio=mix(vec3(.033,.073,.121),vec3(.245,.354,.41),exp(-2.25*length(screenUV-vec2(-.26,.12))));
 float nearest=1e4;vec3 outside=studio;
 if(enable>0.)outside=roundTable97(studio,ray,center.xz,nearest);
 for(int i=0;i<6;i++){
  float radius=i==0?13.93:i==1?14.13:i==2?13.7:i==3?13.46:i==4?14.05:14.4;
  float top=i==0?.08:i==1?-.26:i==2?-.48:i==3?-.76:i==4?-1.69:-1.91;
  float bottom=i==0?-.26:i==1?-.48:i==2?-.76:i==3?-1.69:i==4?-1.91:-2.44;
  float A=max(.00001,dot(ray.xz,ray.xz)),B=dot(ro.xz,ray.xz);float d=B*B-A*(dot(ro.xz,ro.xz)-radius*radius);
  float s=(-B-sqrt(max(0.,d)))/A;float cap=(top-eye.y)/min(-.0001,ray.y);float u=max(s,cap);vec3 pos=eye+u*ray;
  if(d>0.&&u>0.&&u<nearest&&pos.y>=bottom&&length(pos.xz-center.xz)<=radius+.002){
   nearest=u;float az=atan(pos.x,pos.z-center.z);float h=clamp((top-pos.y)/(top-bottom),0.,1.);
   float glint=pow(.5+.5*cos(az*5.-2.),9.);float bevel=.57+.37*sin(h*3.14159)+.29*glint;
   vec3 brass=vec3(1.,.69,.29)*bevel+glint*.43;
   vec3 wood=mix(vec3(.15,.059,.037),vec3(.45,.212,.106),.45+.27*cos(az*2.+.4))*bevel;
   outside=i==1||i==4?brass*.84:wood;
  }
 }
 vec3 N=normalize(P-center);float facing=clamp(dot(-ray,N),0.,1.);
 vec3 glass=color;float snow=0.;
 for(int i=0;i<4;i++){
  float j=float(i);vec2 grid=screenUV*(17.+9.*j)+vec2(.46*sin(t*.55+j),t*(.38+.24*j));
  float id=rnd95(floor(grid));vec2 f=fract(grid)-.27-.46*vec2(id,rnd95(floor(grid)+5.));
  snow+=step(.74,id)*(1.-smoothstep(.012,.068+.03*id,length(f)))*(.84-.11*j);
 }
 glass+=snow;
 if(enable==0.)return glass;
 if(!sea&&length(world-center)>R||sea&&length(world.xz-center.xz)>13.61){
  glass=mix(vec3(.028,.051,.185),vec3(.29,.57,.71),smoothstep(-.31,.36,-ray.y-.42))+snow;
 }
 vec3 viewN=N*rotationWorld;
 vec2 win=(viewN.xy-vec2(-.51,.5))*vec2(1.,.58);win.x+=win.y*.67+win.y*win.y*1.4;
 float box=(1.-smoothstep(.07,.095,abs(win.x)))*(1.-smoothstep(.078,.098,abs(win.y)))*smoothstep(.002,.009,abs(win.x));
 float crescent=exp(-sq95((facing-.33)*28.))*smoothstep(.24,.76,viewN.x);
 float fr=pow(1.-facing,2.6);glass=mix(glass,vec3(.69,.91,1.),fr*.86)+.4*box+.36*crescent+.09*pow(max(0.,viewN.y),4.);
 float mask=smoothstep(0.,max(.08,fwidth(disc)),disc)*step(.025,P.y)*step(hit,nearest);
 return mix(color+snow,mix(outside,glass,mask),enable);
}
// Curved strips broken into staggered brush loads in two scales.
float bristle95(vec2 q,float phase){float row=floor(q.y);q.x+=rnd95(vec2(row,phase))*7.;float id=rnd95(floor(q)+phase);vec2 u=fract(q)-.5;u.y+=.36*u.x*u.x-.065;return (1.-smoothstep(.31,.52,length(u*vec2(.96,1.17))))*(.3+.7*id)*(.82+.18*sin(u.y*27.+id));}
vec3 swirls95(vec2 st,float time){
 vec2 r=st-vec2(.286,.236);float d=length(r);float theta=atan(r.y,r.x+.00001);
 vec2 r2=st-vec2(-.325,.28);float d2=length(r2);
 vec2 flow=vec2(st.x,st.y+.035*sin(13.*st.x+st.y*7.)+.014*sin(19.*st.y));
 float arc=theta*2.+d*51.+.35*sin(5.*theta+time*.18);float swirl=1.-smoothstep(.09,.36,d);
 float arc2=atan(r2.y,r2.x+.00001)*2.-d2*53.;float swirl2=1.-smoothstep(.06,.24,d2);
 float streak=mix(sin(flow.y*59.+.44*sin(flow.x*15.)),sin(arc),swirl);streak=mix(streak,sin(arc2),swirl2);
 vec2 brush=flow*vec2(39.,139.);brush.y+=.55*field95(st*42.);float daub=bristle95(brush,1.);
 daub=mix(daub,bristle95(vec2(theta*9.,arc*2.1),4.),swirl);
 daub=mix(daub,bristle95(vec2(arc2*1.25,d2*157.),2.),swirl2);
 vec3 sea=mix(vec3(.032,.065,.245),vec3(.103,.409,.674),.5+.32*streak+.13*sin(flow.y*25.));
 sea+=vec3(.32,.53,.48)*daub*(.73+.36*streak)+.13*bristle95(brush*vec2(.65,1.65)+3.,7.);
 float moon=1.-smoothstep(.024,.029,d);float halo=exp(-d*29.)*(1.4+.46*sin(d*424.+theta*.9));
 float sun=exp(-d2*40.)*(1.5+.52*sin(d2*360.));
 vec2 cell=st*vec2(5.,6.);float id=rnd95(floor(cell));float dots=length(fract(cell)-.26-.48*vec2(id,rnd95(floor(cell)+3.)));
 float stars=step(.38,id)*exp(-dots*18.)*(1.63+.56*cos(dots*79.));
 return sea+vec3(1.,.74,.13)*(halo+sun+stars+moon*.75);
}
vec3 finish95(int id,vec3 c,vec3 p,float z,float line,bool wet){
 bool sky=z>218.;bool water=wet&&!sky;vec3 ray=normalize(p-eye);float t=seconds;
 vec2 st=(v-.5)*vec2(px.y/px.x,1.);vec3 N=normalize(cross(dFdx(p),dFdy(p))+vec3(1e-7));
 vec2 uv=abs(N.y)>.76?p.xz:abs(N.z)>abs(N.x)?p.xy:p.zy;
 float y=dot(c,vec3(.26,.63,.11));float l=clamp((y-.145)*1.35,0.,1.);
 float warm=smoothstep(.045,.19,c.r-c.b);float green=smoothstep(.006,.095,c.g-max(c.r,c.b));float lamp=lantern(texture2D(image,v));
 float shade=smoothstep(.21,.68,l);float edge=max(line,.55*smoothstep(.15,.48,length(fwidth(c))));
 float coast=coast95(p.xz);float farSea=smoothstep(12.,51.,length(p.xz));
 float wave=field95(p.xz*vec2(1.7,6.5)+t*vec2(.23,.71)+field95(p.xz*.63)*2.);
 float glint=smoothstep(.7,.94,y);float flicker=smoothstep(.65,.87,wave)*(1.-farSea);
 vec3 gold=vec3(1.,.67,.21);vec3 blue=vec3(.025,.13,.38);vec3 paper=vec3(.988,.985,.94);
 float horizon95=smoothstep(48.,135.,length(p.xz));
 bool statue=length(p.xz-vec2(0.,4.50))<.83&&p.y>1.19&&p.y<3.07;
 if(id==49){
  if(sky)return mix(vec3(.92,1.,.98),vec3(.19,.56,.89),smoothstep(-.03,.29,ray.y));
  if(water){float sand=1.-smoothstep(.0,2.65,coast);float shoal=1.-smoothstep(.7,5.,coast);
   vec2 r=p.xz+.07*vec2(sin(p.z*3.+t),cos(p.x*3.-t));float foam95=exp(-16.*abs(coast-.13-.04*sin(p.x*4.+t)));
   float net=abs(noise(r*.93+t*.12)-noise(r*1.62-t*.135));float ca=exp(-net*28.)*(.08+.37*shoal);
   vec3 base=mix(vec3(.018,.29,.47),vec3(.02,.74,.7),.25+.69*shoal+.15*noise(r*.44));
   base=mix(base,vec3(.78,.92,.62),.72*sand);base+=vec3(.72,1.,.89)*(ca+.29*foam95+.15*flicker);
   return mix(mix(base,c,clamp(.26+.58*glint+.47*warm+.36*(1.-shade),.0,.94))+.12*farSea,vec3(.92,1.,.98),horizon95);}
  vec3 paint=mix(c*vec3(1.11,1.06,1.),mix(vec3(.03,.38,.23),vec3(.73,.91,.23),l),green*.57);
  return mix(paint,mix(vec3(.44,.12,.08),vec3(1.,.51,.23),l),warm*.38)+.08*glint;
 }
 if(id==57){
  float aura=lamps95();vec3 cobalt=vec3(.035,.071,.20);
  if(sky)return mix(vec3(.24,.34,.58),cobalt,smoothstep(-.02,.20,ray.y));
  if(water){float r=field95(vec2(p.x*1.48,p.z*.18)+wave*.36);float pool=exp(-.38*coast);
   float trace=smoothstep(.43,.79,r)*smoothstep(.41,.84,wave)*(.07+1.16*pool)*(1.-farSea);
   float moon=exp(-sq95((p.x+3.+wave*2.)*.51))*smoothstep(.29,.85,wave);
   vec3 sea=mix(vec3(.012,.028,.103),vec3(.13,.32,.61),.17+.52*l+.25*pool);
   return mix(sea*(.56+.59*shade)+vec3(.41,.69,1.)*(.33*moon+.19*flicker)+gold*(trace+warm*.56+.28*aura),vec3(.24,.34,.58),horizon95);}
  vec3 town=mix(vec3(.027,.033,.109),vec3(.39,.56,.86),l*l*.89)+vec3(.065,.096,.19)*max(N.y,.0);
  return mix(town,vec3(1.,.84,.44),lamp)+gold*(aura*1.63+edge*.102+warm*.087)+.06*farSea;
 }
 if(id==61){
  if(sky)return paper;
  if(water){vec2 q=p.xz*.64;q.x+=.045*sin(t*.65+q.y*6.);float shell=9.;
   for(int i=0;i<2;i++){float j=float(i);vec2 r=vec2(fract(q.x+.5*j)-.5,fract(q.y+.5*j)*.67);float d=length(r);float ring=rim95(fract(d*10.)-.5,.05);shell=min(shell,1.-ring*(1.-smoothstep(.38,.48,d)));}
   return mix(mix(mix(vec3(.48,.69,.84),vec3(.89,.96,.95),shade),blue,(1.-shell)*.16*(1.-farSea)+.24*(1.-l))+.09*glint,paper,horizon95);}
  float axial=clamp(dot(N,-ray),0.,1.);
  vec3 R=reflect(ray,N);
  float sheen=pow(max(0.,dot(R,normalize(vec3(-.55,.81,.47)))),20.);
  // Broad sky reflection and a narrow studio light in the clear glaze.
  float soft=pow(max(0.,dot(R,normalize(vec3(-.43,.37,1.)))),6.);
  float strip=exp(-100.*pow(abs(dot(R,normalize(vec3(.93,.16,-.33)))),2.))*smoothstep(.1,.84,R.z);
  float fresnel=pow(1.-axial,3.);
  // Keep the porcelain ground clear. Isolated brush sprays only on quay faces.
  float detail=0.;
  if(p.y<.85&&abs(N.y)<.53){
   vec2 panel=vec2((uv.x+1.4)/4.7,(p.y+.19)/1.14);
   float ix=floor(panel.x);panel.x=fract(panel.x);
   if(mod(ix,2.)<1.)panel.x=1.-panel.x;
   panel.y+=.19*sin(ix*4.);
   detail=.73*texture2D(plumPlate106,panel).r;
  }
  // Read the court's pigment IDs: tiled eaves, beams, limewash and foliage.
  float tag=floor(texture2D(image,v).a*255.+.5);
  float ink=clamp(.27*(1.-shade)+.19*edge+.34*green+.18*warm,0.,1.);
  if(tag==224.)ink=.97-.26*l;
  if(tag==236.)ink=.79-.25*l;
  if(tag==230.)ink=.74-.28*l;
  if(tag==202.)ink=.69-.43*l;
  if(tag==242.)ink=.035+.13*(1.-l);
  if(tag==249.)ink=.32-.19*l;
  if(tag==224.||tag==202.||tag==236.||length(p.xz)>7.8)detail=0.;
  if(tag>=193.&&tag<=201.){ink=.035+.13*(1.-l);detail=(tag-193.)*.125;}
  vec3 glaze=mix(paper,vec3(.018,.138,.46),ink)*(.79+.25*l);
  if(statue){detail=0.;glaze=mix(blue,paper,.24+.67*l);}
  float pearl=pow(max(0.,dot(R,normalize(vec3(-.48,.66,.64)))),63.);
  float gloss=(.23*soft+.28*strip+.29*sheen+.19*fresnel)*(1.-.76*line)*(tag==202.?.18:1.);
  vec3 fired=mix(glaze,ink>.52?paper:blue,detail*.94);
  return mix(fired,vec3(.89,.96,1.),min(.58,gloss))+.10*sheen+.036*strip+.32*pearl*(tag==202.?0.:1.);
 }
 if(id==62){
  vec3 local=(boatInverse107*vec4(p,1.)).xyz;
  bool aboard=abs(local.x)<3.15&&abs(local.z)<1.64&&local.y<5.6;
  float role=round(texture2D(image,v).a*255.);
  bool crown=green>.36||abs(p.x)>3.38&&p.y>2.2&&p.z<5.7;
  bool roof=warm>.68&&p.y>3.8&&abs(N.y)>.21;
  bool patio=p.y<1.28||abs(N.y)>.82;
  vec2 q=uv*vec2(.77,.69);
  if(aboard)q=local.xy*vec2(.79,.61)+vec2(.42,.24);
  else if(crown||roof||patio||farSea>.05)q=vec2(p.x*.26+p.z*.16,p.y*.31+p.z*.14);
  vec2 cell=floor(q);vec2 r=fract(q)-.5;float pick=rnd95(cell);
  vec3 jewel=pick<.19?vec3(.83,.097,.29):pick<.41?vec3(.06,.48,.85):pick<.62?vec3(.07,.75,.64):pick<.83?vec3(.59,.28,.81):vec3(1.,.58,.13);
  vec3 dusk=mix(vec3(.53,.28,.44),vec3(.105,.069,.244),smoothstep(-.04,.18,ray.y));
  if(sky)return dusk;
  if(water){vec2 u=p.xz*vec2(.83,.19)+.27*wave;float id2=field95(u);vec3 ref=.54+.42*cos(vec3(0.,2.2,4.2)+id2*8.+.5*wave);float pool=exp(-.44*coast);return mix(mix(vec3(.037,.093,.235),ref,(.027+.44*pool)*(.42+.65*shade))+.23*gold*flicker+.17*vec3(.26,.48,.84)*l,dusk,horizon95);}
  float a=atan(r.y,r.x+.0001);float rad=length(r);float lobes=.29+.087*cos(6.*a);
  float fade=1.-smoothstep(.035,.14,length(fwidth(q)));
  bool panel=!aboard&&!patio&&!roof&&!crown&&length(p.xz)<6.&&p.y>2.;
  float frame=rim95(max(abs(r.x),abs(r.y))-.5,.006);
  float rose=rim95(rad-lobes,.007);
  float lead=fade*(panel?max(frame*.53,rose*.23*step(.69,pick)):aboard?.28*frame:0.);
  vec3 glass=mix(jewel,vec3(.98,.57,.125),.53*warm);
  if(aboard){
   glass=mix(jewel,vec3(1.,.73,.38),.48);
   if(local.y<.85)glass=mix(vec3(.085,.068,.236),vec3(.135,.38,.55),l);
  }else if(!panel){
   float pool=field95(q*1.25);
   glass=mix(vec3(.34,.16,.49),vec3(1.,.61,.23),pool);
   if(crown)glass=mix(vec3(.117,.23,.52),vec3(.11,.79,.68),pool);
   if(roof)glass=mix(vec3(.135,.21,.58),vec3(.765,.22,.47),pool);
   glass=mix(glass,jewel,.19);
  }
  if(!aboard)glass=mix(glass,vec3(.114,.127,.32),.76*farSea);
  glass=mix(glass,mix(gold,paper,.45),lamp);
  glass*=.49+.67*shade;glass+=vec3(.72,.41,.17)*max(0.,N.y)*.16;
  if(statue)return mix(vec3(.12,.055,.18),gold,l)+vec3(.15,.07,.0)*shade;
  return mix(glass,vec3(.053,.032,.101),max(lead,.51*edge))+gold*(lamps95()*.76+lamp*.43);
 }
 if(id==65){vec3 ice=mix(vec3(.082,.19,.35),vec3(.58,.83,.96),l);
  float cap=smoothstep(.55,.94,N.y+.10*noise(uv*5.));vec3 paint=mix(c*vec3(.86,.77,.84),ice,.35);
  paint=mix(paint,vec3(.89,.97,1.),cap*.84);paint=mix(paint,vec3(.62,.078,.106),warm*.6*(1.-cap));
  paint=mix(paint,vec3(1.,.68,.21),lamp)+gold*lamps95()*.72;
  if(statue)paint=mix(c,vec3(.92,.96,1.),cap*.76);
  if(water||sky)paint=mix(ice,vec3(.48,.77,.88),.19*wave)+.13*glint;
  return dome95(ray,p,paint,water||sky,t);}
 if(sky||water){
  // A painted sky above a broken, moving reflection on the actual lake.
  vec2 axis=normalize(ray.xz+.00001);
  float h=ray.y/max(.01,length(ray.xz))+eye.y/rangeAt(axis,73.);
  float az=skyOffset(axis,.26);
  vec2 canvas=vec2(az*1.48,h*1.28+.043);
  if(sky||h>-.004){
   vec3 air=swirls95(canvas,t);
   for(int i=2;i>=0;i--){
    float k=float(i);vec2 q=axis*(6.8+k*3.)+k*3.9;
    float peak=.014+.022*k+.055*(field95(q)-.45)+.013*field95(q*5.);
    vec3 ridge=mix(vec3(.015,.042,.147),vec3(.105,.263,.463),k*.37);
    ridge+=.055*bristle95(vec2(az*43.,h*113.+field95(q)*3.),k);
    air=mix(air,ridge,1.-smoothstep(peak-.004,peak,h));
   }
   return air;
  }
  vec4 lake=texture2D(image,v);
  float reflected=clamp((lake.a-.503)/.17,0.,1.);
  float wake=1.-smoothstep(.24,.49,lake.a);
  vec2 u=p.xz;float swell=field95(u*.46+t*.21);
  float rip=field95(u*vec2(.88,4.7)+vec2(.1,.41)*t+swell*1.31);
  float brk=field95(u*vec2(1.85,9.)+rip+vec2(t*.12,-t*.68));
  float dash=bristle95(u*vec2(.93,5.3)+vec2(t*.06,rip*.56+t*.29),1.);
  vec3 sea=mix(vec3(.008,.051,.194),vec3(.066,.371,.605),.17+.41*swell+.25*l+.15*rip);
  sea+=vec3(.058,.208,.241)*dash;
  sea=mix(sea,vec3(.011,.025,.103),reflected*(.93-.25*rip));
  float track=exp(-abs(az-.193+.123*(rip-.5))*15.)+.65*exp(-abs(az+.22+.086*(brk-.5))*21.);
  float windows=reflected*smoothstep(.51,.88,brk)*(.46+.54*rip);
  sea+=gold*(track*(.14+.97*smoothstep(.44,.78,.59*brk+.41*rip))+.46*windows);
  sea+=vec3(.34,.72,.77)*(.88*wake+.23*exp(-coast*3.));
  return mix(sea,vec3(.027,.075,.199),smoothstep(35.,88.,length(u)));
 }
 vec3 base=mix(vec3(.034,.069,.23),vec3(.33,.64,.8),l);
 base=mix(base,mix(vec3(.16,.10,.28),vec3(1.,.69,.16),shade),warm*.89);
 float mark=bristle95(uv*vec2(7.,23.),3.);return base*(.86+.36*mark)+gold*(lamp+lamps95()+.08*mark);
}
`;
