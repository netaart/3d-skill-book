import json,re
from pathlib import Path
from collections import Counter
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'prompts.json').read_text(encoding='utf8'))
styles={'卡通渲染':'Toon','绘画渲染':'Painterly','实物材质':'Materials','写实与光影':'Lighting','像素与复古成像':'Retro','几何与图形':'Geometry','线稿与版画':'Linework'}
byid={x['id']:x for x in data}
assert len(data)==len(byid) and set(styles)==set(x['fam'] for x in data)
url='https://neta.art/w/jiyuan/3d/skill-book'
repo='netaart/3d-skill-book'
def link(x):return 'docs/'+styles[x['fam']]+'.md#'+x['id']
def save(f,s):(root/f).write_text(s.strip()+'\n',encoding='utf8')
for fam,en in styles.items():
 rows=[x for x in data if x['fam']==fam]; s=f'[← Home](../README.md) · [中文](../README.zh-CN.md)\n\n# {fam} · {en} ({len(rows)})\n\n'
 s+=' · '.join('[{name}](#{id})'.format(**x) for x in rows)+'\n\n'
 for x in rows:
  id=x['id']; assert re.fullmatch('[a-z0-9-]+',id) and (root/f'images/{id}.jpg').exists() and x['prompt'] and '```' not in x['prompt']
  credit=' · '.join([x['ref']]+x['authors'])
  s+=f'''<a name="{id}"></a>

## {x['name']}

[![{x['name']}](../images/{id}.jpg)]({url}?model={id})

[View in 3D · 旋转查看]({url}?model={id}) · {' / '.join(x['tags'])}

Inspiration · 灵感来源：{credit}

<details>
<summary>Copy prompt · 展开后点击代码块右上角复制</summary>

```text
{x['prompt']}
```

</details>

'''
 save(f'docs/{en}.md',s)
english={
 '宝石浅湾':'Jewel Cove','双塔墨绘':'Twin Towers in Ink','虎灯守渡':'Tiger Lantern at the Ferry',
 '微缩':'Miniature Island','迟到的星期日':'A Belated Sunday','萤灯深林':'Firefly Forest',
 '厚墨线手绘漫画':'Bold Ink Comics','节奏漫画赛璐璐':'Rhythmic Cel Shading',
 '美好年代油画奇幻':'Belle Époque Fantasy in Oils','星月夜':'Starry Night','墨林残枫':'Autumn Maples in Ink',
 '冰雪水晶':'Ice Crystals','雪景球':'Snow Globe','蜜卷灯屿':'Honey Roll Lantern Island',
 '雨夜森林惊悚':'Rainy Forest Thriller','冷灰单光源剪影':'Cool Gray Silhouettes','多层发光环境':'Layered Glow',
 '霓虹像素':'Neon Pixels','粗颗粒像素':'Chunky Pixels','像素与三维融合':'Pixel Art in 3D',
 '粗野主义':'Brutalism','黑白金线爵士':'Jazz in Black, White and Gold','矢量光绘':'Vector Light Painting',
 '铜版画':'Copperplate Engraving','黑绘陶器':'Black-Figure Pottery','湖区旅行版画':'Lake District Travel Print'
}
for zh in (True,False):
 def t(a,b):return a if zh else b
 def title(x):return x['name'] if zh else english[x['name']]
 switch='[英文版](README.md)' if zh else '[Chinese edition](README.zh-CN.md)'
 s=f'''[![{t('钟楼岛','Clocktower Island')}](images/cover.jpg)]({url})

# {t('钟楼百景','3D Skill Book')}

[![{t('收藏数','Stars')}](https://img.shields.io/github/stars/{repo}?style=social&label={t('%E6%94%B6%E8%97%8F','Stars')})](https://github.com/{repo}) ![{t('提示词','Prompts')}](https://img.shields.io/badge/{t('%E6%8F%90%E7%A4%BA%E8%AF%8D','prompts')}-{len(data)}-16796c) ![Three.js](https://img.shields.io/badge/Three.js-WebGL2-222222)

{switch} · [{t('在线画廊','Live gallery')}]({url}) · [{t('提示词数据','Prompt data')}](prompts.json) · [{t('参与贡献','Contribute')}](CONTRIBUTING.md)

{t('同一座钟楼，换一种画法，水面、屋顶和远山会怎样变化？这里收录了 '+str(len(data))+' 条中文 Three.js 场景提示词。每条都写明机位、几何比例、材质和首帧验收标准。','One clocktower island, '+str(len(data))+' ways to render it in Three.js. Each Chinese prompt describes the camera, geometry, materials and what to check in the first frame.')}

## {t('精选 · 点击图片查看提示词','Featured · Click a preview for its prompt')}

'''
 for keys in [['works-slack','ink','house-ginger'],['mini','pastel','house-fungi']]:
  items=[byid[k] for k in keys];s+=' | '.join(title(x) for x in items)+'\n:---: | :---: | :---:\n'+' | '.join(f"[![{title(x)}](images/{x['id']}.jpg)]({link(x)})" for x in items)+'\n'+' | '.join(f"[{t('查看三维场景','View in 3D')} ↗]({url}?model={x['id']})" for x in items)+'\n\n'
 s+=t('## 全部提示词','## All prompts')+'\n\n'+t('流派 | 数量 | 示例','Style | Count | Examples')+'\n---|---:|---\n'
 for fam,en in styles.items():
  rows=[x for x in data if x['fam']==fam];s+=f'[{t(fam,en)}](docs/{en}.md) | {len(rows)} | '+ ' · '.join(title(x) for x in rows[:3])+'\n'
 s+='\n'+t('''## 如何使用

1. 选一张图，展开提示词，复制整个代码块给能生成 HTML 的编程助手。
2. 在支持 WebGL 2 的浏览器运行输出。先用 390 × 844 检查首帧，再旋转 90° 看背面和倒影。
3. 与在线场景对照。先改机位和轮廓，再调光色。提示词按成片整理，并非原始生成记录，不保证逐像素复现。

## 署名与许可

感谢西西和各条目列出的灵感创作者。这里只收录提示词和预览，不含播放器或模型。''','''## How to use

1. Pick a preview, expand its prompt and copy the code block into a coding assistant that can produce HTML.
2. Run the result in a WebGL 2 browser. Check the first frame at 390 × 844, then orbit 90° to inspect the back and reflections.
3. Compare with the live scene. Adjust framing and silhouettes before lighting. These prompts were written from finished scenes, not original generation logs. Results will vary.

## Credits and licensing

Thanks to Xixi and the creators credited in each entry. This collection includes prompts and previews, not the player or models.''')+'\n\n'+t('审阅草案，尚未授予公开再分发许可。','Review draft. No redistribution license granted yet.')
 save('README.zh-CN.md' if zh else 'README.md',s)
