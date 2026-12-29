// Product photography: record roof vertex spans before Batch reorders its indices.
import * as T from './lib/three.module.js';
const ranges = [];
export function roofSpan(batch, start, side) {
  ranges.push([start / 3, batch.p.length / 3, side]);
}
export function productMaterials(solid, foliage) {
  const original = [solid.material, foliage.material];
  let neutral,
    dyed,
    active = false;
  function make(colored = false) {
    const tags = new Uint8Array(solid.geometry.attributes.position.count);
    for (const [a, b, side] of ranges) tags.fill(side, a, b);
    solid.geometry.setAttribute('roofSide', new T.BufferAttribute(tags, 1));
    const white = new T.MeshLambertMaterial({ color: 0xfafafa, side: T.DoubleSide });
    const architecture = white.clone();
    // Preserve the original value changes at mullions, doors and recessed bays.
    architecture.vertexColors = colored;
    architecture.onBeforeCompile = (s) => {
      s.vertexShader =
        'attribute float roofSide; varying float roofID;\n' +
        s.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n roofID=roofSide;',
        );
      s.fragmentShader =
        'varying float roofID;\n' +
        s.fragmentShader.replace(
          '#include <opaque_fragment>',
          '#include <opaque_fragment>\n gl_FragColor.a=1.-roofID*.047;',
        );
    };
    architecture.customProgramCacheKey = () =>
      colored ? 'dyed-architecture' : 'product-architecture';
    white.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace(
        '#include <opaque_fragment>',
        '#include <opaque_fragment>\n gl_FragColor.a=222./255.;',
      );
    };
    white.customProgramCacheKey = () => 'product-canopy';
    return [architecture, white];
  }
  return (on, blocks, tiles) => {
    if (active === on) return false;
    active = on;
    const pair = on === 'dyed' ? (dyed ??= make(true)) : on ? (neutral ??= make()) : original;
    solid.material = pair[0];
    foliage.material = pair[1];
    blocks?.children.forEach((m) => (m.material = pair[0]));
    tiles?.children.forEach((m) => (m.material = pair[1]));
    return true;
  };
}
// White cyclorama, contact shadows under the quay and a moving elliptical cradle under the boat.
export const product98 = `
uniform sampler2D shore95;
uniform vec4 ship98;
vec3 productShot(vec3 p,float z,float line,bool water){
 vec3 back=vec3(.964,.964,.957)-.038*dot(v-.5,v-.5);
 if(z>218.)return back;
 if(water){
  vec2 uv=(p.xz-vec2(0.,2.))/24.+.5;
  float gap=texture2D(shore95,uv).r*5.;
  float shade=(.13*exp(-gap*3.3)+.075*exp(-gap*.85))*(1.-smoothstep(.43,.49,max(abs(uv.x-.5),abs(uv.y-.5))));
  vec2 offset=p.xz-ship98.xy;
  vec2 d=vec2(dot(offset,ship98.zw),dot(offset,vec2(-ship98.w,ship98.z)))*vec2(.63,1.36);
  shade+=.22*exp(-dot(d,d));
  return back-shade*vec3(1.,.95,.84);
 }
 vec4 raw=texture2D(image,v);
 float light=clamp(dot(raw.rgb,vec3(.25,.63,.12)),0.,1.);
 float tag=round(raw.a*255.);
 float nearFade=1.-smoothstep(14.,18.,length(p.xz));
 float lum=sqrt(light);
 vec3 color=mix(vec3(.46,.49,.56),vec3(.994,.992,.98),smoothstep(.09,1.075,lum));
 // Small contact penumbra along recesses, rafters and the clock mouldings.
 float occ=0.;vec2 axis=vec2(.819,.574);
 for(int i=0;i<8;i++){
  float dz=z-depth(v+axis*px*(1.5+.63*float(i))*clamp(32./z,.8,2.));
  occ+=smoothstep(.014,.09,dz)*(1.-smoothstep(.24,.84,dz));
  axis=mat2(-.7374,.6755,-.6755,-.7374)*axis;
 }
 if(tag==243.||tag==231.){
  vec3 accent=tag==243.?vec3(.0,.67,.925):vec3(1.,.241,.154);
  color=accent*(.58+.52*lum)+.036*light;
 }else if(tag==214.)color=mix(vec3(.084,.10,.14),vec3(.26,.30,.36),lum);
 color*=1.-.14*line-.029*occ;
 return mix(back,color,nearFade);
}
`;
