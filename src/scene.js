// Reference entry point for the production geometry builders. This deliberately
// avoids the hosted player's model library, preloader and cross-frame bridge.
import * as T from './world/lib/three.module.js';
import { solid, plants, light, lights, season, Batch } from './world/kit.js';
import { land } from './world/quay.js';
import { banks } from './world/banks.js';
import { village } from './world/village.js';
import { clayTown, clayBoat } from './world/clayTown.js';
import { rubberTown, rubberBoat } from './world/rubberTown.js';
import { sandCity } from './world/sandCity101.js';
import { coastalGLSL, shoreline } from './world/coastal.js';
import { lens } from './world/lens.js';
import { frame, project } from './camera.js';

// Indices are shader IDs, NOT positions in prompts.json. Mini, pixel, autumn
// and cel deliberately share the same geometry so the effect can be isolated.
export const styles = {
  mini: 0,
  pixel: 1,
  autumn: 2,
  cel: 3,
  clay: 11,
  rubber: 13,
  'works-portal': 78,
};

function harbour() {
  const root = new T.Group(),
    dock = new Batch();
  land(dock);
  banks();
  const clock = village(root);
  // Batch.finish transfers its arrays. Build the harbour only once per page.
  const shell = solid.finish(root);
  for (const mesh of [shell, plants.finish(root), light.finish(root, true), dock.finish(root)]) {
    mesh?.layers.set(1);
  }
  root.userData.coast = shell.geometry;
  root.userData.tick = (t) => clock(t, 10 + 1 / 6 + t / 3600);
  return root;
}

// Compact water adapter. Reuses the production coast distance field and swell
// function. It omits the ship-history and reflection render targets.
function water(coast) {
  const mat = new T.ShaderMaterial({
    uniforms: { banks: { value: shoreline(coast) }, seconds: { value: 0 } },
    vertexShader: `varying vec3 p;
      void main(){p=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `${coastalGLSL}
      varying vec3 p; uniform float seconds;
      void main(){
        vec2 uv=(p.xz-vec2(0.,2.))/24.+.5;
        float d=texture2D(banks,uv).r;
        float wave=swell(p.xz,seconds);
        vec3 sea=mix(vec3(.12,.67,.61),vec3(.025,.23,.37),smoothstep(0.,.86,d));
        sea+=.07*smoothstep(.045,.08,wave)+.34*(1.-smoothstep(.0,.05,d+wave*.2));
        gl_FragColor=vec4(mix(sea,vec3(.57,.78,.84),smoothstep(12.,50.,length(p.xz))),1.);
        #include <colorspace_fragment>
      }`,
  });
  const plane = new T.Mesh(new T.PlaneGeometry(180, 180), mat);
  plane.rotation.x = -Math.PI / 2;
  return plane;
}

export function createViewer(canvas) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: false });
  const camera = new T.PerspectiveCamera(34, 1, 0.08, 240);
  camera.layers.enable(1);
  const scene = new T.Scene();
  const sun = new T.DirectionalLight(0xffedc3, 2.56);
  const sky = new T.HemisphereLight(0xfff8f1, 0x9abac3, 1.74);
  sun.position.set(-7, 11, 5);
  sun.layers.enable(1);
  sky.layers.enable(1);
  scene.add(sun, sky);
  scene.background = new T.Color(0xbadade);
  scene.fog = new T.FogExp2(0xbbe4ed, 0.006);
  Object.assign(scene.userData, {
    media: new T.Vector3(),
    stock: new T.Vector2(),
    staticRevision: 0,
  });
  const modes = {
    clay: new T.MeshLambertMaterial({ color: 0xe4dfd2 }),
    normals: new T.MeshNormalMaterial(),
    wire: new T.MeshBasicMaterial({ color: 0x18384a, wireframe: true }),
  };
  const groups = new Map();
  // A single context and a single post-process chain for all seven views.
  const base = harbour();
  const resolve = lens(renderer, lights);
  let active,
    id,
    view = 'final',
    playing = false,
    time = 0,
    previous = 0,
    request = 0;
  const target = new T.Vector3(0, 4.16, 1.62);
  let yaw, pitch, zoom;
  function reset() {
    yaw = 0.255;
    pitch = 0.317;
    zoom = 1.225;
    invalidate();
  }
  function select(key) {
    if (!Object.hasOwn(styles, key)) throw Error('Unknown style: ' + key);
    id = styles[key];
    const family = { 11: 'clay', 13: 'rubber', 78: 'sand' }[id] || 'town';
    if (!groups.has(family)) {
      const model = { clay: clayTown, rubber: rubberTown, sand: sandCity, town: () => base }[
        family
      ]();
      const sea = family === 'sand' ? null : water(model.userData.coast);
      const boat = family === 'sand' ? null : family === 'rubber' ? rubberBoat() : clayBoat();
      const group = new T.Group();
      group.add(model);
      if (sea) group.add(sea, boat);
      groups.set(family, { group, model, sea, boat });
    }
    if (active) scene.remove(active.group);
    active = groups.get(family);
    scene.add(active.group);
    scene.userData.media.set(id, id, 0);
    scene.userData.staticRevision++;
    scene.userData.stock.set(id === 13 ? 1 : 0, 0);
    season.value = Number(id === 2);
    invalidate();
  }
  function invalidate() {
    if (!request) request = requestAnimationFrame(draw);
  }
  function draw(now) {
    request = 0;
    if (!active || document.hidden || !canvas.clientWidth) return;
    if (playing && previous) time += Math.min(0.08, (now - previous) / 1000);
    previous = now;
    frame(camera, yaw, pitch, zoom, target);
    const { model, sea, boat } = active;
    model.userData.tick?.(time);
    if (sea) {
      sea.material.uniforms.seconds.value = time;
      boat.position.set(2.9, 0.1 * Math.sin(time), 7.2);
      boat.userData.tick?.(time, time);
    }
    scene.overrideMaterial = modes[view] || null;
    if (view === 'final' && id !== 78) {
      resolve(scene, camera, camera.position.distanceTo(target), true, 0, Number(id === 1));
    } else {
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    }
    canvas.dataset.drawn = String(id);
    canvas.dataset.pass = view;
    if (playing) invalidate();
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, Math.sqrt(520000 / (w * h))));
    renderer.setSize(w, h, false);
    project(camera, w, h);
    invalidate();
  }
  const pointers = new Map();
  const distance = () => {
    const [a, b] = pointers.values();
    return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  };
  const scale = (amount) => {
    zoom = T.MathUtils.clamp(zoom * amount, 0.42, 2.25);
    invalidate();
  };
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, e);
  };
  canvas.onpointermove = (e) => {
    const last = pointers.get(e.pointerId);
    if (!last) return;
    const before = distance();
    pointers.set(e.pointerId, e);
    if (before) return scale(before / Math.max(1, distance()));
    yaw -= (e.x - last.x) * 0.008;
    pitch = T.MathUtils.clamp(pitch + (e.y - last.y) * 0.006, 0.025, 1.35);
    invalidate();
  };
  canvas.onlostpointercapture =
    canvas.onpointercancel =
    canvas.onpointerup =
      (e) => pointers.delete(e.pointerId);
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      scale(Math.exp(0.001 * e.deltaY));
    },
    { passive: false },
  );
  new ResizeObserver(resize).observe(canvas);
  document.addEventListener('visibilitychange', () => {
    previous = 0;
    invalidate();
  });
  reset();
  resize();
  return {
    select,
    reset,
    pass(name) {
      view = name;
      invalidate();
    },
    play(value) {
      playing = value;
      previous = 0;
      invalidate();
    },
  };
}
