// One weather pass for both rainy editions. Coordinates in 720p reference
// pixels; lattice is sheared into the wind, with independent phases per lane.
export const rainGLSL = `
float dropHash(vec2 p){
 vec3 h=fract(p.xyx*vec3(.1031,.1030,.0973));h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
}
float shower83(vec2 uv,float t,float layer,float z,float breeze){
 float width=13.+layer*11.,height=47.+layer*31.;
 float lean=breeze+.022*layer;
 float x=(uv.x-uv.y*lean)/width+layer*87.;
 float lane=dropHash(vec2(floor(x),81.));
 float speed=(184.+layer*149.)*(.78+.46*lane);
 float y=(uv.y+t*speed)/height+lane*17.;
 vec2 tile=floor(vec2(x,y));
 float k=dropHash(tile+17.3),j=dropHash(tile+31.7),a=dropHash(tile+7.1);
 float dy=(fract(y)-(.28+.44*k))*height;
 float dx=(fract(x)-(.12+.76*j))*width+dy*(a-.5)*.072;
 float r=(.46+.245*layer)*(.81+.38*k),aa=clamp(400.*px.y,.34,1.12);
 float span=(5.1+layer*4.3)*(.48+.89*a);
 float taper=1.-smoothstep(.0,1.,abs(dy)/span);
 float mask=1.-smoothstep(max(0.,r-aa),r+aa,abs(dx));
 float plane=(.96-layer*.435)*min(38.,length(eye))*(.69+.55*j);
 float fade=smoothstep(.46,1.,z/max(.4,plane));
 return fade*mask*taper*smoothstep(.25+.10*layer,1.,dropHash(tile+96.1))*(.082+.059*layer);
}
// Surface contacts stay anchored to the sea when the camera moves.
float rainRing83(vec2 p,float t,float z){
 vec2 grid=p*.72,cell=floor(grid);
 float rate=dropHash(cell+71.);
 float life=t*(.74+rate*.39)+dropHash(cell+39.);
 vec2 id=cell+floor(life)*11.7;
 vec2 center=.29+.42*vec2(dropHash(id),dropHash(id+17.));
 float age=fract(life),d=length(fract(grid)-center);
 float w=clamp(.009+z*px.y*.48,.012,.052);
 float ring=1.-smoothstep(0.,w,abs(d-.018-age*.224));
 return ring*(1.-age)*smoothstep(0.,.09,age)*smoothstep(.38,.93,rate)*(1.-smoothstep(27.,53.,z));
}
vec3 weather83(vec3 c,vec3 p,float z,bool wet,bool neon){
 vec2 q=(v-.5)*vec2(px.y/px.x,1.)*720.;
 float t=seconds;float breeze=neon?-.089:.128;
 q.x+=3.*sin(t*.84)+1.7*sin(t*1.59);
 float nearRain=shower83(q,t,2.,z,breeze);
 float drops=shower83(q,t,0.,z,breeze)+shower83(q,t,1.,z,breeze)+nearRain;
 if(!neon)drops=1.83*drops+1.22*shower83(q*1.37+18.4,t*1.42,1.,z,breeze+.015);
 vec3 tint=neon?vec3(.46,.63,1.):vec3(.65,.79,.93);
 float light=smoothstep(.15,.65,max(c.r,c.b));
 tint=mix(tint,neon?vec3(.99,.57,.96):vec3(1.,.8,.53),light);
 float ripples=wet?rainRing83(p.xz,t,z):0.;
 return c+tint*(neon?.73:1.)*(drops*(.86+.65*light)+(neon?.096:.19)*ripples);
}`;
