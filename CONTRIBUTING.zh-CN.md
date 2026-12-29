# 贡献指南

[English](CONTRIBUTING.md)

纠错请提供场景 ID、预期结果和复现方式。新增条目请提供原创提示词、对应 JPEG 或 WebP、署名与明确的再分发条款。不要提交未经许可的素材。

1. 中英文数据按相同 ID 顺序更新，翻译标题、标签、来源与提示词。中文保留原始署名，英文用拉丁字母转写。
2. 在 `images/` 添加同名 JPEG 或 WebP，注明来源和授权。
3. 运行 `python3 tools/build.py`，提交生成的双语文档。
4. 代码变更请附 WebGL 2 浏览器测试记录，视觉改动请提供前后截图。

请只提交有权按[项目许可](LICENSE)发布的内容。

新增场景请在 `tools/references.py` 登记适用函数，先运行 `python3 tools/references.py` 再重建图鉴。仅在本地可运行时才标记为示例，请核对固定版本与行号。
