// Direct light and scattering use the same sun frustum. Only integrate the
// section of a camera ray inside the harbour, in front of its first surface.
export const sunlight101 = `
uniform highp sampler2DShadow sunDepth101;
uniform mat4 sunMatrix101;
uniform float steps101;
float aperture101(vec2 q){
 // Coordinates on the ground under a cloud gap, invariant under orbit.
 vec2 g=vec2(.896*q.x+.444*q.y,.896*q.y-.444*q.x);
 float u=g.x+.15*sin(.51*g.y+seconds*.069);
 float band=.77*exp(-1.06*(u-2.35)*(u-2.35))+.62*exp(-.95*(u-.22)*(u-.22))+.37*exp(-1.8*(u+2.53)*(u+2.53));
 return band*exp(-.013*(g.y+.54)*(g.y+.54));
}
float visibility101(vec3 uvz){
 if(any(lessThan(uvz,vec3(.001)))||any(greaterThan(uvz,vec3(.999))))return 0.;
 return texture(sunDepth101,vec3(uvz.xy,uvz.z-.001));
}
vec3 sunHarbour(vec3 c,vec3 p,float z,bool wet){
 vec3 dir=normalize(p-eye),key=vec3(-7.,11.,5.)/11.;
 vec3 o=eye-vec3(0.,5.,.5);float b=dot(o,dir);float hit=b*b-dot(o,o)+145.;
 float len=length(p-eye);float fog=smoothstep(14.,56.,length(p.xz));
 vec3 mist=vec3(.64,.744,.784);vec3 honey=vec3(1.,.764,.417);
 vec3 col=mix(vec3(.046,.092,.163),c*vec3(.59,.68,.81),.84);
 if(z>218.)col=mix(mist,vec3(.255,.496,.706),smoothstep(-.03,.36,dir.y));
 else col=mix(col,mist,fog*.92);
 vec3 normal=normalize(cross(dFdx(p),dFdy(p))+vec3(.0000001));
 if(hit<0.)return col;
 float root=sqrt(hit),start=max(0.,-b-root),end=min(len,-b+root);
 float stride=max(0.,end-start)/steps101;
 float dust=0.;
 if(stride>0.){
  vec3 point=eye+dir*(start+stride*(.25+.5*seed(gl_FragCoord.xy)));
  vec3 uvz=(sunMatrix101*vec4(point,1.)).xyz;
  vec3 du=(sunMatrix101*vec4(stride*dir,0.)).xyz;
  for(int i=0;i<24;i++){
   if(float(i)>=steps101)break;
   float h=smoothstep(-.16,1.1,point.y)*(1.-smoothstep(7.8,15.,point.y));
   dust+=aperture101(point.xz-key.xz*point.y)*h*visibility101(uvz);
   point+=stride*dir;uvz+=du;
  }
 }
 float glow=min(.245,dust*stride*.044);
 if(z<218.&&length(p.xz)<16.){
  vec3 uvz=(sunMatrix101*vec4(p+normal*.035,1.)).xyz;
  float sun=visibility101(uvz)*aperture101(p.xz-key.xz*p.y);
  float diffuse=max(.0,dot(normal,normalize(key)));
  float lit=sun*(wet?.09:.32+.68*diffuse);
  col+=lit*(c*vec3(.79,.57,.32)+honey*.33);
  if(!wet)col+=honey*lantern(texture2D(image,v))*.175;
 }
 return col*(1.-glow*.33)+glow*vec3(1.,.851,.572);
}
`;
