import json,re
from pathlib import Path
from references import RUNNABLE, prefix
root=Path(__file__).resolve().parents[1]
data=json.loads((root/'prompts.json').read_text(encoding='utf8'))
styles={'卡通渲染':'Toon','绘画渲染':'Painterly','实物材质':'Materials','写实与光影':'Lighting','像素与复古成像':'Retro','几何与图形':'Geometry','线稿与版画':'Linework'}
byid={x['id']:x for x in data}
assert len(data)==len(byid) and set(styles)==set(x['fam'] for x in data)
app='https://neta.art/app/3d-skill-book'
repo='netaart/3d-skill-book'
def link(x):return 'docs/'+styles[x['fam']]+suffix+'#'+x['id']
def check_english(name, text):
 if re.search(r'[㐀-鿿　-〿！-｠]', text):
  raise ValueError(f'Non-English text or fullwidth punctuation in {name}')
def save(f,s):
 if not f.endswith('.zh-CN.md'):check_english(f,s)
 (root/f).write_text(s.strip()+'\n',encoding='utf8')
check_english('prompts.en.json',(root/'prompts.en.json').read_text(encoding='utf8'))
translations=json.loads((root/'prompts.en.json').read_text(encoding='utf8'))
assert [x['id'] for x in data]==[x['id'] for x in translations]
english={x['id']:x for x in translations}
for x in data:
 en=english[x['id']]
 assert x['colors']==en['colors'] and len(x['authors'])==len(en['authors']) and en['ref']
 assert en['prompt'] and '```' not in en['prompt'] and not re.search('[一-龥]',en['prompt'])
 assert re.findall(r'#[A-Fa-f0-9]{6}',x['prompt'])==re.findall(r'#[A-Fa-f0-9]{6}',en['prompt'])
 assert x['prompt'].count('【')==len(re.findall(r'^\[[^\n]+\]$',en['prompt'],re.M))
