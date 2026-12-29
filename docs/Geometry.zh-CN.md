[← 首页](../README.zh-CN.md)

# 几何与图形 (15)

[粗野主义](#award-control) · [黑白金线爵士](#genesisnoir) · [矢量光绘](#vector) · [体素世界](#voxel) · [迷幻宇宙摇滚](#award-artful) · [螺夜航标 · works-laststar](#works-laststar) · [迷幻图案](#nine-pattern) · [青柠频率 · lowpoly](#lowpoly) · [平涂剪影夕照](#firewatch) · [碎面立体主义](#starbell-04) · [彩形剧场](#starbell-05) · [脉冲机芯](#starbell-25) · [潮汐地形册](#starbell-34) · [螺夜航标 · starbell-52](#starbell-52) · [青柠频率 · starbell-65](#starbell-65)

<a name="award-control"></a>

## 粗野主义 · `award-control`

[![粗野主义](../images/award-control.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=award-control)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=award-control) · 诡异 / 庄重 / 单色 / 限色 / 阴雨雾

灵感来源：《控制》

**参考技法** · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「粗野主义」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。几何与图形，突出潮汐巨构、工业引航艇。把建筑拆成轮廓清晰的几何体，共用有限的材质。用大块明暗分开塔身与背景，以小面积亮色强调钟面，水面用有节奏的短线表现。
单色 / 限色，阴雨雾，诡异、庄重。材质与环境起始色：阴影 #160F15，亮部 #BEB5AB，强调色 #FF1A12，海水 #50161B，天空 #B41210。成图明暗对照色：#171819、#E3170C、#4F5152、#8F8778、#CAB7AA。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,5.32,1.42)，方位 a=0.51、仰角 b=0.12（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.34/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先给屋顶、墙体、植被分配独立材质 ID，再按面法线改变色块明度，禁止抗锯齿以外的全屏模糊。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
大片灰墙只开了几道窄缝，阶梯把塔基一直推到海里。红日和近处的小艇，一远一近，衬出建筑的巨大尺度。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="genesisnoir"></a>

## 黑白金线爵士 · `genesisnoir`

[![黑白金线爵士](../images/genesisnoir.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=genesisnoir)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=genesisnoir) · 神秘 / 怀旧 / 暗调 / 夜景

灵感来源：《Genesis Noir》

**参考技法** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`goldLeaf`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
goldLeaf: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「黑白金线爵士」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。几何与图形，突出黑绒、金箔轮廓。把建筑拆成轮廓清晰的几何体，共用有限的材质。用大块明暗分开塔身与背景，以小面积亮色强调钟面，水面用有节奏的短线表现。
暗调，夜景，神秘、怀旧。材质与环境起始色：天空 #070710，雾 #252337，远山 #080815，水 #100F1A，阴影 #05050D，亮部 #F6CD75。成图明暗对照色：#090807、#312D25、#524628、#715B2D、#D7AB4F。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先给屋顶、墙体、植被分配独立材质 ID，再按面法线改变色块明度，禁止抗锯齿以外的全屏模糊。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
金线在黑底上时断时续，屋顶与倒影只剩几个发亮的转角。大片空白让眼睛自己接上没有画完的轮廓。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="vector"></a>

## 矢量光绘 · `vector`

[![矢量光绘](../images/vector.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=vector)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=vector) · 神秘 / 清冷 / 暗调 / 夜景

灵感来源：《几何战争 3》

**参考技法** · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「矢量光绘」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。几何与图形，突出青绿描光、暗水倒影。把建筑拆成轮廓清晰的几何体，共用有限的材质。用大块明暗分开塔身与背景，以小面积亮色强调钟面，水面用有节奏的短线表现。
暗调，夜景，神秘、清冷。材质与环境起始色：阴影 #030E16，亮部 #54FFCF，强调色 #FAFA87，海水 #007068，天空 #031124。成图明暗对照色：#03091A、#103746、#166A6F、#8E6E64、#55C4DC。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先给屋顶、墙体、植被分配独立材质 ID，再按面法线改变色块明度，禁止抗锯齿以外的全屏模糊。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
青绿细线沿着岛的外缘绕了一圈，墙面却几乎全黑。水中重复的轮廓比本体更松散，像一道信号回声。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="voxel"></a>

## 体素世界 · `voxel`

[![体素世界](../images/voxel.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=voxel)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=voxel) · 俏皮 / 自然色 / 日光

灵感来源：《Teardown》《Cloudpunk》

**参考技法** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「体素世界」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。几何与图形，突出方块钟楼、拼块帆船。把建筑拆成轮廓清晰的几何体，共用有限的材质。用大块明暗分开塔身与背景，以小面积亮色强调钟面，水面用有节奏的短线表现。
自然色，日光，俏皮。成图明暗对照色：#503935、#267495、#8E6D54、#7AA2A9、#ACC9D2。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先给屋顶、墙体、植被分配独立材质 ID，再按面法线改变色块明度，禁止抗锯齿以外的全屏模糊。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
树冠、塔顶和船帆都沿方格搭建。斜着看时，每一级台阶露出不同亮度，方块也能拼出弧形的海岸。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="award-artful"></a>

## 迷幻宇宙摇滚 · `award-artful`

[![迷幻宇宙摇滚](../images/award-artful.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=award-artful)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=award-artful) · 梦幻 / 热烈 / 高饱和 / 夜景

灵感来源：《The Artful Escape》

**参考技法** · [`neonSky`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130) · [`cloudFlash118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/bolt101.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
neonSky: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130
cloudFlash118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/bolt101.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「迷幻宇宙摇滚」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。几何与图形，突出星云、电光花火。把建筑拆成轮廓清晰的几何体，共用有限的材质。用大块明暗分开塔身与背景，以小面积亮色强调钟面，水面用有节奏的短线表现。
高饱和，夜景，梦幻、热烈。材质与环境起始色：阴影 #140E35，亮部 #C594FF，强调色 #FE367E，海水 #5128B2，天空 #1C0A4C。成图明暗对照色：#15102E、#8C1492、#6E2D34、#276A95、#FD75D4。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先给屋顶、墙体、植被分配独立材质 ID，再按面法线改变色块明度，禁止抗锯齿以外的全屏模糊。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
紫色星云在塔后翻涌，电光把几道尖锐的亮边投到海上。红色小岛夹在蓝紫之间，像舞台中央的一束追光。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="works-laststar"></a>

## 螺夜航标 · `works-laststar`

[![螺夜航标](../images/works-laststar.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-laststar)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-laststar) · 宁静 / 神秘 / 暗调 / 夜景

灵感来源：jiyuan《星铃屿》 · 螺夜航标

**参考技法** · [`swell`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114) · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
swell: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「螺夜航标」。采用几何与图形，以螺旋潮纹 · 银色航灯为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
塔脚的海浪一层一层卷起来，银白浪尖和夜空里的星带接在一起。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用螺旋带构建浪花与塔身的回廊，沿切面点缀珠光短线。固定海浪的根部，只沿脊线移动亮点，灯笼保留淡黄色。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#10132C、#2B3554、#657794、#B3BED7、#FFF4CC为主色，保持暗调，照明以夜景为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="nine-pattern"></a>

## 迷幻图案 · `nine-pattern`

[![迷幻图案](../images/nine-pattern.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=nine-pattern)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=nine-pattern) · 诡异 / 热烈 / 高饱和 / 日光

灵感来源：插画转 3D · 九种画法

**参考技法** · [`resonance`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L13) · [`ramp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L36) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
resonance: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L13
ramp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L36
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「迷幻图案」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。几何与图形，突出律动同心波。把建筑拆成轮廓清晰的几何体，共用有限的材质。用大块明暗分开塔身与背景，以小面积亮色强调钟面，水面用有节奏的短线表现。
高饱和，日光，诡异、热烈。材质与环境起始色：阴影 #260549，亮部 #FFFF59，强调色 #FF2474，海水 #5919C2，天空 #2C0E72。成图明暗对照色：#103347、#4F736A、#E94A4D、#70CE98、#F6CC6C。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先给屋顶、墙体、植被分配独立材质 ID，再按面法线改变色块明度，禁止抗锯齿以外的全屏模糊。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
一圈圈黑绿纹样从塔基向外扩散。屋顶的红色在远山处再次出现，让起伏的图案有了固定的中心。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lowpoly"></a>

## 青柠频率 · `lowpoly`

[![青柠频率](../images/lowpoly.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lowpoly)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lowpoly) · 治愈 / 宁静 / 自然色 / 日光

灵感来源：jiyuan《星铃屿》 · 青柠频率

**参考技法** · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「青柠频率」。采用几何与图形，以青柠草坡 · 复古天线为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
青柠色草团簇拥着一座橄榄绿信号塔，塔身的圆孔与一圈圈露台遥相呼应。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用切面清楚的草丘围住圆柱塔，深绿遮阳顶和黄绿色栏杆分层，天线细而直。固定主光，强化草丘与塔脚的接触阴影。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#20352A、#636E34、#B8D441、#EFCC91、#92B5AF为主色，保持自然色，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="firewatch"></a>

## 平涂剪影夕照 · `firewatch`

[![平涂剪影夕照](../images/firewatch.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=firewatch)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=firewatch) · 宁静 / 温暖 / 高饱和 / 黄昏暖光

灵感来源：《看火人》

**参考技法** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「平涂剪影夕照」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。几何与图形，突出落日、层叠山影。把建筑拆成轮廓清晰的几何体，共用有限的材质。用大块明暗分开塔身与背景，以小面积亮色强调钟面，水面用有节奏的短线表现。
高饱和，黄昏暖光，宁静、温暖。材质与环境起始色：天空 #DE5341，雾 #FFCE76，远山 #A34B48，水 #EA8251，阴影 #23223C，亮部 #FFD17B。成图明暗对照色：#2F3539、#4C7776、#AB8987、#F18959、#FAAD6D。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先给屋顶、墙体、植被分配独立材质 ID，再按面法线改变色块明度，禁止抗锯齿以外的全屏模糊。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
山影像剪纸一样逐层叠起，落日把水面染成橘色。塔尖竖在几道横向色带中间，打破了水平的节奏。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="starbell-04"></a>

## 碎面立体主义 · `starbell-04`

[![碎面立体主义](../images/starbell-04.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-04)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-04) · 渲染与几何 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 04 · 渲染与几何

**参考技法** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「碎面立体主义」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
橙色日轮被斜切的蓝黄块面围住，塔楼、船只与水面拆成密集的三角折面。

【色彩与光照】
采用几何与图形，光照以日光为主。参考图取色：#4A4F48、#46799A、#4E8EB4、#AF9158、#EBD49D。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-05"></a>

## 彩形剧场 · `starbell-05`

[![彩形剧场](../images/starbell-05.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-05)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-05) · 渲染与几何 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 05 · 渲染与几何

**参考技法** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`celRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
celRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「彩形剧场」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
钟楼像舞台中央的彩色积木，圆形日轮、几何山峦与花瓣状装饰分层排开。

【色彩与光照】
采用几何与图形，光照以日光为主。参考图取色：#474B59、#AA4745、#67A6B7、#E8B746、#C9BDB9。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-25"></a>

## 脉冲机芯 · `starbell-25`

[![脉冲机芯](../images/starbell-25.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-25)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-25) · 场景实验 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 25 · 场景实验

**参考技法** · [`resonance`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L13) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
resonance: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L13
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「脉冲机芯」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
机械钟盘与黑色导线嵌在荧绿色背景上，方格脉冲沿着平台与管道延伸。

【色彩与光照】
采用几何与图形，光照以夜景为主。参考图取色：#0A2B22、#326045、#46974F、#21D530、#B5C6AA。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-34"></a>

## 潮汐地形册 · `starbell-34`

[![潮汐地形册](../images/starbell-34.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-34)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-34) · 场景实验 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 34 · 场景实验

**参考技法** · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`ground`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L9) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
ground: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L9
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「潮汐地形册」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
层层绿色等高线从蓝色海水里升起，每层地形边缘有清楚的暗色切面。

【色彩与光照】
采用几何与图形，光照以日光为主。参考图取色：#405C4C、#1B91A9、#39CCC7、#A0AD79、#55D7CA。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-52"></a>

## 螺夜航标 · `starbell-52`

[![螺夜航标](../images/starbell-52.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-52)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-52) · 03 号系列 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 52 · 03 号系列 · B03

**参考技法** · [`swell`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114) · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
swell: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「螺夜航标」。采用几何与图形，以螺旋潮纹 · 银色航灯为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
塔脚的海浪一层一层卷起来，银白浪尖和夜空里的星带接在一起。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用螺旋带构建浪花与塔身的回廊，沿切面点缀珠光短线。固定海浪的根部，只沿脊线移动亮点，灯笼保留淡黄色。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#10132C、#2B3554、#657794、#B3BED7、#FFF4CC为主色，保持暗调，照明以夜景为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-65"></a>

## 青柠频率 · `starbell-65`

[![青柠频率](../images/starbell-65.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-65)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-65) · 72 岛精选 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 65 · 72 岛精选 · T04

**参考技法** · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「青柠频率」。采用几何与图形，以青柠草坡 · 复古天线为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
青柠色草团簇拥着一座橄榄绿信号塔，塔身的圆孔与一圈圈露台遥相呼应。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用切面清楚的草丘围住圆柱塔，深绿遮阳顶和黄绿色栏杆分层，天线细而直。固定主光，强化草丘与塔脚的接触阴影。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#20352A、#636E34、#B8D441、#EFCC91、#92B5AF为主色，保持自然色，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>
