[![Clocktower Island](images/cover.jpg)](https://neta.art/app/3d-skill-book?lang=en)

# 3D Skill Book

[![Stars](https://img.shields.io/github/stars/netaart/3d-skill-book?style=social&label=Stars&cacheSeconds=300)](https://github.com/netaart/3d-skill-book) ![Scenes](https://img.shields.io/badge/scenes-165-16796c) ![Three.js](https://img.shields.io/badge/Three.js-WebGL2-222222)

[Chinese edition](README.zh-CN.md) · [Live gallery](https://neta.art/app/3d-skill-book?lang=en) · [Prompt data](prompts.en.json) · [Contribute](CONTRIBUTING.md) · [Source guide](src/README.md)

Explore 165 orbitable Three.js scenes, from bold ink to paper craft. All 150 distinct prompts are available in English and Chinese. 15 Starbell entries reuse the prompts of their matching clocktower scenes.

[English JSON](prompts.en.json) · [Chinese JSON](prompts.json) · [CC BY 4.0 / MIT](LICENSE)

Each prompt links to [scene-specific source references](tools/references.py) at the relevant declarations. “Related techniques” points to reusable code, not a complete implementation of that scene.

## Run the source edition

[![Local WebGL renders](src/preview.jpg)](src/README.md)

Four procedural builds, seven live modes, editable shaders, the full bilingual gallery and a reference-image color lab. Requires Python 3.10+ and a WebGL 2 browser. No API key or frontend install.

```sh
git clone https://github.com/netaart/3d-skill-book.git
cd 3d-skill-book
python3 -m http.server 8080 --bind 127.0.0.1
```

[Open the local viewer](http://127.0.0.1:8080/src/?lang=en) · [Scene entry](src/scene.js) · [Clocktower geometry](src/world/tower.js) · [Shaders](src/world/lens.js)

## Featured · Click a preview for its prompt

Jewel Cove | Twin Towers in Ink | Tiger Lantern at the Ferry
:---: | :---: | :---:
[![Jewel Cove](images/works-slack.jpg)](docs/Toon.md#works-slack) | [![Twin Towers in Ink](images/ink.jpg)](docs/Painterly.md#ink) | [![Tiger Lantern at the Ferry](images/house-ginger.jpg)](docs/Materials.md#house-ginger)
[View in 3D ↗](https://neta.art/app/3d-skill-book?lang=en&model=works-slack) | [View in 3D ↗](https://neta.art/app/3d-skill-book?lang=en&model=ink) | [View in 3D ↗](https://neta.art/app/3d-skill-book?lang=en&model=house-ginger)

Miniature Island | A Belated Sunday | Firefly Forest
:---: | :---: | :---:
[![Miniature Island](images/mini.jpg)](docs/Materials.md#mini) | [![A Belated Sunday](images/pastel.jpg)](docs/Painterly.md#pastel) | [![Firefly Forest](images/house-fungi.jpg)](docs/Lighting.md#house-fungi)
[View in 3D ↗](https://neta.art/app/3d-skill-book?lang=en&model=mini) | [View in 3D ↗](https://neta.art/app/3d-skill-book?lang=en&model=pastel) | [View in 3D ↗](https://neta.art/app/3d-skill-book?lang=en&model=house-fungi)

## All prompts

Style | Count | Examples
---|---:|---
[Toon](docs/Toon.md) | 17 | Jewel Cove · Bold Ink Comics · Rhythmic Cel Shading
[Painterly](docs/Painterly.md) | 27 | Belle Époque Fantasy in Oils · Starry Night · Autumn Maples in Ink
[Materials](docs/Materials.md) | 34 | Ice Crystals · Snow Globe · Honey Roll Lantern Island
[Lighting](docs/Lighting.md) | 49 | Rainy Forest Thriller · Cool Gray Silhouettes · Layered Glow
[Retro](docs/Retro.md) | 12 | Neon Pixels · Chunky Pixels · Pixel Art in 3D
[Geometry](docs/Geometry.md) | 15 | Brutalism · Jazz in Black, White and Gold · Vector Light Painting
[Linework](docs/Linework.md) | 11 | Copperplate Engraving · Black-Figure Pottery · Lake District Travel Print

## How to use

1. Pick a preview, expand its prompt and copy the code block into a coding assistant that can produce HTML.
2. Run the result in a WebGL 2 browser. Check the first frame at 390 × 844, then orbit 90° to inspect the back and reflections.
3. Compare with the live scene. Adjust framing and silhouettes before lighting. These prompts were written from finished scenes, not original generation logs. Results will vary.

## Credits and licensing

Thanks to Xixi and the creators credited in each entry. The source edition reuses production modeling and rendering modules. The full hosted player and external model packs are not included.

Prompts, translations, previews and documentation: [CC BY 4.0](LICENSE). Original sample code and tools: [MIT](src/LICENSE). Retain entry credits and indicate changes. Third-party source works and trademarks are excluded.
