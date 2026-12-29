// Resolve coverage by material. In particular no paper screens, hatching or
// iridescent film in open water, even when reflection luminance is very high.
export const harmonies136 = `
vec3 harmony136(int k,vec3 p,vec3 ray,vec3 N,vec2 q,float z,float line,bool wet){
 vec4 raw=texture2D(image,v);
 vec3 src=sqrt(max(raw.rgb,vec3(.0)));
 float l=dot(src,vec3(.26,.62,.12)),s=smoothstep(.075,.864,l);
 float t=seconds,tag=round(raw.a*255.),r=length(p.xz);
 bool sky=z>218.,roof=tag==243.||tag==231.,windowPane=tag==214.;
 bool tree=tag==222.||src.g>max(src.r,src.b)*1.045;
 float h=smoothstep(-.045,.326,ray.y);
 float shade=clamp(.59*dot(N,normalize(vec3(-.57,.769,.44)))+.49,.0,1.);
 vec3 R=reflect(ray,N);
 float spec=pow(max(.0,dot(R,normalize(vec3(-.52,.72,.46)))),22.);
 float fresnel=pow(clamp(1.-abs(dot(ray,N)),0.,1.),3.);
 float paper=seed(floor(p.xz*73.))-.5;
 vec3 twilight=vec3(.128,.126,.296),ivory=vec3(1.,.944,.788),gold=vec3(1.,.732,.297);
 bool glow=k==20||k==43||k==49||k==10;
 vec2 axis=normalize(ray.xz+.000001);
 float sun=length(ray-normalize(vec3(-.51,.057,-.87)));
 if(sky){
  if(k==32||k==24){
   vec3 sunset=mix(vec3(1.,.729,.436),k==24?vec3(.642,.329,.399):vec3(.247,.258,.507),smoothstep(-.04,.38,ray.y));
   float cloud=noise(axis*5.2+ray.y*vec2(.4,14.)+t*.006);
   return mix(sunset,ivory,.32*smoothstep(.48,.81,cloud))+gold*(.33*exp(-sun*11.)+.92*(1.-smoothstep(.038,.043,sun)));}
  if(glow){
   vec3 skyTint=mix(k==10?vec3(.028,.169,.196):k==43?vec3(.088,.199,.261):vec3(.266,.153,.432),vec3(.027,.036,.126),h);
   vec2 uv=vec2(atan(axis.x,-axis.y),asin(ray.y))*83.;
   float gas=noise(uv*.063+vec2(.006*t,0.))*noise(uv*.15);
   float star=step(.939,seed(floor(uv)))*exp(-13.*length(fract(uv)-.5));
   return skyTint+float(k==20)*vec3(.428,.139,.424)*gas+vec3(.637,.811,1.)*star;}
  if(k==45)return mix(vec3(.468,.185,.147),vec3(.105,.053,.106),h);
  if(k==46||k==37)return mix(ivory,vec3(.607,.778,.801),h);
  if(k==26||k==3)return vec3(.982,.965,.901)+.021*paper;
  if(k==25)return mix(vec3(1.,.861,.513),vec3(.949,.702,.431),h);
  return mix(vec3(.948,.94,.891),vec3(.474,.708,.871),h);
 }
 if(wet){
  float pool=1.-smoothstep(6.,19.,r);
  float swell=noise(p.xz*.41+t*.065),wave=noise(p.xz*vec2(.719,3.87)+1.72*swell+vec2(t*.121,t*.416));
  float crest=smoothstep(.79,.93,wave);
  float ref=smoothstep(.51,.682,raw.a),foam=1.-smoothstep(.25,.49,raw.a);
  vec3 deep=vec3(.17,.455,.542),shoal=vec3(.478,.744,.722);
  if(k==3||k==26){deep=k==3?vec3(.632,.763,.853):vec3(.732,.743,.729);shoal=vec3(.986,.97,.915);}
  if(k==4){deep=vec3(.086,.249,.546);shoal=vec3(.339,.637,.81);}
  if(glow||k==45){deep=vec3(.021,.039,.13);shoal=vec3(.162,.245,.412);}
  if(k==45){deep=vec3(.094,.06,.086);shoal=vec3(.361,.133,.10);}
  if(k==20||k==49){deep=vec3(.08,.052,.199);shoal=vec3(.285,.186,.492);}
  if(k==10||k==43){deep=vec3(.012,.068,.119);shoal=vec3(.054,.225,.282);}
  if(k==32||k==24){deep=vec3(.136,.224,.409);shoal=k==32?vec3(.468,.419,.575):vec3(.334,.584,.616);}
  if(k==23){deep=vec3(.356,.597,.664);shoal=vec3(.772,.863,.769);}
  if(k==25){deep=vec3(.072,.376,.555);shoal=vec3(.211,.734,.762);}
  float value=.39*swell+.34*pool+.25*s;
  if(k==46){deep=vec3(.181,.354,.346);shoal=vec3(.476,.639,.499);}
  if(k==25)value=floor(value*3.+.5)/3.;
  vec3 sea=mix(deep,shoal,value);
  sea*=1.-ref*(glow?.52:k==26||k==3?.219:.41);
  sea+=vec3(.09,.12,.138)*(wave-.43)*(glow?.41:.78)*(1.-smoothstep(22.,44.,r));
  if(k==24||k==32)sea+=gold*exp(-abs(axis.x+.504)*9.)*(.144+.49*smoothstep(.44,.86,wave));
  if(k==49)sea+=vec3(.116,.188,.213)*smoothstep(.91,.995,.5+.5*cos(r*3.1-t*1.35+wave)) * pool;
  if(glow)sea+=vec3(.178,.321,.493)*ref*wave*wave;
  if(k==3){
   float waveLine=smoothstep(.69,.84,wave)*smoothstep(.5,.74,swell);
   return mix(vec3(.957,.956,.920),vec3(.214,.376,.616),.067+.243*ref+.23*waveLine);
  }
  return mix(sea,vec3(.938,.973,.952),(.56*foam+(glow?.084:.217)*crest)*(1.-smoothstep(15.,38.,r)));
 }
 vec3 outCol=mix(vec3(.205,.192,.26),ivory,s);
 if(k==3){
  // Cobalt on warm stock. Use inside silhouettes, not an edge on every pixel.
  vec3 ink=vec3(.064,.212,.475),paperWhite=vec3(.986,.979,.937);
  float contour=0.;
  for(int i=0;i<4;i++){
   vec2 offset=i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1);
   float dz=depth(v+offset*px*clamp(.00158/px.y,1.,1.68))-z;
   contour=max(contour,smoothstep(.012,.065,dz/max(z,2.)));
  }
  float dark=1.-smoothstep(.32,.54,l);
  float amount=.045+.26*dark+.064*(1.-shade);
  if(roof)amount=.45+.37*(1.-shade);
  else if(tree)amount=.21+.32*dark;
  else if(windowPane)amount=.81;
  else if(l<.289)amount=.76;
  float pen=length(fwidth(src));
  if(!tree&&p.y>.69&&r<8.)amount=max(amount,.49*smoothstep(.22,.71,pen));
  if(!tree&&l<.46&&p.y>1.36)amount+=.119*stripe94(dot(p.xz,vec2(.17,.13)),.053);
  if(r>15.)amount*=.56;
  vec3 printInk=mix(paperWhite,ink,max(amount,contour*(tree?.56:.89)));
  if(p.y<1.09&&r<7.33&&abs(N.y)<.52)printInk=mix(printInk,ink,.26);
  // A single red printing plate: clock faces, cloth awnings and the sail's seal.
  vec3 redInk=mix(vec3(.657,.103,.122),vec3(.933,.237,.153),s);
  vec2 tower=abs(p.xz-vec2(-.94,-1.53));
  float dial=length(vec2(min(tower.x,tower.y),p.y-5.242));
  if(abs(max(tower.x,tower.y)-1.31)<.145&&dial<.642)printInk=windowPane?paperWhite:redInk;
  vec2 awning=p.xz-vec2(1.783,.672);
  awning=mat2(.993,-.118,.118,.993)*awning/.816;
  bool canvas=abs(awning.x)<1.012&&awning.y>.795&&awning.y<1.344&&p.y>1.865&&p.y<2.154;
  bool stall=abs(p.x+3.88)<.547&&abs(p.z-2.88)<.559&&p.y>1.949&&p.y<2.345;
  if((canvas&&mod(floor(awning.x/.224+4.5),2.)<1.)||(stall&&mod(floor((p.z-2.32)/.16),2.)<1.))printInk=mix(redInk,ink,.39*contour);
  if(tag==218.)printInk=mix(redInk,ink,.43*contour);
  if(tag==220.){
   vec3 sailInk=raw.r>raw.g*2.?vec3(.811,.194,.146):l>.71?paperWhite:ink;
   printInk=mix(mix(sailInk,ink,.39*contour),paperWhite,.18+.28*smoothstep(18.,32.,r));
  }
  // The lighthouse already has a red belt and cap in its source mesh.
  if(length(p.xz-vec2(-15.8,-24.067))<.52&&p.y>1.39&&raw.r>raw.g*2.1)printInk=mix(redInk,paperWhite,.26);
  if(abs(p.x+2.36)<.53&&abs(p.z-9.85)<.046&&p.y>3.05&&p.y<3.252)printInk=redInk;
  return printInk+.012*paper;
 }
 if(k==26){
  vec3 ink=k==3?vec3(.07,.224,.479):vec3(.189,.174,.16);
  float hatch=stripe94(dot(p.xz,vec2(.143,.109)),.056);
  float etch=line*(k==3?.83:.86)+(.93-s*.78)*(.32+.41*hatch);
  vec3 printInk=mix(vec3(.988,.974,.933),ink,clamp(etch,0.,1.));
  if(roof)printInk=mix(printInk,ink,k==3?.56:.41);
  if(!roof&&l<.29)printInk=mix(printInk,ink,k==3?.34:.23);
  if(k==3&&tree)printInk=mix(printInk,ink,.18);
  if(k==3&&windowPane)printInk=vec3(.819,.236,.162);
  return printInk+.024*paper;
 }
 if(k==4){
  vec3 silver=mix(vec3(.243,.338,.537),vec3(.958,.977,.987),s);
  if(roof)silver=mix(vec3(.067,.153,.431),vec3(.316,.56,.924),shade);
  if(tree)silver=mix(vec3(.667,.26,.12),vec3(.986,.68,.222),s);
  float phase=dot(R,vec3(.44,.83,.291))+p.y*.121;
  vec3 film=.735+.257*cos(phase*5.+vec3(.0,2.09,4.18));
  return mix(silver,film,(tree?.04:roof?.16:.38)*(.4+.6*s))+.29*spec+.11*fresnel;
 }
 if(k==10||k==43){
  vec3 tube=mix(vec3(.157,.636,.649),vec3(.783,1.,.872),s);
  vec3 phosphor=vec3(.023,.078,.137)+tube*(.066+.155*s+.891*line);
  if(k==43)phosphor=vec3(.02,.071,.124)+mix(vec3(.258,.963,.591),vec3(.91,.858,.378),.21*s)*(.185+.44*s+.52*line);
  if(k==43){float dotScreen=1.-smoothstep(.27,.43,length(fract(gl_FragCoord.xy/3.65)-.5));phosphor*=.44+.95*dotScreen;}
  return windowPane?gold:phosphor;
 }
 if(k==20||k==49){
  float pulse=.5+.5*sin(.72*p.y+p.x*.59-t*.76);
  vec3 indigo=mix(vec3(.109,.098,.249),vec3(.688,.691,.898),s);
  vec3 red=mix(vec3(.557,.102,.365),vec3(.98,.383,.481),shade);
  outCol=roof?red:tree?mix(indigo,vec3(.108,.725,.794),.45):indigo;
  if(k==49){
   float pattern=sin(7.3*length(vec2(p.x,p.y-4.1))+.6*p.z-t*1.35);
   outCol=mix(outCol,vec3(.277,.819,.831),pulse*.31+.12);
   outCol=mix(outCol,vec3(1.,.628,.349),.45*smoothstep(.77,.97,pattern)*float(!roof));
  }
  outCol+=vec3(.39,.278,.523)*line;
  return windowPane?gold:outCol;
 }
 if(k==23){
  vec3 color=mix(src,vec3(.989,.949,.807),.14);
  float pigment=noise(q*2.6)*.54+noise(q*6.74)*.27+.19*noise(q*13.);
  return mix(color,vec3(.963,.938,.86),.24*(1.-pigment))*(1.-line*.19)+paper*.043;
 }
 if(k==24||k==25){
  float lit=k==25?smoothstep(.35,.42,l):.23*shade+.77*s;
  outCol=mix(twilight,ivory,lit);
  if(roof)outCol=mix(vec3(.446,.097,.158),vec3(.928,.252,.153),shade);
  if(tree)outCol=mix(vec3(.063,.26,.302),vec3(.349,.659,.503),lit);
  if(k==24){
   vec2 dab=mat2(.67,.74,-.74,.67)*q*vec2(5.,12.);float mark=noise(dab+.41*noise(q));
   outCol+=vec3(.164,.106,.053)*(mark-.5)+.043*paper;
  }else{
   float dotInk=1.-smoothstep(.17,.28,length(fract(p.xz*.228)-.5));
   outCol*=1.-.31*dotInk*(1.-lit);
  }
  return windowPane?gold:mix(outCol,vec3(.085,.075,.154),line*(k==25?.78:.31));
 }
 if(k==32){
  vec3 night=mix(vec3(.117,.135,.227),vec3(.681,.535,.493),s);
  night+=vec3(.321,.154,.049)*max(0.,-N.x)*shade;
  float fire=0.;for(int i=0;i<6;i++){float a=float(i)*2.4;fire+=lantern(texture2D(image,v+vec2(cos(a),sin(a))*px*2.6))*.112;}
  return mix(night,gold,windowPane?1.:fire);
 }
 if(k==45){
  vec3 lacquer=roof||tree?vec3(.09,.047,.076):mix(vec3(.298,.051,.058),vec3(.802,.142,.075),s);
  if(l<.24)lacquer*=.51;
  if(p.y<1.25||r>7.4)lacquer=mix(vec3(.056,.037,.06),vec3(.302,.117,.098),s);
  if(abs(N.y)>.61&&p.y>1.25&&!roof)lacquer=mix(lacquer,vec3(.189,.079,.063),.67);
  if(length(p.xz-vec2(0.,4.5))<.72&&p.y>1.29)lacquer=gold*(.47+.56*s);
  lacquer+=vec3(.163,.139,.139)*fresnel;
  if(roof)lacquer=mix(lacquer,vec3(.291,.131,.114),shade*.51);
  return mix(lacquer,gold,windowPane?1.:.39*line*shade)+.31*spec;
 }
 vec2 cell=q*7.4;
 float strips=mod(floor(cell.x)+floor(cell.y),2.);
 float texture136=k==37?sin(34.*q.y+noise(q*vec2(.72,4.81))*8.):mix(fract(cell.x),fract(cell.y),strips)-.5;
 float detail=1.-smoothstep(.055,.23,length(fwidth(q)));
 vec3 wood=mix(vec3(.306,.131,.073),vec3(.961,.81,.573),s);
 if(roof)wood*=k==37?vec3(.83,.55,.43):vec3(.41,.54,.485);
 if(tree)wood=mix(wood,k==37?vec3(.224,.479,.442):vec3(.381,.506,.227),.67);
 if(k==46)wood=mix(wood,vec3(.899,.767,.469),.21);
 if(windowPane)return gold;
 return wood*(1.-.17*line+.13*texture136*detail);
}
`;
