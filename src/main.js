import { toLab, de00 } from './color.js';
const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const locale = params.get('lang')?.trim() || navigator.language || navigator.languages?.[0] || 'en';
const zh = /^zh(?:[-_]|$)/i.test(locale);
const text = (en, cn) => (zh ? cn : en);
document.documentElement.lang = text('en', 'zh-CN');
if (zh) {
  document.querySelector('header span').textContent = '源码版';
  for (const [id, label] of Object.entries({
    modelLabel: '模型',
    play: '播放',
    reset: '复位',
    hint: '拖动环视，双指或滚轮缩放。',
    gallery: '图鉴',
    compare: '参考图对比',
    live: '在线场景 ↗',
  }))
    $(id).textContent = label;
  $('query').placeholder = '搜索画风';
  [...$('pass').options].forEach((o, i) => (o.textContent = ['成片', '白模', '法线', '线框'][i]));
}
const data = await fetch(text('../prompts.en.json', '../prompts.json')).then((r) => r.json());
const byId = new Map(data.map((d) => [d.id, d]));
const preview = (id) => `../images/${id}.${id.startsWith('starbell-') ? 'webp' : 'jpg'}`;
const option = (d) => new Option(`${d.name} · ${d.id}`, d.id);
function openEntry(d) {
  $('title').textContent = d.name;
  $('credit').textContent = [d.ref, ...d.authors].join(' · ');
  // Text remains identical when copied; source links also work without copying.
  const parts = d.prompt.split(/(https:\/\/github\.com\/netaart\/3d-skill-book\/blob\/[^\s]+)/g);
  $('prompt').replaceChildren(...parts.map((part, i) => {
    if (i % 2 === 0) return part;
    const link = document.createElement('a');
    link.textContent = link.href = part;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }));
  $('copy').textContent = text('Copy prompt', '复制提示词');
  $('live').href =
    `https://neta.art/app/3d-skill-book?lang=${document.documentElement.lang}&model=${d.id}`;
  document.querySelector('dialog').showModal();
}
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('prompt').textContent);
    $('copy').textContent = text('Copied', '已复制');
  } catch {
    getSelection().selectAllChildren($('prompt'));
    $('copy').textContent = text('Select Copy', '请手动复制');
  }
};
function search() {
  const term = $('query').value.trim().toLowerCase();
  const matches = data.filter((d) =>
    [d.id, d.name, d.fam, d.ref, ...d.tags, ...d.authors].join(' ').toLowerCase().includes(term),
  );
  $('count').textContent = matches.length + ' / ' + data.length;
  $('cards').replaceChildren(
    ...matches.map((d) => {
      const card = document.createElement('button'),
        img = new Image(),
        title = document.createElement('b');
      img.loading = 'lazy';
      img.src = preview(d.id);
      img.alt = '';
      title.textContent = d.name;
      card.append(img, title);
      card.onclick = () => openEntry(d);
      return card;
    }),
  );
}
$('query').oninput = search;
search();
// Wipe two fitted reference images. Read both original pixels, not the composite.
const wipe = $('wipe'),
  ctx = wipe.getContext('2d');
let generation = 0,
  images = [];
function paint() {
  if (images.length !== 2) return;
  const split = (wipe.width * Number($('split').value)) / 100;
  ctx.fillStyle = '#08141c';
  ctx.fillRect(0, 0, wipe.width, wipe.height);
  images.forEach(({ img, x, y, w, h }, i) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(i ? split : 0, 0, i ? wipe.width - split : split, wipe.height);
    ctx.clip();
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
  });
  ctx.fillStyle = '#ffe5a8';
  ctx.fillRect(split, 0, 2, wipe.height);
}
const pixel = document.createElement('canvas');
pixel.width = pixel.height = 1;
const probe = pixel.getContext('2d', { willReadFrequently: true });
function sample(x, y) {
  if (images.length !== 2) return;
  const pair = images.map(({ img, x: left, y: top, w, h }) => {
    const u = (x - left) / w,
      v = (y - top) / h;
    if (u < 0 || u >= 1 || v < 0 || v >= 1) return null;
    probe.drawImage(img, Math.floor(u * img.width), Math.floor(v * img.height), 1, 1, 0, 0, 1, 1);
    return [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3);
  });
  const hex = (c) => '#' + c.map((n) => n.toString(16).padStart(2, '0')).join('');
  $('reading').textContent = pair.includes(null)
    ? text('Outside shared image area', '不在两图重叠区域内')
    : `${hex(pair[0])} / ${hex(pair[1])} · ΔE₀₀ ${de00(...pair.map(toLab)).toFixed(2)}`;
}
async function loadPair() {
  const token = ++generation;
  const next = await Promise.all(
    ['a', 'b'].map(async (id) => {
      const img = new Image();
      img.src = preview($(id).value);
      await img.decode();
      const ratio = Math.min(wipe.width / img.width, wipe.height / img.height);
      const w = img.width * ratio,
        h = img.height * ratio;
      return { img, x: (wipe.width - w) / 2, y: (wipe.height - h) / 2, w, h };
    }),
  );
  if (token !== generation) return;
  images = next;
  paint();
  sample(wipe.width / 2, wipe.height / 2);
}
for (const id of ['a', 'b']) {
  data.forEach((d) => $(id).add(option(d)));
  $(id).onchange = loadPair;
}
$('a').value = 'ink';
$('b').value = 'works-slack';
$('split').oninput = paint;
wipe.onpointermove = (e) => {
  const box = wipe.getBoundingClientRect();
  const x = e.clientX - box.left;
  if (e.buttons) {
    $('split').value = (100 * x) / box.width;
    paint();
  }
  sample((x / box.width) * wipe.width, ((e.clientY - box.top) / box.height) * wipe.height);
};
new ResizeObserver(() => {
  wipe.width = wipe.clientWidth;
  wipe.height = wipe.clientHeight;
  loadPair();
}).observe(wipe);
// A WebGL failure must never prevent browsing or copying a prompt.
try {
  const { createViewer, styles } = await import('./scene.js');
  const viewer = createViewer($('viewport'));
  for (const key of Object.keys(styles)) $('model').add(option(byId.get(key)));
  $('model').value = Object.hasOwn(styles, params.get('model')) ? params.get('model') : 'clay';
  $('model').onchange = () => viewer.select($('model').value);
  $('model').onchange();
  $('pass').onchange = () => viewer.pass($('pass').value);
  $('reset').onclick = viewer.reset;
  let playing = false;
  $('play').onclick = () => {
    playing = !playing;
    viewer.play(playing);
    $('play').textContent = playing ? text('Pause', '暂停') : text('Play', '播放');
  };
} catch (e) {
  console.error(e);
  $('hint').textContent = text(
    'The viewer could not start. Check WebGL 2 and the browser console.',
    '模型未加载，请检查 WebGL 2 和浏览器控制台。',
  );
}
