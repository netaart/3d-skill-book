// Layer 1 rule: no photo textures. Every texture is painted procedurally on a <canvas>.
import * as THREE from '../../lib/three.module.js';
import { rng as mulberry } from '../base/field.js';

// 512px seamless elliptical brush-stroke map. R = lightness, G = hue shift, B = edge wobble (independent).
export function makeStrokeTexture(size = 512, seed = 7) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d');
  const rnd = mulberry(seed);
  g.fillStyle = 'rgb(128,128,128)';
  g.fillRect(0, 0, size, size);
  const draw = (x, y, rx, ry, a, r, gg, b, al) => {
    for (const ox of [-size, 0, size])
      for (const oy of [-size, 0, size]) {
        const cx = x + ox,
          cy = y + oy;
        if (cx < -rx * 2 || cx > size + rx * 2 || cy < -rx * 2 || cy > size + rx * 2) continue;
        g.globalAlpha = al;
        g.fillStyle = `rgb(${r},${gg},${b})`;
        g.beginPath();
        g.ellipse(cx, cy, rx, ry, a, 0, Math.PI * 2);
        g.fill();
      }
  };
  // big soft washes first, then mid strokes, then small crisp dabs
  for (const [n, rmin, rmax, al] of [
    [90, 40, 90, 0.18],
    [1400, 9, 26, 0.32],
    [4200, 3, 9, 0.38],
  ]) {
    for (let i = 0; i < n; i++) {
      const rx = rmin + rnd() * (rmax - rmin),
        ry = rx * (0.28 + rnd() * 0.25);
      const a = -0.35 + (rnd() - 0.5) * 0.9; // mostly aligned, like one painter's hand
      const v = () => Math.round(128 + (rnd() - 0.5) * 230);
      draw(rnd() * size, rnd() * size, rx, ry, a, v(), v(), v(), al);
    }
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 8;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

// leaf-cluster card for tree crowns: alpha = silhouette of ~40 small leaf dabs, R = per-dab lightness
export function makeLeafTexture(size = 256, seed = 3) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = size;
  const g = cv.getContext('2d');
  const rnd = mulberry(seed);
  g.clearRect(0, 0, size, size);
  const c = size / 2;
  for (let i = 0; i < 70; i++) {
    const ang = rnd() * Math.PI * 2,
      rr = Math.sqrt(rnd()) * size * 0.36;
    const x = c + Math.cos(ang) * rr,
      y = c + Math.sin(ang) * rr * 0.9;
    const L = size * (0.05 + rnd() * 0.06),
      W = L * (0.45 + rnd() * 0.2);
    const v = Math.round(90 + rnd() * 165 * (1 - rr / (size * 0.45)) + 40 * (y < c ? 1 : 0));
    g.fillStyle = `rgb(${v},${Math.round(rnd() * 255)},${Math.round((255 * rr) / (size * 0.4))})`;
    g.beginPath();
    g.ellipse(x, y, L, W, ang + (rnd() - 0.5), 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.NoColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.anisotropy = 4;
  return t;
}

// warm paper grain for the final grade (screen space, static -> never flickers)
