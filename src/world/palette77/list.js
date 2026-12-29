// Stable indices start at 14; the first fourteen worlds retain their original ids.
// wall / roof / structure / crown / ground / lamp / high sky / mist / mountain / water
export const atlas = [
  [
    'ds2',
    '科幻荒原写实',
    '雨蚀补给站',
    '9d9990 464c50 343a40 555841 77735d ffa636 485565 c0c5c7 404b53 36434b',
  ],
  [
    'wukong',
    '东方神话写实',
    '古松 · 灰瓦 · 山雾',
    'b59771 393e47 603322 4d5942 ac8749 ffb33b 9a9181 eee2ca 716f72 71695a',
  ],
  [
    'harold',
    '手工定格布景',
    '木百叶 · 植绒草坪',
    'f1cf9c bc5933 734633 637e3b 869043 ffd377 83896f e8d8aa 757749 38605c',
  ],
  [
    'clair',
    '美好年代油画奇幻',
    '蔷薇 · 暖金油画',
    'f6cf96 913b31 593728 9e2338 b07a36 ffe38a d88866 ffe3a0 b77b59 9d6657',
  ],
  [
    'hifirush',
    '节奏漫画赛璐璐',
    '半调网点 · 速度线',
    'ffebc7 f04321 202340 80c839 a9d625 ffe02c 1380de 87e8ff 1264a5 1675ba',
  ],
  [
    'cocoon',
    '异星生物光滑',
    '螺旋蜡壳 · 悬垂花巢',
    'd4a085 8c4454 482437 965362 92596c ffbe60 363963 ebb9ab 54486a 364768',
  ],
  [
    'southmidnight',
    '美国南方定格童话',
    '落日 · 垂苔 · 木廊',
    'd29b65 673337 543232 7e6743 a06a44 ffaf49 6d435f ffad57 633d50 8b4c3d',
  ],
  [
    'psychonauts',
    '夸张怪诞卡通',
    '歪斜屋脊 · 螺旋树',
    'f2cd91 c7562b 753f29 9ca129 a2ab5b ffc05c 589cce ffe4b9 638b9f 397e9d',
  ],
  [
    'ittakestwo',
    '皮克斯式电影卡通',
    '陶瓦花箱 · 柔和反光',
    'ffdfa2 e65a28 874531 72ac38 8ab943 ffcd5b 61b1ef ffead2 86aba8 3bafba',
  ],
  [
    'ghost',
    '风与草的写意写实',
    '红枫 · 芒草 · 暮风',
    'dab381 2c2930 482725 c5301c c48b47 ff8831 803f61 ffc27a 5e3849 884338',
  ],
  [
    'botw',
    '水彩赛璐璐原野',
    '草海 · 雾蓝山峦',
    'fff1c4 dd7046 604036 78ac49 afcb4a fce58a 52b3f4 ddf4ee 6696bc 2c9cd1',
  ],
  [
    'disco',
    '油画等距',
    '旧港 · 厚涂刮刀',
    'c1b8a1 484f49 493932 8f6934 918055 f6c47a 73766e c9bc9b 505b58 526763',
  ],
  [
    'concretegenie',
    '夜光涂鸦精灵',
    '发光花藤 · 雨幕',
    '585462 263149 322a42 324039 434644 ffb144 191b39 68667a 292e41 20263b',
  ],
  [
    'hauntii',
    '单色霓虹灵魂',
    '炭笔 · 星座 · 幽灵',
    '706f79 25232c 262332 403d4a 59535c 69f7fb 100e21 898294 302a40 373647',
  ],
].map(([key, name, note, hex], i) => ({
  key,
  name,
  note,
  id: i + 14,
  colors: hex.split(' ').map((s) => parseInt(s, 16)),
}));
