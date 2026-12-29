import { boltGLSL } from './bolt101.js';
import { nightGLSL } from './night88.js';
// Original town, camera and harbour. Indexed by immutable look IDs 28..37.
// Sky, haze, distant ridge, water, shadow and light in display space.
export const editions81 = [
  ['inside', '冷灰单光源剪影', '海雾 · 一束冷光', '34464d b0bdb2 647477 435458 0d1519 82938f'],
  [
    'obradinn',
    '1-bit 抖动版画',
    '双色印版 · 交错网点',
    'faf4df faf4df 746550 968b7b 201610 faf4df',
  ],
  ['sayonara', '霓虹流行乐', '粉月 · 蓝紫双色光', '180c44 cc3c93 41247d 291858 160d39 6edefb'],
  ['hades', '厚墨线手绘漫画', '浓墨 · 暗部排线', 'e3a055 ffdb93 934548 20737a 231631 ffbf65'],
  [
    'alanwake',
    '雨夜森林惊悚',
    '冷雾 · 断续窗火 · 云光',
    '08101e 687879 192a34 142733 060f19 608087',
  ],
  ['neva', '极简水彩留白', '淡青远山 · 朱红点染', 'fffdf6 fffdf8 b4c8ce c8dfe3 415665 fff9ed'],
  ['genesisnoir', '黑白金线爵士', '黑绒 · 金箔轮廓', '070710 252337 080815 100f1a 05050d f6cd75'],
  ['firewatch', '平涂剪影夕照', '落日 · 层叠山影', 'de5341 ffce76 a34b48 ea8251 23223c ffd17b'],
  [
    'hyperlight',
    '霓虹像素海港',
    '十六色 · 桃红树 · 断拱遗迹',
    '453775 ff8796 393261 254b76 171632 4ce4e7',
  ],
  ['papetura', '白纸雕塑', '暖白纸纤维 · 透光折痕', 'bda88d fff5d8 d8bfa2 e4cfad 835b43 fff8e5'],
].map(([key, name, note, hex], i) => ({ key, name, note, id: i + 28, hex }));
const rgb = (h) =>
  'vec3(' +
  h
    .match(/../g)
    .map((s) => (parseInt(s, 16) / 255).toFixed(5))
    .join(',') +
  ')';
