// Timed local failures, not global exposure flicker. Use one uniform for
// both the panes and their spill so buildings can remain in the static cache.
const ease = (x) => {
  x = Math.min(1, Math.max(0, x));
  return x * x * (3 - 2 * x);
};
const dip = (t, a, b, fall, rise) => ease((t - a) / fall) * (1 - ease((t - b) / rise));
export function nightCues(out, t, quiet) {
  if (quiet) return out.set(0.85, 0.55, 0.82, 0);
  const left = t % 10.7,
    right = t % 13.9,
    tower = t % 17.3;
  const a =
    0.96 - 0.68 * dip(left, 1.4, 1.76, 0.19, 0.19) - 0.92 * dip(left, 2.16, 3.68, 0.29, 0.66);
  const b =
    0.78 - 0.64 * dip(right, 5.13, 6.75, 0.43, 0.74) + 0.21 * dip(right, 8.7, 10.6, 0.56, 1.21);
  const c =
    0.93 - 0.86 * dip(tower, 3.23, 4.96, 0.52, 1.12) - 0.58 * dip(tower, 11.7, 12.1, 0.24, 0.44);
  // A diffuse glow behind the treeline, no white frames or rapid double flash.
  const cloud = dip(t % 15.7, 7.14, 7.63, 0.46, 1.45);
  return out.set(a, b, c, cloud);
}
export const nightGLSL = `
uniform vec4 nightCue;
float panePower(vec3 p){
 if(abs(p.x+.94)<1.28&&abs(p.z+1.53)<1.38)return p.y>4.5?nightCue.z:.84;
 if(p.x< -1.4)return p.z>1.4?.61:nightCue.x;
 if(p.x>.36)return p.y>2.52?nightCue.y:.76;
 return .64;
}
vec3 lampPools(vec3 c,vec3 p,float z,float pane){
 vec3 fire=vec3(1.,.61,.226);
 float power=panePower(p);
 c=mix(c,vec3(.017,.026,.031)+fire*power+vec3(.075,.15,.21)*power*power,pane);
 // Small warm circles pool on the damp stone beneath each bank of windows.
 vec3 delta=p-vec3(-2.45,1.72,1.27);
 float pool=nightCue.x*exp(-dot(delta,delta)*.69);
 delta=p-vec3(1.86,1.78,1.45);
 pool+=.66*exp(-dot(delta,delta)*.58);
 delta=p-vec3(1.88,3.27,-.33);
 pool+=nightCue.y*exp(-dot(delta,delta)*.82);
 delta=p-vec3(-.94,8.64,-1.53);
 pool+=nightCue.z*exp(-dot(delta,delta)*.61);
 c+=fire*pool*.21;
 if(z<60.){
  float halo=0.;vec2 step88=px*clamp(.012/px.y,4.,14.);
  for(int i=0;i<6;i++){
   float k=float(i),a=k*2.4;
   vec2 uv=v+step88*(.24+.15*k)*vec2(cos(a),sin(a));
   halo+=lantern(texture2D(image,uv))*(1.-smoothstep(1.,3.,abs(depth(uv)-z)));
  }
  c+=fire*.077*halo*power;
 }
 return c;
}`;
