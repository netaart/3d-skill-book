[← 首页](../README.zh-CN.md)

# 像素与复古成像 (12)

[霓虹像素](#neon) · [粗颗粒像素](#coarse) · [像素与三维融合](#hd2d) · [八位机像素](#bit8) · [复古三维](#retro) · [1-bit 抖动版画](#obradinn) · [像素](#pixel) · [霓虹像素海港](#hyperlight) · [掌机四色](#works-gameboy) · [云桥像素](#starbell-15) · [砖云群岛](#starbell-26) · [岩湾像素志](#starbell-39)

<a name="neon"></a>

## 霓虹像素 · `neon`

[![霓虹像素](../images/neon.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=neon)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=neon) · 热烈 / 神秘 / 高饱和 / 夜景

灵感来源：《Hyper Light Drifter》《Narita Boy》

**参考技法** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`neonSky`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
neonSky: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「霓虹像素」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。像素与复古成像，突出发光像素。先渲染到低分辨率缓冲区，再用最近邻放大。限制色阶，用有序抖动衔接明暗。水面高光以短像素簇逐帧闪动，保持钟面可辨。
高饱和，夜景，热烈、神秘。成图明暗对照色：#16154C、#521273、#294B8A、#7631B0、#F997E7。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
按视口等比例缩小离屏缓冲，关闭 mipmap，以 NearestFilter 放大；抖动矩阵对齐低分辨率网格，移动时检查像素边界。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
紫色的暗部保留了建筑轮廓，桃红高光以像素小块聚在近岸。倒影里的碎色比灯光本身更抢眼。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="coarse"></a>

## 粗颗粒像素 · `coarse`

[![粗颗粒像素](../images/coarse.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=coarse)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=coarse) · 怀旧 / 神秘 / 低饱和 / 阴雨雾

灵感来源：《The Last Door》《Undertale》

**参考技法** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`palette`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
palette: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「粗颗粒像素」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。像素与复古成像，突出雾港、低色阶块面。先渲染到低分辨率缓冲区，再用最近邻放大。限制色阶，用有序抖动衔接明暗。水面高光以短像素簇逐帧闪动，保持钟面可辨。
低饱和，阴雨雾，怀旧、神秘。材质与环境起始色：阴影 #392B53，亮部 #F9EDB1，强调色 #F08558，海水 #47A5AB，天空 #99D7D7。成图明暗对照色：#2A5564、#8E5439、#4A6E77、#688A96、#D2AD7A。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
按视口等比例缩小离屏缓冲，关闭 mipmap，以 NearestFilter 放大；抖动矩阵对齐低分辨率网格，移动时检查像素边界。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
雾把远山压成几段粗色带，近处的屋瓦则保留了方块边缘。退后看，零散的亮色刚好连成一条岸线。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="hd2d"></a>

## 像素与三维融合 · `hd2d`

[![像素与三维融合](../images/hd2d.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hd2d)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hd2d) · 怀旧 / 温暖 / 自然色 / 日光

灵感来源：《八方旅人 II》《三角战略》

**参考技法** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「像素与三维融合」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。像素与复古成像，突出五档色阶、微距景深。先渲染到低分辨率缓冲区，再用最近邻放大。限制色阶，用有序抖动衔接明暗。水面高光以短像素簇逐帧闪动，保持钟面可辨。
自然色，日光，怀旧、温暖。成图明暗对照色：#14566C、#904F39、#2B7489、#5296A7、#B2B5A7。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
按视口等比例缩小离屏缓冲，关闭 mipmap，以 NearestFilter 放大；抖动矩阵对齐低分辨率网格，移动时检查像素边界。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
近处的塔窗由细小色阶拼成，远山却被镜头柔化。像素边缘和微距景深同时出现，岛就有了玩具般的尺度。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="bit8"></a>

## 八位机像素 · `bit8`

[![八位机像素](../images/bit8.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=bit8)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=bit8) · 怀旧 / 俏皮 / 高饱和 / 日光

灵感来源：《铲子骑士》《VVVVVV》

**参考技法** · [`palette`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15) · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
palette: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「八位机像素」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。像素与复古成像，突出限色、块面。先渲染到低分辨率缓冲区，再用最近邻放大。限制色阶，用有序抖动衔接明暗。水面高光以短像素簇逐帧闪动，保持钟面可辨。
高饱和，日光，怀旧、俏皮。材质与环境起始色：阴影 #211842，亮部 #FFF1BB，强调色 #FF464D，海水 #1487E7，天空 #528CFF。成图明暗对照色：#2C4D89、#AC4E3C、#386EAF、#4894D4、#F2D093。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
按视口等比例缩小离屏缓冲，关闭 mipmap，以 NearestFilter 放大；抖动矩阵对齐低分辨率网格，移动时检查像素边界。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
海面只分几档蓝，岸线像台阶一样逐格转弯。屋顶的红色集中在少量像素里，缩小后反而更醒目。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="retro"></a>

## 复古三维 · `retro`

[![复古三维](../images/retro.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=retro)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=retro) · 怀旧 / 诡异 / 低饱和 / 日光

灵感来源：《SIGNALIS》《Crow Country》

**参考技法** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`indexed101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L51) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
indexed101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L51
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「复古三维」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。像素与复古成像，突出低清采样、色阶。先渲染到低分辨率缓冲区，再用最近邻放大。限制色阶，用有序抖动衔接明暗。水面高光以短像素簇逐帧闪动，保持钟面可辨。
低饱和，日光，怀旧、诡异。材质与环境起始色：阴影 #352954，亮部 #F5DDAC，强调色 #B05E54，海水 #45829A，天空 #A7A1CE。成图明暗对照色：#134B5C、#6B5850、#316774、#518694、#A6B7CF。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
按视口等比例缩小离屏缓冲，关闭 mipmap，以 NearestFilter 放大；抖动矩阵对齐低分辨率网格，移动时检查像素边界。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
山脊的折角和水面的色带都清晰可见。低精度采样把繁复的建筑压成小色块，留下早期三维画面的硬朗感。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="obradinn"></a>

## 1-bit 抖动版画 · `obradinn`

[![1-bit 抖动版画](../images/obradinn.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=obradinn)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=obradinn) · 神秘 / 怀旧 / 单色 / 限色 / 日光

灵感来源：《奥伯拉·丁的回归》

**参考技法** · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`cell81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L43) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
cell81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L43
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「1-bit 抖动版画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。像素与复古成像，突出双色印版、交错网点。先渲染到低分辨率缓冲区，再用最近邻放大。限制色阶，用有序抖动衔接明暗。水面高光以短像素簇逐帧闪动，保持钟面可辨。
单色 / 限色，日光，神秘、怀旧。材质与环境起始色：天空 #FAF4DF，雾 #FAF4DF，远山 #746550，水 #968B7B，阴影 #201610，亮部 #FAF4DF。成图明暗对照色：#393128、#635C51、#8D8779、#CEC8B6、#F3EDD8。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
按视口等比例缩小离屏缓冲，关闭 mipmap，以 NearestFilter 放大；抖动矩阵对齐低分辨率网格，移动时检查像素边界。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
只有墨黑和纸白，灰度全靠网点的疏密。山脊几乎一笔带过，近岸却堆满了细密的黑色刻痕。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="pixel"></a>

