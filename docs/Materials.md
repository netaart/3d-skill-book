[← Home](../README.md)

# Materials (34)

[Ice Crystals](#house-ice) · [Snow Globe](#lab-snowglobe) · [Honey Roll Lantern Island · house-cream](#house-cream) · [Gummy Candy](#house-gummy) · [Moss Forest](#house-moss) · [Blue and White Porcelain](#house-porcelain) · [Double Beat Island · paper](#paper) · [Lacquerware](#lab-lacquer) · [Clockwork Bay · house-wood](#house-wood) · [Wool Felt](#folio-wool) · [Stop Motion Set](#harold) · [Paper Sculpture](#papetura) · [Stained Glass](#house-stained) · [Woven Bamboo](#lab-bamboo) · [Starbell Post Office · house-petal](#house-petal) · [Southern Stop Motion](#southmidnight) · [Miniature Island](#mini) · [Tiger Lantern at the Ferry · house-ginger](#house-ginger) · [Clay](#clay) · [Patchwork Quilt](#house-quilt) · [Golden Knights](#starbell-06) · [Clockwork Night](#starbell-20) · [Wind Enamel](#starbell-30) · [Flower Market](#starbell-32) · [Model Town](#starbell-40) · [Rusty Skyway](#starbell-42) · [Dome Dreams](#starbell-43) · [Airship Harbor](#starbell-44) · [Skyrail Market](#starbell-45) · [Double Beat Island · starbell-51](#starbell-51) · [Tiger Lantern at the Ferry · starbell-55](#starbell-55) · [Honey Roll Lantern Island · starbell-57](#starbell-57) · [Clockwork Bay · starbell-58](#starbell-58) · [Starbell Post Office · starbell-64](#starbell-64)

<a name="house-ice"></a>

## Ice Crystals · `house-ice`

[![Ice Crystals](../images/house-ice.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-ice)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-ice) · Cool / Dreamy / Bright pastels / Daylight

Inspiration: Original work: Sixteen Game Worlds

**Related techniques** · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`snow109`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/snow109.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
snow109: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/snow109.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Ice Crystals” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Snowfall · Cracked ice. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Bright pastels, Daylight, Cool, Dreamy. Starting colors for materials and environment: shadow #13357B, highlights #E9FFFF, accent #59DFFC, sea #2763AA, sky #598ED3. Final value and color references: #2C588D, #4D75A7, #6B91B9, #8FB3D5, #ACCCEA.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Roofs and icebergs share a pale blue palette. The island edge nearly dissolves in water, but white ridges and cracks reassemble the transparent forms.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lab-snowglobe"></a>

## Snow Globe · `lab-snowglobe`

[![Snow Globe](../images/lab-snowglobe.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-snowglobe)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-snowglobe) · Dreamy / Calm / Low saturation / Daylight

Inspiration: Sira: Inside the Snow Globe and two other works · Qing Ruo Yu Luo

**Related techniques** · [`dome95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L55) · [`snow109`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/snow109.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
dome95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L55
snow109: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/snow109.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Snow Globe” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Arc lights · Falling snow. Enclose the island in a transparent globe. Move a rim of light along the glass with the viewing angle. Snow spirals slowly inside without obscuring the center of the clock.
Low saturation, Daylight, Dreamy, Calm. Starting colors for materials and environment: shadow #223458, highlights #F0FBFF, accent #CD4552, sea #6499C0, sky #162A59. Final value and color references: #162632, #2F4B6A, #74472B, #AF7349, #70A5C7.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
An arc of light defines the glass shell and the wooden base sets its scale. Snow crosses a dark background as though the globe had just been gently shaken.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="house-cream"></a>

## Honey Roll Lantern Island · `house-cream`

[![Honey Roll Lantern Island](../images/house-cream.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-cream)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-cream) · Soothing / Warm / Bright pastels / Warm sunset light

Inspiration: jiyuan: Starbell Island — Honey Roll Lantern Island

**Related techniques** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Honey Roll Lantern Island” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Paper curls · Honey sunset. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Orange-red crowns ring a creamy tower. A yellow paper sun hangs behind it, while curved paper strips spiral down to the water. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build trees, lighthouse and hills from curled strips and cylinders. Show the thickness of paper layers. Rake warm light across fibers and contact shadows. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #21515B, #468B88, #E88045, #F8D86E, #F8EBC3. Color treatment: Bright pastels. Lighting: Warm sunset light.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="house-gummy"></a>

## Gummy Candy · `house-gummy`

[![Gummy Candy](../images/house-gummy.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-gummy)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-gummy) · Playful / Soothing / Bright pastels / Daylight

Inspiration: Original work: Sixteen Game Worlds

**Related techniques** · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Gummy Candy” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Peach · Lime · Grape. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Bright pastels, Daylight, Playful, Soothing. Starting colors for materials and environment: shadow #E59C95, highlights #FFE5C6, accent #F3936E, sea #84C9C5, sky #FFC9AF. Final value and color references: #95534F, #75AF2E, #D6A99A, #8FD0C4, #F9D4C8.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Jelly greens and pinks overlap under the eaves. Pale water shows through bright edges, giving the solid tower a translucent candy coating.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="house-moss"></a>

## Moss Forest · `house-moss`

[![Moss Forest](../images/house-moss.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-moss)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-moss) · Calm / Soothing / Natural colors / Daylight

Inspiration: Original work: Sixteen Game Worlds

**Related techniques** · [`banks`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/banks.js#L23) · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
banks: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/banks.js#L23
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Moss Forest” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Moss · Forest pools. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Natural colors, Daylight, Calm, Soothing. Starting colors for materials and environment: shadow #122D2A, highlights #BCD770, accent #708526, sea #2D705A, sky #AAC479. Final value and color references: #1B3927, #3B6448, #738C68, #93A884, #CBDBBB.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Moss climbs from stone cracks to roofs, hiding the tower in layers of dark green. A warm glint by the pier gives the eye a point of entry.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="house-porcelain"></a>

## Blue and White Porcelain · `house-porcelain`

[![Blue and White Porcelain](../images/house-porcelain.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-porcelain)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-porcelain) · Calm / Solemn / Monochrome or limited palette / Daylight

Inspiration: Original work: Sixteen Game Worlds

**Related techniques** · [`plumPrint`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plum106.js#L4) · [`finish95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
plumPrint: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plum106.js#L4
finish95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Blue and White Porcelain” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Plum blossoms · White glaze. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Monochrome or limited palette, Daylight, Calm, Solemn. Starting colors for materials and environment: shadow #083582, highlights #FCFDF9, accent #1044A7, sea #89C0DC, sky #D5ECEA. Final value and color references: #182F6E, #6A91B7, #92ADC6, #B7C9D6, #FAFAEF.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.46, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Blue patterns on white glaze turn with the eaves. Distant peaks resemble pale underglaze blue, and the water prints the blue-white arrangement again.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="paper"></a>

## Double Beat Island · `paper`

[![Double Beat Island](../images/paper.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=paper)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=paper) · Playful / Warm / Monochrome or limited palette / Daylight

Inspiration: jiyuan: Starbell Island — Double Beat Island

**Related techniques** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Double Beat Island” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Red and black silhouettes · Seabird lighthouse. Do not use the reference as a background or flatten the model into a plane.

[Composition]
On ivory paper a black-and-white puppy stands back to back with a vermilion lighthouse. A black shoreline ring tightens the outline; birds guide the eye back to the spire. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Assemble dog, tower and circular base from flattened spheres and cones. Preserve negative space between the two masses. Stagger the seabirds’ wingbeats and shade the tower with hard transitions. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #241C1A, #A85332, #E23F22, #E6C8A1, #F5EADB. Color treatment: Monochrome or limited palette. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="lab-lacquer"></a>

## Lacquerware · `lab-lacquer`

[![Lacquerware](../images/lab-lacquer.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-lacquer)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-lacquer) · Solemn / Mysterious / Low key / Night

Inspiration: Bai Lian: Lacquer Room: 3D Lacquer Workshop

**Related techniques** · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`goldLeaf`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
goldLeaf: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Lacquerware” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Black lacquer · Cinnabar · Gold. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Low key, Night, Solemn, Mysterious. Starting colors for materials and environment: shadow #140E18, highlights #EF3A21, accent #B31412, sea #42151A, sky #100E18. Final value and color references: #30171A, #8E1B14, #522D2B, #67372E, #E59E4D.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Black lacquer swallows detail except for narrow gold lines at corners. Reflected light separates the vermilion roof from the dark red sky.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="house-wood"></a>

## Clockwork Bay · `house-wood`

[![Clockwork Bay](../images/house-wood.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-wood)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-wood) · Warm / Playful / High saturation / Daylight

Inspiration: jiyuan: Starbell Island — Clockwork Bay

**Related techniques** · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Clockwork Bay” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Painted domes · Clockwork. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Windows of many sizes puncture a scarlet tower. A dark gear ring wraps beneath its brass dome. A boat lies at its foot. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build a toy factory from painted cylinders, arched windows, rivets and gears. Turn the ring slowly around the tower axis and contrast warm yellow parts against blue. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #202037, #B3352A, #F58F1A, #E8C641, #729AC9. Color treatment: High saturation. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="folio-wool"></a>

## Wool Felt · `folio-wool`

[![Wool Felt](../images/folio-wool.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=folio-wool)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=folio-wool) · Warm / Soothing / Natural colors / Daylight

Inspiration: Original 3D Style Library

**Related techniques** · [`cloth100`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L4) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
cloth100: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L4
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Wool Felt” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Soft felt shingles. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Natural colors, Daylight, Warm, Soothing. Starting colors for materials and environment: shadow #633849, highlights #FFE6B3, accent #CC4C49, sea #559298, sky #F3B591. Final value and color references: #556C73, #AB716B, #4B97B0, #97B4C5, #FCE9C8.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Tiny fibers fringe soft tiles. Even stone walls resemble pliable felt. Pink crowns and cool blue water make the texture feel warmer.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="harold"></a>

## Stop Motion Set · `harold`

[![Stop Motion Set](../images/harold.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=harold)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=harold) · Nostalgic / Warm / Natural colors / Daylight

Inspiration: Harold Halibut

**Related techniques** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Stop Motion Set” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Wooden shutters · Flocked grass. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Natural colors, Daylight, Nostalgic, Warm. Starting colors for materials and environment: exterior walls #F1CF9C, roof #BC5933, beams and columns #734633, canopy #637E3B, ground #869043, lights #FFD377, upper sky #83896F, fog #E8D8AA, mountains #757749, water #38605C. Final value and color references: #2A4436, #596239, #8D744D, #CAB594, #E9D3B1.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Wooden louvers overlap beside windows. Grass resembles short flocking. Both the near pier and distant hills retain the hard edges of handmade scenery.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="papetura"></a>

## Paper Sculpture · `papetura`

[![Paper Sculpture](../images/papetura.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=papetura)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=papetura) · Calm / Dreamy / Low saturation / Warm sunset light

Inspiration: Papetura

**Related techniques** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Paper Sculpture” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize White paper fibers · Translucent folds. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Low saturation, Warm sunset light, Calm, Dreamy. Starting colors for materials and environment: sky #BDA88D, fog #FFF5D8, distant peaks #D8BFA2, water #E4CFAD, shadow #835B43, highlights #FFF8E5. Final value and color references: #787573, #AE9077, #B7A897, #D6C5AD, #FEEEA3.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Only folds distinguish the warm white paper tiles from the tower. Light passes through thin edges; thicker layers deepen to tea brown.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="house-stained"></a>

## Stained Glass · `house-stained`

[![Stained Glass](../images/house-stained.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-stained)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-stained) · Dreamy / Solemn / High saturation / Night

Inspiration: Original work: Sixteen Game Worlds

**Related techniques** · [`finish95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118) · [`lead101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L24) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
finish95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118
lead101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L24
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Stained Glass” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Lead strips · Jewel-toned glass. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
High saturation, Night, Dreamy, Solemn. Starting colors for materials and environment: shadow #180F36, highlights #FFE891, accent #F84243, sea #1AA5AB, sky #314297. Final value and color references: #17294B, #51496F, #8D5331, #885374, #F2B044.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Dark lead divides roofs into jewel-like fragments. Sunset passes through them, carrying warmth from the tower core to violet-blue water.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lab-bamboo"></a>

## Woven Bamboo · `lab-bamboo`

[![Woven Bamboo](../images/lab-bamboo.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-bamboo)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-bamboo) · Warm / Nostalgic / Natural colors / Warm sunset light

Inspiration: Gaudik: Chaoshan Bamboo Lantern and two other works

**Related techniques** · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Woven Bamboo” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Woven bamboo · Lantern light. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Natural colors, Warm sunset light, Warm, Nostalgic. Starting colors for materials and environment: shadow #533421, highlights #FFE7A3, accent #E59B48, sea #797044, sky #54402C. Final value and color references: #135354, #6C592C, #28726E, #759988, #B09051.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Bamboo strips interweave over the walls. Tight areas darken and open ones transmit light. Warm yellow under the eaves reveals the weave layer by layer.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="house-petal"></a>

## Starbell Post Office · `house-petal`

[![Starbell Post Office](../images/house-petal.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-petal)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-petal) · Soothing / Dreamy / Bright pastels / Daylight

Inspiration: jiyuan: Starbell Island — Starbell Post Office

**Related techniques** · [`clayTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46) · [`clayTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
clayTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46
clayTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Starbell Post Office” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Pink treetops · Candy shoreline. Do not use the reference as a background or flatten the model into a plane.

[Composition]
A pink lighthouse and plump flowering trees resemble gumdrops. Pale blue water stretches red roofs and green leaves into short reflections. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Use rounded volumes for the bright yellow pier, pink tower, treetops and mailbox. Offset sparse horizontal dashes on the water. Give surfaces a matte sugar coating. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #245569, #DA225C, #FF7FAB, #FBC745, #8EDBED. Color treatment: Bright pastels. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="southmidnight"></a>

## Southern Stop Motion · `southmidnight`

[![Southern Stop Motion](../images/southmidnight.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=southmidnight)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=southmidnight) · Nostalgic / Mysterious / Low saturation / Warm sunset light

Inspiration: South of Midnight

**Related techniques** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Southern Stop Motion” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Sunset · Hanging moss · Timber walkways. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Low saturation, Warm sunset light, Nostalgic, Mysterious. Starting colors for materials and environment: exterior walls #D29B65, roof #673337, beams and columns #543232, canopy #7E6743, ground #A06A44, lights #FFAF49, upper sky #6D435F, fog #FFAD57, mountains #633D50, water #8B4C3D. Final value and color references: #704639, #AE7051, #CEA992, #F6AE6D, #FCF9AA.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Sunset stains wooden galleries and hanging moss warm brown. Reflections spread along the pier. Shadow under the eaves resembles a stage curtain.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="mini"></a>

## Miniature Island · `mini`

[![Miniature Island](../images/mini.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=mini)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=mini) · Soothing / Warm / Natural colors / Daylight

Inspiration: Tiny Glade / Dorfromantik

**Runnable example** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, inspect the runnable example (?model=mini). Reuse its geometry and rendering code as appropriate. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Miniature Island” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Macro focus · Shallow depth of field. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Natural colors, Daylight, Soothing, Warm. Final value and color references: #115966, #8D7357, #568689, #8BB2B4, #BBE2E6.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Steps near the tower stay sharp while foreground and distant hills soften together. This narrow band of focus makes the island look like a tabletop model.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="house-ginger"></a>

## Tiger Lantern at the Ferry · `house-ginger`

[![Tiger Lantern at the Ferry](../images/house-ginger.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-ginger)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-ginger) · Warm / Playful / High saturation / Daylight

Inspiration: jiyuan: Starbell Island — Tiger Lantern at the Ferry

**Related techniques** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Tiger Lantern at the Ferry” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Tiger lanterns · Red silk. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Two tiger lanterns guard a red-and-white tower. A long carmine silk ribbon hooks back on itself, its tip as light as cut paper. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Layer paper shapes for tiger heads, brows, ears and shades, edged in black. Sweep two ribbons along 3D curves, fixing their roots while their tips bend in the wind. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #281916, #992443, #E83C73, #EFB76F, #F8E8D4. Color treatment: High saturation. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="clay"></a>

## Clay · `clay`

[![Clay](../images/clay.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=clay)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=clay) · Playful / Warm / Natural colors / Daylight

Inspiration: Hylics 2 / The Dream Machine

**Runnable example** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`clayTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46) · [`clayBoat`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L8) · [`clayPrint`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L11) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, inspect the runnable example (?model=clay). Reuse its geometry and rendering code as appropriate. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
clayTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46
clayBoat: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L8
clayPrint: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L11
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Clay” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Hand-shaped stop motion. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Natural colors, Daylight, Playful, Warm. Final value and color references: #726C58, #329090, #AC8F6F, #70B1AA, #D1D8C9.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Hand-shaped tile edges are slightly uneven and tower corners gently rounded. Diffuse light reveals tiny surface impressions left by fingertips.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="house-quilt"></a>

## Patchwork Quilt · `house-quilt`

[![Patchwork Quilt](../images/house-quilt.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-quilt)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-quilt) · Warm / Nostalgic / Natural colors / Daylight

Inspiration: Original work: Sixteen Game Worlds

**Related techniques** · [`cloth100`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L4) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
cloth100: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L4
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Patchwork Quilt” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Physical materials. Emphasize Linen walls · Quilted panels. Make the island feel small enough to hold. Let bevels catch side light, with contact shadows under eaves and between steps. Reveal surface texture up close and soften distant focus slightly.
Natural colors, Daylight, Warm, Nostalgic. Starting colors for materials and environment: shadow #453356, highlights #F9DBAC, accent #D9575F, sea #409CAA, sky #F5CA8E. Final value and color references: #6A3B30, #4C938B, #AF8E70, #8AB8A6, #D3D0B1.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Separate parts with bevels and contact shadows. Sample textures in object space. Highlights should move along bevels as the view rotates, not be baked into a texture. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Broad fabric patches follow the tower. Stitches cast small shadows along the tiles. Unbleached linen unifies the different patterns.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="starbell-06"></a>

## Golden Knights · `starbell-06`

[![Golden Knights](../images/starbell-06.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-06)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-06) · Themed islands / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 06 · Themed Islands

**Related techniques** · [`land`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28) · [`shoreline`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L4) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
land: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28
shoreline: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L4
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Golden Knights” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Circular shallows surround golden seed heads and a stone tower. Cyan water sets off ochre-orange piers and flags.

[Color and light]
Style: Physical materials. Main lighting: Daylight. Colors sampled from the reference: #5F4B55, #AB6351, #4A95A4, #9E90A2, #CDAEA9. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-20"></a>

## Clockwork Night · `starbell-20`

[![Clockwork Night](../images/starbell-20.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-20)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-20) · Architecture / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 20 · Architecture · V2

**Related techniques** · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Clockwork Night” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
An enormous white clock face stands behind the mechanism. Dark brass gears, pipes and a little clocktower interlock in layers.

[Color and light]
Style: Physical materials. Main lighting: Night. Colors sampled from the reference: #242A26, #564A37, #8B6D4A, #968B70, #D6DCD7. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-30"></a>

## Wind Enamel · `starbell-30`

[![Wind Enamel](../images/starbell-30.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-30)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-30) · Scene study / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 30 · Scene Studies

**Related techniques** · [`goldLeaf`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
goldLeaf: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Wind Enamel” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Against cream, enamel-like powder blue, vermilion and gold fins circle a cottage. Waves curl into intricate patterns.

[Color and light]
Style: Physical materials. Main lighting: Daylight. Colors sampled from the reference: #5F6472, #6A97A1, #58BDD7, #92AEAD, #EEECD8. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-32"></a>

## Flower Market · `starbell-32`

[![Flower Market](../images/starbell-32.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-32)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-32) · Scene study / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 32 · Scene Studies

**Related techniques** · [`dress`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/shops.js#L23) · [`planter`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
dress: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/shops.js#L23
planter: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Flower Market” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Stalls, bright parasols and treetops enclose a flower market square. From above, reveal winding paths and gaps between stalls.

[Color and light]
Style: Physical materials. Main lighting: Daylight. Colors sampled from the reference: #505348, #3B9BA0, #AB7282, #46A1A4, #EABB92. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-40"></a>

## Model Town · `starbell-40`

[![Model Town](../images/starbell-40.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-40)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-40) · Parallel worlds / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 40 · Parallel Worlds · V3

**Related techniques** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Model Town” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Afternoon sun falls on teal roofs and pale steps. The miniature town softens at the edges into a pale blue distance.

[Color and light]
Style: Physical materials. Main lighting: Daylight. Colors sampled from the reference: #76775D, #65ADAB, #BEA658, #CAC59D, #C5D7D5. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-42"></a>

## Rusty Skyway · `starbell-42`

[![Rusty Skyway](../images/starbell-42.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-42)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-42) · Parallel worlds / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 42 · Parallel Worlds · V3

**Related techniques** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Rusty Skyway” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Curved rusty pipes wrap pink-roofed buildings. An elevated street extends outward beneath a bright cyan sky.

[Color and light]
Style: Physical materials. Main lighting: Daylight. Colors sampled from the reference: #634047, #679B9B, #66D2D4, #CAB199, #E7F4E4. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-43"></a>

## Dome Dreams · `starbell-43`

[![Dome Dreams](../images/starbell-43.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-43)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-43) · Parallel worlds / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 43 · Parallel Worlds · V3

**Related techniques** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Dome Dreams” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Layer vintage metal cabins and circular observation windows. A few warm lamps light dark green brass surfaces.

[Color and light]
Style: Physical materials. Main lighting: Night. Colors sampled from the reference: #26332F, #354A44, #536051, #827D5E, #C4C29B. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-44"></a>

## Airship Harbor · `starbell-44`

[![Airship Harbor](../images/starbell-44.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-44)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-44) · Parallel worlds / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 44 · Parallel Worlds · V3

**Related techniques** · [`dockCargo`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/dockCraft.js#L8) · [`airMail`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
dockCargo: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/dockCraft.js#L8
airMail: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Airship Harbor” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A red-roofed airship port floats in pink-violet clouds. Decks, mooring lines and small airships extend skyward along the pier.

[Color and light]
Style: Physical materials. Main lighting: Daylight. Colors sampled from the reference: #604451, #A97880, #A9ABCD, #CAB7D2, #EAD2D4. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-45"></a>

## Skyrail Market · `starbell-45`

[![Skyrail Market](../images/starbell-45.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-45)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-45) · Parallel worlds / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 45 · Parallel Worlds · V3

**Related techniques** · [`dress`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/shops.js#L23) · [`airMail`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
dress: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/shops.js#L23
airMail: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Skyrail Market” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Pale elevated rails and a market spiral around the clocktower. An airship crosses the morning light. Clouds show beneath floating platforms.

[Color and light]
Style: Physical materials. Main lighting: Daylight. Colors sampled from the reference: #574F46, #7589A8, #6698CF, #9FAEC9, #DCD3CE. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-51"></a>

## Double Beat Island · `starbell-51`

[![Double Beat Island](../images/starbell-51.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-51)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-51) · Series 03 / Live 3D / Monochrome or limited palette / Daylight

Inspiration: jiyuan · Starbell Island 51 · Series 03 · A03

**Related techniques** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Double Beat Island” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Red and black silhouettes · Seabird lighthouse. Do not use the reference as a background or flatten the model into a plane.

[Composition]
On ivory paper a black-and-white puppy stands back to back with a vermilion lighthouse. A black shoreline ring tightens the outline; birds guide the eye back to the spire. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Assemble dog, tower and circular base from flattened spheres and cones. Preserve negative space between the two masses. Stagger the seabirds’ wingbeats and shade the tower with hard transitions. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #241C1A, #A85332, #E23F22, #E6C8A1, #F5EADB. Color treatment: Monochrome or limited palette. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-55"></a>

## Tiger Lantern at the Ferry · `starbell-55`

[![Tiger Lantern at the Ferry](../images/starbell-55.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-55)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-55) · Series 03 / Live 3D / High saturation / Daylight

Inspiration: jiyuan · Starbell Island 55 · Series 03 · E03

**Related techniques** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Tiger Lantern at the Ferry” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Tiger lanterns · Red silk. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Two tiger lanterns guard a red-and-white tower. A long carmine silk ribbon hooks back on itself, its tip as light as cut paper. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Layer paper shapes for tiger heads, brows, ears and shades, edged in black. Sweep two ribbons along 3D curves, fixing their roots while their tips bend in the wind. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #281916, #992443, #E83C73, #EFB76F, #F8E8D4. Color treatment: High saturation. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-57"></a>

## Honey Roll Lantern Island · `starbell-57`

[![Honey Roll Lantern Island](../images/starbell-57.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-57)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-57) · Series 03 / Live 3D / Bright pastels / Warm sunset light

Inspiration: jiyuan · Starbell Island 57 · Series 03 · G03

**Related techniques** · [`paperFinish`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
paperFinish: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/paperPlate.js#L2
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Honey Roll Lantern Island” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Paper curls · Honey sunset. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Orange-red crowns ring a creamy tower. A yellow paper sun hangs behind it, while curved paper strips spiral down to the water. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build trees, lighthouse and hills from curled strips and cylinders. Show the thickness of paper layers. Rake warm light across fibers and contact shadows. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #21515B, #468B88, #E88045, #F8D86E, #F8EBC3. Color treatment: Bright pastels. Lighting: Warm sunset light.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-58"></a>

## Clockwork Bay · `starbell-58`

[![Clockwork Bay](../images/starbell-58.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-58)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-58) · Series 03 / Live 3D / High saturation / Daylight

Inspiration: jiyuan · Starbell Island 58 · Series 03 · H03

**Related techniques** · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Clockwork Bay” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Painted domes · Clockwork. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Windows of many sizes puncture a scarlet tower. A dark gear ring wraps beneath its brass dome. A boat lies at its foot. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build a toy factory from painted cylinders, arched windows, rivets and gears. Turn the ring slowly around the tower axis and contrast warm yellow parts against blue. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #202037, #B3352A, #F58F1A, #E8C641, #729AC9. Color treatment: High saturation. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-64"></a>

## Starbell Post Office · `starbell-64`

[![Starbell Post Office](../images/starbell-64.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-64)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-64) · 72 islands / Live 3D / Bright pastels / Daylight

Inspiration: jiyuan · Starbell Island 64 · 72 Islands Selection · R03

**Related techniques** · [`clayTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46) · [`clayTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
clayTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46
clayTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Starbell Post Office” as a directly runnable, orbitable 3D scene in Three.js. Style: Physical materials. Key features: Pink treetops · Candy shoreline. Do not use the reference as a background or flatten the model into a plane.

[Composition]
A pink lighthouse and plump flowering trees resemble gumdrops. Pale blue water stretches red roofs and green leaves into short reflections. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Use rounded volumes for the bright yellow pier, pink tower, treetops and mailbox. Offset sparse horizontal dashes on the water. Give surfaces a matte sugar coating. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #245569, #DA225C, #FF7FAB, #FBC745, #8EDBED. Color treatment: Bright pastels. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>
