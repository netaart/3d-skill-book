# Source edition

[Chinese guide](README.zh-CN.md) · [Project home](../README.md) · [Contributing](../CONTRIBUTING.md)

![Miniature, clay, rubber hose and desert renders](preview.jpg)

These are screenshots from this code, not thumbnails from the hosted app. Use the viewer to change a building, follow it through the render pipeline and inspect how a material or camera change affects its silhouette.

## Start locally

From the **repository root**, not `src/`, run:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [the example](http://127.0.0.1:8080/src/?lang=en&model=clay) in a WebGL 2 browser. On Windows, `py -3` can replace `python3`. Opening the HTML directly will not work: ES modules and the gallery use HTTP. After cloning, the demo needs no network, account, private endpoint, npm install or API key. Only the explicit hosted-scene link leaves the local viewer.

Drag to orbit, pinch or scroll to zoom. **Play** starts motion; frames otherwise render on demand. **Final** restores shading after inspecting clay, normals or wireframe. Change the two image selectors and drag the wipe; the color readout samples the two original images at the same screen position, not the same 3D point. The gallery below searches IDs, names, styles and attribution. Select a card to inspect or copy the prompt.

## What comes from the production project?

| Source | What to trace |
| --- | --- |
| [Batch builder](world/kit.js) | Seeded variation, vertex colors, normal buffers, seasonal attributes and the 16/32-bit index decision in `Batch.finish`. |
| [Footprints](world/plans.js), [coast](world/quay.js), [elevation](world/profile.js) | House placement, procedural shoreline and the height of the clock face. |
| [Village](world/village.js), [clocktower](world/tower.js), [roof](world/spire.js) | Structural meshes, clock hands and weather vane. |
| [Clay](world/clayTown.js), [rubber hose](world/rubberTown.js), [desert](world/sandCity101.js) | Independent geometry, toy boats, character motion and the caravan. |
| [Camera](camera.js) | The hosted camera placement and portrait projection, extracted without the walk controls. |
| [Shoreline field](world/coastal.js), [post-processing](world/lens.js), [emission](world/halation144.js) | Distance field, wave function, depth textures, pixel reconstruction and glow. |
| [Color analysis](color.js) | The Visual Lab's sRGB to Lab conversion and CIEDE2000 distance. Compare two samples with `de00(toLab(a), toLab(b))`. |

The modeling and shader modules are taken from the project, not reconstructed from prompts. Imports were normalized to local files, an unused dependency on the external boat loader was removed and the unused sound routines were left out. [scene.js](scene.js) and [main.js](main.js) are new, smaller entry points. They replace hosted orchestration, simplify water and lighting, and keep the reference gallery independent of WebGL. The packaged Three.js runtime is vendored; the original project modules are readable ES modules.

## First changes to try

1. **Change the camera.** In `scene.js`, edit `reset()` from `yaw=.255` to `yaw=.8`. Reload and press Reset. The tower should stay centered as more of the side wall comes into view. `frame()` takes radians; the projection uses degrees.
2. **Alter a building.** In `world/plans.js`, increase the first footprint's width (fourth value). Reload Miniature and Clay. This is a geometry change, not a texture edit. Build each shared batch only once; `finish()` transfers and releases the working arrays.
3. **Compare materials.** Switch between Miniature, Pixel, Autumn and Cel. They reuse the harbour. `scene.userData.media` selects the resolve, `season.value` blends vertex colors, and `staticRevision` invalidates the cached layer. The numeric IDs in `styles` are shader IDs, not JSON row positions.
4. **Inspect a frame.** In `scene.js`, trace `select → invalidate → draw`. Layer 1 carries static meshes; the camera and lights also see layer 0. The desert uses a direct render rather than the production atmosphere and shadow rig. The normal and wireframe passes use `scene.overrideMaterial`.

Supported `?model=` values: `mini`, `pixel`, `autumn`, `cel`, `clay`, `rubber`, `works-portal`. These are **seven working views of four procedural builds**, not 165 independent local renderers. All 165 cards have local previews and prompts. Remaining hosted scenes, third-party model packs, full film, editor files and production infrastructure are not shipped. The preview comparison is image-based, not two synchronized live renderers. Both languages share the same scene IDs.

## Verify and contribute

Run `python3 tools/check.py` from the root. It checks bilingual IDs, English-only documentation, generated links, image signatures and JS imports. With Node.js 20+ you can also run `node tools/test-color.mjs`. For browser changes test all seven modes, drag, zoom, reset, play/pause, compare different image shapes and copy a prompt in both languages. Check the console and network panel. If the gallery loads but the model does not, verify WebGL 2 hardware acceleration. See [license boundaries](../LICENSE) and the [Three.js notice](world/lib/LICENSE.txt).
