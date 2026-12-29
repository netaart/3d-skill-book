export const craft100 = `
uniform sampler2D shore95;
float hash100(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 cloth100(vec2 q,float scale){
 q*=scale;vec2 i=floor(q),u=fract(q),b=min(u,1.-u);float r=hash100(i);
 vec3 linen=vec3(.98,.875,.667),dye=r<.2?vec3(.69,.205,.16):r<.36?vec3(.19,.385,.35):r<.57?vec3(.925,.59,.269):r<.74?vec3(.51,.58,.332):r<.88?vec3(.83,.395,.294):vec3(.61,.358,.25);
 float aa=max(.004,length(fwidth(q)));float fade=1.-smoothstep(.072,.28,aa);
 vec2 g=fract(q*5.);float motif=0.;
 if(r<.38){motif=1.-smoothstep(.15,.25,length(g-.5));}
 else if(r<.72){motif=.31*(step(.5,g.x)+step(.5,g.y));}
 else{vec2 h=fract(q*3.)-.5;motif=1.-smoothstep(.21,.26,length(h)-.077*cos(atan(h.y,h.x+.001)*5.));}
 vec3 fabric=mix(dye,linen,.64*motif*fade);
 float seam=min(b.x,b.y);float dash=step(.27,fract((b.x<b.y?q.y:q.x)*7.));
 float stitch=(1.-smoothstep(.01,.01+aa*.65,abs(seam-.064)))*dash;
 float loft=sin(u.x*3.1416)*sin(u.y*3.1416);
 fabric*=.94+.145*loft-.23*exp(-seam*43.);
 return mix(fabric,linen,stitch*.84*fade);
}
vec3 handMade(int id,vec3 c,vec3 p,float z,float line,bool wet){
 vec4 raw=texture2D(image,v);float tag=round(raw.a*255.);
 bool roof=tag==243.||tag==231.;bool windowPane=tag==214.;bool sky=z>218.;
 float y=clamp(sqrt(dot(raw.rgb,vec3(.235,.65,.115))),0.,1.);
 vec3 normal=normalize(cross(dFdx(p),dFdy(p))+vec3(.000001));vec3 ray=normalize(p-eye);
 vec2 q=abs(normal.y)>.84?p.xz:abs(normal.x)>abs(normal.z)?p.zy:p.xy;
 float shade=.59+.455*y-.108*line;float farFog=smoothstep(11.,45.,length(p.xz));
 vec2 uv=(p.xz-vec2(0.,2.))/24.+.5;
 float gap=mix(texture2D(shore95,uv).r*5.,5.,smoothstep(.42,.495,max(abs(uv.x-.5),abs(uv.y-.5))));
 bool accent=raw.r>raw.g*1.86&&raw.g<.28;bool green=raw.g>max(raw.r,raw.b)*1.32;
 vec3 butter=vec3(1.,.919,.739),blush=vec3(.967,.458,.53),cream=vec3(1.,.97,.874);
 vec3 result;
 if(id==82||id==87||id==84){
  if(tag==205.)return mix(raw.rgb,id==84?vec3(.99,.842,.78):vec3(.968,.838,.654),.68*farFog);
 }
 if(id==82||id==77||id==95||id==67){
  bool cake=id==82,pool=id==95,city=id==77,festival=id==67;
  vec3 paper=vec3(.986,.99,1.),blue=vec3(.167,.309,.776);
  vec3 haze=cake?vec3(.999,.921,.804):pool?vec3(.998,.919,.895):vec3(.921,.957,.965);
  float sun=dot(normal,normalize(vec3(-.63,.86,.43)));
  float light=smoothstep(.093,.83,y);
  vec3 dye=sqrt(max(vec3(.0),raw.rgb));
  if(sky||(cake&&wet&&length(p.xz)>41.)){
   if(city)return paper;
   vec2 u=normalize(ray.xz+.001)*7.1;
   float cloud=noise(u+vec2(.029*seconds,ray.y*9.))+.26*noise(u*2.61+ray.y*19.);
   vec3 zenith=pool?vec3(.82,.814,.941):cake?vec3(.628,.816,.875):vec3(.248,.619,.879);
   if(cake){
    vec3 air=mix(vec3(1.,.899,.834),vec3(.47,.77,.918),smoothstep(-.055,.23,ray.y));
    air=mix(air,vec3(1.,.977,.923),smoothstep(.59,.78,cloud)*.65);
    float h=ray.y+eye.y/75.;
    for(int j=0;j<3;j++){
     float k=float(j);vec2 g=u*(.87+.297*k)+17.*k;
     float ridge=.051+.096*noise(g)-.039*k+.005*noise(g*3.);
     vec3 hue=mix(vec3(.912,.762,.738),vec3(.662,.729,.779),.5*k);
     air=mix(air,hue,.67*(1.-smoothstep(ridge-.004,ridge+.003,h)));
    }
    return mix(vec3(.673,.821,.82),air,smoothstep(-.018,.037,h));
   }
   return mix(mix(haze,zenith,smoothstep(-.038,.31,ray.y)),cream,smoothstep(.67,.79,cloud)*.73);
  }
  if(tag==212.)return mix(dye,cream,.075)+.049*max(0.,sun);
  if(wet){
   float t=seconds*.249;
   vec2 u=p.xz;float wave=noise(u*.44+vec2(t*.38,.0));
   float rip=noise(u*vec2(.672,3.6)+wave*1.83+vec2(t*.43,t));
   float cover=smoothstep(.503,.704,raw.a);
   float foam=1.-smoothstep(.23,.493,raw.a);
   if(city){
    vec3 lake=mix(vec3(.688,.77,.953),vec3(.865,.912,1.),.56*exp(-gap*.58)+.39*y);
    lake=mix(lake,vec3(.432,.542,.818),cover*.62);
    return mix(lake,paper,max(.59*foam,.33*smoothstep(.84,.923,rip)));
   }
   if(pool){
    // Refraction shifts only the submerged tiles. Pixel filtering removes
    // the grid from the middle distance rather than projecting it onto the sea.
    vec2 tile=(u+.082*vec2(wave,rip)) * 1.66;
    vec2 dist=abs(fract(tile+.5)-.5),aa=max(fwidth(tile),vec2(.006));
    vec2 grout=1.-smoothstep(vec2(.0),aa+.024,dist);
    float fade=(1.-smoothstep(.09,.44,max(aa.x,aa.y)))*(1.-smoothstep(8.,26.,length(u)));
    float joint=max(grout.x,grout.y)*fade;
    float caustic=exp(-abs(noise(u*1.31+t*.47)-noise(u*.79-t*.39+wave*.72))*25.);
    vec3 aqua=mix(vec3(.282,.728,.779),vec3(.723,.938,.88),.15+.34*wave+.36*exp(-gap*.44));
    aqua+=.087*joint+.131*caustic*fade+.087*(rip-.5);
    aqua=mix(aqua,vec3(.373,.612,.744),cover*.63);
    return mix(aqua,vec3(.777,.923,.916),smoothstep(14.,47.,length(u)))+.2*foam;
   }
   vec3 sea=mix(cake?vec3(.264,.554,.596):vec3(.055,.436,.646),cake?vec3(.705,.815,.755):vec3(.382,.812,.809),.37*y+.32*wave+.29*exp(-gap*.62));
   if(cake){
    sea=mix(vec3(.376,.658,.709),vec3(.747,.89,.821),.28*y+.27*wave+.45*exp(-gap*.76));
    sea=mix(sea,vec3(.276,.486,.556),cover*.67);
    sea=mix(sea,cream,max(.49*foam,.22*smoothstep(.83,.96,rip)));
    return mix(sea,vec3(.673,.821,.82),smoothstep(16.,41.,length(u)));
   }
   sea*=1.-cover*.51;
   return mix(sea,cream,max(.62*foam,.46*smoothstep(.804,.948,rip)));
  }
  if(city){
   // Original Canyon City: cobalt back faces, paper lit faces, pale slate water.
   float key=smoothstep(.41,.45,y+.154*sun);
   vec3 wall=mix(vec3(.312,.454,.873),paper,key);
   if(y+.154*sun>.27&&y+.154*sun<.56)wall=vec3(.688,.782,.971);
   if(roof)wall=mix(vec3(.103,.207,.711),vec3(.324,.483,.956),step(.19,sun));
   else if(tag==222.||green||p.y<1.04)wall=mix(vec3(.553,.666,.906),vec3(.912,.941,.995),key);
   if(windowPane||y<.16)wall=vec3(.133,.213,.548);
   if(length(p.xz)>16.)wall=mix(wall,paper,.52);
   return mix(wall,vec3(.278,.335,.504),.44*line);
  }
  if(pool){
   vec2 tile=q*3.23;vec2 f=abs(fract(tile+.5)-.5),aa=max(fwidth(tile),vec2(.001));
   float fade=1.-smoothstep(.088,.47,max(aa.x,aa.y));
   float border=(1.-smoothstep(.014,.046+max(aa.x,aa.y),min(f.x,f.y)))*fade;
   vec3 wall=mix(vec3(.53,.602,.742),vec3(1.,.994,.966),light);
   wall-=.12*border;
   if(roof)wall=mix(vec3(.81,.519,.621),vec3(1.,.793,.836),light);
   if(windowPane)wall=vec3(.567,.811,.902);
   if(y<.224)wall=mix(wall,vec3(.192,.509,.621),.52);
   return mix(wall,haze,.75*farFog);
  }
  if(festival){
   vec3 land=mix(dye,vec3(1.,.846,.56),.106);
   if(windowPane)land=vec3(1.,.739,.255);
   return mix(land*(1.-.13*line),haze,farFog*.64);
  }
  if(tag!=209.){
   if(tag==206.)return dye*(.97+.083*sun)+.033;
   vec3 sponge=mix(vec3(.644,.382,.201),vec3(.974,.792,.533),light);
   vec3 icing=mix(vec3(.772,.627,.511),vec3(.999,.97,.858),light);
   vec3 wall=mix(sponge,icing,.76);
   if(y<.344)wall=mix(vec3(.322,.151,.09),sponge,smoothstep(.05,.54,y));
   if(roof)wall=mix(vec3(.593,.291,.252),vec3(.934,.615,.548),smoothstep(.065,.642,y));
   if(windowPane)wall=vec3(.989,.723,.353);
   return mix(wall*(1.-.082*line)+.027*(noise(q*24.)-.5),haze,.7*farFog);
  }
  // Geometry supplies the jam, sponge, piping and seeds. Keep the colour
  // of each ingredient, and soften shadow falloff without posterisation.
  vec3 pastry=pow(max(raw.rgb,vec3(.0)),vec3(.46));
  float l=dot(pastry,vec3(.25,.64,.11));
  pastry=pastry*(1.03-.065*l)+vec3(.085,.052,.057)*(1.-l);
  float white=1.-smoothstep(.11,.31,max(pastry.r,pastry.g)-pastry.b);
  pastry+=vec3(.189,.142,.129)*white*smoothstep(.24,.5,l)*(1.-smoothstep(.34,.93,l));
  pastry+=vec3(.076,.009,.009)*smoothstep(.15,.32,pastry.r-pastry.g);
  pastry=mix(vec3(dot(pastry,vec3(.25,.65,.1))),pastry,1.091);
  pastry=mix(pastry,vec3(1.,.887,.817),.022);
  return mix(pastry,haze,.63*farFog);
 }
 if(id==89||id==90){
  bool moss=id==90;
  vec3 haze=moss?vec3(.792,.852,.732):vec3(.995,.909,.828);
  vec3 deep=moss?vec3(.125,.274,.225):vec3(.074,.46,.621);
  vec3 shallow=moss?vec3(.396,.583,.369):vec3(.369,.833,.813);
  if(sky){
   vec2 axis=normalize(ray.xz+.00001);
   vec3 above=moss?vec3(.481,.718,.725):vec3(.474,.773,.911);
   vec3 air=mix(haze,above,smoothstep(.01,.29,ray.y));
   float cloud=noise(axis*6.+ray.y*4.)+.24*noise(axis*14.+ray.y*7.);
   air=mix(air,cream,smoothstep(.59,.92,cloud)*.43);
   return mix(air,haze,smoothstep(-.054,.0,-ray.y-eye.y*abs((transpose(rotationWorld)*ray).z)/218.));
  }
  if(wet){
   float t=seconds*.24;
   vec2 u=p.xz;
   float roll=noise(u*.33+t*.31),rip=noise(u*vec2(.81,2.75)+roll*1.7+vec2(t*.4,t));
   float speck=noise(u*vec2(2.4,6.8)+rip+vec2(-t,t));
   float shallows=exp(-gap*.73);
   vec3 water=mix(deep,shallow,.13+.21*roll+.22*y+.48*shallows);
   if(!moss){
    float caustic=abs(noise(u*.9+t*.32)-noise(u*.74-t*.29+.35*roll));
    water+=vec3(.196,.212,.17)*exp(-caustic*26.)*(.34+shallows);
   }
   float reflected=clamp((raw.a-.502)/.218,0.,1.);
   water=mix(water,moss?vec3(.056,.139,.093):vec3(.082,.249,.353),.74*reflected);
   water+=vec3(.85,.94,.95)*(.086*(rip-.42)+.25*smoothstep(.745,.93,.5*(speck+rip)));
   float foam=max(1.-smoothstep(.248,.49,raw.a),1.-smoothstep(.04,.25,gap+.13*rip));
   water=mix(water,cream,foam*(moss?.48:.88));
   return mix(water,haze,smoothstep(26.,174.,length(u)));
  }
  float sun=smoothstep(.047,.92,y);
  vec3 pigment=sqrt(max(raw.rgb,vec3(.0001)));
  vec3 R=reflect(ray,normal);
  float gloss=pow(max(0.,dot(R,normalize(vec3(-.39,.71,.61)))),9.);
  if(tag==211.){
   if(moss)return min(vec3(1.),pigment*vec3(.98,1.04,1.09)+vec3(.039,.041,.041)+gloss*.068);
   vec3 nacre=mix(vec3(.697,.838,.976),vec3(1.,.745,.766),.5+.5*R.y);
   return mix(pigment*1.04,nacre,.19)+.19*gloss;
  }
  vec3 result;
  if(moss){
   result=mix(pigment,vec3(.965,.804,.578)*(.32+.68*sun),.24);
   float clump=noise(p.xz*1.63+p.y*.91)*.48+noise(q*5.3)*.32+noise(q*12.3)*.2;
   float bed=smoothstep(.36,.635,clump+.18*normal.y);
   float lush=.23+.77*bed;
   if(p.y>7.87&&length(p.xz-vec2(-.94,-1.53))<2.)lush=.79+.21*bed;
   if(p.y<1.22&&p.z<6.7)lush=max(lush,.87);
   if(green||abs(p.x)>3.3&&p.y>2.38)lush=max(lush,.94);
   if(p.y>2.4&&y<.22)lush*=.56;
   if(length(p.xz-vec2(0.,4.50))<.78&&p.y>1.33){lush=0.;result=mix(vec3(.426,.223,.058),vec3(1.,.814,.27),sun);}
   if(length(p.xz)>7.4&&length(p.xz)<15.)lush=0.;
   vec3 pad=mix(vec3(.066,.19,.104),vec3(.53,.702,.249),smoothstep(.21,.937,.46*sun+.54*clump));
   result=mix(result,pad+.078*(noise(q*24.)-.5),lush);
   result=mix(result,vec3(.435,.579,.374),.063);
  }else{
   result=mix(vec3(.163,.251,.342),vec3(1.,.952,.842),smoothstep(.04,.755,y));
   if(p.y>7.85||accent&&p.y>2.)result=mix(vec3(.177,.348,.471),vec3(.671,.896,.931),sun);
   if(green||abs(p.x)>3.56&&p.y>2.4&&p.z<5.)result=mix(vec3(.074,.409,.424),vec3(.361,.772,.642),sun);
   if(p.y<1.19)result=mix(result,vec3(.984,.756,.51),.29);
   result+=gloss*.12;
  }
  if(windowPane)result=vec3(1.,.757,.336);
  return mix(result*(1.-.12*line),haze,farFog*.73);
 }
 if(id==87){
  vec3 vanilla=vec3(.994,.948,.817),haze=vec3(.968,.838,.654),crust=vec3(.431,.192,.086);
  if(sky){
   vec2 axis=normalize(ray.xz+.00001);
   vec3 air=mix(vanilla,vec3(.687,.823,.864),smoothstep(.025,.36,ray.y));
   for(int i=0;i<3;i++){
    float j=float(i);float peak=.069-j*.042+.103*(noise(axis*(8.+j*3.)+j*17.)-.45);
    air=mix(air,mix(vec3(.95,.831,.677),vec3(.82,.595,.356),j*.35),1.-smoothstep(peak-.01,peak,ray.y));
   }
   return mix(air,haze,1.-smoothstep(0.,.052,ray.y+eye.y*abs((transpose(rotationWorld)*ray).z)/218.));
  }
  if(wet){
   float rip=noise(p.xz*vec2(.84,2.85)+seconds*.35+noise(p.xz*.65+seconds*.12));
   vec3 lagoon=mix(vec3(.239,.561,.58),vec3(.655,.838,.757),.13+.46*y+.26*rip+.17*exp(-gap*.61));
   lagoon=mix(lagoon,crust,.54*clamp((raw.a-.502)*4.4,0.,1.));
   float foam=max(1.-smoothstep(.23,.49,raw.a),1.-smoothstep(.04,.26,gap+.14*(rip-.5)));
   lagoon=mix(lagoon,vanilla,max(foam,.52*smoothstep(.8,.974,rip)));
   return mix(lagoon,haze,smoothstep(16.,110.,length(p.xz)));
  }
  float baked=noise(q*2.6)*.067+noise(q*9.)*.047-.057;
  float pore=noise(q*41.);float crumb=(pore-.5)*.108-.107*(1.-smoothstep(.09,.167,pore));
  float l=smoothstep(.035,.83,y);
  vec3 face=mix(vec3(.315,.145,.072),vec3(.989,.715,.437),l)+baked+crumb;
  if(tag==208.){
   vec3 sugar=sqrt(max(raw.rgb,vec3(0.)));
   if(raw.r>raw.g*1.6&&raw.g>raw.b*1.5)return sugar*(1.11+.059*normal.y)+crumb+baked;
   if(raw.r>raw.g*5.)return vec3(.972,.058,.117)*(.73+.41*y);
   if(green)return vec3(.07,.714,.547)*(.69+.53*y);
   return sugar*1.05+.075*max(normal.y,0.);
  }
  if(windowPane)return mix(vec3(1.,.559,.146),vanilla,.68*l);
  if(tag==222.){
   float top=smoothstep(.29,.74,normal.y+.24*baked);
   face=mix(mix(vec3(.342,.157,.087),vec3(.825,.497,.203),l),vanilla*(.76+.25*l),top);
  }
  if(roof)face=mix(vec3(.322,.117,.055),vec3(.73,.365,.124),l)+crumb;
  if(p.y<1.18&&normal.y>.72&&abs(p.x)<5.45&&p.z<6.92){
   float dusting=noise(p.xz*.93)+.13*noise(p.xz*3.);
   face=mix(face,vanilla*(.69+.34*l),smoothstep(.35,.51,dusting));
  }
  if(p.y<.7&&normal.y<.33)face*=vec3(.79,.71,.66);
  if(length(p.xz)>7.7&&p.y>.93&&y>.63)face=mix(face,vanilla,.64);
  return mix(face*(1.-.12*line),haze,farFog*.81);
 }
 if(id==54){
  vec3 ink=vec3(.084,.065,.078),clay=vec3(.855,.382,.181),honey=vec3(1.,.772,.437);
  vec2 axis=normalize(ray.xz+.00001);
  float az=dot(axis,vec2(-.5735,-.8192));
  vec3 mist=vec3(.974,.691,.435);
  float tooth=seed(floor(p.xz*92.+p.y*vec2(31.,-23.)))-.5;
  if(sky){
   float h=ray.y;
   vec3 air=mix(mist,vec3(.607,.201,.133),smoothstep(-.05,.36,h));
   float disc=length(ray-normalize(vec3(-.5735,.005,-.8192)));
   air=mix(air,vec3(1.,.882,.577),1.-smoothstep(.047,.049,disc));
   // One sunset landscape: saffron haze in the distance, umber near the bay.
   float glow=exp(-max(0.,1.-az)*32.);
   vec3 fog=vec3(.715,.564,.439)+vec3(.095,.062,.031)*glow;
   for(int i=0;i<3;i++){
    float j=float(i),reach=rangeAt(axis,148.-36.*j);
    vec2 u=(eye.xz+axis*reach)*((6.+j*3.4)/(148.-36.*j))+j*39.;
    float ridge=(.089-.032*j+.059*(noise(u)-.49)+.024*(noise(u*2.81)-.5)+.009*(noise(u*6.)-.5))*(1.-.525*glow);
    float altitude=h/max(.01,length(ray.xz))+eye.y/reach;
    vec3 ochre=mix(vec3(.861,.522,.316),vec3(.382,.308,.269),j*.48);
    ochre+=vec3(.104,.077,.039)*glow;
    ochre=mix(ochre,fog,.53*(1.-smoothstep(.0,.043,altitude)));
    air=mix(air,ochre,1.-smoothstep(ridge-.003,ridge+.003,altitude));
   }
   return mix(air,fog,1.-smoothstep(.0,.043,h+eye.y*abs((transpose(rotationWorld)*ray).z)/218.))+.012*tooth;
  }
  if(wet){
   float dist=length(p.xz),nearSea=1.-smoothstep(17.,73.,dist);
   vec2 u=p.xz;float drift=seconds*.39;
   float swell=noise(u*.41+vec2(drift*.25,0.));
   float chop=noise(u*vec2(.75,2.15)+vec2(.3,1.)*drift+1.67*swell);
   float flecks=noise(u*vec2(1.8,5.1)+vec2(-.4,.6)*drift+2.3*chop);
   float wave=.57*chop+.43*flecks;
   vec3 sea=mix(vec3(.061,.174,.214),vec3(.152,.421,.435),.21+.49*swell+.3*wave);
   sea=mix(sea,vec3(.329,.667,.591),exp(-gap*.64)*(.65+.35*chop));
   float refl=clamp((raw.a-.5)/.22,0.,1.);
   sea=mix(sea,mix(ink,clay,smoothstep(.24,.85,y)),.89*refl);
   sea+=vec3(.075,.175,.171)*(wave-.48)*nearSea;
   float sunpath=exp(-max(0.,1.-az)*96.);
   sea=mix(sea,honey,(.21+.73*smoothstep(.49,.8,wave))*sunpath);
   float foam=max(1.-smoothstep(.03,.34,gap+.29*(chop-.5)),1.-smoothstep(.26,.49,raw.a));
   sea=mix(sea,vec3(1.,.871,.637),nearSea*max(.82*foam,.72*smoothstep(.744,.895,wave)));
   vec3 fog=vec3(.715,.564,.439)+vec3(.095,.062,.031)*exp(-max(0.,1.-az)*32.);
   return mix(sea,fog,smoothstep(33.,156.,dist))+.012*tooth;
  }
  float light=smoothstep(.38,1.05,y);
  float grit=noise(q*32.)-.5;
  vec3 body=mix(vec3(.352,.115,.061),vec3(.986,.583,.307),light);
  float glaze=pow(max(0.,dot(normal,normalize(vec3(-.6,.82,.32)-ray))),16.);
  if(roof||tag==222.||green||y<.39||length(p.xz)>15.||abs(p.x)>3.5&&p.y>2.1&&p.z<6.||p.y<.71){
   body=mix(ink,vec3(.276,.167,.146),light)+glaze*vec3(.42,.31,.23);
   body=mix(body,honey,.37*line*light);
  }else{
   body+=.055*grit+.067*glaze;
   body=mix(body,ink,line*.58);
  }
  if(windowPane)body=mix(honey,vec3(1.,.902,.65),light);
  return mix(body,vec3(.389,.327,.316),.88*farFog)+.021*tooth;
 }
 if(id==83){
  vec3 skyColor=vec3(.926,.857,.73);
  if(sky)return skyColor;
  if(wet){vec2 u=p.xz*.364;u.y+=.09*sin(u.x*4.);vec3 river=cloth100(u,1.);
   river=mix(vec3(.17,.365,.386),vec3(.575,.746,.663),dot(river,vec3(.42,.47,.11)));
   return mix(river*(1.-.33*exp(-gap*2.)),skyColor,farFog*.95);}
  // Solid linen walls and timber binding. Each padded roof panel owns one dye.
  float weave=.049*(noise(q*28.)-.5)*(1.-smoothstep(.025,.09,length(fwidth(q))));
  vec3 mat=mix(vec3(.453,.225,.128),vec3(.997,.891,.702),smoothstep(.18,.715,y));
  if(roof)mat=mix(vec3(.364,.103,.126),vec3(.839,.311,.241),y);
  if(roof&&p.y>7.9){
   vec2 panel=vec2(atan(p.x+.94,p.z+1.53)*1.27324,p.y*.87);
   mat=mix(mat,cloth100(panel,.99),.34);
  }
  if(p.y<1.08&&abs(normal.y)>.65)mat=mix(mat,cloth100(p.xz,.58),.73);
  if(tag==222.)mat=mix(vec3(.113,.288,.211),vec3(.473,.631,.354),y);
  if(tag==206.)return sqrt(max(raw.rgb,vec3(.0)))*1.08+weave;
  if(y<.25&&!roof&&tag!=222.)mat=mix(mat,vec3(.309,.139,.108),.47);
  result=mat*(.72+.32*y-.07*line)+weave;
  if(windowPane)result=vec3(.984,.722,.329);
  return mix(result,skyColor,farFog);
 }
 if(id==64||id==88){
  bool dusk=id==88;
  vec3 fog=dusk?vec3(.222,.411,.432):vec3(.98,.933,.794);
  if(sky){
   vec3 air=mix(fog,dusk?vec3(.03,.075,.157):vec3(.461,.748,.914),smoothstep(-.05,.36,ray.y));
   vec2 u=normalize(ray.xz+.001)*7.6;
   float cloud=noise(u+ray.y*4.)+.29*noise(2.7*u+ray.y*11.);
   return mix(air,dusk?vec3(.48,.558,.52):cream,.43*smoothstep(.56,.9,cloud));
  }
  // Visible gills and lights feed separate diffusion channels in the lens.
  if(wet){
   vec2 u=p.xz;float t=seconds*.23;
   float swell=noise(.33*u+.17*t),rip=noise(u*vec2(.87,3.4)+swell*1.68+t);
   float nearBank=exp(-gap*.61);
   vec3 lake=dusk?mix(vec3(.021,.093,.137),vec3(.065,.401,.374),.61*nearBank+.4*y):mix(vec3(.133,.412,.51),vec3(.516,.793,.712),.37*swell+.36*y+.35*nearBank);
   lake+=vec3(.033,.081,.081)*(rip-.5);
   lake*=1.-.53*smoothstep(.506,.71,raw.a);
   lake+=vec3(.719,.911,.866)*(.44*(1.-smoothstep(.29,.49,raw.a))+.29*smoothstep(.829,.98,rip));
   if(dusk)lake+=.16*nearBank*rip*vec3(.5,.87,.72);
   return lake;
  }
  vec3 rgb=sqrt(max(vec3(0.),raw.rgb));
  if(!dusk){
   if(tag==199.||tag==200.){
    float sun=dot(normal,normalize(vec3(-.45,.8,.35)));
    return rgb*(.81+.18*abs(sun))+.05;
   }
   vec3 wall=mix(rgb,vec3(.984,.881,.642),.18);
   if(p.y>7.87&&length(p.xz-vec2(-.94,-1.53))<2.)wall=mix(vec3(.354,.142,.218),vec3(.978,.607,.542),.29+.76*y);
   if(green)wall=mix(vec3(.139,.268,.139),vec3(.674,.781,.322),y);
   if(windowPane)wall=vec3(1.,.805,.386);
   return mix(wall*(1.-.11*line),fog,farFog*.58);
  }
  vec3 mint=vec3(.357,1.,.856),amber=vec3(1.,.687,.331);
  float halo=pow(max(0.,dot(reflect(ray,normal),normalize(vec3(-.54,.69,.43)))),8.);
  if(tag==197.||tag==198.)return rgb*1.07+.12;
  if(tag==195.)return rgb*1.29+vec3(.116,.148,.205)*max(0.,normal.y)+.31*halo;
  if(tag==196.)return rgb*(.67+.23*normal.y);
  float light=exp(-abs(abs(p.x)-3.76)*.91-abs(p.y-1.)*.86);
  vec3 wall=mix(vec3(.042,.069,.104),vec3(.788,.735,.548),y*.83);
  wall=mix(wall,vec3(.155,.108,.184),.37*float(accent));
  if(p.y<1.12)wall=mix(wall,vec3(.058,.201,.164),.46);
  if(windowPane)wall=mix(amber,cream,.48*y);
  wall+=light*mint*.164;
  return mix(wall*(1.-.13*line),fog,farFog*.58);
 }
 vec3 horizon=vec3(.996,.838,.79);
 if(sky)return mix(horizon,vec3(.761,.83,.95),smoothstep(-.03,.32,ray.y));
 if(wet){vec3 pond=mix(vec3(.362,.715,.698),vec3(.815,.932,.853),y);
  return mix(mix(pond,butter,.71*exp(-gap*1.91))+.096*(c-.53),horizon,farFog);}
 {
  vec3 grape=vec3(.68,.505,.772),lime=vec3(.636,.84,.339),peach=vec3(.997,.626,.245);
  float lightness=smoothstep(.055,.816,y);
  result=mix(vec3(.544,.169,.217),vec3(1.,.702,.646),lightness);
  if(roof)result=tag==243.?grape:peach;
  if(p.y<1.33)result=mix(vec3(.625,.316,.168),butter,lightness);
  if(green||tag==222.)result=lime;
  if(accent&&!roof)result=mix(vec3(.617,.121,.19),blush,lightness);
  if(length(p.xz-vec2(0.,4.5))<.75&&p.y>1.28)result=peach;
  float edge=pow(1.-clamp(dot(normal,-ray),0.,1.),3.);
  float gleam=pow(max(.0,dot(reflect(ray,normal),normalize(vec3(-.64,.66,.42)))),18.);
  float softbox=pow(max(0.,dot(reflect(ray,normal),normalize(vec3(.46,.54,.72)))),32.);
  result*=.69+.339*y-.089*line;
  result=mix(result,cream,min(.89,.18*edge+.68*gleam+.67*softbox+.135*smoothstep(.79,.99,y)));
  if(windowPane)result=vec3(.995,.854,.511);
 }
 return mix(result,horizon,farFog);
}
`;
