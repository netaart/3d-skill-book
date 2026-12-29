[← 首页](../README.zh-CN.md)

# 卡通渲染 (17)

[宝石浅湾](#works-slack) · [厚墨线手绘漫画](#hades) · [节奏漫画赛璐璐](#hifirush) · [橡皮管动画](#rubber) · [赛璐璐海浪](#works-inktide) · [双色版画](#lab-twotone) · [水彩赛璐璐原野](#botw) · [晴空飞行节](#sky-regatta) · [冲浪漫画](#surf) · [强色漫画](#bold) · [皮克斯式电影卡通](#ittakestwo) · [夸张怪诞卡通](#psychonauts) · [赛璐璐 · cel](#cel) · [赛璐璐 · starbell-01](#starbell-01) · [美漫印刷](#starbell-03) · [橘汽水天文馆](#starbell-10) · [泡泡镇广场](#starbell-35)

<a name="works-slack"></a>

## 宝石浅湾 · `works-slack`

[![宝石浅湾](../images/works-slack.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-slack)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-slack) · 治愈 / 宁静 / 高饱和 / 日光

灵感来源：《浅水垂钓 · Slackwater》

**参考技法** · [`bedTile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59) · [`coast95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L52) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
bedTile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59
coast95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L52
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「宝石浅湾」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出浅滩焦散、砖红屋顶。让青绿浅水透出沙床，用两层错速波纹在水底投出游移的亮斑。砖红瓦顶是最醒目的暖色，码头附近保留一片安静的水面。
高饱和，日光，治愈、宁静。材质与环境起始色：阴影 #185060，亮部 #FFF3DC，强调色 #DE5A3A，海水 #38D6BA，天空 #4FA3E8。成图明暗对照色：#106679、#907152、#93B8B5、#EDAF72、#E7FCFA。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
浅水里的亮斑一直延伸到石阶边缘。屋顶只占画面的一小块，却靠砖红与水绿的反差，把视线从海湾深处拉回钟楼。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="hades"></a>

## 厚墨线手绘漫画 · `hades`

[![厚墨线手绘漫画](../images/hades.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hades)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hades) · 热烈 / 神秘 / 暗调 / 夜景

灵感来源：《哈迪斯》

**参考技法** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`editions81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L5) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
editions81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L5
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「厚墨线手绘漫画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出浓墨、暗部排线。以浓墨压住背光面，沿墙面转折叠加粗细不一的排线。用一线火色轮廓光切开塔尖和夜空，火星从窗下缓慢升起。
暗调，夜景，热烈、神秘。材质与环境起始色：天空 #E3A055，雾 #FFDB93，远山 #934548，水 #20737A，阴影 #231631，亮部 #FFBF65。成图明暗对照色：#1B344F、#B22B37、#294F6A、#8C7368、#CEAD77。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
深蓝的山影一层压着一层，红屋顶从墨线里探出来。墙角的排线顺着转折变密，几块亮石阶就显得格外锋利。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="hifirush"></a>

## 节奏漫画赛璐璐 · `hifirush`

[![节奏漫画赛璐璐](../images/hifirush.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hifirush)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hifirush) · 热烈 / 俏皮 / 高饱和 / 日光

灵感来源：《Hi-Fi Rush》

**参考技法** · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`atlas`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/list.js#L3) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
atlas: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/list.js#L3
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「节奏漫画赛璐璐」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出半调网点、速度线。把半调网点限制在中间调。镜头加速时在画面边缘拉出短促的速度线，停下时收回，避免遮挡钟面。
高饱和，日光，热烈、俏皮。材质与环境起始色：外墙 #FFEBC7，屋顶 #F04321，梁柱 #202340，树冠 #80C839，地面 #A9D625，灯光 #FFE02C，高空 #1380DE，雾 #87E8FF，山 #1264A5，水 #1675BA。成图明暗对照色：#325049、#FA4C2B、#1190D4、#90D12C、#F6F7F6。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
留意从画面边缘冲向塔尖的速度线。高亮的黄绿树冠和蓝色浪纹交替出现，把小岛切成一拍一拍的色块。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="rubber"></a>

## 橡皮管动画 · `rubber`

[![橡皮管动画](../images/rubber.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=rubber)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=rubber) · 俏皮 / 怀旧 / 单色 / 限色 / 日光

灵感来源：《茶杯头》《MOUSE: P.I. For Hire》

**可运行示例** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`rubberTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/rubberTown.js#L41) · [`pulse`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/chorus.js#L153) · [`rubberReel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/reel.js#L8) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读可运行示例（?model=rubber）。按下面的入口复用建模与渲染代码，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
rubberTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/rubberTown.js#L41
pulse: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/chorus.js#L153
rubberReel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/reel.js#L8
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「橡皮管动画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出彩色 / 黑白、老胶片。用略有抖动的墨色外轮廓和弹性摆动的桅杆表现手绘动画。增加轻微胶片闪烁，可在彩色与黑白之间切换。
单色 / 限色，日光，俏皮、怀旧。成图明暗对照色：#505050、#6C6C6C、#8F8F8F、#AEAEAE、#D2D2D2。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
粗黑线把白墙和小船从灰蒙蒙的海面中勾出来。弯曲的屋檐、圆鼓鼓的树冠和胶片颗粒，让硬石头也像能跟着节拍弯腰。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="works-inktide"></a>

## 赛璐璐海浪 · `works-inktide`

[![赛璐璐海浪](../images/works-inktide.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-inktide)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-inktide) · 热烈 / 俏皮 / 高饱和 / 日光

灵感来源：《INK TIDE · 海上竞速》

**参考技法** · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`swell`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
swell: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「赛璐璐海浪」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出浅滩浪脊、白色浪尖。用分阶明暗表现塔身转折，阴影边缘干净，轮廓线近粗远细。把浪花简化成随岸线起伏的色块，避免写实噪点。
高饱和，日光，热烈、俏皮。材质与环境起始色：阴影 #35276C，亮部 #FFF0D2，强调色 #FF3D62，海水 #33E3FF，天空 #4728CC。成图明暗对照色：#A94837、#1A7299、#5192AE、#93AAA6、#FAE8CA。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
白色浪尖被压成几笔长弧，绕着小岛向外散开。远山和海水是平整的大色面，岸边的碎白才格外活跃。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lab-twotone"></a>

## 双色版画 · `lab-twotone`

[![双色版画](../images/lab-twotone.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-twotone)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-twotone) · 清冷 / 宁静 / 单色 / 限色 / 日光

灵感来源：安诺涅《雪夜持烛 · 3D 赛璐璐箱庭》 · 安诺涅

**参考技法** · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「双色版画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出靛蓝硬影、奶油白墙。用分阶明暗表现塔身转折，阴影边缘干净，轮廓线近粗远细。把浪花简化成随岸线起伏的色块，避免写实噪点。
单色 / 限色，日光，清冷、宁静。材质与环境起始色：阴影 #294970，亮部 #FAEFD4，强调色 #294970，海水 #EBDCBC，天空 #FAEFD4。成图明暗对照色：#2A2756、#4348A6、#938A96、#C4BAAB、#F1E8C3。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
把画面眯成两块看，白色塔楼和船帆会连成一条斜线。深靛蓝同时承担海水和阴影的角色。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="botw"></a>

## 水彩赛璐璐原野 · `botw`

[![水彩赛璐璐原野](../images/botw.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=botw)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=botw) · 治愈 / 宁静 / 自然色 / 日光

灵感来源：《塞尔达传说：旷野之息》

**参考技法** · [`makeStrokeTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/aw-botw/strokes.js#L6) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
makeStrokeTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/aw-botw/strokes.js#L6
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「水彩赛璐璐原野」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出草海、雾蓝山峦。用分阶明暗表现塔身转折，阴影边缘干净，轮廓线近粗远细。把浪花简化成随岸线起伏的色块，避免写实噪点。
自然色，日光，治愈、宁静。材质与环境起始色：外墙 #FFF1C4，屋顶 #DD7046，梁柱 #604036，树冠 #78AC49，地面 #AFCB4A，灯光 #FCE58A，高空 #52B3F4，雾 #DDF4EE，山 #6696BC，水 #2C9CD1。成图明暗对照色：#2B88BA、#8D776B、#8CB1D3、#D7E769、#F7F9F1。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
水面与山雾铺成清透的蓝，草坡和屋瓦则有明确的明暗分界。远处柔软，近处清脆，两种边缘在岸边相遇。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="sky-regatta"></a>

## 晴空飞行节 · `sky-regatta`

[![晴空飞行节](../images/sky-regatta.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=sky-regatta)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=sky-regatta) · 俏皮 / 热烈 / 高饱和 / 日光

灵感来源：自制 · 星铃屿

**参考技法** · [`airMail`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5) · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
airMail: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「晴空飞行节」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出彩条热气球、海风。用分阶明暗表现塔身转折，阴影边缘干净，轮廓线近粗远细。把浪花简化成随岸线起伏的色块，避免写实噪点。
高饱和，日光，俏皮、热烈。材质与环境起始色：阴影 #215377，亮部 #FFF6C9，强调色 #E14932，海水 #4EABC4，天空 #72BFEA。成图明暗对照色：#185368、#706B54、#2B8FB2、#93B6B4、#EBF2EF。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
近处的气球挡住一角水面，远处的气球小得像彩点。沿着它们的大小变化，可以一路读到天际线。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="surf"></a>

## 冲浪漫画 · `surf`

[![冲浪漫画](../images/surf.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=surf)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=surf) · 热烈 / 俏皮 / 高饱和 / 日光

灵感来源：插画转 3D · 九种画法

**参考技法** · [`bowWave`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L115) · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
bowWave: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L115
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「冲浪漫画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出快艇、浪花、网点。用分阶明暗表现塔身转折，阴影边缘干净，轮廓线近粗远细。把浪花简化成随岸线起伏的色块，避免写实噪点。
高饱和，日光，热烈、俏皮。成图明暗对照色：#A42837、#2E8FB2、#8FAAD2、#FEC43A、#FDE4C2。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
白浪和快艇在前景划出斜线，海面的网点越远越密。钟楼竖在航迹中央，成了速度感的参照物。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="bold"></a>

## 强色漫画 · `bold`

[![强色漫画](../images/bold.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=bold)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=bold) · 热烈 / 俏皮 / 高饱和 / 黄昏暖光

灵感来源：《哈迪斯》《Pyre》

**参考技法** · [`dusk101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7) · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
dusk101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「强色漫画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出丝网落日、靛紫半调。以圆日托住塔尖，日轮下半部切出细横线。让金橙、玫红、深紫分层过渡，保留奶白墙面和黑墨网点。
高饱和，黄昏暖光，热烈、俏皮。材质与环境起始色：阴影 #210D3D，亮部 #FFF3C8，强调色 #D32B63，海水 #37486C，天空 #FFA053。成图明暗对照色：#210D3D、#37486C、#D32B63、#FFA053、#FFF3C8。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.117（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
落日像一枚套印在塔后的金色圆章。太阳下半截被横线切开，越往海面，玫红和靛紫的色带越密。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="ittakestwo"></a>

## 皮克斯式电影卡通 · `ittakestwo`

[![皮克斯式电影卡通](../images/ittakestwo.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=ittakestwo)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=ittakestwo) · 治愈 / 俏皮 / 高饱和 / 日光

灵感来源：《双人成行》

**参考技法** · [`planter`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6) · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
planter: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「皮克斯式电影卡通」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出陶瓦花箱、柔和反光。用分阶明暗表现塔身转折，阴影边缘干净，轮廓线近粗远细。把浪花简化成随岸线起伏的色块，避免写实噪点。
高饱和，日光，治愈、俏皮。材质与环境起始色：外墙 #FFDFA2，屋顶 #E65A28，梁柱 #874531，树冠 #72AC38，地面 #8AB943，灯光 #FFCD5B，高空 #61B1EF，雾 #FFEAD2，山 #86ABA8，水 #3BAFBA。成图明暗对照色：#907156、#26A6BA、#B6D069、#ADD1DA、#EDF0EF。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
陶瓦与花箱都带着圆润的亮边。阳光从水面反弹回来，连背光的墙根也透着柔和的蓝绿。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="psychonauts"></a>

## 夸张怪诞卡通 · `psychonauts`

[![夸张怪诞卡通](../images/psychonauts.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=psychonauts)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=psychonauts) · 俏皮 / 诡异 / 高饱和 / 日光

灵感来源：《Psychonauts 2》

**参考技法** · [`rubberTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/rubberTown.js#L41) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
rubberTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/rubberTown.js#L41
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「夸张怪诞卡通」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出歪斜屋脊、螺旋树。用分阶明暗表现塔身转折，阴影边缘干净，轮廓线近粗远细。把浪花简化成随岸线起伏的色块，避免写实噪点。
高饱和，日光，俏皮、诡异。材质与环境起始色：外墙 #F2CD91，屋顶 #C7562B，梁柱 #753F29，树冠 #9CA129，地面 #A2AB5B，灯光 #FFC05C，高空 #589CCE，雾 #FFE4B9，山 #638B9F，水 #397E9D。成图明暗对照色：#6C7069、#E96549、#3095A9、#89B8CA、#D4B093。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
歪斜的屋脊和卷曲的树冠同时向外张开。塔身虽然站在画面中央，四周的斜线却让它看起来摇摇欲晃。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="cel"></a>

## 赛璐璐 · `cel`

[![赛璐璐](../images/cel.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=cel)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=cel) · 俏皮 / 热烈 / 自然色 / 日光

灵感来源：《罪恶装备 -STRIVE-》《龙珠斗士Z》

**可运行示例** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`celRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31) · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读可运行示例（?model=cel）。按下面的入口复用建模与渲染代码，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
celRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「赛璐璐」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。卡通渲染，突出分阶着色。用分阶明暗表现塔身转折，阴影边缘干净，轮廓线近粗远细。把浪花简化成随岸线起伏的色块，避免写实噪点。
自然色，日光，俏皮、热烈。成图明暗对照色：#2E3155、#52934C、#5097C6、#9CC7D7、#F6F0CF。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用法线与主光方向的点积查明暗色带；先分出受光、半影和背光，再叠局部高光，不能靠全屏色阶滤镜代替。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
塔身从亮面直接跳到阴影，中间几乎没有过渡。屋顶、水面和树冠各自保留大块颜色，缩小也看得清轮廓。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="starbell-01"></a>

## 赛璐璐 · `starbell-01`

[![赛璐璐](../images/starbell-01.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-01)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-01) · 渲染与几何 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 01 · 渲染与几何

**参考技法** · [`celRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31) · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
celRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「赛璐璐」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
晴空白云压在碧海之上，樱粉色树冠围住红顶钟楼，明暗分成干净的大色块。

【色彩与光照】
采用卡通渲染，光照以日光为主。参考图取色：#5F6367、#1FA2C6、#B2A4A4、#69C5FB、#E8F5FA。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-03"></a>

## 美漫印刷 · `starbell-03`

[![美漫印刷](../images/starbell-03.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-03)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-03) · 渲染与几何 / 实时 3D / 自然色 / 黄昏暖光

灵感来源：jiyuan · 星铃屿 03 · 渲染与几何 · V2

**参考技法** · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`dusk101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
dusk101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「美漫印刷」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
金色大日落在塔尖后方，横向半调线切开紫红天空，鲜艳屋顶与蓝色水面互相衬托。

【色彩与光照】
采用卡通渲染，光照以黄昏暖光为主。参考图取色：#333869、#31588D、#B35686、#3994AD、#E7B893。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-10"></a>

## 橘汽水天文馆 · `starbell-10`

[![橘汽水天文馆](../images/starbell-10.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-10)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-10) · 主题小岛 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 10 · 主题小岛

**参考技法** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「橘汽水天文馆」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
橙白条纹穹顶与巨大望远镜构成偏心轮廓，背景是干净的汽水蓝。

【色彩与光照】
采用卡通渲染，光照以日光为主。参考图取色：#29445B、#D9552D、#07D4E2、#F2A35C、#F6F3E4。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-35"></a>

## 泡泡镇广场 · `starbell-35`

[![泡泡镇广场](../images/starbell-35.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-35)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-35) · 场景实验 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 35 · 场景实验

**参考技法** · [`clayTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46) · [`clayTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
clayTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46
clayTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「泡泡镇广场」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
青蓝浅水围住一圈粉彩房屋，圆鼓鼓的穹顶和糖果树围绕小广场展开。

【色彩与光照】
采用卡通渲染，光照以日光为主。参考图取色：#B46A53、#51B2AF、#63DAE3、#D7CA9B、#D7F3EE。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>
