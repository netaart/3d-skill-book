# Contributing · 参与贡献

For a correction, include the scene ID, expected result and a reproducible example. For a new scene, supply your own prompt, a matching JPEG or WebP, attribution and written redistribution terms. Do not submit third-party material without permission.

纠错请提供场景 ID、预期结果和复现方式。新增条目请提供原创提示词、对应 JPEG 或 WebP、署名与明确的再分发条款。不要提交未经许可的素材。

1. Update `prompts.json` and `prompts.en.json` in the same ID order. Add `images/<id>.jpg` or `images/<id>.webp`. / 按相同 ID 顺序更新中英文数据及预览图。
2. Run `python3 tools/build.py` (Python 3.10+) / 重新生成双语首页和分类页。
3. Check the links and include regenerated Markdown in the PR / 核对链接并一并提交生成的文档。

Submit only contributions you can license under the applicable terms in [LICENSE](LICENSE). / 仅提交你有权按本项目许可发布的内容。
