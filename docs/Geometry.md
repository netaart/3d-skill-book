[← Home](../README.md)

# Geometry (15)

[Brutalism](#award-control) · [Jazz in Black, White and Gold](#genesisnoir) · [Vector Light Painting](#vector) · [Voxels](#voxel) · [Cosmic Rock](#award-artful) · [Spiral Beacon · works-laststar](#works-laststar) · [Psychedelic Patterns](#nine-pattern) · [Lime Frequency · lowpoly](#lowpoly) · [Sunset Silhouettes](#firewatch) · [Faceted Cubism](#starbell-04) · [Color Theater](#starbell-05) · [Pulse Engine](#starbell-25) · [Tidal Atlas](#starbell-34) · [Spiral Beacon · starbell-52](#starbell-52) · [Lime Frequency · starbell-65](#starbell-65)

<a name="award-control"></a>

## Brutalism · `award-control`

[![Brutalism](../images/award-control.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=award-control)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=award-control) · Eerie / Solemn / Monochrome or limited palette / Rain and mist

Inspiration: Control

**Related techniques** · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Brutalism” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Geometry and graphics. Emphasize Tidal megastructure · Pilot boat. Break buildings into clearly outlined solids sharing a small set of materials. Separate tower and background with broad value masses, accent the clock with a small bright patch and draw water with rhythmic dashes.
Monochrome or limited palette, Rain and mist, Eerie, Solemn. Starting colors for materials and environment: shadow #160F15, highlights #BEB5AB, accent #FF1A12, sea #50161B, sky #B41210. Final value and color references: #171819, #E3170C, #4F5152, #8F8778, #CAB7AA.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,5.32,1.42), azimuth a=0.51, elevation b=0.12 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.34/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Give roofs, walls and plants separate material IDs. Vary block values by face normal. Avoid full-screen blur other than antialiasing. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Only narrow slits interrupt broad gray walls. Steps extend the tower base into the sea. A distant red sun and a nearby dinghy reveal the monumental scale.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="genesisnoir"></a>

## Jazz in Black, White and Gold · `genesisnoir`

[![Jazz in Black, White and Gold](../images/genesisnoir.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=genesisnoir)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=genesisnoir) · Mysterious / Nostalgic / Low key / Night

Inspiration: Genesis Noir

**Related techniques** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`goldLeaf`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
goldLeaf: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Jazz in Black, White and Gold” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Geometry and graphics. Emphasize Black velvet · Gold outlines. Break buildings into clearly outlined solids sharing a small set of materials. Separate tower and background with broad value masses, accent the clock with a small bright patch and draw water with rhythmic dashes.
Low key, Night, Mysterious, Nostalgic. Starting colors for materials and environment: sky #070710, fog #252337, distant peaks #080815, water #100F1A, shadow #05050D, highlights #F6CD75. Final value and color references: #090807, #312D25, #524628, #715B2D, #D7AB4F.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Give roofs, walls and plants separate material IDs. Vary block values by face normal. Avoid full-screen blur other than antialiasing. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Gold lines break across black. Roofs and reflections survive as a few luminous corners. The eye bridges unfinished contours across broad empty areas.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="vector"></a>

## Vector Light Painting · `vector`

[![Vector Light Painting](../images/vector.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=vector)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=vector) · Mysterious / Cool / Low key / Night

Inspiration: Geometry Wars 3: Dimensions

**Related techniques** · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Vector Light Painting” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Geometry and graphics. Emphasize Teal rim light · Dark reflections. Break buildings into clearly outlined solids sharing a small set of materials. Separate tower and background with broad value masses, accent the clock with a small bright patch and draw water with rhythmic dashes.
Low key, Night, Mysterious, Cool. Starting colors for materials and environment: shadow #030E16, highlights #54FFCF, accent #FAFA87, sea #007068, sky #031124. Final value and color references: #03091A, #103746, #166A6F, #8E6E64, #55C4DC.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Give roofs, walls and plants separate material IDs. Vary block values by face normal. Avoid full-screen blur other than antialiasing. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Thin teal lines circle the island edge while walls stay nearly black. Looser repeated contours in water resemble a signal echo.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="voxel"></a>

## Voxels · `voxel`

[![Voxels](../images/voxel.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=voxel)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=voxel) · Playful / Natural colors / Daylight

Inspiration: Teardown / Cloudpunk

**Related techniques** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Voxels” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Geometry and graphics. Emphasize Block towers · Modular sailboats. Break buildings into clearly outlined solids sharing a small set of materials. Separate tower and background with broad value masses, accent the clock with a small bright patch and draw water with rhythmic dashes.
Natural colors, Daylight, Playful. Final value and color references: #503935, #267495, #8E6D54, #7AA2A9, #ACC9D2.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Give roofs, walls and plants separate material IDs. Vary block values by face normal. Avoid full-screen blur other than antialiasing. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Treetops, spire and sail follow a grid. Seen obliquely, each step reveals a different value. Cubes resolve into a curved coast.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="award-artful"></a>

## Cosmic Rock · `award-artful`

[![Cosmic Rock](../images/award-artful.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=award-artful)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=award-artful) · Dreamy / Vibrant / High saturation / Night

Inspiration: The Artful Escape

**Related techniques** · [`neonSky`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130) · [`cloudFlash118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/bolt101.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
neonSky: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130
cloudFlash118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/bolt101.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Cosmic Rock” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Geometry and graphics. Emphasize Nebulae · Electric sparks. Break buildings into clearly outlined solids sharing a small set of materials. Separate tower and background with broad value masses, accent the clock with a small bright patch and draw water with rhythmic dashes.
High saturation, Night, Dreamy, Vibrant. Starting colors for materials and environment: shadow #140E35, highlights #C594FF, accent #FE367E, sea #5128B2, sky #1C0A4C. Final value and color references: #15102E, #8C1492, #6E2D34, #276A95, #FD75D4.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Give roofs, walls and plants separate material IDs. Vary block values by face normal. Avoid full-screen blur other than antialiasing. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
A purple nebula churns behind the tower. Lightning throws sharp glints onto the sea. The red island between blues and violets resembles a stage spotlight.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="works-laststar"></a>

## Spiral Beacon · `works-laststar`

[![Spiral Beacon](../images/works-laststar.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-laststar)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-laststar) · Calm / Mysterious / Low key / Night

Inspiration: jiyuan: Starbell Island — Spiral Beacon

**Related techniques** · [`swell`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114) · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
swell: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Spiral Beacon” as a directly runnable, orbitable 3D scene in Three.js. Style: Geometry and graphics. Key features: Spiral tides · Silver beacon. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Waves curl in layers around the tower base. Silver crests join the band of stars overhead. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build foam and tower galleries with spiral ribbons. Dot cut faces with pearly strokes. Fix wave bases and move glints only along crests. Keep lanterns pale yellow. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #10132C, #2B3554, #657794, #B3BED7, #FFF4CC. Color treatment: Low key. Lighting: Night.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="nine-pattern"></a>

## Psychedelic Patterns · `nine-pattern`

[![Psychedelic Patterns](../images/nine-pattern.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=nine-pattern)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=nine-pattern) · Eerie / Vibrant / High saturation / Daylight

Inspiration: Illustration to 3D: Nine Approaches

**Related techniques** · [`resonance`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L13) · [`ramp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L36) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
resonance: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L13
ramp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L36
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Psychedelic Patterns” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Geometry and graphics. Emphasize Rhythmic concentric waves. Break buildings into clearly outlined solids sharing a small set of materials. Separate tower and background with broad value masses, accent the clock with a small bright patch and draw water with rhythmic dashes.
High saturation, Daylight, Eerie, Vibrant. Starting colors for materials and environment: shadow #260549, highlights #FFFF59, accent #FF2474, sea #5919C2, sky #2C0E72. Final value and color references: #103347, #4F736A, #E94A4D, #70CE98, #F6CC6C.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Give roofs, walls and plants separate material IDs. Vary block values by face normal. Avoid full-screen blur other than antialiasing. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Black-green patterns ripple outward from the base. Roof red returns in distant mountains, giving the undulating pattern a fixed center.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lowpoly"></a>

## Lime Frequency · `lowpoly`

[![Lime Frequency](../images/lowpoly.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lowpoly)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lowpoly) · Soothing / Calm / Natural colors / Daylight

Inspiration: jiyuan: Starbell Island — Lime Frequency

**Related techniques** · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Lime Frequency” as a directly runnable, orbitable 3D scene in Three.js. Style: Geometry and graphics. Key features: Lime hills · Vintage antenna. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Lime-green tufts surround an olive signal tower whose round openings echo its terraces. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Surround a cylindrical tower with faceted grassy hills. Layer dark green awnings and yellow-green rails. Use thin straight aerials and a fixed key to deepen contact shadows at the base. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #20352A, #636E34, #B8D441, #EFCC91, #92B5AF. Color treatment: Natural colors. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="firewatch"></a>

## Sunset Silhouettes · `firewatch`

[![Sunset Silhouettes](../images/firewatch.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=firewatch)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=firewatch) · Calm / Warm / High saturation / Warm sunset light

Inspiration: Firewatch

**Related techniques** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Sunset Silhouettes” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Geometry and graphics. Emphasize Sunset · Layered mountains. Break buildings into clearly outlined solids sharing a small set of materials. Separate tower and background with broad value masses, accent the clock with a small bright patch and draw water with rhythmic dashes.
High saturation, Warm sunset light, Calm, Warm. Starting colors for materials and environment: sky #DE5341, fog #FFCE76, distant peaks #A34B48, water #EA8251, shadow #23223C, highlights #FFD17B. Final value and color references: #2F3539, #4C7776, #AB8987, #F18959, #FAAD6D.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Give roofs, walls and plants separate material IDs. Vary block values by face normal. Avoid full-screen blur other than antialiasing. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Mountain silhouettes stack like cut paper. Sunset stains the water orange. The vertical spire interrupts the rhythm of horizontal bands.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="starbell-04"></a>

## Faceted Cubism · `starbell-04`

[![Faceted Cubism](../images/starbell-04.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-04)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-04) · Rendering & geometry / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 04 · Rendering and Geometry

**Related techniques** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Faceted Cubism” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Diagonal blue and yellow planes surround an orange sun. Break tower, boats and water into a dense mesh of triangular facets.

[Color and light]
Style: Geometry and graphics. Main lighting: Daylight. Colors sampled from the reference: #4A4F48, #46799A, #4E8EB4, #AF9158, #EBD49D. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-05"></a>

## Color Theater · `starbell-05`

[![Color Theater](../images/starbell-05.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-05)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-05) · Rendering & geometry / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 05 · Rendering and Geometry

**Related techniques** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`celRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
celRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Color Theater” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
The clocktower resembles colorful blocks at center stage. Layer a round sun, geometric mountains and petal ornaments.

[Color and light]
Style: Geometry and graphics. Main lighting: Daylight. Colors sampled from the reference: #474B59, #AA4745, #67A6B7, #E8B746, #C9BDB9. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-25"></a>

## Pulse Engine · `starbell-25`

[![Pulse Engine](../images/starbell-25.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-25)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-25) · Scene study / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 25 · Scene Studies

**Related techniques** · [`resonance`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L13) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
resonance: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L13
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Pulse Engine” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Set a mechanical clock face and black wires against fluorescent green. Square pulses travel along platforms and pipes.

[Color and light]
Style: Geometry and graphics. Main lighting: Night. Colors sampled from the reference: #0A2B22, #326045, #46974F, #21D530, #B5C6AA. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-34"></a>

## Tidal Atlas · `starbell-34`

[![Tidal Atlas](../images/starbell-34.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-34)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-34) · Scene study / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 34 · Scene Studies

**Related techniques** · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`ground`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L9) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
ground: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L9
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Tidal Atlas” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Green contour layers rise from blue water. Give each terrain edge a distinct dark cut face.

[Color and light]
Style: Geometry and graphics. Main lighting: Daylight. Colors sampled from the reference: #405C4C, #1B91A9, #39CCC7, #A0AD79, #55D7CA. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-52"></a>

## Spiral Beacon · `starbell-52`

[![Spiral Beacon](../images/starbell-52.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-52)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-52) · Series 03 / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 52 · Series 03 · B03

**Related techniques** · [`swell`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114) · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
swell: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Spiral Beacon” as a directly runnable, orbitable 3D scene in Three.js. Style: Geometry and graphics. Key features: Spiral tides · Silver beacon. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Waves curl in layers around the tower base. Silver crests join the band of stars overhead. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build foam and tower galleries with spiral ribbons. Dot cut faces with pearly strokes. Fix wave bases and move glints only along crests. Keep lanterns pale yellow. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #10132C, #2B3554, #657794, #B3BED7, #FFF4CC. Color treatment: Low key. Lighting: Night.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-65"></a>

## Lime Frequency · `starbell-65`

[![Lime Frequency](../images/starbell-65.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-65)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-65) · 72 islands / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 65 · 72 Islands Selection · T04

**Related techniques** · [`ridge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
ridge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L3
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Lime Frequency” as a directly runnable, orbitable 3D scene in Three.js. Style: Geometry and graphics. Key features: Lime hills · Vintage antenna. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Lime-green tufts surround an olive signal tower whose round openings echo its terraces. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Surround a cylindrical tower with faceted grassy hills. Layer dark green awnings and yellow-green rails. Use thin straight aerials and a fixed key to deepen contact shadows at the base. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #20352A, #636E34, #B8D441, #EFCC91, #92B5AF. Color treatment: Natural colors. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>
