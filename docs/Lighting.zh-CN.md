[← 首页](../README.zh-CN.md)

# 写实与光影 (49)

[雨夜森林惊悚](#alanwake) · [冷灰单光源剪影](#inside) · [多层发光环境](#lumen) · [粒子磷光点阵](#lab-phosphor) · [霓虹流行乐](#sayonara) · [荧光粒子](#glow) · [体积光](#lab-godray) · [归墟灯门 · works-canyon](#works-canyon) · [萤灯深林 · house-fungi](#house-fungi) · [白模产品图](#works-switch) · [东方神话写实](#wukong) · [极光峡湾](#polar-fjord) · [梦核泳池](#lab-dreamcore) · [随身记录仪](#lab-bodycam) · [月夜](#night) · [异星生物光滑](#cocoon) · [浮鳞夜航 · house-pearl](#house-pearl) · [全息闪卡](#works-holo) · [风与草的写意写实](#ghost) · [单色霓虹灵魂](#hauntii) · [金秋](#autumn) · [低饱和戏剧光影](#drama) · [蓝调夜城](#works-bluehour) · [科幻荒原写实](#ds2) · [海风丘暮色](#works-railway) · [夜光涂鸦精灵](#concretegenie) · [魔幻现实舞台](#award-kentucky) · [萤火祭庭](#starbell-08) · [雾谷花灯](#starbell-09) · [雾上铁道](#starbell-11) · [深渊金池](#starbell-14) · [彩窗圣堂](#starbell-18) · [铁栅灯庭](#starbell-21) · [雾江剪影](#starbell-22) · [逆光垂城](#starbell-23) · [斜阳石阶](#starbell-24) · [雾岸默影](#starbell-27) · [裂岩守望](#starbell-28) · [悬石圣门](#starbell-31) · [夜林花灯](#starbell-36) · [幽蓝古树](#starbell-37) · [翡翠石窟](#starbell-41) · [金蚀长廊](#starbell-46) · [深蓝寂光](#starbell-47) · [雾岸剪影](#starbell-49) · [灯影夜渡](#starbell-50) · [萤灯深林 · starbell-53](#starbell-53) · [归墟灯门 · starbell-56](#starbell-56) · [浮鳞夜航 · starbell-62](#starbell-62)

<a name="alanwake"></a>

## 雨夜森林惊悚 · `alanwake`

[![雨夜森林惊悚](../images/alanwake.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=alanwake)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=alanwake) · 诡异 / 压抑 / 暗调 / 夜景

灵感来源：《心灵杀手 2》

**参考技法** · [`weather83`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L38) · [`nightCues`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L8) · [`cloudFlash118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/bolt101.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
weather83: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L38
nightCues: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L8
cloudFlash118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/bolt101.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「雨夜森林惊悚」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出冷雾、断续窗火、云光。让海雾从码头掠过，偶尔露出塔基；云隙光缓慢扫过海面，只有几扇窗透出断续暖光。
暗调，夜景，诡异、压抑。材质与环境起始色：天空 #08101E，雾 #687879，远山 #192A34，水 #142733，阴影 #060F19，亮部 #608087。成图明暗对照色：#0B1B2A、#142534、#253949、#3B5264、#7B6A55。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
先看最暗的树林，再找塔下那几盏灯。雨雾抹掉了岸线，断续的微光给这个几乎看不见的港口标出了尺度。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="inside"></a>

## 冷灰单光源剪影 · `inside`

[![冷灰单光源剪影](../images/inside.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=inside)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=inside) · 压抑 / 神秘 / 单色 / 限色 / 阴雨雾

灵感来源：《Inside》

**参考技法** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「冷灰单光源剪影」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出海雾、一束冷光。让塔身大部分沉入雾灰剪影，只留一束冷光斜切码头。远处海雾吞没地平线，船影缓慢穿过亮区。
单色 / 限色，阴雨雾，压抑、神秘。材质与环境起始色：天空 #34464D，雾 #B0BDB2，远山 #647477，水 #435458，阴影 #0D1519，亮部 #82938F。成图明暗对照色：#4E5852、#687670、#89978F、#AAB6AB、#FCFEE8。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
一束冷光从远山后方穿出，照亮平静的海。塔身几乎没有细节，靠雾中一深一浅的剪影交代前后距离。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lumen"></a>

## 多层发光环境 · `lumen`

[![多层发光环境](../images/lumen.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lumen)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lumen) · 温暖 / 梦幻 / 自然色 / 黄昏暖光

灵感来源：《奥日与黑暗森林》《奥日与萤火意志》

**参考技法** · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`scatter144`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
scatter144: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「多层发光环境」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出体积光与氛围。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
自然色，黄昏暖光，温暖、梦幻。成图明暗对照色：#383A55、#4E4F67、#906C54、#D4A592、#FAED96。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
亮度沿着石阶向上攀，最后停在塔身。把视线移到水边，细小的光晕已经连成一圈柔软的边界。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lab-phosphor"></a>

## 粒子磷光点阵 · `lab-phosphor`

[![粒子磷光点阵](../images/lab-phosphor.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-phosphor)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-phosphor) · 神秘 / 梦幻 / 单色 / 限色 / 夜景

灵感来源：小丫小二郎《Winter Phosphor · 冬夜磷光》 · 小丫小二郎

**参考技法** · [`screenDabs`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio.js#L3) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
screenDabs: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio.js#L3
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「粒子磷光点阵」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出余辉、点屏。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
单色 / 限色，夜景，神秘、梦幻。材质与环境起始色：阴影 #080E24，亮部 #72FFB9，强调色 #FFA33B，海水 #259B81，天空 #001424。成图明暗对照色：#081728、#0C2A36、#1B4D45、#2C6D53、#378766。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
把绿光看成一粒粒发亮的点，塔尖最密，海面最疏。点阵间露出的深色空隙，让光像刚刚熄灭的屏幕一样有余辉。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="sayonara"></a>

## 霓虹流行乐 · `sayonara`

[![霓虹流行乐](../images/sayonara.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=sayonara)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=sayonara) · 热烈 / 梦幻 / 高饱和 / 夜景

灵感来源：《Sayonara Wild Hearts》

**参考技法** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「霓虹流行乐」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出粉月、蓝紫双色光。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
高饱和，夜景，热烈、梦幻。材质与环境起始色：天空 #180C44，雾 #CC3C93，远山 #41247D，水 #291858，阴影 #160D39，亮部 #6EDEFB。成图明暗对照色：#130732、#2D0D4F、#4F116E、#6D1690、#F926B8。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
圆月把紫色夜空点出一个重音，水里的桃红反光向前延伸。蓝色的塔影正好截断这条光路。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="glow"></a>

## 荧光粒子 · `glow`

[![荧光粒子](../images/glow.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=glow)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=glow) · 梦幻 / 神秘 / 暗调 / 夜景

灵感来源：自制 · 3D 风格库

**参考技法** · [`scatter144`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67) · [`echoes`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
scatter144: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67
echoes: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「荧光粒子」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出翡翠萤火、金色灯芯。让深青色水面衬出薄荷绿的颗粒轮廓，塔窗中心留几处暖金高光。只增加亮部的绿色分量，不额外堆叠粒子。
暗调，夜景，梦幻、神秘。成图明暗对照色：#02151A、#064038、#13A87A、#53F3BE、#FFE78B。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.171（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
海水暗得看不出岸线，薄荷绿的光点却把石阶和树冠描了出来。钟楼里的灯芯是暖金色的。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lab-godray"></a>

## 体积光 · `lab-godray`

[![体积光](../images/lab-godray.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-godray)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-godray) · 宁静 / 神秘 / 低饱和 / 黄昏暖光

灵感来源：安诺涅《观察单间 207 · 风格化渲染小样》 · 安诺涅

**参考技法** · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`visibility101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
visibility101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「体积光」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出日照屋檐、薄雾散射。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
低饱和，黄昏暖光，宁静、神秘。材质与环境起始色：阴影 #183355，亮部 #FDE8AC，强调色 #C96B47，海水 #508D92，天空 #9AB9CD。成图明暗对照色：#4D4D58、#6F6C73、#A89993、#DBC8B2、#F5EBD1。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
塔身挡住斜射的阳光，在雾中留下长长的暗带。沿着光束向下看，海面几乎被照成一张白纸。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="works-canyon"></a>

## 归墟灯门 · `works-canyon`

[![归墟灯门](../images/works-canyon.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-canyon)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-canyon) · 庄重 / 清冷 / 低饱和 / 阴雨雾

灵感来源：jiyuan《星铃屿》 · 归墟灯门

**参考技法** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「归墟灯门」。采用写实与光影，以雪中石门 · 冷灰逆光为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
厚重石墙上开着一扇圆门，雾里的塔顶刚好落在圆心。石阶两旁的小灯是仅有的暖色。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
先用石砌巨环框住远塔，再铺向前延伸的雪阶与护栏。区分环的前后厚度，转动视角能看见洞壁；用冷雾分离远近。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#172731、#3C505C、#748694、#ABC1CE、#E7F2F6为主色，保持低饱和，照明以阴雨雾为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="house-fungi"></a>

## 萤灯深林 · `house-fungi`

[![萤灯深林](../images/house-fungi.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-fungi)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-fungi) · 神秘 / 梦幻 / 暗调 / 夜景

灵感来源：jiyuan《星铃屿》 · 萤灯深林

**参考技法** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「萤灯深林」。采用写实与光影，以林间萤灯 · 蓝夜倒影为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
垂枝围住了林间的灯塔，水面倒映着一扇金色的小窗。萤火在树影里忽明忽暗。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
树叶与萤火分开实例化，用近处深蓝剪影框住塔楼。暖窗亮度恒定，细小光点分组呼吸，水面用低分辨率倒影。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#09192C、#193967、#32628B、#74AECC、#FFD988为主色，保持暗调，照明以夜景为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="works-switch"></a>

## 白模产品图 · `works-switch`

[![白模产品图](../images/works-switch.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-switch)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-switch) · 清冷 / 宁静 / 单色 / 限色 / 日光

灵感来源：《Nintendo Switch · 三代解剖》

**参考技法** · [`productMaterials`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/product98.js#L7) · [`productShot`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/product98.js#L60) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
productMaterials: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/product98.js#L7
productShot: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/product98.js#L60
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「白模产品图」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出哑光白模、红蓝屋顶。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
单色 / 限色，日光，清冷、宁静。材质与环境起始色：阴影 #51647A，亮部 #FDFEFE，强调色 #F54444，海水 #B1BBC4，天空 #DBE2E8。成图明暗对照色：#D92B16、#0AB2F1、#B0B2B7、#CDCFD1、#F2F3F0。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
白底让阴影只剩很浅的一层灰。红蓝两块屋顶像定位标记，让人一眼看清模型各部分的朝向。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="wukong"></a>

## 东方神话写实 · `wukong`

[![东方神话写实](../images/wukong.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=wukong)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=wukong) · 庄重 / 神秘 / 低饱和 / 阴雨雾

灵感来源：《黑神话：悟空》

**参考技法** · [`ranges112`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ranges112.js#L92) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
ranges112: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ranges112.js#L92
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「东方神话写实」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出古松、灰瓦、山雾。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
低饱和，阴雨雾，庄重、神秘。材质与环境起始色：外墙 #B59771，屋顶 #393E47，梁柱 #603322，树冠 #4D5942，地面 #AC8749，灯光 #FFB33B，高空 #9A9181，雾 #EEE2CA，山 #716F72，水 #71695A。成图明暗对照色：#55564C、#757365、#B3A997、#D4C6AD、#FCF3C7。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
灰瓦的轮廓一层层压向古松，山雾把远景推开。塔下的金光从暗处透出，像一条通向山门的小路。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="polar-fjord"></a>

## 极光峡湾 · `polar-fjord`

[![极光峡湾](../images/polar-fjord.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=polar-fjord)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=polar-fjord) · 清冷 / 梦幻 / 暗调 / 夜景

灵感来源：自制 · 星铃屿

**参考技法** · [`fjord118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L20) · [`veil118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L2) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
fjord118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L20
veil118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L2
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「极光峡湾」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出流动极光、幽蓝海湾。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
暗调，夜景，清冷、梦幻。材质与环境起始色：阴影 #0B132A，亮部 #B4FAFF，强调色 #43E7BB，海水 #11384A，天空 #040922。成图明暗对照色：#071D32、#15334D、#1B6A74、#2B8FAB、#A7A58E。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.224（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
极光在天边铺开一条柔软的绿带，冰面只接住几缕冷光。深蓝海湾托着安静的塔影，整个画面重心很低。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lab-dreamcore"></a>

## 梦核泳池 · `lab-dreamcore`

[![梦核泳池](../images/lab-dreamcore.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-dreamcore)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-dreamcore) · 梦幻 / 诡异 / 明亮粉彩 / 日光

灵感来源：Sira《同一场梦》 等 4 件 · Sira · 霜糖

**参考技法** · [`bedTile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
bedTile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「梦核泳池」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出白瓷池岸、薄荷水光。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
明亮粉彩，日光，梦幻、诡异。材质与环境起始色：阴影 #839BB8，亮部 #FFFAFA，强调色 #EDABC0，海水 #77CFCF，天空 #F7DEDA。成图明暗对照色：#D096AD、#90A9BB、#75D0D4、#AFD3D7、#F8EAE4。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
薄荷色水光漫过白瓷池岸，远处粉云几乎没有阴影。熟悉的钟楼被放进不合常理的水池，尺度一下变得模糊。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lab-bodycam"></a>

## 随身记录仪 · `lab-bodycam`

[![随身记录仪](../images/lab-bodycam.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-bodycam)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-bodycam) · 压抑 / 诡异 / 低饱和 / 阴雨雾

灵感来源：《Unrecord》

**参考技法** · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`emulsion87`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/reel.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
emulsion87: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/reel.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「随身记录仪」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出扫描纹、边缘色散。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
低饱和，阴雨雾，压抑、诡异。材质与环境起始色：阴影 #19232E，亮部 #E5EEE5，强调色 #976B58，海水 #466B79，天空 #A9B7C1。成图明暗对照色：#143136、#2E4F51、#6C6E56、#738F8F、#A6B6CE。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
画面中心仍能辨认屋瓦，四周逐渐发暗并出现微弱色散。扫描纹给静止的远山罩上了记录仪的质感。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="night"></a>

## 月夜 · `night`

[![月夜](../images/night.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=night)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=night) · 宁静 / 神秘 / 暗调 / 夜景

灵感来源：自制 · 星铃屿

**参考技法** · [`medium`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
medium: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「月夜」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出靛蓝弯月、琥珀窗灯。用两个错位的圆切出弯月，锁在塔尖左后方的天球上。窗灯保留琥珀色，水面以群青分出深浅。
暗调，夜景，宁静、神秘。成图明暗对照色：#162448、#243D83、#4656AB、#ECAD61、#FFF5DD。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.117（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
弯月挂在塔尖左侧，月光落到远山就淡了。窗里透出的琥珀色一路照到石阶，再碎成水里的小光点。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="cocoon"></a>

## 异星生物光滑 · `cocoon`

[![异星生物光滑](../images/cocoon.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=cocoon)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=cocoon) · 梦幻 / 神秘 / 高饱和 / 黄昏暖光

灵感来源：《Cocoon》

**参考技法** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「异星生物光滑」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出螺旋蜡壳、悬垂花巢。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
高饱和，黄昏暖光，梦幻、神秘。材质与环境起始色：外墙 #D4A085，屋顶 #8C4454，梁柱 #482437，树冠 #965362，地面 #92596C，灯光 #FFBE60，高空 #363963，雾 #EBB9AB，山 #54486A，水 #364768。成图明暗对照色：#324F67、#766675、#AE8C8E、#E8CBB0、#FEF9EA。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.224（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
钟楼变成一枚向上旋转的蜡壳，表面的高光顺着螺纹滑动。垂下来的花巢让建筑有了生长的方向。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="house-pearl"></a>

## 浮鳞夜航 · `house-pearl`

[![浮鳞夜航](../images/house-pearl.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-pearl)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=house-pearl) · 宁静 / 梦幻 / 暗调 / 夜景

灵感来源：jiyuan《星铃屿》 · 浮鳞夜航

**参考技法** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「浮鳞夜航」。采用写实与光影，以星海浮鱼 · 珠光灯塔为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
半透明的银鱼从塔顶游过，粉紫色灯光穿过柱廊，在海上留下一片细碎倒影。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
搭建珍珠白镂空灯塔和发光柱廊，鱼群按不同半径巡游，尾鳍随速度摇动。夜空保持深紫，水面只映出亮部。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#11122B、#565280、#BCA6D4、#F4BED9、#DDF6FF为主色，保持暗调，照明以夜景为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="works-holo"></a>

## 全息闪卡 · `works-holo`

[![全息闪卡](../images/works-holo.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-holo)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-holo) · 热烈 / 梦幻 / 高饱和 / 日光

灵感来源：《电锯人全息闪卡》

**参考技法** · [`harmony136`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harmonies136.js#L4) · [`collection94`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/resolve94.js#L16) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
harmony136: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harmonies136.js#L4
collection94: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/resolve94.js#L16
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「全息闪卡」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出随视角流动的镭射箔。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
高饱和，日光，热烈、梦幻。材质与环境起始色：阴影 #193571，亮部 #F4F6FA，强调色 #4A86EC，海水 #2453B1，天空 #93C0EC。成图明暗对照色：#173B64、#346CAA、#7290B2、#EDA64A、#95C2DD。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
冷蓝底色上掠过几片橙粉色反光，像把闪卡微微转了个角度。亮箔打断了屋面原本连续的阴影。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="ghost"></a>

## 风与草的写意写实 · `ghost`

[![风与草的写意写实](../images/ghost.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=ghost)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=ghost) · 庄重 / 热烈 / 高饱和 / 黄昏暖光

灵感来源：《对马岛之魂》

**参考技法** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「风与草的写意写实」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出红枫、芒草、暮风。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
高饱和，黄昏暖光，庄重、热烈。材质与环境起始色：外墙 #DAB381，屋顶 #2C2930，梁柱 #482725，树冠 #C5301C，地面 #C48B47，灯光 #FF8831，高空 #803F61，雾 #FFC27A，山 #5E3849，水 #884338。成图明暗对照色：#55342C、#91532B、#B68736、#D09269、#FECD85。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
红枫在金色草海上聚成几簇，芒草的纹理顺着风向倾斜。远山几乎被落日吞没，只剩塔尖还压着深色。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="hauntii"></a>

## 单色霓虹灵魂 · `hauntii`

[![单色霓虹灵魂](../images/hauntii.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hauntii)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=hauntii) · 梦幻 / 神秘 / 单色 / 限色 / 夜景

灵感来源：《Hauntii》

**参考技法** · [`echoes`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
echoes: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「单色霓虹灵魂」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出炭笔、星座、幽灵。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
单色 / 限色，夜景，梦幻、神秘。材质与环境起始色：外墙 #706F79，屋顶 #25232C，梁柱 #262332，树冠 #403D4A，地面 #59535C，灯光 #69F7FB，高空 #100E21，雾 #898294，山 #302A40，水 #373647。成图明暗对照色：#18171B、#4A484F、#706B72、#8E888E、#F2C0DA。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
炭灰色的海与山连在一起，青色亮点在塔身周围断续浮现。粉色的小小光斑像藏在阴影里的路标。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="autumn"></a>

## 金秋 · `autumn`

[![金秋](../images/autumn.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=autumn)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=autumn) · 温暖 / 怀旧 / 自然色 / 黄昏暖光

灵感来源：自制 · 星铃屿

**可运行示例** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`season`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L14) · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读可运行示例（?model=autumn）。按下面的入口复用建模与渲染代码，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
season: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L14
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「金秋」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出金色秋景。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
自然色，黄昏暖光，温暖、怀旧。成图明暗对照色：#8D554B、#47757B、#6D908F、#B29272、#FDD6A5。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
红叶从山脚一直烧到岛上，海水却留着一层低饱和的青。冷暖交界正好勾出弯曲的岸线。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="drama"></a>

## 低饱和戏剧光影 · `drama`

[![低饱和戏剧光影](../images/drama.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=drama)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=drama) · 压抑 / 庄重 / 暗调 / 阴雨雾

灵感来源：《INSIDE》《小小梦魇》

**参考技法** · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「低饱和戏剧光影」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出青雾剪影、金色孤灯。用冷青色空气透视分开远山与岸线，塔楼压成深色剪影。用少量金灯照亮石阶和船帆，避免整片暗部发灰。
暗调，阴雨雾，压抑、庄重。成图明暗对照色：#17212A、#334548、#81A5A6、#C2D1BE、#F1C362。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.171（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
山脚的青雾把远处几座小岛连在一起。塔身在雾前收成一道剪影，岸边的灯和帆上的金光一前一后。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="works-bluehour"></a>

## 蓝调夜城 · `works-bluehour`

[![蓝调夜城](../images/works-bluehour.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-bluehour)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-bluehour) · 宁静 / 神秘 / 暗调 / 夜景

灵感来源：《月光下的夜城》

**参考技法** · [`lamps95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L53) · [`finish95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
lamps95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L53
finish95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「蓝调夜城」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出琥珀窗灯、碎金倒影。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
暗调，夜景，宁静、神秘。材质与环境起始色：阴影 #050A1E，亮部 #597AC0，强调色 #FFBD58，海水 #18285A，天空 #050A1E。成图明暗对照色：#0D1932、#15294E、#293969、#566695、#708DD1。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
夜蓝覆盖了山和海，几扇琥珀色小窗刚刚亮起。把视线移到水面，光已经碎成许多短促的金色横线。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="ds2"></a>

## 科幻荒原写实 · `ds2`

[![科幻荒原写实](../images/ds2.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=ds2)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=ds2) · 庄重 / 清冷 / 低饱和 / 阴雨雾

灵感来源：《死亡搁浅 2》

**参考技法** · [`shower83`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L7) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
shower83: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L7
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「科幻荒原写实」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出雨蚀补给站。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
低饱和，阴雨雾，庄重、清冷。材质与环境起始色：外墙 #9D9990，屋顶 #464C50，梁柱 #343A40，树冠 #555841，地面 #77735D，灯光 #FFA636，高空 #485565，雾 #C0C5C7，山 #404B53，水 #36434B。成图明暗对照色：#36474D、#6C584D、#6A7378、#899295、#EEB374。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
深灰墙面留下雨水向下冲刷的痕迹，补给站的灯只亮了几格。冷雾遮住远岸，近处的小艇显得格外孤单。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="works-railway"></a>

## 海风丘暮色 · `works-railway`

[![海风丘暮色](../images/works-railway.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-railway)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-railway) · 怀旧 / 宁静 / 低饱和 / 黄昏暖光

灵感来源：《海风丘》

**参考技法** · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`dusk101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
dusk101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「海风丘暮色」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出逆光、晚霞云带。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
低饱和，黄昏暖光，怀旧、宁静。材质与环境起始色：阴影 #302853，亮部 #FFB48A，强调色 #E96646，海水 #5A6696，天空 #524399。成图明暗对照色：#3C364B、#6C5377、#875B77、#8F718A、#B68790。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
紫红色云带横贯天际，落日的倒影把海面切成一条光路。塔楼背着光，只在轮廓上留下一圈薄亮边。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="concretegenie"></a>

## 夜光涂鸦精灵 · `concretegenie`

[![夜光涂鸦精灵](../images/concretegenie.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=concretegenie)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=concretegenie) · 梦幻 / 治愈 / 暗调 / 夜景

灵感来源：《Concrete Genie》

**参考技法** · [`weather83`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L38) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
weather83: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L38
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「夜光涂鸦精灵」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出发光花藤、雨幕。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
暗调，夜景，梦幻、治愈。材质与环境起始色：外墙 #585462，屋顶 #263149，梁柱 #322A42，树冠 #324039，地面 #434644，灯光 #FFB144，高空 #191B39，雾 #68667A，山 #292E41，水 #20263B。成图明暗对照色：#26313B、#464B57、#348384、#8A9374、#B8A9D2。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
荧光花藤沿着暗墙向上攀，雨幕把亮色拉成短线。几簇粉红与青绿倒映在脚下，像颜料还没有干。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="award-kentucky"></a>

## 魔幻现实舞台 · `award-kentucky`

[![魔幻现实舞台](../images/award-kentucky.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=award-kentucky)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=award-kentucky) · 神秘 / 怀旧 / 暗调 / 夜景

灵感来源：《Kentucky Route Zero》

**参考技法** · [`visibility139`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L6) · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
visibility139: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L6
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「魔幻现实舞台」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。写实与光影，突出入口聚光、暗幕。用一束有方向的主光勾出塔尖和屋檐，水面反光补亮背光侧。远山分三层随距离融入薄雾，雾带从山脚缓慢横移。
暗调，夜景，神秘、怀旧。材质与环境起始色：阴影 #110F20，亮部 #EBC997，强调色 #EB6638，海水 #2E3041，天空 #0E0D18。成图明暗对照色：#091829、#122E49、#534F4A、#A98A55、#FCC173。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
用方向光确定亮暗面，半球光只补暗部。按相机深度分层混雾，保留近景屋檐的黑位；仅对亮部做柔光。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
四周暗得像幕布，入口的一束暖光只照到几级台阶。塔楼站在光圈边缘，视线自然跟着台阶走进门里。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="starbell-08"></a>

## 萤火祭庭 · `starbell-08`

[![萤火祭庭](../images/starbell-08.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-08)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-08) · 主题小岛 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 08 · 主题小岛

**参考技法** · [`echoes`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
echoes: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「萤火祭庭」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
深绿的树冠与夜雾融在一起，萤火沿着庭院盘旋，中央一圈绿光照亮地面。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#0A1D1C、#3F4B39、#486C55、#46956B、#9DDB82。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-09"></a>

## 雾谷花灯 · `starbell-09`

[![雾谷花灯](../images/starbell-09.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-09)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-09) · 主题小岛 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 09 · 主题小岛

**参考技法** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「雾谷花灯」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
灰绿山雾裹住石台，一树亮粉红花伸到高处，花下的小灯照着台阶。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#263239、#546063、#6B9896、#BA7B81、#DBACAD。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-11"></a>

## 雾上铁道 · `starbell-11`

[![雾上铁道](../images/starbell-11.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-11)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-11) · 主题小岛 / 实时 3D / 单色 / 限色 / 阴雨雾

灵感来源：jiyuan · 星铃屿 11 · 主题小岛

**参考技法** · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`stairHeight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
stairHeight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「雾上铁道」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
高架石桥从塔后横贯雾谷，细长桥墩切分天空，前景用暗褐色碎石压住。

【色彩与光照】
采用写实与光影，光照以阴雨雾为主。参考图取色：#2E261E、#544639、#887561、#9C8973、#F8E7C8。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-14"></a>

## 深渊金池 · `starbell-14`

[![深渊金池](../images/starbell-14.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-14)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-14) · 建筑重构 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 14 · 建筑重构 · V2

**参考技法** · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`scatter144`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
scatter144: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「深渊金池」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
黑色岩壁围成深井，塔基下的金色水池是主光源，一束顶光落到水中央。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#151511、#674E26、#896C2D、#957244、#BBA132。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-18"></a>

## 彩窗圣堂 · `starbell-18`

[![彩窗圣堂](../images/starbell-18.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-18)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-18) · 建筑重构 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 18 · 建筑重构 · V2

**参考技法** · [`lead101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L24) · [`finish95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
lead101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L24
finish95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「彩窗圣堂」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
高耸的教堂立面嵌着发光玫瑰窗，青蓝与玫红玻璃在暗石墙中格外明亮。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#25292C、#325B60、#6D7976、#599397、#B6C6B7。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-21"></a>

## 铁栅灯庭 · `starbell-21`

[![铁栅灯庭](../images/starbell-21.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-21)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-21) · 建筑重构 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 21 · 建筑重构 · V2

**参考技法** · [`land`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28) · [`visibility101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
land: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28
visibility101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「铁栅灯庭」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
俯视封闭的石砌小院，铁栅和石墙形成硬阴影，入口透出一线红光。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#1A2A30、#304548、#645952、#986D63、#BB9E9F。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-22"></a>

## 雾江剪影 · `starbell-22`

[![雾江剪影](../images/starbell-22.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-22)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-22) · 建筑重构 / 实时 3D / 单色 / 限色 / 阴雨雾

灵感来源：jiyuan · 星铃屿 22 · 建筑重构 · V2

**参考技法** · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`wetRidge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
wetRidge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「雾江剪影」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
青色雾江上只留亭阁的层层剪影，河面映出远山冷光，前景有低矮的岸线。

【色彩与光照】
采用写实与光影，光照以阴雨雾为主。参考图取色：#05080D、#285160、#4F646C、#517B83、#A9D2D3。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-23"></a>

## 逆光垂城 · `starbell-23`

[![逆光垂城](../images/starbell-23.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-23)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-23) · 场景实验 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 23 · 场景实验

**参考技法** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「逆光垂城」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
窄城巷两边的楼房向内倾斜，头顶交错电线，尽头亮白的天光勾出屋檐。

【色彩与光照】
采用写实与光影，光照以日光为主。参考图取色：#1A1B23、#5D5656、#758390、#B3976F、#E8EAE6。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-24"></a>

## 斜阳石阶 · `starbell-24`

[![斜阳石阶](../images/starbell-24.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-24)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-24) · 场景实验 / 实时 3D / 暗调 / 黄昏暖光

灵感来源：jiyuan · 星铃屿 24 · 场景实验

**参考技法** · [`stairHeight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
stairHeight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「斜阳石阶」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
暗色街屋之间，一束斜阳沿石阶下落，暖色窗光在转角处分成几小块。

【色彩与光照】
采用写实与光影，光照以黄昏暖光为主。参考图取色：#181D1F、#525146、#A15B33、#946F4D、#F0D38A。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-27"></a>

## 雾岸默影 · `starbell-27`

[![雾岸默影](../images/starbell-27.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-27)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-27) · 场景实验 / 实时 3D / 单色 / 限色 / 阴雨雾

灵感来源：jiyuan · 星铃屿 27 · 场景实验

**参考技法** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「雾岸默影」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
黑白海岸只剩钟楼与岸边树影，雾从水面抹去远景，前景的黑色岩石保持锐利。

【色彩与光照】
采用写实与光影，光照以阴雨雾为主。参考图取色：#262828、#3E4041、#7F807E、#7D8182、#C0C4C5。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-28"></a>

## 裂岩守望 · `starbell-28`

[![裂岩守望](../images/starbell-28.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-28)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-28) · 场景实验 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 28 · 场景实验

**参考技法** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「裂岩守望」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
深色晶体从裂开的湖岸伸出，尖顶塔楼立在岩石之间，水面反出一线紫光。

【色彩与光照】
采用写实与光影，光照以日光为主。参考图取色：#19262F、#414A4C、#1597D0、#99755E、#9DD5E2。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-31"></a>

## 悬石圣门 · `starbell-31`

[![悬石圣门](../images/starbell-31.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-31)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-31) · 场景实验 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 31 · 场景实验

**参考技法** · [`stairHeight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
stairHeight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「悬石圣门」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
巨大竖石悬在暮蓝峡谷两侧，通向小塔的石阶尽头留出一扇暖光门。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#1A213D、#394669、#58688E、#97757D、#A7B0CD。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-36"></a>

## 夜林花灯 · `starbell-36`

[![夜林花灯](../images/starbell-36.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-36)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-36) · 场景实验 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 36 · 场景实验

**参考技法** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「夜林花灯」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
深紫色枝条弯向水面，树下的粉紫花灯在青蓝雾气中倒映成亮斑。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#0F1530、#324E72、#436693、#576A9F、#A38CD3。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-37"></a>

## 幽蓝古树 · `starbell-37`

[![幽蓝古树](../images/starbell-37.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-37)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-37) · 平行世界 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 37 · 平行世界 · V3

**参考技法** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「幽蓝古树」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
巨大树干从小屋背后升起，蓝色暮霭包住林地，黄窗和苔藓在近景发亮。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#0A2E46、#1B5162、#216C95、#2D89B5、#928F5F。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-41"></a>

## 翡翠石窟 · `starbell-41`

[![翡翠石窟](../images/starbell-41.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-41)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-41) · 平行世界 / 实时 3D / 暗调 / 日光

灵感来源：jiyuan · 星铃屿 41 · 平行世界 · V3

**参考技法** · [`stairHeight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29) · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
stairHeight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「翡翠石窟」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
翡翠色洞壁围住覆苔石阶，缝隙落下绿光，塔门亮起一小块金色。

【色彩与光照】
采用写实与光影，光照以日光为主。参考图取色：#14312A、#1E5E53、#57925E、#989959、#97D49E。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-46"></a>

## 金蚀长廊 · `starbell-46`

[![金蚀长廊](../images/starbell-46.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-46)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-46) · 平行世界 / 实时 3D / 自然色 / 黄昏暖光

灵感来源：jiyuan · 星铃屿 46 · 平行世界 · V3

**参考技法** · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`dusk101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
dusk101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「金蚀长廊」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
金色逆光将长廊和门柱压成橙褐剪影，日轮边缘照出石面和台阶的亮线。

【色彩与光照】
采用写实与光影，光照以黄昏暖光为主。参考图取色：#703314、#AC5927、#E19F5A、#F8C66F、#FEFDD5。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-47"></a>

## 深蓝寂光 · `starbell-47`

[![深蓝寂光](../images/starbell-47.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-47)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-47) · 平行世界 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 47 · 平行世界 · V3

**参考技法** · [`visibility101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
visibility101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「深蓝寂光」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
深蓝水下只留一道从右上方落下的光，碎石与建筑在幽暗中显出冷色边缘。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#0B1A28、#294C64、#396786、#47728F、#88C9E6。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-49"></a>

## 雾岸剪影 · `starbell-49`

[![雾岸剪影](../images/starbell-49.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-49)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-49) · 平行世界 / 实时 3D / 单色 / 限色 / 阴雨雾

灵感来源：jiyuan · 星铃屿 49 · 平行世界 · V3

**参考技法** · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「雾岸剪影」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
黑色斜屋顶与塔楼映在灰白水面，雾吞没了岸线，只留下几处窄窗。

【色彩与光照】
采用写实与光影，光照以阴雨雾为主。参考图取色：#1A1A1A、#5E5E5E、#969696、#C7C7C7、#D5D5D5。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-50"></a>

## 灯影夜渡 · `starbell-50`

[![灯影夜渡](../images/starbell-50.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-50)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-50) · 平行世界 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 50 · 平行世界 · V3

**参考技法** · [`mooring`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/dockCraft.js#L70) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
mooring: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/dockCraft.js#L70
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「灯影夜渡」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
夜色压暗码头与树丛，屋前的一盏暖灯落在台阶上，小舟从灯影下驶过。

【色彩与光照】
采用写实与光影，光照以夜景为主。参考图取色：#1A2227、#4D3327、#344549、#594736、#A4836A。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-53"></a>

## 萤灯深林 · `starbell-53`

[![萤灯深林](../images/starbell-53.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-53)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-53) · 03 号系列 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 53 · 03 号系列 · C03

**参考技法** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「萤灯深林」。采用写实与光影，以林间萤灯 · 蓝夜倒影为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
垂枝围住了林间的灯塔，水面倒映着一扇金色的小窗。萤火在树影里忽明忽暗。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
树叶与萤火分开实例化，用近处深蓝剪影框住塔楼。暖窗亮度恒定，细小光点分组呼吸，水面用低分辨率倒影。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#09192C、#193967、#32628B、#74AECC、#FFD988为主色，保持暗调，照明以夜景为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-56"></a>

## 归墟灯门 · `starbell-56`

[![归墟灯门](../images/starbell-56.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-56)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-56) · 03 号系列 / 实时 3D / 低饱和 / 阴雨雾

灵感来源：jiyuan · 星铃屿 56 · 03 号系列 · F03

**参考技法** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「归墟灯门」。采用写实与光影，以雪中石门 · 冷灰逆光为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
厚重石墙上开着一扇圆门，雾里的塔顶刚好落在圆心。石阶两旁的小灯是仅有的暖色。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
先用石砌巨环框住远塔，再铺向前延伸的雪阶与护栏。区分环的前后厚度，转动视角能看见洞壁；用冷雾分离远近。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#172731、#3C505C、#748694、#ABC1CE、#E7F2F6为主色，保持低饱和，照明以阴雨雾为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-62"></a>

## 浮鳞夜航 · `starbell-62`

[![浮鳞夜航](../images/starbell-62.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-62)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-62) · 72 岛精选 / 实时 3D / 暗调 / 夜景

灵感来源：jiyuan · 星铃屿 62 · 72 岛精选 · Q03

**参考技法** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「浮鳞夜航」。采用写实与光影，以星海浮鱼 · 珠光灯塔为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
半透明的银鱼从塔顶游过，粉紫色灯光穿过柱廊，在海上留下一片细碎倒影。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
搭建珍珠白镂空灯塔和发光柱廊，鱼群按不同半径巡游，尾鳍随速度摇动。夜空保持深紫，水面只映出亮部。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#11122B、#565280、#BCA6D4、#F4BED9、#DDF6FF为主色，保持暗调，照明以夜景为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>
