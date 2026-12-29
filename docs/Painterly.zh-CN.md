[← 首页](../README.zh-CN.md)

# 绘画渲染 (27)

[美好年代油画奇幻](#clair) · [星月夜](#lab-vangogh) · [墨林残枫](#inkbound) · [沙漠绘本](#works-portal) · [表现主义](#expression) · [油画等距](#disco) · [迟到的星期日 · pastel](#pastel) · [花潮来信 · illustration](#illustration) · [极简水彩留白](#neva) · [繁花邮局 · sketch](#sketch) · [双塔墨绘](#ink) · [手绘动画](#paint) · [江南浅绛](#jiangnan) · [花信灯屿 · wash](#wash) · [中国水墨](#starbell-02) · [日轮绿洲](#starbell-07) · [朱桥赭墨](#starbell-13) · [暮林绘卷](#starbell-16) · [芥黄绘本](#starbell-17) · [浮岩厚彩](#starbell-19) · [日照鸟舍](#starbell-29) · [朱墨风卷](#starbell-38) · [风雕沙海](#starbell-48) · [迟到的星期日 · starbell-54](#starbell-54) · [花信灯屿 · starbell-60](#starbell-60) · [花潮来信 · starbell-61](#starbell-61) · [繁花邮局 · starbell-63](#starbell-63)

<a name="clair"></a>

## 美好年代油画奇幻 · `clair`

[![美好年代油画奇幻](../images/clair.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=clair)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=clair) · 怀旧 / 梦幻 / 自然色 / 黄昏暖光

灵感来源：《光与影：33号远征队》

**参考技法** · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`impasto`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
impasto: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「美好年代油画奇幻」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出蔷薇、暖金油画。让蔷薇沿塔基和石阶攀爬，用暖金色厚涂高光点亮花瓣边缘。花瓣偶尔掠过镜头，水面留几道破碎金光。
自然色，黄昏暖光，怀旧、梦幻。材质与环境起始色：外墙 #F6CF96，屋顶 #913B31，梁柱 #593728，树冠 #9E2338，地面 #B07A36，灯光 #FFE38A，高空 #D88866，雾 #FFE3A0，山 #B77B59，水 #9D6657。成图明暗对照色：#915845、#C87853、#D4916E、#CEA691、#F5AC70。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
落日把水面铺成一片暖金，蔷薇的深红只在檐边聚集。细碎的亮笔触沿着山脊一路落到近处的波纹上。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="lab-vangogh"></a>

## 星月夜 · `lab-vangogh`

[![星月夜](../images/lab-vangogh.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-vangogh)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=lab-vangogh) · 热烈 / 梦幻 / 高饱和 / 夜景

灵感来源：安诺涅《星月夜 · Blender 风格化场景》 · 安诺涅

**参考技法** · [`swirls95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L100) · [`bristle95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L99) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
swirls95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L100
bristle95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L99
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「星月夜」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出旋涡星空、碎金倒影。用成组弧形短笔触围绕星点旋转，星光倒映在水中时断成碎金。
高饱和，夜景，热烈、梦幻。材质与环境起始色：阴影 #101A55，亮部 #75B7DA，强调色 #FFC939，海水 #19518F，天空 #142764。成图明暗对照色：#09132F、#164876、#4896C7、#AD8D4B、#F6F7CC。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.224（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
短笔触在星点周围绕成漩涡，到了水面却被拉成断续的横线。两处金黄隔着蓝色山脊，遥遥照应。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="inkbound"></a>

## 墨林残枫 · `inkbound`

[![墨林残枫](../images/inkbound.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=inkbound)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=inkbound) · 清冷 / 神秘 / 单色 / 限色 / 日光

灵感来源：《墨林残枫 · INKBOUND》

**参考技法** · [`scroll`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/scroll.js#L52) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
scroll: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/scroll.js#L52
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「墨林残枫」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出飞檐双塔、朱枫、竹帆。先铺大色块，再用顺着屋坡和山势的短笔触塑形。钟面边缘清晰，远山边缘松散。让笔触跟随物体，不随镜头漂移。
单色 / 限色，日光，清冷、神秘。成图明暗对照色：#514F4B、#716F69、#94918B、#B6B3AD、#E7E4DA。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.46、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
双塔的飞檐像浓墨落在湿纸上，山脚逐渐淡到纸白。朱红只留给岸边的枫树，视线也随之落到渡口。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="works-portal"></a>

## 沙漠绘本 · `works-portal`

[![沙漠绘本](../images/works-portal.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-portal)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=works-portal) · 温暖 / 神秘 / 高饱和 / 日光

灵感来源：Sira《任意门逃亡》

**可运行示例** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`sandCity`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7) · [`caravan139`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/caravan139.js#L80) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读可运行示例（?model=works-portal）。按下面的入口复用建模与渲染代码，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
sandCity: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7
caravan139: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/caravan139.js#L80
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「沙漠绘本」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出沙丘驼队、穹顶集市。先铺大色块，再用顺着屋坡和山势的短笔触塑形。钟面边缘清晰，远山边缘松散。让笔触跟随物体，不随镜头漂移。
高饱和，日光，温暖、神秘。材质与环境起始色：阴影 #592848，亮部 #FFC679，强调色 #B24C32，海水 #EB853F，天空 #F39D43。成图明暗对照色：#16716D、#8F7151、#AFBAA5、#F0B36C、#FEFEE9。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.224（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
沙丘代替了海浪，商队在坡脚留下细小的节奏。圆顶的青绿是暖沙里最清凉的颜色，远远就能认出集市。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="expression"></a>

## 表现主义 · `expression`

[![表现主义](../images/expression.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=expression)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=expression) · 热烈 / 压抑 / 高饱和 / 日光

灵感来源：《极乐迪斯科》

**参考技法** · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`impasto`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
impasto: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「表现主义」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出靛蓝山脊、旋纹笔触。让靛蓝山脊以倾斜笔触卷向天空，孔雀蓝水面铺弯曲长笔触，以金黄和橙红点亮岸线。
高饱和，日光，热烈、压抑。材质与环境起始色：阴影 #2F153B，亮部 #FBE855，强调色 #EE322C，海水 #34677E，天空 #DC8C62。成图明暗对照色：#101747、#512D35、#0A4E6F、#934E2E、#F3B24F。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.428（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
靛蓝山脊倾斜着指向塔尖，水面的长笔触却绕岛打转。橙黄把两股方向相反的力量扣在了岸边。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="disco"></a>

## 油画等距 · `disco`

[![油画等距](../images/disco.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=disco)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=disco) · 怀旧 / 压抑 / 低饱和 / 阴雨雾

灵感来源：《极乐迪斯科》

**参考技法** · [`impasto`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
impasto: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「油画等距」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出旧港、厚涂刮刀。先铺大色块，再用顺着屋坡和山势的短笔触塑形。钟面边缘清晰，远山边缘松散。让笔触跟随物体，不随镜头漂移。
低饱和，阴雨雾，怀旧、压抑。材质与环境起始色：外墙 #C1B8A1，屋顶 #484F49，梁柱 #493932，树冠 #8F6934，地面 #918055，灯光 #F6C47A，高空 #73766E，雾 #C9BC9B，山 #505B58，水 #526763。成图明暗对照色：#576968、#768784、#92948A、#B2A897、#FFECB9。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.785、仰角 b=0.615（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
灰绿把港口罩在一层旧色里。近岸的亮面像用刮刀推开，轮廓有时中断，眼睛却会自动补齐石阶。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="pastel"></a>

## 迟到的星期日 · `pastel`

[![迟到的星期日](../images/pastel.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=pastel)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=pastel) · 治愈 / 俏皮 / 明亮粉彩 / 日光

灵感来源：jiyuan《星铃屿》 · 迟到的星期日

**参考技法** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「迟到的星期日」。采用绘画渲染，以彩铅帆影 · 条纹灯塔为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
红白灯塔立在一小块绿地上。彩色三角帆散落在纸面，远处的船只淡得只剩几笔。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
将岛心灯塔与周围小船分层排开。用固定于物体表面的彩铅排线，远景降低饱和度并软化轮廓，帆船慢速摆动。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#303B46、#CF4533、#F6BF50、#84985C、#F0E7D9为主色，保持明亮粉彩，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="illustration"></a>

## 花潮来信 · `illustration`

[![花潮来信](../images/illustration.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=illustration)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=illustration) · 温暖 / 神秘 / 高饱和 / 夜景

灵感来源：jiyuan《星铃屿》 · 花潮来信

**参考技法** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「花潮来信」。采用绘画渲染，以山茶花海 · 青绿月轮为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
巨大的青色月轮挨着屋顶，近处红山茶从深色浪花中探出来。花瓣与海水都带着木刻般的细线。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用青灰圆月压住远山，暖褐屋瓦居中。近景多层红花与暗青浪形交错，套色错位控制在细轮廓以内。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#101F2A、#27585A、#93BAB3、#DD482A、#F4E1BC为主色，保持高饱和，照明以夜景为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="neva"></a>

## 极简水彩留白 · `neva`

[![极简水彩留白](../images/neva.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=neva)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=neva) · 宁静 / 清冷 / 明亮粉彩 / 日光

灵感来源：《Neva》

**参考技法** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`gRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
gRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「极简水彩留白」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出淡青远山、朱红点染。先铺大色块，再用顺着屋坡和山势的短笔触塑形。钟面边缘清晰，远山边缘松散。让笔触跟随物体，不随镜头漂移。
明亮粉彩，日光，宁静、清冷。材质与环境起始色：天空 #FFFDF6，雾 #FFFDF8，远山 #B4C8CE，水 #C8DFE3，阴影 #415665，亮部 #FFF9ED。成图明暗对照色：#912B2C、#707074、#B3AD93、#CFD7D6、#F3F5F0。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
远山淡到几乎消失，塔身和岛屿只占了几处灰绿。右下方一叶朱红的帆，让大片留白有了方向。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="sketch"></a>

## 繁花邮局 · `sketch`

[![繁花邮局](../images/sketch.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=sketch)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=sketch) · 俏皮 / 温暖 / 明亮粉彩 / 日光

灵感来源：jiyuan《星铃屿》 · 繁花邮局

**参考技法** · [`planter`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6) · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
planter: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「繁花邮局」。采用绘画渲染，以彩铅花树 · 湖畔邮局为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
一圈花树从水边开到邮局屋檐。粉红花冠下露出蓝色钟楼，小船贴着码头停靠。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用彩铅色块画出邮局、钟面、弯曲枝干和湖岸。让花簇远疏近密，背景保留明亮的粉蓝纸纹，细线刻出船身。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#283650、#5468AF、#D65376、#F7A5C0、#A7DCEB为主色，保持明亮粉彩，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="ink"></a>

## 双塔墨绘 · `ink`

[![双塔墨绘](../images/ink.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=ink)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=ink) · 宁静 / 清冷 / 单色 / 限色 / 日光

灵感来源：自制 · 3D 风格库

**参考技法** · [`rulerWall`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31) · [`wetRidge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
rulerWall: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31
wetRidge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「双塔墨绘」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出朱砂印日、双塔界画。用浓墨界画勾出双塔，在右上纸白处压一枚朱砂日轮。边缘略带纸纹，山脊遮住日轮，树丛点少量赭红。
单色 / 限色，日光，宁静、清冷。成图明暗对照色：#232927、#616465、#C7351D、#BCB8B1、#F7F4EB。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.117（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
双塔之间留了一点空，湿墨从那里洇进远山。右上角的一轮朱日像纸上落了印，树梢只沾到几笔红。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="paint"></a>

## 手绘动画 · `paint`

[![手绘动画](../images/paint.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=paint)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=paint) · 治愈 / 宁静 / 低饱和 / 日光

灵感来源：自制 · 3D 风格库

**参考技法** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`medium`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
medium: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「手绘动画」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出动画美术背景。先铺大色块，再用顺着屋坡和山势的短笔触塑形。钟面边缘清晰，远山边缘松散。让笔触跟随物体，不随镜头漂移。
低饱和，日光，治愈、宁静。成图明暗对照色：#285671、#717271、#AE9378、#849CB2、#F3D1A8。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.317（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
远山的色块里藏着轻微笔触，近景屋檐则用清楚的深线收边。两种画法让小岛像被放进一张手绘背景里。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="jiangnan"></a>

## 江南浅绛 · `jiangnan`

[![江南浅绛](../images/jiangnan.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=jiangnan)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=jiangnan) · 宁静 / 治愈 / 低饱和 / 日光

灵感来源：自制 · 星铃屿

**参考技法** · [`scroll`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/scroll.js#L52) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
scroll: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/scroll.js#L52
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

请交付一个可直接运行的 HTML，用 Three.js 实现可自由环视的「江南浅绛」。固定库版本，程序生成几何与材质，不依赖本地素材。若附参考图，只用它校对构图与光色，不能把图片当作岛屿或背景贴片。

【首帧目标】
从海上斜看钟楼小岛。前景小船和码头引向石阶，中景钟楼是视觉中心，远山衬出塔尖。绘画渲染，突出赭日浅绛、春水柳色。让塔尖左侧悬一轮朱橙暖日，天空留出淡黄色纸白。柳绿的倒影逐层散进春水，近处檐线用赭墨收紧。
低饱和，日光，宁静、治愈。成图明暗对照色：#51352C、#836144、#8DB69E、#E35328、#FFF3CA。

【先搭白模，锁定比例】
Y 轴向上，海面 y=0。沿角度 t 取岛岸半径 r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t)，岸线 (x,z)=(r cos t,0.823r sin t)。中央抬高，边缘做岩石断面。主塔轴心 (x,z)=(-0.94,-1.53)，钟面中心约 (-0.94,5.242,-0.179)，朝 +Z。分件建出石基、塔身、檐口、尖顶、钟盘和指针。沿 +Z 留出下行台阶，码头向前延至 z≈7，低房和树丛分列两侧，不挡钟面。

【竖屏相机起点】
透视相机 near=0.08、far=240。令 q=视口宽/高，垂直视角为 2×atan(tan(17°)×max(1,0.75/q))，转为度数传入。目标 P=(0,4.16,1.62)，方位 a=0.255、仰角 b=0.117（弧度），距离 D=max(18.25,14.93/max(0.75,q))×1.225/0.612。机位 P+D×(sin(a)cos(b),sin(b),cos(a)cos(b))，看向 P。竖屏 setViewOffset(w,h,0,round(0.037h),w,h)。先保证塔尖与前景船完整，再微调距离。

【着色与运动建议】
先画大色块，再用物体空间噪声调笔触。屋顶沿坡向、海面沿水平方向铺笔，钟面刻度用单独遮罩保护。用镜像相机把岸上景物画入半分辨率纹理，反射时排除水面自身。两层错速波纹横向扰动反射，船体随波轻微起伏。固定随机种子，动画使用秒计时。单指拖动环视、双指或滚轮缩放；调整窗口时重算投影。重复构件用实例化，限制像素比，画面无文字按钮。

【对照验收】
朱橙的太阳落在飞檐左边。远山只剩薄薄一层浅赭，塔下的春水却一层比一层绿。
在 390×844 首帧核对上述特征，再旋转 90° 检查背面、遮挡和倒影。若不符，先改机位与轮廓，再调光色，最后加细节。输出完整代码，不省略着色器或交互逻辑。
```

</details>

<a name="wash"></a>

## 花信灯屿 · `wash`

[![花信灯屿](../images/wash.jpg)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=wash)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=wash) · 宁静 / 梦幻 / 明亮粉彩 / 日光

灵感来源：jiyuan《星铃屿》 · 花信灯屿

**参考技法** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`gRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
gRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「花信灯屿」。采用绘画渲染，以粉彩花林 · 湖心灯塔为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
远处的粉色树干在水里化成竖长色带，岛心一截朱红屋顶从浅绿枝叶中露出来。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
做出湖心小塔和多层粉白花林，背景树干向上拉长；半透明水彩边缘与湖面反射相接，保留前景红屋顶的实色。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#49786D、#CD5962、#94C5B9、#F2BEC4、#FDF1DA为主色，保持明亮粉彩，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-02"></a>

## 中国水墨 · `starbell-02`

[![中国水墨](../images/starbell-02.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-02)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-02) · 渲染与几何 / 实时 3D / 单色 / 限色 / 日光

灵感来源：jiyuan · 星铃屿 02 · 渲染与几何 · V2

**参考技法** · [`wetRidge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
wetRidge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「中国水墨」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
纸白水面接上淡墨群山，朱日悬在右上角，塔下的树和船用浓墨落笔。

【色彩与光照】
采用绘画渲染，光照以日光为主。参考图取色：#353D3D、#9B6F64、#9CA29D、#BFC0B7、#EBE9DD。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-07"></a>

## 日轮绿洲 · `starbell-07`

[![日轮绿洲](../images/starbell-07.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-07)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-07) · 主题小岛 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 07 · 主题小岛

**参考技法** · [`sandCity`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7) · [`bedTile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
sandCity: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7
bedTile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「日轮绿洲」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
绿松石色的水环绕浅砂石阶，低矮棕榈和穹顶塔楼在日光里展开。

【色彩与光照】
采用绘画渲染，光照以日光为主。参考图取色：#71736C、#6899BF、#D49E6D、#B3ADAD、#EFE4D8。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-13"></a>

## 朱桥赭墨 · `starbell-13`

[![朱桥赭墨](../images/starbell-13.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-13)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-13) · 建筑重构 / 实时 3D / 自然色 / 黄昏暖光

灵感来源：jiyuan · 星铃屿 13 · 建筑重构 · V2

**参考技法** · [`rulerWall`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
rulerWall: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「朱桥赭墨」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
朱红拱桥穿过赭石山谷，墨线勾勒层叠屋檐，岸边留下小块青绿水色。

【色彩与光照】
采用绘画渲染，光照以黄昏暖光为主。参考图取色：#5C2B13、#9B3018、#976229、#D19643、#FECE9F。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-16"></a>

## 暮林绘卷 · `starbell-16`

[![暮林绘卷](../images/starbell-16.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-16)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-16) · 建筑重构 / 实时 3D / 自然色 / 阴雨雾

灵感来源：jiyuan · 星铃屿 16 · 建筑重构 · V2

**参考技法** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「暮林绘卷」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
暮色里一棵斜生的老树罩住木楼，背后细长林干从灰紫雾气中浮出。

【色彩与光照】
采用绘画渲染，光照以阴雨雾为主。参考图取色：#2A232F、#58565E、#94A09D、#BA9C71、#F5CE8C。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-17"></a>

## 芥黄绘本 · `starbell-17`

[![芥黄绘本](../images/starbell-17.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-17)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-17) · 建筑重构 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 17 · 建筑重构 · V2

**参考技法** · [`gRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
gRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「芥黄绘本」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
芥黄色房屋配青灰屋顶，浅绿坡地与留白水面之间点缀小船，边缘柔软如绘本。

【色彩与光照】
采用绘画渲染，光照以日光为主。参考图取色：#626342、#A4AB63、#A3BAA4、#ACC3C8、#DDDDBA。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-19"></a>

## 浮岩厚彩 · `starbell-19`

[![浮岩厚彩](../images/starbell-19.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-19)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-19) · 建筑重构 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 19 · 建筑重构 · V2

**参考技法** · [`impasto`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137) · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
impasto: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「浮岩厚彩」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
绿瓦小楼悬在赭红浮岩之上，用厚重笔触塑造岩石断面和松树的亮边。

【色彩与光照】
采用绘画渲染，光照以日光为主。参考图取色：#5E493A、#5FA07A、#A9B4A1、#CDBCA9、#FAF6D4。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-29"></a>

## 日照鸟舍 · `starbell-29`

[![日照鸟舍](../images/starbell-29.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-29)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-29) · 场景实验 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 29 · 场景实验

**参考技法** · [`scatter144`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67) · [`shoreline`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L4) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
scatter144: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67
shoreline: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L4
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「日照鸟舍」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
浅金色鸟舍和花丛悬在光里，细线从上方垂下，水面留下清透的蓝绿倒影。

【色彩与光照】
采用绘画渲染，光照以日光为主。参考图取色：#49455C、#B35E5A、#D5A36B、#A9C9A7、#FCF5D6。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-38"></a>

## 朱墨风卷 · `starbell-38`

[![朱墨风卷](../images/starbell-38.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-38)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-38) · 平行世界 / 实时 3D / 自然色 / 日光

灵感来源：jiyuan · 星铃屿 38 · 平行世界 · V3

**参考技法** · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`rulerWall`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
rulerWall: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「朱墨风卷」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
一轮朱日压在纸色天边，飞檐和枯松倾向一侧，浓墨风纹环绕塔脚。

【色彩与光照】
采用绘画渲染，光照以日光为主。参考图取色：#473D2A、#7E806E、#DBAF68、#CCBB91、#F4D694。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-48"></a>

## 风雕沙海 · `starbell-48`

[![风雕沙海](../images/starbell-48.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-48)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-48) · 平行世界 / 实时 3D / 自然色 / 黄昏暖光

灵感来源：jiyuan · 星铃屿 48 · 平行世界 · V3

**参考技法** · [`height139`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/caravan139.js#L9) · [`sandCity`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
height139: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/caravan139.js#L9
sandCity: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

参照《星铃屿》的实时场景「风雕沙海」，设计一个可环视的 Three.js 钟楼场景。以下提示词根据成片整理，并非原始指令。

【首帧构图】
风把沙丘雕成层叠柔软的曲线，拱门和小塔立在粉橙色沙海中央。

【色彩与光照】
采用绘画渲染，光照以黄昏暖光为主。参考图取色：#613740、#C26E55、#D59072、#E0A38B、#F7D6A7。把最清晰的形状留在主体，远景简化层次。

【空间与交互】
前景、钟楼和背景分开建模，保留转动时的遮挡关系。支持拖动环视、双指或滚轮缩放；视口变化时保留主要轮廓。静态零件共用几何和材质，离屏暂停渲染。
```

</details>

<a name="starbell-54"></a>

## 迟到的星期日 · `starbell-54`

[![迟到的星期日](../images/starbell-54.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-54)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-54) · 03 号系列 / 实时 3D / 明亮粉彩 / 日光

灵感来源：jiyuan · 星铃屿 54 · 03 号系列 · D03

**参考技法** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「迟到的星期日」。采用绘画渲染，以彩铅帆影 · 条纹灯塔为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
红白灯塔立在一小块绿地上。彩色三角帆散落在纸面，远处的船只淡得只剩几笔。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
将岛心灯塔与周围小船分层排开。用固定于物体表面的彩铅排线，远景降低饱和度并软化轮廓，帆船慢速摆动。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#303B46、#CF4533、#F6BF50、#84985C、#F0E7D9为主色，保持明亮粉彩，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-60"></a>

## 花信灯屿 · `starbell-60`

[![花信灯屿](../images/starbell-60.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-60)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-60) · 72 岛精选 / 实时 3D / 明亮粉彩 / 日光

灵感来源：jiyuan · 星铃屿 60 · 72 岛精选 · L06

**参考技法** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`gRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
gRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「花信灯屿」。采用绘画渲染，以粉彩花林 · 湖心灯塔为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
远处的粉色树干在水里化成竖长色带，岛心一截朱红屋顶从浅绿枝叶中露出来。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
做出湖心小塔和多层粉白花林，背景树干向上拉长；半透明水彩边缘与湖面反射相接，保留前景红屋顶的实色。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#49786D、#CD5962、#94C5B9、#F2BEC4、#FDF1DA为主色，保持明亮粉彩，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-61"></a>

## 花潮来信 · `starbell-61`

[![花潮来信](../images/starbell-61.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-61)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-61) · 72 岛精选 / 实时 3D / 高饱和 / 夜景

灵感来源：jiyuan · 星铃屿 61 · 72 岛精选 · P01

**参考技法** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「花潮来信」。采用绘画渲染，以山茶花海 · 青绿月轮为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
巨大的青色月轮挨着屋顶，近处红山茶从深色浪花中探出来。花瓣与海水都带着木刻般的细线。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用青灰圆月压住远山，暖褐屋瓦居中。近景多层红花与暗青浪形交错，套色错位控制在细轮廓以内。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#101F2A、#27585A、#93BAB3、#DD482A、#F4E1BC为主色，保持高饱和，照明以夜景为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>

<a name="starbell-63"></a>

## 繁花邮局 · `starbell-63`

[![繁花邮局](../images/starbell-63.webp)](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-63)

[旋转查看](https://neta.art/app/3d-skill-book?lang=zh-CN&model=starbell-63) · 72 岛精选 / 实时 3D / 明亮粉彩 / 日光

灵感来源：jiyuan · 星铃屿 63 · 72 岛精选 · R01

**参考技法** · [`planter`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6) · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>展开后点击代码块右上角复制</summary>

```text
实现前先读以下参考源码。这些模块演示可复用的技法，不是本场景的完整实现。请按下文重建主体，借用适合的部分，机位参考 frame。保留适用的许可声明。若无法访问仓库，直接按下方规格独立实现。
planter: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

用 Three.js 交付可直接打开、可环视的三维场景「繁花邮局」。采用绘画渲染，以彩铅花树 · 湖畔邮局为辨识点。不把参考图贴成背景，也不把模型压成平面。

【首帧构图】
一圈花树从水边开到邮局屋檐。粉红花冠下露出蓝色钟楼，小船贴着码头停靠。主体位于画面中间略偏上，留出底部操作区。竖屏保留完整的塔尖与岸线，横屏向两侧扩展环境，不横向拉伸模型。

【造型与材质】
用彩铅色块画出邮局、钟面、弯曲枝干和湖岸。让花簇远疏近密，背景保留明亮的粉蓝纸纹，细线刻出船身。近景、中景和远景独立建模。转动时应看得见构件的厚度、遮挡与视差，避免轮廓漂移。以#283650、#5468AF、#D65376、#F7A5C0、#A7DCEB为主色，保持明亮粉彩，照明以日光为准。

【镜头和交互】
单指水平拖动环视，垂直拖动调整俯角；滚轮或双指缩放，限制最近距离以免穿模。松手后平稳停住。调整画布时按主体包围盒校正取景，不裁掉主体。

【性能】
共享几何体与材质，重复物件实例化，合并静态网格。设定手机像素上限；离屏或隐藏时暂停，切换时释放不再使用的纹理和渲染目标。
```

</details>
