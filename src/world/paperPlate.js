export const paperPlate = `
vec3 paperFinish(vec3 p,float z,float line,bool wet){
 vec3 cotton=vec3(.997,.941,.805);
 float grain=(seed(floor(p.xz*74.+p.y*vec2(31.,-23.)))-.5)*.035;
 vec3 ray=normalize(p-eye);
 bool sky=z>219.;
 vec2 uvp=p.xy+p.z*vec2(.47,-.66);
 if(wet){
   vec4 h=invProj*vec4(v*2.-1.,1.,1.);
   vec3 dir=rotationWorld*h.xyz;
   p=eye+dir*(eye.y/max(.0001,-dir.y));uvp=p.xz;
 }
 float fiber=(noise(uvp*58.)-.5)*.059+grain+.044*(noise(uvp*3.51)-.5);
 vec4 raw=texture2D(image,v);
 if(wet||sky){
  float range=sky?100.:length(p.xz),presence=1.-smoothstep(14.,37.,range);
  float band=p.z*.713+sin(p.x*1.29)*.173+sin(p.x*.69+p.z*.39)*.28;
  float k=fract(band),aa=clamp(fwidth(band),.009,.17);
  vec3 sea=mix(vec3(.144,.604,.576),vec3(.397,.788,.701),.22+.49*noise(vec2(floor(band),1.))+.18*k);
  sea*=1.-.144*(1.-smoothstep(.0,.17,k));
  sea+=vec3(.49,.44,.34)*(1.-smoothstep(.0,.025+aa,1.-k))*.46;
  float arc=abs(k-.5-.099*cos(6.28318*fract(p.x*1.39)));
  sea+=.177*(1.-smoothstep(.0,.019+aa,arc))*smoothstep(.58,.78,noise(floor(p.xz*1.67)));
  sea=mix(vec3(.287,.681,.644),sea,presence);
  sea=mix(sea,sea*.72,smoothstep(.505,.67,raw.a)*presence);
  sea=mix(sea,cotton,smoothstep(.03,.22,.5-raw.a));
  // Distant die-cut sheets at different depths, with a common mist at their feet.
  vec2 dir=normalize(ray.xz+.00001);
  float slope=ray.y/max(.01,length(ray.xz));
  float h=eye.y/rangeAt(dir,76.)+slope;
  // Diffuse light on warm paper. No sun disc, cloud stamps or angular peaks.
  vec3 cream=vec3(1.,.919,.768),blue=vec3(.375,.73,.827);
  float glow=exp(-3.4*abs(skyOffset(dir,.415))-6.*abs(h-.095));
  vec3 backdrop=mix(vec3(.801,.891,.839),blue,smoothstep(-.024,.211,h));
  backdrop=mix(backdrop,cream,glow*.81);
  vec2 w=dir*5.7+vec2(1.4,17.)*h;
  float wash=.67*noise(w)+.33*noise(w*2.26+3.);
  float haze=smoothstep(.38,.79,wash)*smoothstep(.038,.117,h)*(1.-smoothstep(.21,.38,h));
  backdrop=mix(backdrop,cream,.31*haze);
  for(int i=1;i>=0;i--){
   float layer=float(i),reach=rangeAt(dir,64.+layer*21.);
   float level=eye.y/reach+slope;
   vec2 a=(eye.xz+dir*reach)/reach;
   float mountain=.012+.052*noise(a*6.8+layer*12.)+.015*noise(a*14.);
   mountain*=.635+layer*.33;
   float edge=mountain-level;
   vec3 sheet=mix(vec3(.368,.672,.632),vec3(.602,.758,.721),layer);
   sheet+=.066*(1.-smoothstep(.0,.0026,edge));
   backdrop=mix(backdrop,sheet,smoothstep(-.002,.001,edge)*smoothstep(-.018,.038,level)*.626);
  }
  return mix(sea,backdrop,smoothstep(23.,65.,range))+mix(fiber*.68,grain,1.-presence);
 }
 vec3 stock=pow(max(raw.rgb,vec3(.0001)),vec3(.48));
 vec3 card=stock*vec3(.985,.934,.85)+vec3(.098,.048,.023);
 card=mix(vec3(dot(card,vec3(.26,.65,.09))),card,1.095);
 float border=0.,shade=0.;
 for(int i=0;i<5;i++){
  float f=float(i)+1.;vec2 q=v+px*vec2(-.86,.77)*f;
  float dz=z-depth(q);
  shade+=smoothstep(.021,.12,dz)*(1.-smoothstep(.25,1.35,dz))*.044;
  if(i==0)border=smoothstep(.012,.063,-dz/z);
 }
 card=mix(card,cotton,border*.34)*(1.-.148*line-shade);
 return mix(card+fiber,cotton,smoothstep(14.,47.,length(p.xz))*.63);
}`;
