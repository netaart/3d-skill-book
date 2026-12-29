[← 首页](../README.zh-CN.md)

# 实物材质 (34)

[冰雪水晶](#house-ice) · [雪景球](#lab-snowglobe) · [蜜卷灯屿 · house-cream](#house-cream) · [果冻软糖](#house-gummy) · [苔藓森林](#house-moss) · [青花瓷](#house-porcelain) · [双拍岛 · paper](#paper) · [大漆漆器](#lab-lacquer) · [发条湾 · house-wood](#house-wood) · [羊毛毡](#folio-wool) · [手工定格布景](#harold) · [白纸雕塑](#papetura) · [彩绘玻璃](#house-stained) · [竹篾编织](#lab-bamboo) · [花信屿 · 星铃邮局 · house-petal](#house-petal) · [美国南方定格童话](#southmidnight) · [微缩](#mini) · [虎灯守渡 · house-ginger](#house-ginger) · [黏土](#clay) · [拼布绗缝](#house-quilt) · [金穗骑士集](#starbell-06) · [齿轮夜钟](#starbell-20) · [风纹珐琅](#starbell-30) · [花市游园](#starbell-32) · [午后模型镇](#starbell-40) · [锈管天街](#starbell-42) · [穹舱旧梦](#starbell-43) · [云海飞艇港](#starbell-44) · [空轨晨市](#starbell-45) · [双拍岛 · starbell-51](#starbell-51) · [虎灯守渡 · starbell-55](#starbell-55) · [蜜卷灯屿 · starbell-57](#starbell-57) · [发条湾 · starbell-58](#starbell-58) · [花信屿 · 星铃邮局 · starbell-64](#starbell-64)

<a name="house-ice"></a>

## 冰雪水晶 · `house-ice`

[![冰雪水晶](../images/house-ice.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-ice)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-ice) · 清冷 / 梦幻 / 明亮粉彩 / 日光

灵感来源：原创 · 十六种游戏世界

**参考技法** · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`snow109`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/snow109.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
snow109: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/snow109.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「冰雪水晶」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出落雪、冰裂晶面。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
明亮粉彩，日光，清冷、梦幻。材质与环境起始色：阴影 #13357B，亮部 #E9FFFF，强调色 #59DFFC，海水 #2763AA，天空 #598ED3。成图明暗对照色：#2C588D、#4D75A7、#6B91B9、#8FB3D5、#ACCCEA。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
屋顶与冰山共用一组浅蓝，岛的边缘几乎融进水面。棱线上的白光和裂纹把透明的形体重新拼了起来。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lab-snowglobe"></a>

## 雪景球 · `lab-snowglobe`

[![雪景球](../images/lab-snowglobe.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-snowglobe)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-snowglobe) · 梦幻 / 宁静 / 低饱和 / 日光

灵感来源：Sira《走进雪球》 等 3 件 · Sira · 轻若雨落

**参考技法** · [`dome95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L55) · [`snow109`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/snow109.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
dome95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L55
snow109: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/snow109.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「雪景球」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出弧光、飘雪。用透明球壳包住整座岛，边缘有一圈随视角移动的弧光。雪粒在球内缓慢回旋，避开钟面中心。
低饱和，日光，梦幻、宁静。材质与环境起始色：阴影 #223458，亮部 #F0FBFF，强调色 #CD4552，海水 #6499C0，天空 #162A59。成图明暗对照色：#162632、#2F4B6A、#74472B、#AF7349、#70A5C7。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
玻璃边沿的弧光先交代球壳，木底座再给出尺寸。细小的雪点穿过暗背景，整座岛仿佛刚被人轻轻摇过。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="house-cream"></a>

## 蜜卷灯屿 · `house-cream`

[![蜜卷灯屿](../images/house-cream.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-cream)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-cream) · 治愈 / 温暖 / 明亮粉彩 / 黄昏暖光

灵感来源：jiyuan《星铃屿》 · 蜜卷灯屿

**参考技法** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「蜜卷灯屿」。采用实物材质，以卷纸林冠 · 蜜糖夕照为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
橘红树冠围着一座奶白色的塔，背后的黄日像一枚圆纸片，弧形纸条一圈圈汇到水边。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用弯曲纸条和卷筒建立树冠、灯塔与圆山，边缘突出纸层厚度，低角度暖光刻画纤维和接触阴影。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#21515B、#468B88、#E88045、#F8D86E、#F8EBC3为主色，保持明亮粉彩，照明以黄昏暖光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="house-gummy"></a>

## 果冻软糖 · `house-gummy`

[![果冻软糖](../images/house-gummy.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-gummy)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-gummy) · 俏皮 / 治愈 / 明亮粉彩 / 日光

灵感来源：原创 · 十六种游戏世界

**参考技法** · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「果冻软糖」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出蜜桃、青柠、葡萄。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
明亮粉彩，日光，俏皮、治愈。材质与环境起始色：阴影 #E59C95，亮部 #FFE5C6，强调色 #F3936E，海水 #84C9C5，天空 #FFC9AF。成图明暗对照色：#95534F、#75AF2E、#D6A99A、#8FD0C4、#F9D4C8。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
果冻般的绿与桃红在屋檐下叠色。浅色水面透过边缘的高光，给厚实的塔身添了一层半透明的糖衣。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="house-moss"></a>

## 苔藓森林 · `house-moss`

[![苔藓森林](../images/house-moss.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-moss)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-moss) · 宁静 / 治愈 / 自然色 / 日光

灵感来源：原创 · 十六种游戏世界

**参考技法** · [`banks`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/banks.js#L23) · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
banks: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/banks.js#L23
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「苔藓森林」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出斑苔、林间碧潭。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
自然色，日光，宁静、治愈。材质与环境起始色：阴影 #122D2A，亮部 #BCD770，强调色 #708526，海水 #2D705A，天空 #AAC479。成图明暗对照色：#1B3927、#3B6448、#738C68、#93A884、#CBDBBB。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
苔色从石缝一直爬到屋顶，塔楼藏在层层深绿里。码头附近的一小点暖光，给视线留出了入口。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="house-porcelain"></a>

## 青花瓷 · `house-porcelain`

[![青花瓷](../images/house-porcelain.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-porcelain)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-porcelain) · 宁静 / 庄重 / 单色 / 限色 / 日光

灵感来源：原创 · 十六种游戏世界

**参考技法** · [`plumPrint`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plum106.js#L4) · [`finish95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
plumPrint: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plum106.js#L4
finish95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「青花瓷」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出折枝梅、莹润白釉。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
单色 / 限色，日光，宁静、庄重。材质与环境起始色：阴影 #083582，亮部 #FCFDF9，强调色 #1044A7，海水 #89C0DC，天空 #D5ECEA。成图明暗对照色：#182F6E、#6A91B7、#92ADC6、#B7C9D6、#FAFAEF。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.46、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
白釉上的蓝纹顺着屋檐转折，远山也像淡淡的一层釉下青花。水面把这套蓝白关系又翻印了一次。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="paper"></a>

## 双拍岛 · `paper`

[![双拍岛](../images/paper.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=paper)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=paper) · 俏皮 / 温暖 / 单色 / 限色 / 日光

灵感来源：jiyuan《星铃屿》 · 双拍岛

**参考技法** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「双拍岛」。采用实物材质，以红黑剪影 · 海鸟灯塔为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
象牙纸面上，一只黑白小犬与朱红灯塔背靠背。黑色环岸收紧轮廓，几只飞鸟把视线带回塔尖。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用扁圆与圆锥拼出小犬、塔楼和环形基座，保留两个体块之间的负形；海鸟沿岸线错相振翅，塔身明暗硬切。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#241C1A、#A85332、#E23F22、#E6C8A1、#F5EADB为主色，保持单色 / 限色，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="lab-lacquer"></a>

## 大漆漆器 · `lab-lacquer`

[![大漆漆器](../images/lab-lacquer.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-lacquer)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-lacquer) · 庄重 / 神秘 / 暗调 / 夜景

灵感来源：白蔹《漆间 · 大漆 3D 工坊》 · 白蔹

**参考技法** · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`goldLeaf`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
goldLeaf: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「大漆漆器」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出黑漆、朱砂、描金。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
暗调，夜景，庄重、神秘。材质与环境起始色：阴影 #140E18，亮部 #EF3A21，强调色 #B31412，海水 #42151A，天空 #100E18。成图明暗对照色：#30171A、#8E1B14、#522D2B、#67372E、#E59E4D。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
漆黑的墙面吞掉细节，转折处才露出窄窄的描金。朱砂屋顶在深红天空前，靠一圈反光分出轮廓。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="house-wood"></a>

## 发条湾 · `house-wood`

[![发条湾](../images/house-wood.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-wood)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-wood) · 温暖 / 俏皮 / 高饱和 / 日光

灵感来源：jiyuan《星铃屿》 · 发条湾

**参考技法** · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「发条湾」。采用实物材质，以彩漆圆顶 · 发条机芯为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
大大小小的窗孔嵌在鲜红塔身上。黄铜穹顶下绕着一圈深色齿轮，脚边是一艘小船。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用彩漆圆柱、拱窗、铆钉和齿轮搭出玩具工厂；齿环沿塔轴低速转动，蓝色背景与暖黄部件分开。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#202037、#B3352A、#F58F1A、#E8C641、#729AC9为主色，保持高饱和，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="folio-wool"></a>

## 羊毛毡 · `folio-wool`

[![羊毛毡](../images/folio-wool.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=folio-wool)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=folio-wool) · 温暖 / 治愈 / 自然色 / 日光

灵感来源：自制 · 3D 风格库

**参考技法** · [`cloth100`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L4) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
cloth100: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L4
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「羊毛毡」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出短绒、毛毡软瓦。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
自然色，日光，温暖、治愈。材质与环境起始色：阴影 #633849，亮部 #FFE6B3，强调色 #CC4C49，海水 #559298，天空 #F3B591。成图明暗对照色：#556C73、#AB716B、#4B97B0、#97B4C5、#FCE9C8。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
软瓦的边缘有细碎的绒毛，连石墙都像松软的毡片。粉红树冠和偏冷的蓝水把这种触感衬得更暖。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="harold"></a>

## 手工定格布景 · `harold`

[![手工定格布景](../images/harold.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=harold)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=harold) · 怀旧 / 温暖 / 自然色 / 日光

灵感来源：《Harold Halibut》

**参考技法** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「手工定格布景」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出木百叶、植绒草坪。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
自然色，日光，怀旧、温暖。材质与环境起始色：外墙 #F1CF9C，屋顶 #BC5933，梁柱 #734633，树冠 #637E3B，地面 #869043，灯光 #FFD377，高空 #83896F，雾 #E8D8AA，山 #757749，水 #38605C。成图明暗对照色：#2A4436、#596239、#8D744D、#CAB594、#E9D3B1。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
木百叶一层层叠在窗边，草坪像铺上了短绒。近处码头和远处的山都保留着手工布景的硬边。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="papetura"></a>

## 白纸雕塑 · `papetura`

[![白纸雕塑](../images/papetura.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=papetura)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=papetura) · 宁静 / 梦幻 / 低饱和 / 黄昏暖光

灵感来源：《Papetura》

**参考技法** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「白纸雕塑」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出暖白纸纤维、透光折痕。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
低饱和，黄昏暖光，宁静、梦幻。材质与环境起始色：天空 #BDA88D，雾 #FFF5D8，远山 #D8BFA2，水 #E4CFAD，阴影 #835B43，亮部 #FFF8E5。成图明暗对照色：#787573、#AE9077、#B7A897、#D6C5AD、#FEEEA3。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
暖白纸面只靠折痕区分屋瓦与塔身。逆光穿过薄边，叠得厚的地方便压出一层更深的茶色。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="house-stained"></a>

## 彩绘玻璃 · `house-stained`

[![彩绘玻璃](../images/house-stained.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-stained)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-stained) · 梦幻 / 庄重 / 高饱和 / 夜景

灵感来源：原创 · 十六种游戏世界

**参考技法** · [`finish95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118) · [`lead101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L24) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
finish95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118
lead101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L24
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「彩绘玻璃」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出铅条、宝石拼片。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
高饱和，夜景，梦幻、庄重。材质与环境起始色：阴影 #180F36，亮部 #FFE891，强调色 #F84243，海水 #1AA5AB，天空 #314297。成图明暗对照色：#17294B、#51496F、#8D5331、#885374、#F2B044。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
深色铅条把屋面分成宝石般的小片。落日穿过拼片，暖光从塔心一路落到紫蓝色水面。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lab-bamboo"></a>

## 竹篾编织 · `lab-bamboo`

[![竹篾编织](../images/lab-bamboo.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-bamboo)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-bamboo) · 温暖 / 怀旧 / 自然色 / 黄昏暖光

灵感来源：Gaudik《潮汕竹篾灯笼》 等 3 件 · Gaudik

**参考技法** · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「竹篾编织」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出交错竹篾、灯火。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
自然色，黄昏暖光，温暖、怀旧。材质与环境起始色：阴影 #533421，亮部 #FFE7A3，强调色 #E59B48，海水 #797044，天空 #54402C。成图明暗对照色：#135354、#6C592C、#28726E、#759988、#B09051。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
竹篾沿墙面交替穿插，密处压暗，疏处透光。屋檐下的暖黄把编织纹理一层层照了出来。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="house-petal"></a>

## 花信屿 · 星铃邮局 · `house-petal`

[![花信屿 · 星铃邮局](../images/house-petal.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-petal)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-petal) · 治愈 / 梦幻 / 明亮粉彩 / 日光

灵感来源：jiyuan《星铃屿》 · 花信屿 · 星铃邮局

**参考技法** · [`clayTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46) · [`clayTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
clayTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46
clayTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「花信屿 · 星铃邮局」。采用实物材质，以桃红树冠 · 糖果水岸为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
粉色灯塔和圆鼓鼓的花树像一排软糖。浅蓝水面把红色屋顶和绿色树叶拉成了短短的倒影。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用饱满圆角体块构建明黄码头、粉红灯塔、树冠与邮筒，水面横向短线稀疏错动，材质呈哑光糖衣质感。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#245569、#DA225C、#FF7FAB、#FBC745、#8EDBED为主色，保持明亮粉彩，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="southmidnight"></a>

## 美国南方定格童话 · `southmidnight`

[![美国南方定格童话](../images/southmidnight.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=southmidnight)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=southmidnight) · 怀旧 / 神秘 / 低饱和 / 黄昏暖光

灵感来源：《South of Midnight》

**参考技法** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「美国南方定格童话」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出落日、垂苔、木廊。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
低饱和，黄昏暖光，怀旧、神秘。材质与环境起始色：外墙 #D29B65，屋顶 #673337，梁柱 #543232，树冠 #7E6743，地面 #A06A44，灯光 #FFAF49，高空 #6D435F，雾 #FFAD57，山 #633D50，水 #8B4C3D。成图明暗对照色：#704639、#AE7051、#CEA992、#F6AE6D、#FCF9AA。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
落日把木廊和垂苔染成一层暖褐，水面反光沿栈桥铺开。屋檐下的暗部像舞台边缘的幕布。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="mini"></a>

## 微缩 · `mini`

[![微缩](../images/mini.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=mini)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=mini) · 治愈 / 温暖 / 自然色 / 日光

灵感来源：《Tiny Glade》《Dorfromantik》

**可运行示例** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读可运行示例（?model=mini）。按下面的入口复用建模与渲染代码，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「微缩」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出微距对焦、景深虚化。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
自然色，日光，治愈、温暖。成图明暗对照色：#115966、#8D7357、#568689、#8BB2B4、#BBE2E6。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
钟楼附近的石阶很清楚，前景和远处的山却一起变软。窄窄的清晰区域让海岛看起来像一件桌上模型。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="house-ginger"></a>

## 虎灯守渡 · `house-ginger`

[![虎灯守渡](../images/house-ginger.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-ginger)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-ginger) · 温暖 / 俏皮 / 高饱和 / 日光

灵感来源：jiyuan《星铃屿》 · 虎灯守渡

**参考技法** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「虎灯守渡」。采用实物材质，以虎纹纸灯 · 红绸渡口为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
一对虎灯守在红白相间的塔下。胭脂色长绸折出弯钩，末端轻得像剪纸。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用层叠纸片拼出虎头、眉纹、耳朵和灯罩，黑线勾边；两条绸带沿三维曲线展开，根部固定、末端随风弯折。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#281916、#992443、#E83C73、#EFB76F、#F8E8D4为主色，保持高饱和，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="clay"></a>

## 黏土 · `clay`

[![黏土](../images/clay.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=clay)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=clay) · 俏皮 / 温暖 / 自然色 / 日光

灵感来源：《Hylics 2》《The Dream Machine》

**可运行示例** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`clayTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46) · [`clayBoat`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L8) · [`clayPrint`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L11) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读可运行示例（?model=clay）。按下面的入口复用建模与渲染代码，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
clayTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46
clayBoat: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L8
clayPrint: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L11
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「黏土」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出手捏定格。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
自然色，日光，俏皮、温暖。成图明暗对照色：#726C58、#329090、#AC8F6F、#70B1AA、#D1D8C9。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
手捏的屋瓦边缘不完全齐整，塔身转角也略微发圆。柔和的漫反射把指尖压过的细小起伏留在表面。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="house-quilt"></a>

## 拼布绗缝 · `house-quilt`

[![拼布绗缝](../images/house-quilt.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-quilt)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-quilt) · 温暖 / 怀旧 / 自然色 / 日光

灵感来源：原创 · 十六种游戏世界

**参考技法** · [`cloth100`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L4) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
cloth100: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L4
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「拼布绗缝」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。实物材质，突出素麻墙面、大块绗缝。把小岛做成能拿在手里的微缩模型。用倒角接住侧光，檐下和石阶接缝留接触阴影。近看能辨认表面纹理，远景轻微失焦。
自然色，日光，温暖、怀旧。材质与环境起始色：阴影 #453356，亮部 #F9DBAC，强调色 #D9575F，海水 #409CAA，天空 #F5CA8E。成图明暗对照色：#6A3B30、#4C938B、#AF8E70、#8AB8A6、#D3D0B1。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用圆角几何和接触阴影分开构件，纹理按物体局部坐标采样。旋转时高光应沿倒角移动，不能把亮边画死在贴图上。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
大块布片顺着塔身拼接，针脚在屋瓦边缘留下细小阴影。素麻的底色把不同花纹缝在了同一幅画里。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="starbell-06"></a>

## 金穗骑士集 · `starbell-06`

[![金穗骑士集](../images/starbell-06.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-06)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-06) · 主题小岛 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 06 · 主题小岛

**参考技法** · [`land`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28) · [`shoreline`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L4) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
land: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28
shoreline: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L4
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「金穗骑士集」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
圆形浅滩围着金色穗丛与石塔，青蓝海面衬出赭橙色栈桥和旗帜。

【色彩与光照】
采用实物材质，光照以日光为主。参考图取色：#5F4B55、#AB6351、#4A95A4、#9E90A2、#CDAEA9。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-20"></a>

## 齿轮夜钟 · `starbell-20`

[![齿轮夜钟](../images/starbell-20.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-20)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-20) · 建筑重构 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 20 · 建筑重构 · V2

**参考技法** · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「齿轮夜钟」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
巨大白色钟盘靠在机芯后方，暗黄铜齿轮、管道与小钟楼层层咬合。

【色彩与光照】
采用实物材质，光照以夜景为主。参考图取色：#242A26、#564A37、#8B6D4A、#968B70、#D6DCD7。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-30"></a>

## 风纹珐琅 · `starbell-30`

[![风纹珐琅](../images/starbell-30.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-30)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-30) · 场景实验 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 30 · 场景实验

**参考技法** · [`goldLeaf`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
goldLeaf: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「风纹珐琅」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
奶白底色上，珐琅般的粉蓝、朱红与金色翅片环绕小屋，海浪卷成细密花纹。

【色彩与光照】
采用实物材质，光照以日光为主。参考图取色：#5F6472、#6A97A1、#58BDD7、#92AEAD、#EEECD8。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-32"></a>

## 花市游园 · `starbell-32`

[![花市游园](../images/starbell-32.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-32)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-32) · 场景实验 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 32 · 场景实验

**参考技法** · [`dress`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/shops.js#L23) · [`planter`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
dress: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/shops.js#L23
planter: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「花市游园」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
花市的小摊、缤纷伞面和树冠围成广场，从高处能看见蜿蜒的小路与摊位间隙。

【色彩与光照】
采用实物材质，光照以日光为主。参考图取色：#505348、#3B9BA0、#AB7282、#46A1A4、#EABB92。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-40"></a>

## 午后模型镇 · `starbell-40`

[![午后模型镇](../images/starbell-40.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-40)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-40) · 平行世界 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 40 · 平行世界 · V3

**参考技法** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「午后模型镇」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
午后阳光落在青绿屋顶和浅色台阶上，微缩小镇边缘向淡蓝远景柔和虚化。

【色彩与光照】
采用实物材质，光照以日光为主。参考图取色：#76775D、#65ADAB、#BEA658、#CAC59D、#C5D7D5。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-42"></a>

## 锈管天街 · `starbell-42`

[![锈管天街](../images/starbell-42.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-42)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-42) · 平行世界 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 42 · 平行世界 · V3

**参考技法** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「锈管天街」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
弯曲锈管缠住粉红屋顶的建筑，半空中的天街向外伸展，天空呈明亮青蓝色。

【色彩与光照】
采用实物材质，光照以日光为主。参考图取色：#634047、#679B9B、#66D2D4、#CAB199、#E7F4E4。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-43"></a>

## 穹舱旧梦 · `starbell-43`

[![穹舱旧梦](../images/starbell-43.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-43)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-43) · 平行世界 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 43 · 平行世界 · V3

**参考技法** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「穹舱旧梦」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
复古金属舱体与圆形观察窗层层叠放，几盏暖灯照亮暗绿的黄铜表面。

【色彩与光照】
采用实物材质，光照以夜景为主。参考图取色：#26332F、#354A44、#536051、#827D5E、#C4C29B。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-44"></a>

## 云海飞艇港 · `starbell-44`

[![云海飞艇港](../images/starbell-44.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-44)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-44) · 平行世界 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 44 · 平行世界 · V3

**参考技法** · [`dockCargo`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/dockCraft.js#L8) · [`airMail`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
dockCargo: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/dockCraft.js#L8
airMail: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「云海飞艇港」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
粉紫云海中浮着红顶飞艇港，甲板、系索与小飞艇沿码头向天空延伸。

【色彩与光照】
采用实物材质，光照以日光为主。参考图取色：#604451、#A97880、#A9ABCD、#CAB7D2、#EAD2D4。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-45"></a>

## 空轨晨市 · `starbell-45`

[![空轨晨市](../images/starbell-45.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-45)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-45) · 平行世界 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 45 · 平行世界 · V3

**参考技法** · [`dress`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/shops.js#L23) · [`airMail`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
dress: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/shops.js#L23
airMail: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「空轨晨市」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
浅色空轨与市集围绕钟楼盘绕，头顶飞艇穿过晨光，悬空平台下露出云层。

【色彩与光照】
采用实物材质，光照以日光为主。参考图取色：#574F46、#7589A8、#6698CF、#9FAEC9、#DCD3CE。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-51"></a>

## 双拍岛 · `starbell-51`

[![双拍岛](../images/starbell-51.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-51)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-51) · 03 号系列 / 实时 3D / 单色 / 限色 / 日光

灵感来源：jiyuan · 星铃屿 51 · 03 号系列 · A03

**参考技法** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「双拍岛」。采用实物材质，以红黑剪影 · 海鸟灯塔为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
象牙纸面上，一只黑白小犬与朱红灯塔背靠背。黑色环岸收紧轮廓，几只飞鸟把视线带回塔尖。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用扁圆与圆锥拼出小犬、塔楼和环形基座，保留两个体块之间的负形；海鸟沿岸线错相振翅，塔身明暗硬切。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#241C1A、#A85332、#E23F22、#E6C8A1、#F5EADB为主色，保持单色 / 限色，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-55"></a>

## 虎灯守渡 · `starbell-55`

[![虎灯守渡](../images/starbell-55.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-55)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-55) · 03 号系列 / 实时 3D / 高饱和 / 日光

灵感来源：jiyuan · 星铃屿 55 · 03 号系列 · E03

**参考技法** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「虎灯守渡」。采用实物材质，以虎纹纸灯 · 红绸渡口为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
一对虎灯守在红白相间的塔下。胭脂色长绸折出弯钩，末端轻得像剪纸。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用层叠纸片拼出虎头、眉纹、耳朵和灯罩，黑线勾边；两条绸带沿三维曲线展开，根部固定、末端随风弯折。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#281916、#992443、#E83C73、#EFB76F、#F8E8D4为主色，保持高饱和，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-57"></a>

## 蜜卷灯屿 · `starbell-57`

[![蜜卷灯屿](../images/starbell-57.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-57)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-57) · 03 号系列 / 实时 3D / 明亮粉彩 / 黄昏暖光

灵感来源：jiyuan · 星铃屿 57 · 03 号系列 · G03

**参考技法** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「蜜卷灯屿」。采用实物材质，以卷纸林冠 · 蜜糖夕照为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
橘红树冠围着一座奶白色的塔，背后的黄日像一枚圆纸片，弧形纸条一圈圈汇到水边。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用弯曲纸条和卷筒建立树冠、灯塔与圆山，边缘突出纸层厚度，低角度暖光刻画纤维和接触阴影。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#21515B、#468B88、#E88045、#F8D86E、#F8EBC3为主色，保持明亮粉彩，照明以黄昏暖光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-58"></a>

## 发条湾 · `starbell-58`

[![发条湾](../images/starbell-58.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-58)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-58) · 03 号系列 / 实时 3D / 高饱和 / 日光

灵感来源：jiyuan · 星铃屿 58 · 03 号系列 · H03

**参考技法** · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「发条湾」。采用实物材质，以彩漆圆顶 · 发条机芯为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
大大小小的窗孔嵌在鲜红塔身上。黄铜穹顶下绕着一圈深色齿轮，脚边是一艘小船。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用彩漆圆柱、拱窗、铆钉和齿轮搭出玩具工厂；齿环沿塔轴低速转动，蓝色背景与暖黄部件分开。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#202037、#B3352A、#F58F1A、#E8C641、#729AC9为主色，保持高饱和，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-64"></a>

## 花信屿 · 星铃邮局 · `starbell-64`

[![花信屿 · 星铃邮局](../images/starbell-64.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-64)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-64) · 72 岛精选 / 实时 3D / 明亮粉彩 / 日光

灵感来源：jiyuan · 星铃屿 64 · 72 岛精选 · R03

**参考技法** · [`clayTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46) · [`clayTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
clayTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46
clayTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「花信屿 · 星铃邮局」。采用实物材质，以桃红树冠 · 糖果水岸为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
粉色灯塔和圆鼓鼓的花树像一排软糖。浅蓝水面把红色屋顶和绿色树叶拉成了短短的倒影。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用饱满圆角体块构建明黄码头、粉红灯塔、树冠与邮筒，水面横向短线稀疏错动，材质呈哑光糖衣质感。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#245569、#DA225C、#FF7FAB、#FBC745、#8EDBED为主色，保持明亮粉彩，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>
