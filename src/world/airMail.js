import * as T from './lib/three.module.js';
import { Batch, V, tau, sin, cos } from './kit.js';

// Local +X is the nose. Two interchangeable aircraft share one flight path.
export function airMail(root, cel, choice) {
  const flight = new T.Group(),
    models = new Map(),
    ink = 0x302431,
    ivory = 0xffedc4,
    scarlet = 0xe34029,
    honey = 0xffba26,
    navy = 0x205569,
    glass = 0x80c8cd;
  flight.scale.setScalar(1.16);
  root.add(flight);
  function build(sea) {
    const craft = new T.Group(),
      b = new Batch(),
      spin = new T.Group(),
      prop = new Batch();
    const paint = sea ? honey : scarlet,
      trim = sea ? navy : ivory;
    const oval = (x, y, z, w, h, d, c, a = 0) => b.orb(V(x, y, z), [w, h, d], c, [0, 0, a]);
    const link = (x, y, z, u, v, w, r, c) => b.rod(V(x, y, z), V(u, v, w), r, c, r, 10);
    const band = (x, len, r, R, c) => b.rod(V(x, 0, 0), V(x + len, 0, 0), r, c, R, 28);
    band(-1.56, 1.37, 0.107, 0.41, paint);
    band(-0.19, 0.92, 0.41, 0.385, paint);
    band(0.73, 0.095, 0.403, 0.403, trim);
    band(0.825, 0.269, 0.413, 0.341, ink);
    oval(1.085, 0, 0, 0.187, 0.317, 0.317, paint);
    oval(-1.322, 0.256, 0, 0.322, 0.433, 0.071, paint, -0.43);
    oval(-1.379, 0.176, 0, 0.136, 0.153, 0.075, trim);
    oval(-1.268, 0.025, 0, 0.336, 0.067, 0.789, paint);
    for (const s of [-1, 1]) {
      // Large eyes with a notch in the pupil and a smiling engine cowling.
      for (const j of [0, 1]) {
        const x = 0.238 + j * 0.235;
        oval(x, 0.145, s * 0.369, 0.14, 0.216, 0.055, ink, -0.13);
        oval(x, 0.145, s * 0.382, 0.118, 0.188, 0.057, ivory, -0.13);
        oval(x + 0.031, 0.139, s * 0.431, 0.064, 0.132, 0.026, ink);
        oval(x + 0.052, 0.197, s * 0.455, 0.032, 0.04, 0.012, ivory);
      }
      b.path(
        [V(0.224, -0.123, 0.404 * s), V(0.414, -0.21, 0.351 * s), V(0.637, -0.12, 0.386 * s)],
        0.024,
        ink,
      );
      oval(-0.61, 0.041, s * 0.306, 0.179, 0.165, 0.032, trim);
      oval(-0.61, 0.041, s * 0.327, 0.099, 0.096, 0.023, paint);
      if (sea) {
        for (const x of [-0.53, 0.553])
          link(x, -0.132, 0.22 * s, x + 0.086, -0.601, 0.545 * s, 0.04, navy);
        oval(0.061, -0.66, 0.55 * s, 1.114, 0.149, 0.148, navy, 0.041);
        oval(0.05, -0.606, 0.55 * s, 1.124, 0.115, 0.154, ivory, 0.046);
        oval(0.907, -0.548, 0.55 * s, 0.291, 0.113, 0.151, paint, 0.178);
      } else {
        link(0.585, -0.223, 0.128 * s, 0.272, -0.643, 0.364 * s, 0.045, ink);
        link(-0.315, -0.207, 0.157 * s, 0.272, -0.643, 0.364 * s, 0.041, ink);
        oval(0.272, -0.662, 0.37 * s, 0.198, 0.198, 0.097, ink);
        oval(0.272, -0.662, 0.454 * s, 0.092, 0.092, 0.041, honey);
        for (const z of [0.56, 1.279])
          link(0.149, -0.235, z * s, 0.218, 0.713, (z + 0.131) * s, 0.033, ink);
      }
    }
    for (const y of sea ? [0.68] : [-0.267, 0.741]) {
      const x = y > 0 ? 0.164 : 0.015,
        span = sea ? 2.14 : 1.816;
      b.box(V(x, y, 0), [0.736, 0.117, span * 1.81], paint, [], true);
      for (const s of [-1, 1]) {
        oval(x, y, span * 0.889 * s, 0.366, 0.055, 0.312, paint);
        b.box(V(x, y, span * 0.792 * s), [0.745, 0.124, 0.153], trim, [], true);
        if (sea) link(0.06, -0.163, 0.264 * s, 0.218, 0.641, 1.459 * s, 0.041, navy);
      }
    }
    oval(-0.179, 0.354, 0, 0.378, 0.067, 0.293, ink);
    oval(-0.223, 0.503, 0, 0.233, 0.234, 0.224, 0x743526);
    oval(-0.082, 0.533, 0, 0.148, 0.119, 0.249, glass);
    oval(-0.004, 0.394, 0, 0.27, 0.055, 0.231, sea ? scarlet : honey);
    const scarf = new T.Group(),
      ribbon = new Batch();
    scarf.position.set(-0.308, 0.434, 0);
    ribbon.path(
      [V(), V(-0.34, 0.083, 0.024), V(-0.686, 0.02, 0.056), V(-1.046, 0.236, 0.048)],
      0.056,
      sea ? scarlet : honey,
    );
    cel(ribbon, scarf);
    craft.add(scarf);
    spin.position.x = 1.244;
    for (const s of [-1, 1]) {
      prop.orb(V(0, 0.371 * s, 0), [0.037, 0.412, 0.077], ink);
      prop.orb(V(0, 0.722 * s, 0), [0.041, 0.075, 0.053], honey);
    }
    prop.orb(V(0.081, 0, 0), [0.139, 0.123, 0.123], honey);
    cel(prop, spin);
    craft.add(spin);
    cel(b, craft);
    flight.add(craft);
    return { craft, spin, scarf };
  }
  let current, kind;
  function select(name) {
    if (current) current.craft.visible = false;
    if (!models.has(name)) models.set(name, build(name === 'float'));
    current = models.get(name);
    kind = name;
    current.craft.visible = true;
  }
  select(choice === 'float' ? 'float' : 'red');
  const point = (a) =>
    V(
      -9.7 * sin(a),
      11.66 - 1.97 * sin(a) ** 2 - 0.53 * cos(a) + 0.22 * sin(3 * a),
      -8.78 * cos(a),
    );
  const pitch = new T.Euler(0, 0, 0, 'YZX');
  let start;
  root.userData.flight = flight;
  root.userData.swapPlane = () => select(kind === 'red' ? 'float' : 'red');
  return (time) => {
    start ??= time;
    // The first pass starts in the clear sky to the left of the clock tower.
    const t = time - start,
      a = 0.69 + (tau * t) / 21.6;
    flight.position.copy(point(a));
    const velocity = point(a + 0.003)
      .sub(point(a - 0.003))
      .normalize();
    pitch.set(
      -0.112 - 0.15 * sin(2 * a),
      Math.atan2(-velocity.z, velocity.x),
      Math.asin(velocity.y),
      'YZX',
    );
    flight.quaternion.setFromEuler(pitch);
    current.spin.rotation.x = t * 27;
    current.scarf.rotation.z = 0.159 * sin((t * tau) / 0.6);
  };
}
