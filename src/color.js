// From the Visual Lab. No renderer or browser APIs required for the color math.
// Display-referred sRGB -> CIELAB, D65 white; CIEDE2000, unit weights.
function toLab(rgb) {
  const [r, g, b] = rgb.map((v) => {
    v /= 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const f = (t) => (t > (6 / 29) ** 3 ? Math.cbrt(t) : (t * 841) / 108 + 4 / 29);
  const x = f((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047),
    y = f(0.2126729 * r + 0.7151522 * g + 0.072175 * b),
    z = f((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
function de00([l, a, b], [m, x, y]) {
  const rad = Math.PI / 180,
    cos = (t) => Math.cos(t * rad),
    fac = (c) => Math.sqrt(c ** 7 / (c ** 7 + 25 ** 7)),
    g = (1 - fac((Math.hypot(a, b) + Math.hypot(x, y)) / 2)) / 2;
  a *= 1 + g;
  x *= 1 + g;
  const c = Math.hypot(a, b),
    d = Math.hypot(x, y),
    C = (c + d) / 2,
    h = (Math.atan2(b, a) / rad + 360) % 360,
    k = (Math.atan2(y, x) / rad + 360) % 360;
  let dh = k - h,
    H = (h + k) / 2;
  if (!c || !d) {
    dh = 0;
    H = h + k;
  } else if (Math.abs(dh) > 180) {
    dh += dh > 0 ? -360 : 360;
    H += H < 180 ? 180 : -180;
  }
  const t =
      1 - 0.17 * cos(H - 30) + 0.24 * cos(2 * H) + 0.32 * cos(3 * H + 6) - 0.2 * cos(4 * H - 63),
    u = ((l + m) / 2 - 50) ** 2;
  const L = (m - l) / (1 + (0.015 * u) / Math.sqrt(20 + u)),
    A = (d - c) / (1 + 0.045 * C),
    B = (2 * Math.sqrt(c * d) * Math.sin((dh * rad) / 2)) / (1 + 0.015 * C * t);
  return Math.sqrt(
    L * L +
      A * A +
      B * B -
      2 * fac(C) * Math.sin(60 * rad * Math.exp(-(((H - 275) / 25) ** 2))) * A * B,
  );
}
const hex70 = (a) =>
  '#' +
  a
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
// Chroma density of Rec.709 luma-weighted display code values, Cb right, Cr up.
function scope70(node, image) {
  const t = document.createElement('canvas');
  t.width = 160;
  t.height = Math.round((160 * image.height) / image.width);
  const ctx = t.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, t.width, t.height);
  const px = ctx.getImageData(0, 0, t.width, t.height).data,
    dist = [0, 1, 2].map(() => new Uint32Array(128)),
    bins = new Map(),
    points = new Map();
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i],
      g = px[i + 1],
      b = px[i + 2],
      l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const u = Math.round(160 + (b - l) * 0.51),
      v = Math.round(160 - (r - l) * 0.6),
      p = u + 320 * v;
    points.set(p, 1 + (points.get(p) || 0));
    const n = (r >> 6) * 16 + (g >> 6) * 4 + (b >> 6),
      q = bins.get(n) || [0, 0, 0, 0];
    for (let j = 0; j < 3; j++) {
      dist[j][px[i + j] >> 1]++;
      q[j] += px[i + j];
    }
    q[3]++;
    bins.set(n, q);
  }
  const canvas = node.querySelector('.scopeDisk'),
    c = canvas.getContext('2d');
  c.clearRect(0, 0, 320, 320);
  c.strokeStyle = '#ffffff22';
  c.lineWidth = 1.4;
  for (let r of [41, 82, 125]) {
    c.beginPath();
    c.arc(160, 160, r, 0, 2 * Math.PI);
    c.stroke();
  }
  c.beginPath();
  c.moveTo(160, 32);
  c.lineTo(160, 288);
  c.moveTo(32, 160);
  c.lineTo(288, 160);
  c.stroke();
  c.font = '17px monospace';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  for (const [name, col, r, g, b] of [
    ['R', '#fc8586', 1, 0, 0],
    ['G', '#84d399', 0, 1, 0],
    ['B', '#82a9f7', 0, 0, 1],
    ['Y', '#ecd281', 1, 1, 0],
    ['M', '#f18acb', 1, 0, 1],
    ['C', '#78d8de', 0, 1, 1],
  ]) {
    const l = 0.2126 * r + 0.7152 * g + 0.0722 * b,
      u = (b - l) * 130,
      v = (l - r) * 153;
    c.strokeStyle = col;
    c.strokeRect(155 + u * 0.86, 155 + v * 0.86, 10, 10);
    c.fillStyle = col;
    c.fillText(name, 160 + u * 1.07, 160 + v * 1.07);
  }
  c.globalCompositeOperation = 'lighter';
  for (const [id, count] of points) {
    const x = id % 320,
      y = Math.floor(id / 320),
      r = (160 - y) / 0.6,
      b = (x - 160) / 0.51,
      g = -(0.2126 * r + 0.0722 * b) / 0.7152;
    c.fillStyle = `rgba(${148 + r},${148 + g},${148 + b},${Math.min(0.97, 0.17 + 0.12 * Math.log(count))})`;
    c.fillRect(x - 1, y - 1, 2, 2);
  }
  c.globalCompositeOperation = 'source-over';
  const h = node.querySelector('.scopeHist').getContext('2d');
  h.clearRect(0, 0, 320, 105);
  h.strokeStyle = '#ffffff19';
  for (let i = 0; i < 320; i += 64) h.strokeRect(i, 0, 64, 105);
  const max = Math.max(1, ...dist.flatMap((a) => Array.from(a)));
  h.globalCompositeOperation = 'screen';
  dist.forEach((a, j) => {
    h.beginPath();
    h.moveTo(0, 104);
    a.forEach((n, i) => h.lineTo((i * 320) / 127, 104 - 100 * Math.sqrt(n / max)));
    h.strokeStyle = ['#ff7574', '#70ebae', '#81abff'][j];
    h.lineWidth = 1.8;
    h.stroke();
    h.lineTo(320, 105);
    h.fillStyle = h.strokeStyle + '44';
    h.fill();
  });
  h.globalCompositeOperation = 'source-over';
  const colors = [...bins.values()]
    .sort((a, b) => b[3] - a[3])
    .map((a) => [hex70(a.slice(0, 3).map((v) => Math.round(v / a[3]))), a[3]]);
  node.querySelector('.labColors').innerHTML = colors
    .map(([hex, n]) => `<i style="background:${hex};flex:${n}"></i>`)
    .join('');
  node.querySelector('.scopeMain').textContent =
    colors[0][0] + ' · ' + ((400 * colors[0][1]) / px.length).toFixed(1) + '%';
}

export { toLab, de00, scope70 };
