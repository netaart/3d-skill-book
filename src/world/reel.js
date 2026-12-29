// Limited-colour cels, warm contour ink and stepped reflections.
export const reel = `
uniform vec2 filmStock; // x = position of the colour wipe; y = held film frame
float emulsion87(vec2 p){
 vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
vec3 rubberReel(vec3 p,float z,bool wet){
 vec3 ray=normalize(p-eye),ink=vec3(.193,.124,.118),paper=vec3(1.,.91,.708);
 float t=floor(seconds*12.)/12.,r=length(p.xz);
 vec3 c;
 if(z>218.||wet){
  vec2 axis=normalize(ray.xz+.0001);
  float u=ray.y/max(.05,length(ray.xz))+eye.y/rangeAt(axis,77.);
  vec3 sky=mix(paper,vec3(.64,.808,.79),smoothstep(.0,.37,u));
  float cloud=.192+.051*sin(axis.x*13.+axis.y*3.)+.034*noise(axis*37.);
  sky=mix(sky,paper,.65*smoothstep(.0,.014,cloud-u)*smoothstep(.06,.145,u));
  for(int i=0;i<2;i++){
   float k=float(i),h=.011+.047*noise(axis*(8.2+5.1*k)+vec2(8.3,21.54)*k)+.018*noise(axis*25.+k*6.6)-.022*k;
   vec3 hill=mix(vec3(.59,.72,.68),vec3(.39,.62,.61),k);
   hill=mix(hill,paper,.56*smoothstep(.001,.09,h-u));
   sky=mix(sky,hill,.54*smoothstep(-.003,.002,h-u));
   sky=mix(sky,ink,.136*(1.-smoothstep(0.,.0025,abs(u-h))));
  }
  c=sky;
  if(wet){
   vec2 q=p.xz;float n=noise(q*vec2(.54,2.07)+vec2(t*.47,.19*sin(t)));
   float a=dot(texture2D(image,v).rgb,vec3(.24,.64,.12));
   float l=.53*a+.276*n+.123*noise(q*.63)+.062;
   vec3 sea=mix(vec3(.128,.321,.332),vec3(.241,.481,.473),smoothstep(.22,.298,l));
   sea=mix(sea,vec3(.409,.637,.565),smoothstep(.421,.504,l));
   sea=mix(sea,paper,smoothstep(.688,.747,l)*.85);
   c=mix(sea,sky,smoothstep(29.,73.,r));
  }
 }else{
  vec3 pigment=texture2D(image,v).rgb;
  c=pow(max(vec3(.001),pigment),vec3(.455));
  c=mix(c,paper,.046);
  float e=0.;
  for(int i=0;i<4;i++){
   vec2 uv=v+px*(i==0?vec2(1.,0.):i==1?vec2(-1.,0.):i==2?vec2(0.,1.):vec2(0.,-1.));
   float d=depth(uv)-z;
   float border=smoothstep(.155,.455,d);
   float tint=length(pigment-texture2D(image,uv).rgb);
   e=max(e,max(border,.51*smoothstep(.29,.79,tint)));
  }
  c=mix(c,ink,e*.91);
  c=mix(c,vec3(.83,.805,.59),.41*smoothstep(15.,34.,r));
 }
 // One exposure, two prints. Keep the ink outlines and red accents legible.
 float y=dot(c,vec3(.305,.589,.106));
 float crimson=smoothstep(.12,.44,c.r-max(c.g,c.b));
 vec3 dye=mix(vec3(y),c,.75+.09*crimson);
 dye=dye*vec3(.948,.918,.876)+vec3(.063,.052,.045);
 float silver=dot(c,vec3(.325,.57,.105))-.045*crimson;
 silver=.055+.91*smoothstep(.041,1.025,silver);
 float wipe=mix(-.085,1.085,filmStock.x)-v.x-.042*(v.y-.5);
 c=mix(dye,vec3(silver),smoothstep(-.049,.049,wipe));
 // Two grain scales; update at film cadence rather than at display refresh.
 vec2 cell87=gl_FragCoord.xy/max(1.,.00098/px.y);
 float frame87=filmStock.y;
 vec2 phase87=vec2(mod(frame87,64.),floor(frame87/64.));
 float grit=emulsion87(floor(cell87)+phase87*17.)-.5;
 float grain=emulsion87(floor(cell87*.56)+phase87*31.)-.5;
 vec2 q=v-.5;
 c*=1.-.34*dot(q,q)-.06*smoothstep(.24,.5,dot(q,q));
 c+=(.078*grit+.036*grain)*(.64+.36*sin(3.14159*y));
 return c;
}`;
