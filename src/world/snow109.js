import * as T from './lib/three.module.js';
// A world-anchored volume. Read the island depth after the palette pass so
// flakes disappear behind the tower and sails, without turning into ice facets.
export function snow109(renderer, u) {
  const geom = new T.BufferGeometry(),
    count = 23400,
    xyz = new Float32Array(count * 3);
  let s = 109;
  for (let j = 0; j < xyz.length; j++)
    xyz[j] = (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  geom.setAttribute('position', new T.BufferAttribute(xyz, 3));
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    depthTest: false,
    uniforms: { time: u.seconds, px: u.px, depthMap: u.zbuf },
    vertexShader: `uniform float time;uniform vec2 px;varying float opacity;
   void main(){
    float k=fract(position.y*345.76),t=time*(.55+.65*k);
    vec3 p=position*vec3(96.,36.,96.)-vec3(48.,0.,48.);
    p.x+=t*.31+.55*sin(t*.9+p.z);p.z+=.38*sin(t+p.x);
    p.xz=cameraPosition.xz+mod(p.xz-cameraPosition.xz+48.,96.)-48.;
    p.y=mod(p.y-t,36.);
    vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
    float d=length(mv.xyz);
    opacity=(.5+.45*k)*smoothstep(1.3,4.,d)*(1.-smoothstep(33.,48.,d))*smoothstep(0.,1.,p.y)*(1.-smoothstep(33.,36.,p.y));
    gl_PointSize=clamp((.031+.079*k)*projectionMatrix[1][1]/(2.*px.y*max(1.,-mv.z)),1.45,12.);
   }`,
    fragmentShader: `uniform sampler2D depthMap;uniform vec2 px;varying float opacity;
   void main(){
    if(gl_FragCoord.z>texture2D(depthMap,gl_FragCoord.xy*px).r)discard;
    float r=length(gl_PointCoord-.5);
    gl_FragColor=vec4(.96,.995,1.,opacity*(1.-smoothstep(.115,.5,r)));
   }`,
  });
  const points = new T.Points(geom, mat);
  points.frustumCulled = false;
  return (cam) => {
    const clear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.render(points, cam);
    renderer.autoClear = clear;
  };
}