## 像素 · `pixel`

[![像素](../images/pixel.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=pixel)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=pixel) · 怀旧 / 俏皮 / 高饱和 / 日光

灵感来源：自制 · 星铃屿

**可运行示例** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读可运行示例（?model=pixel）。按下面的入口复用建模与渲染代码，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「像素」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。像素与复古成像，突出复古像素。先渲染到低分辨率缓冲区，再用最近邻放大。限制色阶，用有序抖动衔接明暗。水面高光以短像素簇逐帧闪动，保持钟面可辨。
高饱和，日光，怀旧、俏皮。成图明暗对照色：#0D5072、#906E71、#55A9D0、#EEC479、#B5EDEB。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
按视口等比例缩小离屏缓冲，关闭 mipmap，以 NearestFilter 放大；抖动矩阵对齐低分辨率网格，移动时检查像素边界。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
深蓝海面由短短的横线叠成，塔尖则沿像素格向上收窄。几块偏粉的树冠把小岛从冷色背景里分离出来。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="hyperlight"></a>

## 霓虹像素海港 · `hyperlight`

[![霓虹像素海港](../images/hyperlight.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hyperlight)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hyperlight) · 热烈 / 神秘 / 高饱和 / 夜景

灵感来源：《Hyper Light Drifter》

**参考技法** · [`palette`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15) · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
palette: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「霓虹像素海港」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。像素与复古成像，突出十六色、桃红树、断拱遗迹。先渲染到低分辨率缓冲区，再用最近邻放大。限制色阶，用有序抖动衔接明暗。水面高光以短像素簇逐帧闪动，保持钟面可辨。
高饱和，夜景，热烈、神秘。材质与环境起始色：天空 #453775，雾 #FF8796，远山 #393261，水 #254B76，阴影 #171632，亮部 #4CE4E7。成图明暗对照色：#19456D、#8E3674、#F14E8B、#35E2DE、#F0F6F9。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
按视口等比例缩小离屏缓冲，关闭 mipmap，以 NearestFilter 放大；抖动矩阵对齐低分辨率网格，移动时检查像素边界。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
桃红树冠与断拱共用一套有限的色阶。最亮的青色留给水面和墙角，废墟因此多了一层电子光泽。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="works-gameboy"></a>