export const harbourGLSL = `
${nightGLSL}
${boltGLSL}
// Staggered engraving screen from aw-obradinn/main.js.
float cell81(vec2 p){vec2 b=mod(p,2.);return 2.*abs(b.x-b.y)+b.y;}
float plate81(vec2 p){p.x+=floor(p.y*.5);return (16.*cell81(p)+4.*cell81(floor(p/2.))+cell81(floor(p/4.))+.5)/64.;}
vec3 harbour81(float id,vec3 base,vec3 p,float z,float line,bool wet){
 bool gothic=id==39.;if(gothic)id=32.;
 vec3 top=vec3(0.),fog=top,ridge=top,lake=top,ink=top,lit=top;
 ${editions81
   .map(
     ({ id, hex }) =>
       `if(id==${id}.){${hex
         .split(' ')
         .map((c, i) => ['top', 'fog', 'ridge', 'lake', 'ink', 'lit'][i] + '=' + rgb(c) + ';')
         .join('')}}`,
   )
   .join('\n')}
 vec2 uv=gl_FragCoord.xy;vec2 worldMark=p.xz;
 bool pixel=id==36.,sunset81=id==35.,rain=id==32.,gold=id==34.,pop=id==30.;
 float block=max(2.,floor(.0038/px.y));
 vec2 st=pixel?(floor(uv/block)+.5)*block*px:v;
 if(pixel){
  z=depth(st);vec4 ray=invProj*vec4(st*2.-1.,1.,1.);
  p=eye+rotationWorld*(ray.xyz*(z/-ray.z));
  wet=texture2D(image,st).a<.75;line=step(.047,abs(depth(st+px*block)-z)/max(1.,z));
 }
 vec4 raw=texture2D(image,st);vec3 paint=pow(max(raw.rgb,vec3(.0001)),vec3(.4545));
 float y=dot(paint,vec3(.28,.59,.13)),lamp=lantern(raw),red=smoothstep(.11,.42,paint.r-max(paint.g,paint.b));
 float grit=seed(worldMark*vec2(13.7,17.1)+vec2(2.3,5.1))-.5;vec3 dir=normalize(p-eye);vec2 ax=normalize(dir.xz+.00001);
 float h=dir.y/max(.01,length(dir.xz))+eye.y/rangeAt(ax,77.);
 vec2 sun=vec2(skyOffset(ax,.425),h-.068);float d=length(sun),disc=1.-smoothstep(.032,.035,d);
 float t=seconds;vec3 c=base;
 if(z>218.||wet){
  float n=grain77(ax*5.+vec2(6.,14.)*h+t*.005);
  vec3 sky=mix(fog,top,smoothstep(-.02,.29,h));
  if(sunset81||pop||pixel)sky=mix(sky,pop?vec3(1.,.55,.78):vec3(1.,.94,.66),max(disc,.36*exp(-d*9.)));
  if(pop){
   sky=mix(vec3(.223,.064,.415),vec3(.029,.018,.151),smoothstep(.0,.172,h));
   sky+=vec3(.56,.026,.41)*exp(-d*13.);
   float lunar=grain77(sun*54.+2.);
   sky=mix(sky,vec3(1.,.07,.63)+vec3(.08,.21,.26)*smoothstep(.28,.74,lunar),disc);
  }
  if(gold||pop){
   vec2 q=vec2(atan(ax.x,ax.y),h)*42.;float star=seed(floor(q));
   sky+=lit*step(.78,star)*exp(-length(fract(q)-.5)*15.)*smoothstep(.034,.046,d);
   if(gold){
    float crescent=disc*smoothstep(.029,.031,length(sun-vec2(.013,.010)));
    sky+=lit*.19*exp(-d*24.);
    sky=mix(sky,mix(lit,vec3(1.,.972,.784),.65),crescent);
   }
  }
  if(id==28.)sky+=.24*(n-.5);
  if(rain){
   float gap=exp(-5.4*abs(sun.x+.035)-5.*abs(h-.122));
   float clouds=grain77(ax*11.+vec2(seconds*.026,h*16.));
   sky=mix(vec3(.027,.051,.09),vec3(.235,.333,.392),.27+.54*n-.41*h);
   sky+=vec3(.31,.41,.5)*gap*(.39+.36*clouds+.62*nightCue.w);
   sky+=.11*(clouds-.52);
  }
  for(int i=0;i<3;i++){
   float k=float(i);vec2 w=ax*(5.+k*3.)+k*4.7;
   float edge=.015+.12*(grain77(w)-.35)-.024*k;
   if(sunset81||pixel||gold||pop)edge*=.65;
   if(rain)edge+=.012*seed(floor(ax*310.))+.021*noise(ax*32.);
   float a=id==33.?.018:rain?.006:.002;
   vec3 mountain=mix(ridge,fog,.66-.27*k);
   if(sunset81&&i==2)mountain=mix(ridge,ink,.52);
   if(rain){
    float mist=.5+.5*sin(31.*h+2.4*noise(ax*7.+seconds*.019));
    mountain=mix(vec3(.033,.068,.099),sky,.63-.23*k+.11*mist);
   }
   if(pop){
    mountain=mix(vec3(.035,.019,.158),vec3(.246,.091,.424),.68-.25*k);
    sky+=mix(vec3(.13,.39,1.),vec3(.94,.083,.61),.5+.5*sin(ax.x*18.+k))*.69*(1.-smoothstep(.0,.0018,abs(edge-h)));
   }
   sky=mix(sky,mountain,smoothstep(-a,a,edge-h)*smoothstep(-.054,.0,h));
  }
  c=sky;
  if(wet){
   vec2 q=p.xz;float ripple=grain77(q*vec2(.54,4.8)+t*vec2(.3,.49));
   float f=dot(base,vec3(.23,.64,.13))+.33*(ripple-.5);
   if(sunset81||pixel||id==31.)f=floor(f*5.)*.2;
   c=lake*(.56+.82*f)+.09*base;
   float shine=smoothstep(.53,.81,ripple)*exp(-abs(sun.x)*10.);
   if(sunset81||pop||pixel||gold)c+=shine*(pop?vec3(1.,.19,.54):lit);
   c=mix(c,lit,smoothstep(.66,.91,f)*(gold?.8:.57));
   if(id==33.)c=mix(fog,lake,.45+.32*smoothstep(.38,.61,f));
   if(id==37.)c=mix(lake,lit,.22+.53*smoothstep(.35,.64,f));
   if(gold){
    float trail=exp(-abs(sun.x)*14.)*smoothstep(.45,.73,ripple);
    c=mix(lake,vec3(.18,.16,.25),.54*f)+lit*(.44*trail+.15*smoothstep(.69,.87,f));
   }
   if(pixel){
    float wavelet=grain77(q*vec2(.58,2.7)+t*.112+vec2(0.,.42*sin(q.x*.94+t*.54)));
    float path=exp(-abs(sun.x)*9.);
    c=mix(lake,vec3(.09,.56,.65),step(.61,wavelet)*.32);
    c+=vec3(.85,.27,.21)*path*(.17+.61*step(.59,wavelet));
    c=mix(c,lit,.56*step(.782,wavelet));
   }
   if(rain){
    float wakeLight=exp(-abs(sun.x)*8.)*(.055+.15*nightCue.w);
    c=c*vec3(.64,.77,.94)+vec3(.46,.71,.91)*wakeLight*smoothstep(.37,.73,ripple);
    float mist=grain77(q*vec2(.083,.21)+vec2(.043*t,0.));
    c+=vec3(.09,.146,.168)*smoothstep(.43,.74,mist)*smoothstep(8.,31.,length(q));
   }
   if(pop){
    float stream=exp(-abs(sun.x+(ripple-.5)*.115)*10.);
    float lights=.19+.62*smoothstep(.18,.83,grain77(q*.086+.13*ripple));
    vec3 dye=mix(vec3(.04,.23,.97),vec3(.99,.024,.55),lights);
    c=vec3(.029,.012,.123)+dye*(.052+.167*ripple+.25*f)+vec3(1.,.06,.49)*stream*(.21+.44*ripple);
    c+=dye*smoothstep(.54,.81,f)*.47;
   }
   c=mix(c,sky,smoothstep(21.,76.,length(q)));
  }
 }else{
  float l=smoothstep(.12,.89,y);
  if(gothic&&length(p.xz)<16.){
   vec3 deep=vec3(.014,.026,.079),blue=vec3(.234,.351,.574),silver=vec3(.621,.762,.986);
   float cold=smoothstep(.13,.82,y);
   c=mix(deep,paint.g>paint.r*1.11?vec3(.136,.289,.314):blue,cold);
   float stroke=0.;float aura=0.;
   for(int i=0;i<6;i++){
    float a=float(i)*1.0472;vec2 offset=px*vec2(cos(a),sin(a));
    float dz=depth(v+offset*1.15)-z;
    stroke=max(stroke,smoothstep(.006,.055,dz/max(z,1.)));
    aura+=1.-smoothstep(.009,.04,abs(texture2D(image,v+offset*3.).a-.84));
   }
   float detail=smoothstep(.2,.69,length(fwidth(paint)));
   c=mix(c,silver,max(.78*stroke,.52*detail));
   if(abs(raw.a-.84)<.012)c=vec3(1.,.789,.432);
   if(raw.b>.985&&raw.r>.44&&raw.g>.65)c=silver;
   c+=vec3(.116,.088,.054)*aura;
  }else if(id==28.||rain){
   float beam=exp(-pow(abs(p.x+.38*p.y+.19*p.z-1.8)*.29,2.));
   c=mix(ink,lit,l*(rain?.61:.68)*(.43+.57*beam));
   if(rain){
    c*=vec3(.73,.93,1.11);
    c+=vec3(.082,.147,.212)*nightCue.w*(.22+.78*l);
    c+=vec3(.056,.085,.104)*line*smoothstep(1.8,5.3,p.y)*(.41+nightCue.w);
    c=lampPools(c,p,z,lamp);
   }else c+=vec3(1.,.59,.24)*(lamp*.94+red*.16);
   c=mix(c,rain?vec3(.088,.144,.185):fog,.68*smoothstep(9.,42.,length(p.xz)));
  }else if(pop){
   vec3 magenta=vec3(1.,.048,.61),blue=vec3(.066,.359,1.);
   float left=depth(v-vec2(px.x*1.45,0.))-z,right=depth(v+vec2(px.x*1.45,0.))-z;
   vec3 duo=mix(magenta,blue,smoothstep(-.33,.33,right-left+.26*sin(p.x*1.15+p.y*.43)));
   float rim=max(line,smoothstep(.4,2.3,max(left,right)));
   c=vec3(.045,.021,.151)+duo*(.36*l+.71*rim)+paint*.16+lamp*vec3(1.,.62,.33);
   float halo=0.;for(int i=0;i<10;i++){
    float angle=float(i)*2.4;
    halo+=lantern(texture2D(image,v+px*vec2(cos(angle),sin(angle))*(2.+float(i)*1.14)));
   }
   c+=vec3(.119,.031,.073)*halo;
   if(p.y<1.1)c+=magenta*.25*exp(-.54*length(p.xz-vec2(-.8,2.6)));
  }else if(id==31.){
   vec3 hue=paint/max(.18,y);float band=.23+.34*step(.38,y)+.39*step(.64,y);
   c=mix(ink,hue*vec3(1.,.86,.64)*band,.82);
   float hatch=step(.72,fract((worldMark.x-.54*worldMark.y)*.18))*step(y,.43);
   c=mix(c,ink,max(.48*hatch,line*.96));
  }else if(id==33.){
   float wash=noise(p.xy*3.4+p.z)*.09;
   c=mix(ink,lit,smoothstep(.04,.81,y+wash));
   c=mix(c,vec3(.86,.242,.192),red*.93);c=mix(c,fog,.13+.75*smoothstep(8.,34.,length(p.xz)));
  }else if(gold){
   float cut=abs(depth(v+px*vec2(-1.,1.))-z)/max(1.,z);
   float glint=smoothstep(.024,.084,cut);
   float trim=smoothstep(.08,.32,abs(y-dot(sqrt(max(vec3(0.),texture2D(image,v+px).rgb)),vec3(.28,.59,.13))));
   c=ink+vec3(.105,.096,.128)*l+vec3(.59,.55,.45)*smoothstep(.73,.96,y);
   c+=vec3(.47,.35,.19)*trim*.53;
   c=mix(c,lit,max(lamp,max(line*.74,glint)*(.64+.36*l)));
  }else if(sunset81){
   c=mix(ink,vec3(.57,.212,.24),.54*step(.41,y)+.46*step(.69,y));
   c+=lit*(lamp*.82+.10*step(.78,y));
  }else if(pixel){
   vec2 dx=vec2(px.x*block*.32,0.),dy=vec2(0.,px.y*block*.32);
   vec3 dye=sqrt(max(vec3(0.),.44*raw.rgb+.14*(texture2D(image,st+dx).rgb+texture2D(image,st-dx).rgb+texture2D(image,st+dy).rgb+texture2D(image,st-dy).rgb)));
   float value=dot(dye,vec3(.3,.6,.1));
   bool warm=dye.r>dye.b*1.13&&dye.r>dye.g*1.08;
   float row=warm?(dye.g<.67*dye.r?1.:2.):dye.g>dye.r*1.04?4.:0.;
   c=ramp(row,clamp(value*6.3-.25,0.,5.));
   if(warm)c=mix(c,vec3(1.,.26,.47),.37*smoothstep(.21,.54,value));
   c=mix(c,ink,line*.36);c=mix(c,vec3(1.,.85,.47),lamp);
  }else if(id==37.){
   float fold=abs(y-dot(pow(max(texture2D(image,v+px*vec2(1.,-2.)).rgb,vec3(.0001)),vec3(.4545)),vec3(.28,.59,.13)));
   c=mix(ink,lit,.15+.85*l);c-=.12*line+.14*fold;c+=lamp*vec3(.36,.15,.03);
  }else c=vec3(clamp(1.38*y-.13-.63*line,0.,1.));
 }
 if(id==29.)return mix(ink,lit,step(plate81(floor(worldMark*18.)),dot(c,vec3(.28,.59,.13))));
 if(rain){
  float haze=smoothstep(6.,28.,z)*(1.-smoothstep(.1,3.6,p.y))*smoothstep(.31,.79,noise(p.xz*.34+vec2(t*.038,0.)));
  if(!wet&&z<95.)c+=vec3(.041,.063,.074)*haze;
  c=weather83(c,p,z,wet,false)*(1.-.61*dot(v-.5,v-.5));

 }
 if(pixel)return floor(c*16.)/16.;
 if(id==37.||id==33.)c+=.038*(noise(worldMark*vec2(.18,.81))-.5)+.043*grit;
 if(!sunset81)c*=1.-.24*dot(v-.5,v-.5);
 return c;
}`;
