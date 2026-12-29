import { atlas } from './palette77/list.js';
import { impasto } from './palette77/oil.js';
// The atlas oil resolve works on linear scene colour. Reuse its directional
// quadrants without its original framebuffer/output conversion.
const knife = impasto
  .slice(impasto.indexOf('vec3 ink('))
  .replace(/\bink\(/g, 'pigment77(')
  .replace(/\bvalue\(/g, 'luma77(')
  .replace('void main()', 'vec3 knife77(vec2 vUv,vec2 resolution,vec2 anchor)')
  .replaceAll('tDiffuse', 'image')
  .replaceAll('oil,', 'marks77,')
  .replace(
    'vec2 p=gl_FragCoord.xy,px=1./resolution;',
    'vec2 p=anchor*vec2(137.,173.),px=1./resolution;',
  )
  .replace('gl_FragColor=vec4(col*col,1.);', 'return col;');
const rgb = (c) =>
  'vec3(' + [16, 8, 0].map((n) => (((c >> n) & 255) / 255).toFixed(4)).join(',') + ')';
export const atlas77GLSL = `
uniform sampler2D marks77;
${knife}
float grain77(vec2 q){return noise(q)*.57+noise(q*2.1)*.29+noise(q*5.4)*.14;}
vec3 newWorld(float id,vec3 base,vec3 p,float z,float line,bool wet){
 vec3 top=vec3(0.),mist=top,mount=top,water=top;
 ${atlas.map((a) => `if(id==${a.id}.){top=${rgb(a.colors[6])};mist=${rgb(a.colors[7])};mount=${rgb(a.colors[8])};water=${rgb(a.colors[9])};}`).join('\n')}
 vec3 dir=normalize(p-eye);vec2 axis=normalize(dir.xz+.00001);float r=length(p.xz);
 float u=dir.y/max(.01,length(dir.xz))+eye.y/rangeAt(axis,77.);
 vec2 uv=gl_FragCoord.xy;vec2 worldMark=p.xz;float grit=seed(worldMark*vec2(13.7,17.1)+vec2(2.3,5.1))-.5;
 bool ghost=id==27.,night=id>=26.,toon=id==18.,field=id==24.,oilPaint=id==17.||id==25.,dusk=id==20.||id==23.;
 vec3 c=base;float lum=dot(c,vec3(.24,.64,.12));
 vec2 brush=vec2(0.);
 if(oilPaint||field)brush=texture2D(marks77,worldMark*.0067+vec2(.5)).rg-.5;
 if(id==23.&&z<218.&&abs(texture2D(image,v).a*255.-205.)<.49)return texture2D(image,v).rgb;
 if(z>218.||wet){
  float h=u+brush.y*.023;
  float vapor=grain77(axis*6.+vec2(h*6.7,h*10.)+seconds*.003);
  vec3 sky=mix(mist,top,smoothstep(.0,.25,h+.058*(vapor-.5)));
  if(toon||field||id==22.||id==21.){
   float cloud=vapor+.07*sin(16.*h);
   sky=mix(sky,vec3(1.,.983,.91),smoothstep(.59,toon?.61:.76,cloud)*.92*smoothstep(.064,.151,h));
   if(toon){sky=mix(sky,vec3(.02,.08,.21),.9*(1.-smoothstep(0.,.014,abs(cloud-.59)))*smoothstep(.064,.145,h));
    vec2 q=v-.5;sky=mix(sky,vec3(1.,.87,.114),smoothstep(.41,.58,length(q))*step(.81,seed(vec2(floor(atan(q.y,q.x)*27.),0.))));}
  }else sky+=.287*(vapor-.49);
  vec2 sun=vec2(skyOffset(axis,.448),h-.086);float sunR=length(sun);
  if(dusk||id==17.||id==15.)sky+=vec3(1.,.65,.25)*(.53*exp(-sunR*7.)+.81*(1.-smoothstep(.022,.024,sunR)));
  if(id==19.){
   float altitude=smoothstep(.012,.28,h);
   sky=mix(mist,top,altitude)+vec3(.087,.081,.116)*(vapor-.53);
   vec2 grid=vec2(atan(axis.x,axis.y),h)*87.;
   sky+=vec3(.89,.94,1.)*altitude*step(.962,seed(floor(grid)))*(1.-smoothstep(.02,.145,length(fract(grid)-.5)));
   vec2 m=vec2(skyOffset(axis,.385),h-.116)/.027;
   float d=length(m);
   sky+=vec3(.2,.136,.105)*exp(-.85*d);
   if(d<1.04){
    vec3 lunar=vec3(m,sqrt(max(.0,1.-dot(m,m))));
    float sunlit=smoothstep(-.06,.13,dot(lunar,normalize(vec3(-.57,.51,-.79))));
    float mineral=.71*grain77(m*3.6)+.29*noise(m*14.);
    vec3 shaded=mix(sky,vec3(.375,.367,.56),.13);
    vec3 crust=mix(shaded,vec3(1.,.977,.857),sunlit)+(.033+.112*sunlit)*(mineral-.5);
    sky=mix(sky,crust,.91*(1.-smoothstep(.962,1.035,d)));
   }
  }
  if(ghost){
   float crescent=(1.-smoothstep(.027,.03,sunR))*smoothstep(.023,.026,length(sun-vec2(.009,.011)));
   sky+=vec3(.77,.95,1.)*(crescent+.18*exp(-sunR*14.));
   vec2 tile=vec2(atan(axis.x,axis.y),h)*31.;float star=seed(floor(tile));
   sky+=mix(vec3(.46,.93,1.),vec3(1.,.52,.77),step(.91,star))*step(.82,star)*exp(-length(fract(tile)-.5)*14.);
  }
  for(int i=0;i<3;i++){
   float k=float(i);vec2 w=axis*(6.7+1.71*k)+id*.71+k*25.;
   float height=.006+.061*grain77(w)-.019*k+.009*noise(w*5.);
   float delta=height-h;
   float fog=clamp(.28+delta*4.+vapor*.31-.11*k,.12,1.);
   vec3 ridge=mix(mount,mist,fog);
   if(id==14.||id==15.)ridge=mix(ridge,mist,smoothstep(.68,.83,grain77(w*2.+h*9.))*.73);
   sky=mix(sky,ridge,.73*smoothstep(-.005,.006,delta)*smoothstep(-.045,.031,h));
  }
  c=sky;
  if(wet){
   vec2 q=p.xz;float streak=grain77(q*vec2(.48,3.9)+vec2(.28,.12)*seconds);
   float f=.62*lum+.41*streak+.146*noise(q*.48);
   if(toon||field)f=floor(f*5.)/5.;
   c=water*(.431+f*.74)+base*(night?.077:.119);
   c=mix(c,night?mist:vec3(.98,.95,.847),.68*smoothstep(.69,.936,lum));
   if(id==19.){
    float refl=clamp((texture2D(image,v).a-.502)/.218,0.,1.);
    c=mix(vec3(.085,.131,.236),vec3(.325,.566,.66),.08+.34*streak+.45*lum);
    c=mix(c,vec3(.524,.469,.589),.58*smoothstep(9.,38.,r));
    c+=vec3(.513,.545,.643)*smoothstep(.705,.952,lum)*.42;
    float nearReef=length((q-vec2(0.,1.36))*vec2(1.,.885));
    c=mix(c,vec3(.09,.103,.197),max(refl*.71,.52*(1.-smoothstep(5.,8.6,nearReef))));
    float path=abs(skyOffset(axis,.385));
    c+=vec3(.97,.728,.555)*smoothstep(.57,.85,streak)*exp(-path*16.)*.56;
   }
   if(dusk||id==17.)c+=vec3(1.,.614,.245)*smoothstep(.48,.78,streak)*exp(-abs(sun.x)*12.)*.88;
   if(night)c+=mix(vec3(.074,.7,.95),vec3(1.,.163,.482),step(0.,sin(q.x*2.81)))*smoothstep(.5,.85,lum)*.75*(1.-smoothstep(8.,21.,r));
   if(id==26.){
    float axisX=dot(q,vec2(-axis.y,axis.x))+.61*(streak-.5);
    float glowPath=exp(-abs(axisX+1.6)*2.4)+.64*exp(-abs(axisX-2.)*3.);
    c=c*vec3(.8,.93,.87)+vec3(.94,.52,.16)*glowPath*(.086+.85*smoothstep(.48,.86,streak))*(1.-smoothstep(9.,23.,r));
   }
   c=mix(c,sky,smoothstep(23.,73.,r));
  }
 }else{
  vec4 sample77=texture2D(image,v);vec3 pigment=pow(max(vec3(.0001),sample77.rgb),vec3(.4545));
  float tone=dot(pigment,vec3(.27,.61,.12));float lamp=lantern(sample77);
  vec3 shadow=mix(vec3(.14,.15,.23),mount,.28);
  c=mix(pigment,base,.297);
  if(id==14.){
   c=mix(vec3(tone),pigment,.44)*vec3(.72,.786,.85)+.018;
   c+=vec3(.47,.182,.022)*smoothstep(.21,.53,pigment.r-pigment.b);
   c*=.86+.23*noise(vec2(p.x+p.z,p.y*.126)*15.);
  }else if(id==15.||id==23.){
   c=mix(shadow,pigment,smoothstep(.01,.389,tone))*vec3(1.06,.919,.771);
   float mark=sample77.a*255.;
   if(id==23.&&abs(mark-207.)<.6){
    float high=smoothstep(.87,1.94,p.y);
    float sheen=.51+.49*sin(p.x*.87+p.z*1.83-seconds*2.54+.44*sin(p.x*1.6));
    c=mix(vec3(.302,.199,.084),vec3(.965,.663,.184),.15+.49*tone+.35*high);
    c=mix(c,vec3(1.,.914,.594),high*(.21+.58*sheen));
   }else if(abs(mark-202.)<1.4){
    float leaves=clamp(tone*.94+grain77(p.xz*2.1+p.y)*.26,0.,1.);
    c=id==23.?mix(vec3(.28,.041,.026),vec3(1.,.288,.017),leaves):mix(vec3(.058,.105,.094),vec3(.625,.593,.259),leaves);
   }else if(abs(mark-196.)<1.4){
    c=mix(mount,mist,.59+.25*grain77(p.xz*.37));
   }else{
    if(id==23.)c=mix(c*vec3(1.1,.78,.72),vec3(.235,.125,.172),.19)+.073*lamp;
    c+=vec3(.23,.108,.028)*smoothstep(.311,.76,tone);
   }
  }else if(id==16.||id==20.){
   c=mix(c,vec3(tone),.129)*vec3(1.07,.954,.826);c*=1.+.139*grit;
   if(id==20.){
    c=c*vec3(.968,.824,.696)+vec3(.085,.025,.04)+lamp*vec3(.53,.45,.081);
    c+=vec3(.43,.19,.033)*exp(-.55*length(p-vec3(-.93,2.,.85)));
   }else{
    float felt=noise((p.xz+p.y*.46)*38.)-.5;
    c+=.114*felt;
    c*=.91+.09*smoothstep(.04,.4,tone);
   }
  }else if(id==21.){
   // Keep warm continuous shading. An inward silhouette stroke lets the
   // existing wooden window frames and clock trim carry the interior lines.
   vec3 inked=pow(max(sample77.rgb,vec3(.0001)),vec3(.43));
   vec3 fill=mix(vec3(.105,.049,.032),vec3(.035,.036,.049),smoothstep(.13,.57,tone));
   c=inked*vec3(.936,.911,.882)+fill*(1.-tone);
   c=mix(c,base,.115);
   c+=vec3(.021,.013,.006)*smoothstep(.29,.66,tone);
   ${
     globalThis.location?.search.includes('outline=0')
       ? ''
       : `
   vec2 pen=px*clamp(.00185/px.y,1.08,1.8);
   float farSide=max(max(depth(v+vec2(pen.x,0.)),depth(v-vec2(pen.x,0.))),max(depth(v+vec2(0.,pen.y)),depth(v-vec2(0.,pen.y))));
   float contour=smoothstep(.019,.076,(farSide-z)/max(4.,z));
   float strength=mix(.24,.82,smoothstep(.65,2.8,farSide-z));
   c=mix(c,vec3(.175,.085,.081)+.085*c,contour*strength*(1.-smoothstep(13.,28.,r)));
   `
   }
  }else if(toon||field){
   float band=floor((tone+brush.x*.12)*4.+.48)/4.;
   vec3 bandColor=clamp(pigment*(.073+band)/max(.105,tone),0.,1.);
   c=mix(pigment,bandColor,field?.52:.861);c=mix(vec3(dot(c,vec3(.27,.64,.09))),c,toon?1.41:1.17);
   if(toon){float dotGrid=length(fract(mat2(.86,-.5,.5,.86)*(worldMark*1.7))- .5);
    c*=1.-.47*(1.-smoothstep(.17,.235,dotGrid))*(1.-smoothstep(.24,.6,tone));}
   c=mix(c,field?vec3(.13,.248,.31):vec3(.061,.04,.128),line*(field?.224:toon?.94:.609));
  }else if(id==19.){
   c=pigment*vec3(.99,1.,1.02)+vec3(.026,.014,.059)*(1.-tone);
   float glowPod=exp(-1.16*length(p-vec3(-1.04,5.24,-2.12)));
   c+=vec3(1.,.29,.12)*glowPod*(1.-c)*1.36;
   if(abs(p.y-.791)<.015&&abs(p.x)<5.38&&p.z<7.45){
    vec2 ground=p.xz,delta=ground-vec2(0.,4.54);float len=length(delta);
    float warp=noise(ground*.85)+.26*noise(ground*2.6);
    float thread=sin(19.*len+warp*4.7+sin(3.*ground.x));
    float edge=smoothstep(1.,4.1,abs(p.x));
    vec3 pavement=mix(vec3(.717,.507,.42),vec3(.267,.147,.242),clamp(.63*edge+.62*warp-.21,0.,1.));
    pavement+=.022*thread+.036*(noise(ground*21.)-.5);
    float shade=max(1.-smoothstep(.63,1.54,len),1.-smoothstep(1.55,3.74,length(ground-vec2(-.36,-1.64))));
    shade=max(shade,1.-smoothstep(.44,1.96,length(ground-vec2(2.48,-1.72))));
    shade=max(shade,1.-smoothstep(.38,1.78,length(ground-vec2(-3.42,.72))));
    shade=max(shade,.84*(1.-smoothstep(.08,1.36,length(ground-vec2(3.44,2.38)))));
    shade=max(shade,.84*(1.-smoothstep(.08,1.18,length(ground-vec2(-3.65,3.54)))));
    c=pavement*(1.-shade*.65)+vec3(.31,.137,.036)*exp(-abs(len-1.26)*3.2);
   }
   vec3 halo77=vec3(0.);
   for(int i=0;i<10;i++){
    vec4 hit=texture2D(image,v+px*vec2(cos(float(i)*2.4),sin(float(i)*2.4))*(1.6+float(i)));
    halo77+=hit.rgb*lantern(hit);
   }
   c+=halo77*vec3(.065,.084,.062)+lamp*vec3(.23,.134,.064);
  }else if(id==22.){
   c=mix(pigment,base,.53)*vec3(1.046,1.013,.969)+vec3(.062,.092,.16)*(1.-smoothstep(.1,.57,tone));
  }else if(night){
   vec3 pale=vec3(tone)*vec3(.829,.808,.937);
   c=ghost?pale*.756:mix(pale,pigment,.394)*vec3(.553,.629,.801);
   if(id==26.){
    c=mix(pale,pigment,.49)*vec3(.496,.594,.573);
    c+=vec3(1.,.55,.15)*lamp*.68;
   }
   c+=vec3(.021,.021,.045);
   float color=max(pigment.r,max(pigment.g,pigment.b))-min(pigment.r,min(pigment.g,pigment.b));
   float vivid=max(lamp,smoothstep(.298,.641,color)*smoothstep(.362,.849,max(pigment.r,max(pigment.b,pigment.g))));
   if(id==26.&&pigment.g>pigment.r&&pigment.g>pigment.b&&pigment.r>.36)vivid*=.14;
   c=mix(c,pigment*1.237,vivid);
   if(ghost)c=c*(1.+grit*.223)+line*vec3(.183,.189,.211);
   vec3 glow=vec3(0.);
   for(int i=0;i<12;i++){float a=float(i)*2.4;vec4 hit=texture2D(image,v+px*vec2(cos(a),sin(a))*(2.+float(i)*.83));
    float strength=hit.g>hit.r&&hit.g>hit.b&&hit.r>.16?.086:1.;
    glow+=hit.rgb*strength*smoothstep(.43,.96,max(hit.r,max(hit.g,hit.b)));}
   if(id==26.){
    c+=vec3(.384,.226,.051)*exp(-.83*length(p-vec3(1.67,1.29,1.41)));
    c+=vec3(.111,.266,.317)*exp(-.87*length(p-vec3(-2.82,1.45,1.24)));
   }
   c+=.089*glow;
  }
  c=mix(c,mist,(night?.47:.69)*smoothstep(14.,44.,r));
 }
 if(oilPaint){
  vec3 brushColor=knife77(v,1./px,p.xz);
  c=mix(c,brushColor,wet||z>218.?.086:id==25.?.48:.764);
  c+=.158*brush.x+.026*sin(worldMark.x*2.63)*sin(worldMark.y*2.79);
  if(id==17.)c=c*vec3(1.067,.891,.731)+vec3(.046,.013,.031);
  else c=mix(c,vec3(dot(c,vec3(.27,.62,.11))),.134)*vec3(1.08,1.03,1.04)+.035;
 }
 if(field)c+=brush.x*.118+vec3(.023,.043,.067);
 if(id==26.)c=weather83(c,p,z,wet,true);
 if(!toon&&id!=21.)c+=.026*grit;
 return c*(1.-.29*dot(v-.5,v-.5));
}`;
