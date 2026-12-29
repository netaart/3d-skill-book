import * as THREE from './lib/three.module.js';

function random(seed) {
  let state = seed >>> 0;
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
}

// A tile of tapered brush strokes: long soft bodies, split fibres, occasional
// dry gaps. Mirrored so the ink pass can sample it at any scale without seams.
export function inkBrushTexture(size = 1024) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  const pick = random(20261208);
  context.fillStyle = '#000';
  context.fillRect(0, 0, size, size);
  for (let stroke = 0; stroke < 260; stroke++) {
    const x = pick() * size;
    const y = pick() * size;
    const angle = pick() * Math.PI * 2;
    const length = 40 + pick() * 380;
    const thickness = 3 + pick() * 26;
    const bend = (pick() - 0.5) * 0.5;
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    const gradient = context.createLinearGradient(-length / 2, 0, length / 2, 0);
    gradient.addColorStop(0, 'rgba(255,255,255,0)');
    gradient.addColorStop(0.16, `rgba(255,255,255,${0.4 + pick() * 0.5})`);
    gradient.addColorStop(0.72, `rgba(255,255,255,${0.5 + pick() * 0.45})`);
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    context.fillStyle = gradient;
    for (let step = 0; step < 26; step++) {
      const t = step / 25;
      const px = (t - 0.5) * length;
      const py = Math.sin(t * Math.PI) * bend * length * 0.12;
      const taper = Math.sin(Math.PI * Math.min(1, t * 1.08)) ** 0.55;
      const w = Math.max(1, thickness * taper * (0.55 + 0.45 * pick()));
      if (pick() < 0.1) continue;
      context.beginPath();
      context.ellipse(px, py, w * 0.5, w * 0.5 * (0.5 + pick() * 0.7), 0, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.MirroredRepeatWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return texture;
}

// Warm paper: fine fibres and a few faint blooms, multiplied over the ink.
export function inkPaperTexture(size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  const image = context.createImageData(size, size);
  const pick = random(7761);
  for (let i = 0; i < image.data.length; i += 4) {
    const value = 246 + Math.round((pick() - 0.5) * 9);
    image.data[i] = value;
    image.data[i + 1] = value - 1;
    image.data[i + 2] = value - 4;
    image.data[i + 3] = 255;
  }
  context.putImageData(image, 0, 0);
  context.globalAlpha = 0.05;
  for (let i = 0; i < 900; i++) {
    const x = pick() * size;
    const y = pick() * size;
    context.strokeStyle = pick() < 0.5 ? '#ffffff' : '#d8d2c4';
    context.lineWidth = 0.6 + pick();
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + (pick() - 0.5) * 26, y + (pick() - 0.5) * 6);
    context.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.MirroredRepeatWrapping;
  return texture;
}
