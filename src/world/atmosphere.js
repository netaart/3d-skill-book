import { folio } from './folio.js';
export const atmosphere = `
${folio}
// Ray/ring intersection gives the painted ranges parallax even in walking mode.
float rangeAt(vec2 d,float r){float b=dot(eye.xz,d);return sqrt(max(0.,b*b+r*r-dot(eye.xz,eye.xz)))-b;}
vec3 ranges(float id,vec3 ray,vec3 waterColor,float distanceToPoint){
 bool ink=id==9.,gold=id==10.,drama=id==8.,cel=id==3.;
 vec2 axis=normalize(ray.xz+.000001);
 float light=dot(axis,vec2(.271,-.9626));
 float sun=pow(max(light,0.),7.);
 vec3 mist=gold?vec3(1.,.744,.561):drama?vec3(.68,.63,.533):vec3(.845,.899,.919);
 vec3 sky=mix(mist,gold?vec3(.743,.444,.59):drama?vec3(.292,.316,.33):vec3(.347,.644,.856),smoothstep(.0,.49,ray.y));
 float slope=ray.y/max(.01,length(ray.xz));
 if(slope>.07){
   vec2 q=axis*6.2+vec2(11.,21.);float billow=gFbm(q+ray.y*3.)+.19*noise(q*3.4+ray.y*10.)-.85*abs(ray.y-.31);
   sky=mix(sky,mix(vec3(.72,.759,.821),vec3(1.,.954,.844),smoothstep(.5,.73,billow+.34*ray.y)),smoothstep(.51,.6,billow)*(drama?.22:.91)*smoothstep(.07,.155,slope));
 }
 sky+=sun*vec3(1.,.64,.255)*(gold?.42:drama?.21:.038);
 if(ink){
   sky=mix(vec3(.018,.102,.15),vec3(.009,.007,.059),smoothstep(.0,.47,ray.y));
   vec2 stars=vec2(atan(ray.z,ray.x),asin(ray.y))*109.;
   sky+=vec3(.52,1.,.848)*step(.974,seed(floor(stars)))*(1.-smoothstep(.04,.163,length(fract(stars)-.5)))*smoothstep(.01,.14,ray.y);
 }
 {
   // A shared veil in angular space: the water, sky and hills meet in the same mist.
   float reach=rangeAt(axis,86.);
   float h=slope+eye.y/reach;
   vec2 q=(eye.xz+axis*reach)*.063;
   vec3 veil=vec3(.554,.54,.493)+sun*vec3(.105,.074,.038);
   vec3 hills=vec3(.265,.32,.341)+.065*sun;
   if(!drama){
     veil=gold?vec3(.826,.65,.589)+sun*vec3(.167,.084,.025):cel?vec3(.65,.795,.85):vec3(.514,.683,.795);
     hills=gold?vec3(.376,.338,.465):cel?vec3(.39,.568,.686):vec3(.176,.365,.472);
     if(ink){veil=vec3(.026,.112,.166);hills=vec3(.025,.205,.237);}
   }
   vec3 air=mix(veil,sky,smoothstep(-.018,.178,h));
   for(int j=0;j<2;j++){
     float i=float(j);
     vec2 a=q*(1.+.35*i)+i*15.1;
     float ridge=(.014+.069*noise(a)+.019*noise(a*2.18)+.006*noise(a*5.3))*(1.-.43*i);
     ridge*=drama?1.:cel?.93:ink?1.08:gold?1.19:1.36;
     float edge=1.-smoothstep(ridge-.006,ridge+.006,h);
     float fog=smoothstep(-.018,.062,h+.02*(noise(a*2.4)-.5));
     air=mix(air,hills,edge*fog*(.26+i*.19)*(id==7.?1.24:1.));
     if(ink)air+=vec3(.003,.084,.066)*exp(-abs(h-ridge)*340.)*fog;
   }
   float d=distanceToPoint*length(ray.xz);
   float blend=smoothstep(rangeAt(axis,33.),reach,d);
   return distanceToPoint>215.?air:mix(waterColor,air,blend);
 }

}
vec3 applyLight(float id,vec3 c,vec3 p,float z,float line,bool wet,float y){
 vec3 ray=normalize(p-eye);
 float dist=length(p-eye),footprint=z*px.y*.61;
 float radial=length(p.xz);
 float luminous=lantern(texture2D(image,v));
 vec3 col=vec3(0.);
 if(z>218.)return ranges(id,ray,col,999.);
 if(id==9.){
   vec3 normal=cross(dFdx(p),dFdy(p));
   vec3 w=pow(abs(normalize(normal+vec3(1.e-10))),vec3(6.));w/=max(.00001,w.x+w.y+w.z);
   vec3 flecks=layer(p,w,5.4,footprint)+.22*layer(p+17.,w,13.,footprint);
   float crest=pow(.5+.5*sin(p.y*1.38-seconds*1.16+p.x*.48+p.z*.28),8.);
   float contour=line;
   for(int i=0;i<4;i++){
     vec2 off=vec2(i<2?1.:-1.,i%2==0?1.:-1.)*px*1.13;
     contour=max(contour,smoothstep(.016,.085,abs(depth(v+off)-z)/max(z,1.)));
   }
   float intensity=(.21+.85*y*y+.52*crest)*(.76+.24*sin(p.x*2.1+p.z*1.13))+contour*.91;
   float rim=0.;
   for(int i=0;i<10;i++){
    float a=float(i)*2.4;
    vec2 uv=v+px*vec2(cos(a),sin(a))*(2.+1.13*float(i));
    rim+=smoothstep(.02,.22,abs(depth(uv)-z)/max(z,1.));
   }
   vec3 cyan=vec3(.077,.876,.804),amber=vec3(1.,.589,.186);
   vec3 blue=vec3(.026,.101,.248);
   float roof=smoothstep(.01,.112,c.b-c.r);
   float foliage=smoothstep(.02,.121,min(c.g-c.r,c.g-c.b));
   vec3 tint=mix(mix(cyan,vec3(.394,.374,1.),roof),vec3(.123,1.,.529),foliage);
   if(wet){
    col=vec3(.009,.022,.075)+blue*.49*y+cyan*(.046*y+smoothstep(.54,.89,y)*.58);
    col+=flecks*(.025+.32*y*y+.054*crest)+cyan*rim*.003;
    col=mix(col,vec3(.016,.066,.115),smoothstep(14.,38.,radial));
   }else{
    col=vec3(.006,.021,.062)+blue*(.34+.85*y)+tint*(.35*y*y+.42*contour+.017*rim);
    col+=flecks*intensity*1.69*mix(vec3(1.),vec3(1.46,.69,1.35),roof);
    col=mix(col,vec3(1.,.878,.514),luminous);
   }
 }else if(id>=8.){
   bool gold=id==10.;
   float facing=dot(normalize(ray.xz+.00001),vec2(.271,-.9626));
   float beam=pow(max(0.,facing),9.);
   float haze=smoothstep(8.,38.,radial);
   float shafts=gFbm(p.xz*.125+p.y*vec2(.13,-.21));
   float lit=smoothstep(.24,.73,shafts+.16*y);
   vec3 warm=gold?vec3(1.,.67,.303):vec3(.92,.709,.43);
   if(gold){
     col=mix(vec3(.103,.089,.217),c*vec3(1.089,.957,.921),smoothstep(.021,.77,y)*.684+.213);
     col+=warm*(.073*beam+.115*lit*y+.18*luminous);
     col+=vec3(.96,.56,.19)*smoothstep(.28,.61,c.g)*smoothstep(.0,.095,c.g-c.b)*lit*.28;
     col=mix(col,vec3(.336,.285,.39)+vec3(.248,.165,.11)*y,.81*smoothstep(14.,25.,radial));
     col=mix(col,vec3(1.,.87,.56),luminous*(1.-haze));
   }else{
     col=mix(vec3(.063,.093,.108),vec3(.488,.477,.425),pow(y,1.38))+(c-y)*.254;
     col*=.64+.46*lit;
     col+=warm*(.54*luminous+.35*lit*y*y+.092*beam);
   }
   if(wet){
     vec4 water=texture2D(image,v);
     float glint=clamp((.5-water.a)/.46,0.,1.);
     vec3 sea=gold?vec3(.104,.121,.234):vec3(.092,.127,.143);
     float value=dot(water.rgb,vec3(.27,.64,.09));
     float grazing=pow(1.-clamp(-ray.y,0.,1.),3.);
     vec3 tint=gold?vec3(.727,.498,.372):vec3(.398,.402,.392);
     col=mix(sea,tint,.23*grazing)+vec3(.473,.489,.508)*value;
     col+=max(vec3(0.),water.rgb-vec3(value))*(gold?.39:.25);
     col+=warm*glint*(gold?1.53:.81);
   }
   col=mix(col,gold?vec3(.944,.707,.569):vec3(.577,.565,.511),haze*(.54+.29*shafts));
   if(!wet)col+=warm*(gold?.066:.084)*pow(1.-smoothstep(0.,2.3,abs(p.y-.5)),2.)*shafts;
 }else{
   // Animation backgrounds: broad pigment masses, dark blue roofs, sunlit plaster.
   vec2 q=wet?p.xz:p.xy+p.z*vec2(.56,-.62);
   float dap=screenDabs(q,footprint,wet?11.:6.,wet?vec2(.27,1.):vec2(.81,1.),.8)-.5;
   if(wet){
     float t=clamp((c.g-.23)*1.45+.88*(c.g-c.b)+.15*dap,0.,1.);
     col=mix(vec3(.105,.344,.594),vec3(.19,.767,.758),t)+dap*.117;
     col=mix(col,c,.25);
     col=mix(col,vec3(.986,.961,.803),smoothstep(.637,.926,y));
     col=mix(col,vec3(.309,.566,.756),smoothstep(13.,39.,radial)*.84);
   }else{
     vec3 a=vec3(0.);float total=0.;
     for(int i=0;i<8;i++){
       float ang=2.4*float(i);vec2 uv=v+px*vec2(cos(ang),sin(ang))*(1.36+.32*float(i));
       vec3 s=sqrt(max(texture2D(image,uv).rgb,vec3(0.)));
       float w=1.-smoothstep(.12,.46,length(s-c));a+=s*w;total+=w;
     }
     vec3 body=(a+c*2.)/(total+2.);
     float t=dot(body,vec3(.29,.61,.1))+.12*dap;
     float leaf=smoothstep(.01,.083,min(body.g-body.r,body.g-body.b));
     float slate=smoothstep(.018,.093,body.b-body.r);
     col=mix(body,gRamp(vec3(.086,.117,.19),vec3(.308,.32,.412),vec3(.786,.649,.492),vec3(1.,.945,.753),t,.12),.37);
     col+=.275*(body-t)+.053*dap;
     col=mix(col,gRamp(vec3(.028,.132,.151),vec3(.086,.279,.204),vec3(.41,.641,.219),vec3(.813,.856,.372),t+.049,.088),leaf);
     col=mix(col,gRamp(vec3(.045,.114,.196),vec3(.083,.216,.322),vec3(.196,.391,.561),vec3(.51,.681,.773),t,.16),slate*.84);
     col=mix(col,vec3(.052,.094,.161),line*.448);
     col=mix(col,vec3(.49,.669,.795),.53*smoothstep(14.,42.,radial));
   }
 }
 if(radial>30.)return ranges(id,ray,col,dist);
 return col;
}
`;
