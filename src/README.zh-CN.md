# 源码版开发指南

[English](README.md) · [项目首页](../README.zh-CN.md) · [贡献指南](../CONTRIBUTING.zh-CN.md)

![由本地源码渲染的微缩、黏土、橡皮管和沙城](preview.jpg)

## 启动

在项目根目录运行以下命令，不要进入 `src/` 后再启动。Windows 可用 `py -3` 替代 `python3`。

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

用支持 WebGL 2 的浏览器[打开示例](http://127.0.0.1:8080/src/?lang=zh-CN&model=clay)。浏览器需要通过 HTTP 加载模块和数据，不能直接双击 HTML。克隆后不需要联网、密钥、登录或安装 npm 依赖。仅主动点击在线场景链接时离开本地页面。

拖动环视，双指或滚轮缩放。默认按需渲染，点播放看动作。可以在成片、白模、法线和线框之间切换。在参考图对比区拖动分界线，观察对应像素的色差；采样位置相同，不代表三维空间中的同一点。图鉴支持搜索、查看与复制双语提示词。

## 从哪里开始读

- [几何批处理](world/kit.js)：随机种子、法线、顶点色、季节插值和索引打包。`Batch.finish()` 会释放工作数组，共用的批次只构建一次。
- [房屋布局](world/plans.js)、[岸线](world/quay.js)、[地形](world/profile.js)、[村落](world/village.js)、[钟楼](world/tower.js)和[尖顶](world/spire.js)：从建筑落点一路追到钟面、指针和风向标。
- [黏土镇](world/clayTown.js)、[橡皮管小镇](world/rubberTown.js)、[沙城](world/sandCity101.js)：独立建模、船只、角色动作与驼队。
- [相机](camera.js)、[水面距离场](world/coastal.js)、[后处理](world/lens.js)和[发光](world/halation144.js)：机位、视口、深度纹理与像素重建。
- [色差算法](color.js)：取自 Visual Lab 的 sRGB、Lab、CIEDE2000 实现。使用 `de00(toLab(a), toLab(b))` 比较两组 RGB 值。

原版建模和着色器模块来自实际项目，不是用提示词重画。整理时改为本地导入，移除了未使用的船模依赖和音效。[场景入口](scene.js)和[图鉴入口](main.js)是为便于阅读新增的适配层，水面与灯光做了简化。沙城直接渲染，不使用线上完整大气效果和阴影配置。

## 三个动手实验

1. 在 `scene.js` 的 `reset()` 中把 `yaw` 从 `0.255` 改成 `0.8`。重新载入后点复位，观察钟楼侧墙。轨道参数用弧度，投影角用度。
2. 修改 `world/plans.js` 第一组数据第四个值，观察微缩和黏土两种场景的建筑宽度。白模模式能帮助区分几何和材质的变化。
3. 在微缩、像素、金秋、赛璐璐间切换。四者共享港湾几何。追踪 `select → invalidate → draw`，对照 `scene.userData.media`、`season.value` 与 `staticRevision`。画风编号不是 JSON 行号。

可用的 `?model=` 参数为 `mini`、`pixel`、`autumn`、`cel`、`clay`、`rubber`、`works-portal`。本地提供四组建模、七个实时模式，以及全部 165 项预览和双语提示词。参考图对比不是双实时渲染。没有打包其余线上场景、第三方模型包、完整开场影片、编辑工程或线上服务。

## 验证

在根目录运行 `python3 tools/check.py` 检查数据、文档、图片与导入路径。可选用 Node.js 20+ 运行 `node tools/test-color.mjs`。修改后请在浏览器复核切换、旋转、缩放、复位、播放、取色和复制。参见[许可范围](../docs/License.zh-CN.md)与 [Three.js 声明](world/lib/LICENSE.txt)。
