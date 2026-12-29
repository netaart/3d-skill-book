// The player uses radians for pose and degrees for Three.js projection.
const { sin, cos } = Math;
export function project(cam, w, h) {
  cam.aspect = w / h;
  // Preserve the 3:4 lens distance (and water colour) on taller phones.
  cam.fov =
    (2 * Math.atan(Math.tan((17 * Math.PI) / 180) * Math.max(1, 0.75 / cam.aspect)) * 180) /
    Math.PI;
  cam.clearViewOffset();
  cam.setViewOffset(w, h, 0, Math.round((w > h ? 0.041 : 0.037) * h), w, h);
  cam.updateProjectionMatrix();
}
export function frame(c, a, e, k, p) {
  const dist = (Math.max(18.25, 14.93 / Math.max(0.75, c.aspect)) / 0.612) * k;
  c.position
    .set(sin(a) * cos(e), sin(e), cos(a) * cos(e))
    .multiplyScalar(dist)
    .add(p);
  c.lookAt(p);
  c.updateMatrixWorld();
}
