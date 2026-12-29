import { bellPalettes } from './astrolabe82.js';
import { seacolor112 } from './ranges112.js';
import { snow109 } from './snow109.js';
import { plumPrint } from './plum106.js';
import { inkBrushTexture, inkPaperTexture } from './ink-textures.js';
import { mediaGLSL } from './media.js';
import { halation, lampGLSL } from './halation144.js';
import { studies } from './studio95.js';
import { additions } from './collection.js';
import { atlas as pigmentMap } from './palette77/oil.js';
import { makeStrokeTexture } from './palette77/aw-botw/strokes.js';
import { rng } from './palette77/base/field.js';
let knifeMap, watercolorMap;
import { plumPass } from './plumPass.js';
import { dialY } from './profile.js';
import { astrolabe } from './astrolabe82.js';
import { echoGLSL, echoes } from './echo.js';
import { palette, printGLSL } from './print.js';
import * as T from './lib/three.module.js';
// Screen-space lens, contact shade and highlight diffusion in a single resolve.
export function lens(renderer, lamps) {
  let flurries;
  const target = new T.WebGLRenderTarget(1, 1, {
    samples: 0,
    depthTexture: new T.DepthTexture(1, 1),
  });
  // Persist the opaque island and its depth while the camera is still.
  const still = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1),
  });
  const restore = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: {
        rgb: { value: still.texture },
        depth: { value: still.depthTexture },
      },
      depthFunc: T.AlwaysDepth,
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `varying vec2 v;uniform sampler2D rgb,depth;void main(){gl_FragColor=texture2D(rgb,v);gl_FragDepth=texture2D(depth,v).r;}`,
    }),
  );
  restore.frustumCulled = false;
  let valid = false,
    revision,
    inkbound,
    press90;
  const luminous = {};
  // The settled pixel look is constant inside each cell. Shade it once,
  // then expand with exact integer coordinates (including partial edge cells).
  const plate = new T.WebGLRenderTarget(1, 1, {
    depthBuffer: false,
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  });
  const source = new T.WebGLRenderTarget(1, 1, {
    depthBuffer: false,
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  });

  const glints = echoes(renderer, target.depthTexture);
  const u = {
    flash: { value: 0 },
    media: { value: new T.Vector3() },
    spell: { value: 0 },
    duel: { value: new T.Vector4() },
    eye: { value: new T.Vector3() },
    boltTime101: { value: -1 },
    nightCue: { value: new T.Vector4() },
    filmStock: { value: new T.Vector2() },
    waveSource: { value: null },
    waveBack: { value: null },
    wavePass: { value: 0 },
    beforePlum: { value: null },
    plumFrame: { value: new T.Vector4() },
    plumTime: { value: new T.Vector2() },
    marks77: { value: null },
    inkBrush: { value: null },
    inkPaper: { value: null },
    image: { value: target.texture },
    zbuf: { value: target.depthTexture },
    px: { value: new T.Vector2() },
    aperture: { value: 1 },
    focus: { value: 20 },
    sunDepth101: { value: null },
    sunMatrix101: { value: null },
    steps101: { value: 18 },
    boatInverse107: { value: new T.Matrix4() },
    plumPlate106: { value: null },
    shore95: { value: null },
    ship98: { value: null },
    coast112: { value: new T.Vector4() },
    pigments94: { value: null },
    swatches: { value: palette() },
    style: { value: 0 },
    cell: { value: 2 },
    invProj: { value: new T.Matrix4() },
    rotationWorld: { value: new T.Matrix3() },
    seconds: { value: 0 },
  };
  u.waterEye = u.eye;
  const makeResolve = (mini, family = 0) =>
    new T.ShaderMaterial({
      uniforms: u,
      depthTest: false,
      depthWrite: false,
      vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `varying vec2 v;uniform sampler2D image,zbuf;uniform vec2 px;uniform float focus,aperture;
 float depth(vec2 p){return .08/(1.-texture2D(zbuf,p).x*.999666667);}
 uniform vec4 duel;
 uniform sampler2D waveSource;
 uniform float wavePass;uniform vec4 coast112;
 ${mini ? '' : printGLSL + echoGLSL + astrolabe + mediaGLSL(family) + plumPass}
 ${[1, 4, 7].includes(family) ? lampGLSL : ''}
 void main(){
  ${mini ? '' : 'if(style>=1.){gl_FragColor=vec4(printPixel(gl_FragCoord.xy*cell*px),1.);return;}'}
  float z=depth(v),diff=abs(z-focus);float blur=focus>1000.?0.:smoothstep(.17,.52,diff/max(9.,focus));
  // Adapted from the lab mini/optics.js: an inclined object-space plane,
  // not a blur gradient. Use the depth already in the island cache.
  float plane=focus*(1.-.088*(v.y-.5));
  float separation=abs(z-plane)/max(.1,z);
  float coc=aperture*clamp((separation-.083)*1.23,0.,1.);
  float radius=coc*13.*clamp(1./(850.*px.y),.5,2.);
  float lens=blur*mix(.0041,.00125,smoothstep(12.,23.,focus)*smoothstep(9.,18.,z-focus));vec2 stretch=vec2(px.x/px.y,1.);
  vec3 center=texture2D(image,v).rgb;
  float oc=0.;vec3 light=vec3(0.),color=center;float total=1.;
  vec2 dir=vec2(.934,.357);
  for(int i=0;i<5;i++){
   float k=(float(i)+.5)/5.;vec2 t=dir*stretch;
   vec2 q=v+t*(.034*k+.003);vec3 s=texture2D(image,q).rgb;light+=max(vec3(0.),s-.59);
   float dz=z-depth(v+t*(.21*k+.027)/max(z,2.));oc+=smoothstep(.024,.10,dz)*(1.-smoothstep(.18,.53,dz));
   if(aperture==0.&&blur>.01){vec2 w=v+t*lens*sqrt(k);float f=smoothstep(-.9,.0,depth(w)-min(z,focus+2.));color+=texture2D(image,w).rgb*f;total+=f;}
   dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  if(radius>.43){
   int taps=aperture<1.?7:14;
   for(int i=0;i<14;i++){
    if(i>=taps)break;
    float f=float(i)+.5,a=f*2.399963;
    vec2 tap=v+vec2(cos(a),sin(a))*sqrt(f/float(taps))*radius*px;
    float dz=depth(tap);vec3 s=texture2D(image,tap).rgb;
    float k=clamp((abs(dz-plane)/max(.1,dz)-.083)*1.23,0.,1.);
    float weight=smoothstep(.14,.84,k*aperture/max(.01,coc))*(1.+smoothstep(.65,.94,dot(s,vec3(.299,.587,.114)))*.97);
    color+=s*weight;total+=weight;
   }
  }
  vec3 c=color/total;c*=1.-.126*oc*(1.-blur);
  c+=light*.121;
  float value=dot(c,vec3(.26,.63,.11));
  c=mix(vec3(value),c,1.12);c*=vec3(1.06,1.017,.972);c+=vec3(.004,.006,.013);
  c=mix(c,c*(c+vec3(.48))/(c+.34),.64);
  // Miniature resin / glass glaze: keep the island opaque, but give silhouettes
  // a thin transmitted rim and a soft internal scatter.  This reads as clear
  // coated material rather than a washed-out transparency filter.
  ${mini ? '{' : 'if(media.x==0. && wavePass==2.){'}
   float fg=1.-smoothstep(38.,86.,z);
   vec2 ep=vec2(px.x*2.4,px.y*2.4);
   float contour=abs(z-depth(v+ep))+abs(z-depth(v-ep));
   contour+=abs(z-depth(v+vec2(ep.x,-ep.y)))+abs(z-depth(v-vec2(ep.x,-ep.y)));
   float rim=smoothstep(.018,.16,contour/max(1.5,z))*fg;
   vec3 transmission=vec3(.66,.91,1.);
   c=mix(c,c*.88+transmission*.12,rim*.34);
   c+=transmission*rim*.035;
  }
  c*=1.-.53*dot(v-.5,v-.5);
  gl_FragColor=vec4(max(vec3(0.),c),1.);
  #include <colorspace_fragment>
  ${
    mini
      ? `if(wavePass==1.){
   vec3 rgb=clamp(gl_FragColor.rgb,0.,1.);
   gl_FragColor=vec4(mix(rgb*12.92,1.055*pow(rgb,vec3(1./2.4))-.055,step(vec3(.0031308),rgb)),clamp(z/100.,0.,1.));
  }`
      : `
  if(duel.w==0. && (wavePass>0. || abs(spell)>0. || media.x>1.5 || media.y>1.5 || plumTime.y!=0. || (media.x==1.&&media.y==1.))){
    vec4 h=invProj*vec4(v*2.-1.,1.,1.);
    vec3 world=eye+rotationWorld*(h.xyz*(z/-h.z));
    vec3 base=clamp(gl_FragColor.rgb,0.,1.);
    vec2 delta=px*1.13;
    float edge=abs(z-depth(v+delta))+abs(z-depth(v-delta));
    float line=smoothstep(.016,.105,edge/max(2.,z))*(1.-smoothstep(34.,74.,z));
    bool wet=texture2D(image,v).a<.75;
    // The intermediate RGBA8 target uses linear output; match the display pass.
    if(wavePass==1.)base=mix(base*12.92,1.055*pow(base,vec3(1./2.4))-.055,step(vec3(.0031308),base));
    // The four detailed sea materials resolve their own display palette.
    // Keep the normal resolve for spray, sky and the cake's distant hills.
    bool sea157=(media.x==63.||media.x==69.||media.x==80.||media.x==82.)&&wet&&z<218.&&abs(texture2D(image,v).a-.502)<.002&&(media.x!=82.||length(world.xz)<41.);
    vec3 result=sea157?texture2D(image,v).rgb:medium(media.x,base,world,z,line,wet);
    if(coast112.a>.5&&z<218.){
      float range112=length(world.xz);
      vec4 shore112=texture2D(image,v);
      if(range112>16.&&abs(shore112.a-.8)<.0019)result=media.x==55.?mix(shore112.rgb,vec3(.98,.938,.835),.13):shore112.rgb;
      else if(wet&&range112>19.)result=mix(result,coast112.rgb,(media.x==59.?.22:.91)*smoothstep(18.,68.,range112));
      else if(range112>16.)result=mix(result,coast112.rgb,.53*smoothstep(15.,45.,range112));
    }
    ${family === 4 ? 'if(media.x==60.)result=illuminated128(result,world);' : ''}
    ${[1, 4, 7].includes(family) ? 'if(power144>0.)result=scatter144(result,world,z,wet);' : ''}
    ${family === 3 ? 'if(media.x==32.||media.x==39.)result=cloudFlash118(result);' : ''}
    ${bellPalettes(family)}
    if(wavePass==1.){
      gl_FragColor=vec4(clamp(result,0.,1.),clamp(z/100.,0.,1.));return;
    }
    if(wavePass==2.){
      vec4 old=texture2D(waveSource,v);
      float nearZ=old.a*100.;
      vec3 point=nearZ<99.&&nearZ<z-.24?eye+(world-eye)*(nearZ/z):world;
      result=enchant(point,old.rgb,result,line);
    }
    if(plumTime.y!=0.)result=plumCross(result);
    gl_FragColor=vec4(mix(clamp(result,0.,1.),vec3(1.,.957,.809),flash),1.);return;
  }
  if(duel.w>0.){
    vec4 ray=invProj*vec4(v*2.-1.,1.,1.);
    vec3 p=eye+rotationWorld*(ray.xyz*(z/-ray.z));
    vec3 rgb=gl_FragColor.rgb;
    rgb*=mix(vec3(1.),vec3(.33,.22,.62),duel.y*(1.-smoothstep(.6,1.1,max(center.r,center.b))*.76));
    if(duel.x>0.){
      float radius=length((p-vec3(.7,1.,6.06))*vec3(1.,.77,1.));
      float q=duel.x-radius+.09*sin(floor(p.x*6.)*14.+floor(p.z*6.));
      rgb=mix(rgb,printPixel(v),smoothstep(-.04,.04,q));
      rgb+=vec3(.64,.3,1.)*exp(-abs(q)*7.)+vec3(.6,.86,1.)*exp(-abs(q)*32.);
    }
    gl_FragColor=vec4(mix(rgb,vec3(1.,.89,1.),duel.z),1.);
  }else if(style>0.){
    // Both looks sample this very frame. Keep the pixel lattice fixed to avoid crawling edges.
    vec3 miniature=clamp(gl_FragColor.rgb,0.,1.);
    vec3 printed=printPixel(v);
    vec3 lum=vec3(.25,.65,.10);
    vec4 h=invProj*vec4(v*2.-1.,1.,1.);
    vec3 world=eye+rotationWorld*(h.xyz*(z/-h.z));
    if(abs(spell)>0.){
      float rim=smoothstep(.03,.28,length(center-texture2D(image,v+px*vec2(1.1,1.2)).rgb));
      vec3 enchanted=spell>0.?enchant(world,miniature,printed,rim):enchant(world,printed,miniature,rim);
      gl_FragColor=vec4(clamp(enchanted,0.,1.),1.);return;
    }
    float delay=min(9.,max(0.,bellDistance(world)));
    float local=clamp((style-.015-delay*.039)/.62,0.,1.);
    float paletteMix=smoothstep(.0,.86,local);
    float detailMix=smoothstep(.13,1.,local);
    float delta=dot(printed-miniature,lum);
    vec3 rgb=mix(miniature,printed,paletteMix)+(detailMix-paletteMix)*delta;
    // A short amber interval links cool water to the saturated blue palette.
    float warmth=16.*style*style*(1.-style)*(1.-style);
    float bright=smoothstep(.09,.9,dot(rgb,lum));
    rgb+=warmth*mix(vec3(.018,.001,.012),vec3(.078,.018,-.045),bright);
    float edge=smoothstep(.03,.28,length(center-texture2D(image,v+px*vec2(1.1,1.2)).rgb));
    rgb=resonance(rgb,world,style,edge,1.-step(.75,texture2D(image,v).a));
    gl_FragColor=vec4(clamp(rgb,0.,1.),1.);
  }`
  }
 }`,
    });
  // The default island retains exactly the same lens math, without compiling
  // every alternate look before the first frame. Both share uniform objects.
  const m = makeResolve(true);
  const effects = [];
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), m);
  quad.frustumCulled = false;
  const screen = new T.Camera();
  const emit = halation(renderer, u, screen, quad.geometry, lamps);
  const expand = new T.Mesh(
    quad.geometry,
    new T.ShaderMaterial({
      uniforms: { plate: { value: plate.texture }, cell: u.cell },
      depthTest: false,
      depthWrite: false,
      vertexShader: m.vertexShader,
      fragmentShader: `uniform sampler2D plate;uniform float cell;
      void main(){gl_FragColor=texelFetch(plate,ivec2(gl_FragCoord.xy/cell),0);}`,
    }),
  );
  expand.frustumCulled = false;
  return (scene, cam, dist, moving, quality, style = 0) => {
    let { width: w, height: h } = renderer.domElement;
    u.eye.value.copy(cam.position);
    const fx = scene.userData.duel;
    if (fx) u.duel.value.copy(fx);
    else u.duel.value.setScalar(0);
    const pass = scene.userData.wavePass || 0;
    u.wavePass.value = pass;
    u.waveSource.value = pass === 2 ? source.texture : null;
    if (pass === 1) source.setSize(w, h);
    else if (!pass && !scene.userData.inOrbit37 && source.width > 1) source.setSize(1, 1);
    u.spell.value = scene.userData.spell || 0;
    u.flash.value = scene.userData.flash || 0;
    u.media.value.copy(scene.userData.media);
    u.filmStock.value.copy(scene.userData.stock);
    const look77 = u.media.value.x;
    const sea112 = seacolor112(look77);
    if (sea112) u.coast112.value.set(sea112.r, sea112.g, sea112.b, 1);
    else u.coast112.value.w = 0;
    if (look77 === 62) {
      const boat = scene.userData.boat107;
      boat.updateWorldMatrix(true, false);
      u.boatInverse107.value.copy(boat.matrixWorld).invert();
    }
    u.boltTime101.value = scene.userData.bolt101 ?? -1;
    if (look77 === 32 || look77 === 39) u.nightCue.value.copy(scene.userData.nightCue);
    if (look77 === 17 || look77 === 25) u.marks77.value = knifeMap ??= pigmentMap(rng(77));
    if (look77 === 24) u.marks77.value = watercolorMap ??= makeStrokeTexture();
    const plum = scene.userData.plum;
    const stored = u.beforePlum.value;
    u.plumTime.value.set(0, 0);
    if (
      stored &&
      (!plum || plum.progress >= 1 || stored.image.width !== w || stored.image.height !== h)
    ) {
      stored.dispose();
      u.beforePlum.value = null;
    } else if (stored && plum && !plum.prepare) {
      u.plumTime.value.set(plum.progress, (plum.walk ? 2 : 1) * (plum.enter ? 1 : -1));
    }
    if (
      !u.inkBrush.value &&
      (plum || look77 === 44 || u.media.value.x === 5 || u.media.value.y === 5)
    ) {
      u.inkBrush.value = inkBrushTexture();
      u.inkPaper.value = inkPaperTexture();
    }
    const mini =
      look77 === 0 && style === 0 && pass !== 2 && !u.duel.value.w && !plum && !u.flash.value;
    const family =
      look77 === 92
        ? 8
        : [54, 64, 67, 77, 82, 83, 84, 87, 88, 89, 90, 95].includes(look77)
          ? 7
          : look77 === 79
            ? 6
            : studies[additions[look77 - 49]?.key]
              ? 5
              : look77 >= 49
                ? 4
                : look77 >= 28
                  ? 3
                  : look77 >= 14
                    ? 2
                    : 1;
    if (look77 === 47) u.shore95.value = scene.userData.beach112;
    if (family === 7)
      u.shore95.value = look77 === 82 ? scene.userData.beach112 : scene.userData.shore95;
    u.ship98.value = scene.userData.ship98;
    if (family === 6) u.shore95.value = scene.userData.shore95;
    if (look77 === 61) u.plumPlate106.value ??= plumPrint();
    if (family === 5) {
      u.shore95.value = scene.userData.shore95;
    }
    if (family === 4) u.pigments94.value = additions[look77 - 49].rgb;
    if (look77 >= 40 && look77 < 49) {
      press90 ??= scene.userData.lab90.press(target, u);
      quad.material = press90(look77, w, h);
    } else if (look77 !== 38 && look77 !== 27 && look77 !== 36)
      quad.material = mini ? m : (effects[family] ??= makeResolve(false, family));
    u.style.value = style;
    u.invProj.value.copy(cam.projectionMatrixInverse);
    u.rotationWorld.value.setFromMatrix4(cam.matrixWorld);
    u.seconds.value = performance.now() * 0.001;
    u.cell.value = Math.max(fx ? 2 : 1, Math.round(Math.min(w / 295, h / 390)));
    // The low setting uses a smaller target; keep the same colour resolve while moving.
    target.setSize(w, h);
    const samples = quality === 2 && renderer.capabilities.maxSamples >= 4 ? 4 : 0;
    if (still.samples !== samples) {
      still.dispose();
      still.samples = samples;
      valid = false;
    }
    if (revision !== scene.userData.staticRevision || still.width !== w || still.height !== h) {
      revision = scene.userData.staticRevision;
      valid = false;
    }
    still.setSize(w, h);
    u.px.value.set(1 / w, 1 / h);
    const macro = look77 === 0 && dist < 1000 && !u.duel.value.w;
    u.focus.value = macro ? dist * (1 - 0.045 * (1 - T.MathUtils.smoothstep(dist, 12, 26))) : dist;
    u.aperture.value = macro ? (quality === 0 ? 0.84 : 1) : 0;
    if (pass === 2 && scene.userData.shareRaw37) {
      valid = false;
    } else if (moving && !samples) {
      valid = false;
      renderer.setRenderTarget(target);
      renderer.render(scene, cam);
    } else {
      if (moving || !valid) {
        renderer.setRenderTarget(still);
        cam.layers.set(1);
        renderer.render(scene, cam);
        valid = true;
      }
      renderer.setRenderTarget(target);
      renderer.render(restore, screen);
      const sky = scene.background;
      scene.background = null;
      renderer.autoClear = false;
      cam.layers.set(0);
      renderer.render(scene, cam);
      cam.layers.enable(1);
      renderer.autoClear = true;
      scene.background = sky;
    }
    const preparePlate = () => {
      emit(look77, w, h);
      if (family === 8 || family === 4) {
        const shadow =
          look77 === 99 && scene.userData.stage139.map
            ? scene.userData.stage139
            : scene.userData.sun101;
        u.sunDepth101.value = shadow.map.depthTexture;
        u.sunMatrix101.value = shadow.matrix;
        u.steps101.value = moving || quality === 0 ? 12 : quality === 2 ? 24 : 18;
      }
      if (look77 === 27 || look77 === 36) {
        luminous[look77] ??= scene.userData.neon91.neonPass(renderer, u, look77);
        luminous[look77].draw(quad, screen, w, h);
      }
      if (!pass) for (const id of [27, 36]) if (id !== look77) luminous[id]?.release();
      if (look77 === 38) {
        inkbound ??= scene.userData.maple.makeInkPass(renderer, target, u);
        inkbound.draw(quad, screen, w, h, quality === 0 || (quality === 1 && moving));
      } else if (!pass) inkbound?.release();
    };
    preparePlate();
    const cell = u.cell.value;
    if (pass === 1) {
      renderer.setRenderTarget(source);
      renderer.render(quad, screen);
      renderer.setRenderTarget(null);
      return;
    }
    if (style >= 1 && cell > 1) {
      plate.setSize(Math.ceil(w / cell), Math.ceil(h / cell));
      renderer.setRenderTarget(plate);
      renderer.render(quad, screen);
      renderer.setRenderTarget(null);
      renderer.render(expand, screen);
    } else {
      renderer.setRenderTarget(null);
      renderer.render(quad, screen);
      if (look77 === 86 && !pass) (flurries ??= snow109(renderer, u))(cam);
      if (plum?.prepare) {
        // Freeze the actual source colours at the aligned pose. No CPU pixel reads.
        const snap = (u.beforePlum.value ??= new T.FramebufferTexture(w, h));
        renderer.copyFramebufferToTexture(snap);
        const bay = new T.Vector3(-0.94, dialY, -0.214),
          distance = bay.distanceTo(cam.position);
        bay.project(cam);
        const height = plum.walk ? 2 : (2 * distance) / cam.projectionMatrix.elements[5];
        u.plumFrame.value.set(
          plum.walk ? 0.5 : 0.5 + 0.5 * bay.x,
          plum.walk ? 0.5 : 0.5 + 0.5 * bay.y,
          (height * w) / h,
          height,
        );
      }
      const p = Math.abs(u.spell.value);
      glints(cam, p ? T.MathUtils.clamp((p - 0.36) * 1.76, 0, 1) : style, w, h);
    }
  };
}
