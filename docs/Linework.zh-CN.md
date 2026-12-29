[← 首页](../README.zh-CN.md)

# 线稿与版画 (11)

[铜版画](#etch) · [黑绘陶器](#pottery) · [湖区旅行版画](#travel) · [蓝白线描漫画](#lab-blueink) · [哥特装饰线稿](#gothic) · [金色田野线描](#field) · [彩灯小犬 · pencil](#pencil) · [中世纪手抄本](#manuscript) · [弯月斜街](#starbell-12) · [白城负片](#starbell-33) · [彩灯小犬 · starbell-59](#starbell-59)

<a name="etch"></a>

## 铜版画 · `etch`

[![铜版画](../images/etch.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=etch)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=etch) · 怀旧 / 庄重 / 单色 / 限色 / 日光

灵感来源：自制 · 3D 风格库

**参考技法** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「铜版画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。线稿与版画，突出石墙排线、湖面断刻。轮廓粗、内线细，线条沿石墙和屋檐的转折排列。用线距而非平滑渐变表现明暗，远景减少笔画，纹理锁定在物体表面。
单色 / 限色，日光，怀旧、庄重。成图明暗对照色：#6D5A47、#988772、#B8A892、#D4C5AE、#F7E9CE。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用相邻像素的深度差找大轮廓、法线差找折线；排线按物体坐标采样，在阴影中加密，远处逐级淡出。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
山与海都留着纸的底色。近岸密集的排线压出石块的重量，远处几根断线就能勾出山腰。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="pottery"></a>

## 黑绘陶器 · `pottery`

[![黑绘陶器](../images/pottery.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=pottery)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=pottery) · 庄重 / 怀旧 / 单色 / 限色 / 黄昏暖光

灵感来源：《Apotheon》

**参考技法** · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「黑绘陶器」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。线稿与版画，突出赤陶、黑釉、碧海。轮廓粗、内线细，线条沿石墙和屋檐的转折排列。用线距而非平滑渐变表现明暗，远景减少笔画，纹理锁定在物体表面。
单色 / 限色，黄昏暖光，庄重、怀旧。材质与环境起始色：阴影 #201717，亮部 #DC763D，强调色 #F8BC68，海水 #21525A，天空 #D68C5F。成图明暗对照色：#2A1B19、#285658、#914F2E、#6A7864、#EFA567。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用相邻像素的深度差找大轮廓、法线差找折线；排线按物体坐标采样，在阴影中加密，远处逐级淡出。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
赤陶色把屋瓦与石墙连成整块，黑釉沿着转角压出暗边。远处的日光把陶土的暖色又映回海面。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="travel"></a>

## 湖区旅行版画 · `travel`

[![湖区旅行版画](../images/travel.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=travel)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=travel) · 宁静 / 怀旧 / 自然色 / 日光

灵感来源：插画转 3D · 九种画法

**参考技法** · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「湖区旅行版画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。线稿与版画，突出朱砂套色、装饰云带。轮廓粗、内线细，线条沿石墙和屋檐的转折排列。用线距而非平滑渐变表现明暗，远景减少笔画，纹理锁定在物体表面。
自然色，日光，宁静、怀旧。成图明暗对照色：#336F53、#B14E31、#6AB0C5、#ADC6B8、#F7DBA6。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用相邻像素的深度差找大轮廓、法线差找折线；排线按物体坐标采样，在阴影中加密，远处逐级淡出。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
红日、尖顶和白帆被简化成清楚的几何形。海水留出大片平整的蓝，像旅行海报里专门留给标题的位置。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lab-blueink"></a>

## 蓝白线描漫画 · `lab-blueink`

[![蓝白线描漫画](../images/lab-blueink.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-blueink)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-blueink) · 宁静 / 俏皮 / 单色 / 限色 / 日光

灵感来源：Sira《峡谷城》 · Sira

**参考技法** · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「蓝白线描漫画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。线稿与版画，突出钴蓝墨线、朱砂钟面。轮廓粗、内线细，线条沿石墙和屋檐的转折排列。用线距而非平滑渐变表现明暗，远景减少笔画，纹理锁定在物体表面。
单色 / 限色，日光，宁静、俏皮。材质与环境起始色：阴影 #123F87，亮部 #FFFEF5，强调色 #E03930，海水 #80BCEC，天空 #E8FAFF。成图明暗对照色：#AE1512、#758AAB、#96A6BC、#BAC6D5、#E8EAE6。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用相邻像素的深度差找大轮廓、法线差找折线；排线按物体坐标采样，在阴影中加密，远处逐级淡出。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
细蓝线把白墙切成许多小面，水面上的留白比线条更多。钟面的一点朱砂，是整张画最先被看见的地方。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="gothic"></a>

## 哥特装饰线稿 · `gothic`

[![哥特装饰线稿](../images/gothic.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=gothic)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=gothic) · 神秘 / 压抑 / 暗调 / 夜景

灵感来源：《空洞骑士》《空洞骑士：丝之歌》

**参考技法** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「哥特装饰线稿」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。线稿与版画，突出雨夜冷雾、银线尖塔。轮廓粗、内线细，线条沿石墙和屋檐的转折排列。用线距而非平滑渐变表现明暗，远景减少笔画，纹理锁定在物体表面。
暗调，夜景，神秘、压抑。成图明暗对照色：#0D1631、#192C52、#355187、#4C6EAA、#CED5E6。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用相邻像素的深度差找大轮廓、法线差找折线；排线按物体坐标采样，在阴影中加密，远处逐级淡出。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
银线只划过尖塔的边缘，细长的竖线一直向上收紧。下方弯曲的波纹和它形成了方向上的对照。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="field"></a>

## 金色田野线描 · `field`

[![金色田野线描](../images/field.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=field)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=field) · 温暖 / 宁静 / 自然色 / 日光

灵感来源：插画转 3D · 九种画法

**参考技法** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「金色田野线描」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。线稿与版画，突出赭色笔触、青绿山影。轮廓粗、内线细，线条沿石墙和屋檐的转折排列。用线距而非平滑渐变表现明暗，远景减少笔画，纹理锁定在物体表面。
自然色，日光，温暖、宁静。成图明暗对照色：#8B6B4F、#9ACCC3、#EFC452、#CECC8D、#F0F1D9。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用相邻像素的深度差找大轮廓、法线差找折线；排线按物体坐标采样，在阴影中加密，远处逐级淡出。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
赭色线条织成小岛的轮廓，青绿色山影则淡得像一层底稿。金黄的前景把视线轻轻推向红屋顶。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="pencil"></a>

## 彩灯小犬 · `pencil`

[![彩灯小犬](../images/pencil.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=pencil)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=pencil) · 怀旧 / 宁静 / 低饱和 / 日光

灵感来源：jiyuan《星铃屿》 · 彩灯小犬

**参考技法** · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「彩灯小犬」。采用线稿与版画，以铅笔瓦檐 · 犬形灯饰为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
纸白一直延伸到码头。褐色塔檐和粉色树梢由细碎铅笔线组成，转过一角就能看见岸边的小船。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用深棕细线交代木屋、塔楼、岸边小犬灯饰和船桅，暗部交叉排线；纸面留白，稀疏点染粉灰色树冠。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#342920、#7F6450、#AE957C、#E6C3B2、#FDFBF5为主色，保持低饱和，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="manuscript"></a>

## 中世纪手抄本 · `manuscript`

[![中世纪手抄本](../images/manuscript.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=manuscript)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=manuscript) · 庄重 / 神秘 / 自然色 / 日光

灵感来源：《Pentiment》《Inkulinati》

**参考技法** · [`manuscriptFrame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L24) · [`goldLeaf`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
manuscriptFrame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L24
goldLeaf: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「中世纪手抄本」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。线稿与版画，突出金箔、群青朱砂。轮廓粗、内线细，线条沿石墙和屋檐的转折排列。用线距而非平滑渐变表现明暗，远景减少笔画，纹理锁定在物体表面。
自然色，日光，庄重、神秘。材质与环境起始色：阴影 #392440，亮部 #F9E4AF，强调色 #B62D24，海水 #215788，天空 #DCB260。成图明暗对照色：#1B3176、#50714E、#918F6D、#B2B296、#EBD9B2。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用相邻像素的深度差找大轮廓、法线差找折线；排线按物体坐标采样，在阴影中加密，远处逐级淡出。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
群青色海面衬着金箔般的屋瓦，朱砂只落在少数转角。小岛像一枚绘在手抄本页边的装饰首字母。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="starbell-12"></a>

## 弯月斜街 · `starbell-12`

[![弯月斜街](../images/starbell-12.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-12)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-12) · 主题小岛 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 12 · 主题小岛

**参考技法** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`medium`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
medium: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「弯月斜街」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
弯月照着倾斜的木屋和尖顶，黑白窗格与雪地形成强烈明暗反差。

【色彩与光照】
采用线稿与版画，光照以夜景为主。参考图取色：#181A21、#3C424D、#525760、#777F88、#D1D6DC。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-33"></a>

## 白城负片 · `starbell-33`

[![白城负片](../images/starbell-33.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-33)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-33) · 场景实验 / 实时 3D / 单色 / 限色 / 日光

灵感来源：jiyuan · 星铃屿 33 · 场景实验

**参考技法** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「白城负片」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
白色城墙从黑色负形中凸显，拱门与塔楼只留细线和断开的轮廓。

【色彩与光照】
采用线稿与版画，光照以日光为主。参考图取色：#020202、#5F5F5F、#ABABAB、#ECECEC、#F4F4F4。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-59"></a>

## 彩灯小犬 · `starbell-59`

[![彩灯小犬](../images/starbell-59.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-59)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-59) · 72 岛精选 / 实时 3D / 低饱和 / 日光

灵感来源：jiyuan · 星铃屿 59 · 72 岛精选 · K01

**参考技法** · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「彩灯小犬」。采用线稿与版画，以铅笔瓦檐 · 犬形灯饰为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
纸白一直延伸到码头。褐色塔檐和粉色树梢由细碎铅笔线组成，转过一角就能看见岸边的小船。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用深棕细线交代木屋、塔楼、岸边小犬灯饰和船桅，暗部交叉排线；纸面留白，稀疏点染粉灰色树冠。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#342920、#7F6450、#AE957C、#E6C3B2、#FDFBF5为主色，保持低饱和，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>