## 掌机四色 · `works-gameboy`

[![掌机四色](../images/works-gameboy.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-gameboy)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-gameboy) · 怀旧 / 俏皮 / 单色 / 限色 / 日光

灵感来源：《Game Boy DMG-01 · 解剖图鉴》

**参考技法** · [`palette`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15) · [`indexed101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L51) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
palette: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15
indexed101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L51
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「掌机四色」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。像素与复古成像，突出豆绿四阶、点阵。先渲染到低分辨率缓冲区，再用最近邻放大。限制色阶，用有序抖动衔接明暗。水面高光以短像素簇逐帧闪动，保持钟面可辨。
单色 / 限色，日光，怀旧、俏皮。材质与环境起始色：阴影 #163B35，亮部 #D8E5A7，强调色 #40775B，海水 #97B96B，天空 #D8E5A7。成图明暗对照色：#163429、#517443、#6F914A、#9BBD4D、#E7F594。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
按视口等比例缩小离屏缓冲，关闭 mipmap，以 NearestFilter 放大；抖动矩阵对齐低分辨率网格，移动时检查像素边界。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
四档豆绿从浅到深排开，最深的一档只用来压住轮廓。交错的小点让水面在有限的灰阶里也能闪动。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="starbell-15"></a>

## 云桥像素 · `starbell-15`

[![云桥像素](../images/starbell-15.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-15)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-15) · 建筑重构 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 15 · 建筑重构 · V2

**参考技法** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「云桥像素」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
多层红瓦亭阁立在浮石之上，狭长吊桥伸向天边，青色云层用像素阶梯收边。

【色彩与光照】
采用像素与复古成像，光照以日光为主。参考图取色：#493F50、#92876A、#7CB1C4、#82B0C6、#91D1D5。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-26"></a>

## 砖云群岛 · `starbell-26`

[![砖云群岛](../images/starbell-26.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-26)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-26) · 场景实验 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 26 · 场景实验

**参考技法** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`neonSky`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
neonSky: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「砖云群岛」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
蓝紫天空下，砖块房屋、云朵和树冠都保留清楚的像素边缘，海面洒满细碎白点。

【色彩与光照】
采用像素与复古成像，光照以日光为主。参考图取色：#585253、#339ACF、#51A1E4、#A2AEFC、#C0C5BB。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-39"></a>

## 岩湾像素志 · `starbell-39`

[![岩湾像素志](../images/starbell-39.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-39)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-39) · 平行世界 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 39 · 平行世界 · V3

**参考技法** · [`land`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28) · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
land: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「岩湾像素志」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
从斜上方看棕色港湾，红顶小屋、木桥与岩块都有像素切边，暗水衬出暖色岸线。

【色彩与光照】
采用像素与复古成像，光照以日光为主。参考图取色：#192835、#1C5158、#615437、#A25B4B、#B1B183。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>