unique=len(set(x['prompt'] for x in data))
assert unique==len(set(x['prompt'] for x in translations))
def image(k):return f'images/{k}.'+('webp' if (root/f'images/{k}.webp').is_file() else 'jpg')
for zh in (True,False):
 def t(a,b):return a if zh else b
 def entry(x):return x if zh else english[x['id']]
 def title(x):return entry(x)['name']
 suffix=t('.zh-CN.md','.md')
 url=app+'?lang='+t('zh-CN','en')
 for fam,en in styles.items():
  rows=[x for x in data if x['fam']==fam]; s=f'[← {t("首页","Home")}](../README{suffix})\n\n# {t(fam,en)} ({len(rows)})\n\n'
  s+=' · '.join(f"[{title(x)}{(' · '+x['id']) if sum(title(y)==title(x) for y in rows)>1 else ''}](#{x['id']})" for x in rows)+'\n\n'
  for x in rows:
   id=x['id']; assert re.fullmatch('[a-z0-9-]+',id) and (root/image(id)).is_file() and x['prompt'] and '```' not in x['prompt']
   refs=prefix(id,zh)
   if not entry(x)['prompt'].startswith(refs):
    raise ValueError(f'Run python3 tools/references.py to sync references for {id}')
   reference_links=' · '.join(f'[`{fn}`]({url_})' for fn,url_ in (line.split(': ',1) for line in refs.strip().splitlines()[1:]))
   reference_type=t('可运行示例','Runnable example') if id in RUNNABLE else t('参考技法','Related techniques')
   credit=' · '.join([entry(x)['ref']]+[a for a in entry(x)['authors'] if zh or a not in entry(x)['ref']])
   s+=f'''<a name="{id}"></a>

## {title(x)} · `{id}`

[![{title(x)}](../{image(id)})]({url}&model={id})

[{t('旋转查看','View in 3D')}]({url}&model={id}) · {' / '.join(entry(x)['tags'])}

{t('灵感来源：','Inspiration: ')}{credit}

**{reference_type}** · {reference_links}

<details>
<summary>{t('展开后点击代码块右上角复制','Show English prompt · Copy from the code block')}</summary>

```text
{entry(x)['prompt']}
```

</details>

'''
  save(f'docs/{en}{suffix}',s)
 switch='[英文版](README.md)' if zh else '[Chinese edition](README.zh-CN.md)'
 s=f'''[![{t('钟楼岛','Clocktower Island')}](images/cover.jpg)]({url})

# {t('钟楼百景','3D Skill Book')}

[![{t('收藏数','Stars')}](https://img.shields.io/github/stars/{repo}?style=social&label={t('%E6%94%B6%E8%97%8F','Stars')}&cacheSeconds=300)](https://github.com/{repo}) ![{t('场景','Scenes')}](https://img.shields.io/badge/{t('%E5%9C%BA%E6%99%AF','scenes')}-{len(data)}-16796c) ![Three.js](https://img.shields.io/badge/Three.js-WebGL2-222222)

{switch} · [{t('在线画廊','Live gallery')}]({url}) · [{t('提示词数据','Prompt data')}]({t('prompts.json','prompts.en.json')}) · [{t('参与贡献','Contribute')}](CONTRIBUTING{suffix}) · [{t('源码指南','Source guide')}](src/README{suffix})

{t(f'从重墨漫画到手工纸艺，探索 {len(data)} 个可旋转的 Three.js 场景。共有 {unique} 份不同的提示词，每份都有中文原文和英文译文。{len(data)-unique} 个星铃屿条目与对应的钟楼场景共用提示词。',f'Explore {len(data)} orbitable Three.js scenes, from bold ink to paper craft. All {unique} distinct prompts are available in English and Chinese. {len(data)-unique} Starbell entries reuse the prompts of their matching clocktower scenes.')}

[English JSON](prompts.en.json) · [{t('中文原文 JSON','Chinese JSON')}](prompts.json) · [CC BY 4.0 / MIT](LICENSE)

{t('每条提示词都附有[按场景匹配的源码](tools/references.py)，链接定位到具体函数。标注“参考技法”的条目只提供相关实现，不是该场景的完整源码。','Each prompt links to [scene-specific source references](tools/references.py) at the relevant declarations. “Related techniques” points to reusable code, not a complete implementation of that scene.')}

## {t('运行源码版','Run the source edition')}

[![{t('本地实时渲染截图','Local WebGL renders')}](src/preview.jpg)](src/README{suffix})

{t('包含四组程序化建模、七个实时模式、可编辑的着色器、全部双语图鉴和参考图取色对比。使用 Python 3.10+ 和 WebGL 2 浏览器，无需密钥或安装前端依赖。','Four procedural builds, seven live modes, editable shaders, the full bilingual gallery and a reference-image color lab. Requires Python 3.10+ and a WebGL 2 browser. No API key or frontend install.')}

```sh
git clone https://github.com/netaart/3d-skill-book.git
cd 3d-skill-book
python3 -m http.server 8080 --bind 127.0.0.1
```

[{t('打开本地示例','Open the local viewer')}](http://127.0.0.1:8080/src/?lang={t('zh-CN','en')}) · [{t('渲染入口','Scene entry')}](src/scene.js) · [{t('钟楼几何','Clocktower geometry')}](src/world/tower.js) · [{t('着色器','Shaders')}](src/world/lens.js)

## {t('精选 · 点击图片查看提示词','Featured · Click a preview for its prompt')}

'''
 for keys in [['works-slack','ink','house-ginger'],['mini','pastel','house-fungi']]:
  items=[byid[k] for k in keys];s+=' | '.join(title(x) for x in items)+'\n:---: | :---: | :---:\n'+' | '.join(f"[![{title(x)}]({image(x['id'])})]({link(x)})" for x in items)+'\n'+' | '.join(f"[{t('查看三维场景','View in 3D')} ↗]({url}&model={x['id']})" for x in items)+'\n\n'
 s+=t('## 全部提示词','## All prompts')+'\n\n'+t('流派 | 数量 | 示例','Style | Count | Examples')+'\n---|---:|---\n'
 for fam,en in styles.items():
  rows=[x for x in data if x['fam']==fam];s+=f'[{t(fam,en)}](docs/{en}{suffix}) | {len(rows)} | '+ ' · '.join(title(x) for x in rows[:3])+'\n'
 s+='\n'+t('''## 如何使用

1. 选一张图，展开提示词，复制整个代码块给能生成 HTML 的编程助手。
2. 在支持 WebGL 2 的浏览器运行输出。先用 390 × 844 检查首帧，再旋转 90° 看背面和倒影。
3. 与在线场景对照。先改机位和轮廓，再调光色。提示词按成片整理，并非原始生成记录，不保证逐像素复现。

## 署名与许可

感谢西西和各条目列出的灵感创作者。源码版复用了原项目的建模与渲染模块，不含完整线上播放器和外部模型包。''','''## How to use

1. Pick a preview, expand its prompt and copy the code block into a coding assistant that can produce HTML.
2. Run the result in a WebGL 2 browser. Check the first frame at 390 × 844, then orbit 90° to inspect the back and reflections.
3. Compare with the live scene. Adjust framing and silhouettes before lighting. These prompts were written from finished scenes, not original generation logs. Results will vary.

## Credits and licensing

Thanks to Xixi and the creators credited in each entry. The source edition reuses production modeling and rendering modules. The full hosted player and external model packs are not included.''')+'\n\n'+t('提示词、译文、预览图和文档采用 [CC BY 4.0](LICENSE)，自有示例代码和工具采用 [MIT](src/LICENSE)。请保留各条目原有署名，注明修改。第三方原作和商标不在授权范围内。','Prompts, translations, previews and documentation: [CC BY 4.0](LICENSE). Original sample code and tools: [MIT](src/LICENSE). Retain entry credits and indicate changes. Third-party source works and trademarks are excluded.')
 save('README.zh-CN.md' if zh else 'README.md',s)

for doc in [root/'LICENSE',root/'tools/LICENSE',*root.rglob('*.md')]:
 if not doc.name.endswith('.zh-CN.md'):
  check_english(doc,doc.read_text(encoding='utf8'))
