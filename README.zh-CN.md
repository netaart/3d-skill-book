[![钟楼岛](images/cover.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN)

# 钟楼百景

[![收藏数](https://img.shields.io/github/stars/netaart/3d-skill-book?style=social&label=%E6%94%B6%E8%97%8F&cacheSeconds=300)](https://github.com/netaart/3d-skill-book) ![场景](https://img.shields.io/badge/%E5%9C%BA%E6%99%AF-165-16796c) ![Three.js](https://img.shields.io/badge/Three.js-WebGL2-222222)

[英文版](README.md) · [在线画廊](https://neta.art/app/3d-skill-book?lang=zh-CN) · [提示词数据](prompts.json) · [参与贡献](CONTRIBUTING.zh-CN.md) · [源码指南](src/README.zh-CN.md)

从重墨漫画到手工纸艺，探索 165 个可旋转的 Three.js 场景。共有 150 份不同的提示词，每份都有中文原文和英文译文。15 个星铃屿条目与对应的钟楼场景共用提示词。

[English JSON](prompts.en.json) · [中文原文 JSON](prompts.json) · [CC BY 4.0 / MIT](LICENSE)

每条提示词都附有[按场景匹配的源码](tools/references.py)，链接定位到具体函数。标注“参考技法”的条目只提供相关实现，不是该场景的完整源码。

## 运行源码版

[![本地实时渲染截图](src/preview.jpg)](src/README.zh-CN.md)

包含四组程序化建模、七个实时模式、可编辑的着色器、全部双语图鉴和参考图取色对比。使用 Python 3.10+ 和 WebGL 2 浏览器，无需密钥或安装前端依赖。

```sh
git clone https://github.com/netaart/3d-skill-book.git
cd 3d-skill-book
python3 -m http.server 8080 --bind 127.0.0.1
```

[打开本地示例](http://127.0.0.1:8080/src/?lang=zh-CN) · [渲染入口](src/scene.js) · [钟楼几何](src/world/tower.js) · [着色器](src/world/lens.js)

## 精选 · 点击图片查看提示词

宝石浅湾 | 双塔墨绘 | 虎灯守渡
:---: | :---: | :---:
[![宝石浅湾](images/works-slack.jpg)](docs/Toon.zh-CN.md#works-slack) | [![双塔墨绘](images/ink.jpg)](docs/Painterly.zh-CN.md#ink) | [![虎灯守渡](images/house-ginger.jpg)](docs/Materials.zh-CN.md#house-ginger)
[查看三维场景 ↗](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-slack) | [查看三维场景 ↗](https://neta.art/app/3d-skill-book?lang=zh-CN&model=ink) | [查看三维场景 ↗](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-ginger)

微缩 | 迟到的星期日 | 萤灯深林
:---: | :---: | :---:
[![微缩](images/mini.jpg)](docs/Materials.zh-CN.md#mini) | [![迟到的星期日](images/pastel.jpg)](docs/Painterly.zh-CN.md#pastel) | [![萤灯深林](images/house-fungi.jpg)](docs/Lighting.zh-CN.md#house-fungi)
[查看三维场景 ↗](https://neta.art/app/3d-skill-book?lang=zh-CN&model=mini) | [查看三维场景 ↗](https://neta.art/app/3d-skill-book?lang=zh-CN&model=pastel) | [查看三维场景 ↗](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-fungi)

## 全部提示词

流派 | 数量 | 示例
---|---:|---
[卡通渲染](docs/Toon.zh-CN.md) | 17 | 宝石浅湾 · 厚墨线手绘漫画 · 节奏漫画赛璐璐
[绘画渲染](docs/Painterly.zh-CN.md) | 27 | 美好年代油画奇幻 · 星月夜 · 墨林残枫
[实物材质](docs/Materials.zh-CN.md) | 34 | 冰雪水晶 · 雪景球 · 蜜卷灯屿
[写实与光影](docs/Lighting.zh-CN.md) | 49 | 雨夜森林惊悚 · 冷灰单光源剪影 · 多层发光环境
[像素与复古成像](docs/Retro.zh-CN.md) | 12 | 霓虹像素 · 粗颗粒像素 · 像素与三维融合
[几何与图形](docs/Geometry.zh-CN.md) | 15 | 粗野主义 · 黑白金线爵士 · 矢量光绘
[线稿与版画](docs/Linework.zh-CN.md) | 11 | 铜版画 · 黑绘陶器 · 湖区旅行版画

## 如何使用

1. 选一张图，展开提示词，复制整个代码块给能生成 HTML 的编程助手。
2. 在支持 WebGL 2 的浏览器运行输出。先用 390 × 844 检查首帧，再旋转 90° 看背面和倒影。
3. 与在线场景对照。先改机位和轮廓，再调光色。提示词按成片整理，并非原始生成记录，不保证逐像素复现。

## 署名与许可

感谢西西和各条目列出的灵感创作者。源码版复用了原项目的建模与渲染模块，不含完整线上播放器和外部模型包。

提示词、译文、预览图和文档采用 [CC BY 4.0](LICENSE)，自有示例代码和工具采用 [MIT](src/LICENSE)。请保留各条目原有署名，注明修改。第三方原作和商标不在授权范围内。
