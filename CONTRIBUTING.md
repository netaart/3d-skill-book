# Contributing to 3D Skill Book

[Chinese guide](CONTRIBUTING.zh-CN.md)

Report issues with a scene ID, expected result, device, browser and steps to reproduce. Do not post access tokens or private configuration.

1. Add a matching pair of entries to `prompts.json` and `prompts.en.json` in the same ID order. Translate the title, style, tags, credit and full prompt. Use romanized names in English and retain original names in Chinese. Keep camera parameters and color values identical.
2. Supply a matching JPEG or WebP under `images/` named after the ID. Include original credits and redistribution terms. Do not submit third-party material without permission.
3. Run `python3 tools/build.py` with Python 3.10 or later. Commit the generated pages, not hand edits to them. Preview both language editions.
4. For code changes, explain the behavior and test it in a WebGL 2 browser. Include a before/after screenshot for visual changes.

Submit only contributions you can license under the applicable [terms](LICENSE).

For new scenes, add the matching function names in `tools/references.py`, then run `python3 tools/references.py` before rebuilding. Only mark a scene runnable if it has a working local model selector. Keep the pinned commit and line numbers consistent.
