[← Home](../README.md)

# Painterly (27)

[Belle Époque Fantasy in Oils](#clair) · [Starry Night](#lab-vangogh) · [Autumn Maples in Ink](#inkbound) · [Desert Storybook](#works-portal) · [Expressionism](#expression) · [Isometric Oils](#disco) · [A Belated Sunday · pastel](#pastel) · [Letters in Bloom · illustration](#illustration) · [Minimal Watercolor](#neva) · [Flower Post Office · sketch](#sketch) · [Twin Towers in Ink](#ink) · [Hand-Drawn Animation](#paint) · [Jiangnan in Ochre](#jiangnan) · [Blossom Lantern Island · wash](#wash) · [Chinese Ink](#starbell-02) · [Solar Oasis](#starbell-07) · [Vermilion Bridge](#starbell-13) · [Twilight Scroll](#starbell-16) · [Mustard Storybook](#starbell-17) · [Floating Rocks](#starbell-19) · [Sunlit Aviary](#starbell-29) · [Vermilion Wind](#starbell-38) · [Wind-Carved Sands](#starbell-48) · [A Belated Sunday · starbell-54](#starbell-54) · [Blossom Lantern Island · starbell-60](#starbell-60) · [Letters in Bloom · starbell-61](#starbell-61) · [Flower Post Office · starbell-63](#starbell-63)

<a name="clair"></a>

## Belle Époque Fantasy in Oils · `clair`

[![Belle Époque Fantasy in Oils](../images/clair.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=clair)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=clair) · Nostalgic / Dreamy / Natural colors / Warm sunset light

Inspiration: Clair Obscur: Expedition 33

**Related techniques** · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`impasto`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
impasto: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Belle Époque Fantasy in Oils” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Roses · Golden oils. Climb roses up the tower base and steps. Pick out petal edges with thick strokes of warm gold. Occasionally blow petals past the lens, leaving broken streaks of gold on the water.
Natural colors, Warm sunset light, Nostalgic, Dreamy. Starting colors for materials and environment: exterior walls #F6CF96, roof #913B31, beams and columns #593728, canopy #9E2338, ground #B07A36, lights #FFE38A, upper sky #D88866, fog #FFE3A0, mountains #B77B59, water #9D6657. Final value and color references: #915845, #C87853, #D4916E, #CEA691, #F5AC70.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Sunset gilds the water while deep red roses cluster only along the eaves. Tiny bright strokes lead from the ridge down to nearby ripples.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lab-vangogh"></a>

## Starry Night · `lab-vangogh`

[![Starry Night](../images/lab-vangogh.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-vangogh)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-vangogh) · Vibrant / Dreamy / High saturation / Night

Inspiration: An Nuonie: Starry Night: A Stylized Blender Scene

**Related techniques** · [`swirls95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L100) · [`bristle95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L99) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
swirls95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L100
bristle95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L99
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Starry Night” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Spiral stars · Broken gold reflections. Swirl clusters of short curved strokes around the stars. Break their reflections into flecks of gold.
High saturation, Night, Vibrant, Dreamy. Starting colors for materials and environment: shadow #101A55, highlights #75B7DA, accent #FFC939, sea #19518F, sky #142764. Final value and color references: #09132F, #164876, #4896C7, #AD8D4B, #F6F7CC.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.224 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Short strokes spiral around stars, then stretch into broken horizontal lines on the water. Two areas of gold echo across a blue ridge.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="inkbound"></a>

## Autumn Maples in Ink · `inkbound`

[![Autumn Maples in Ink](../images/inkbound.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=inkbound)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=inkbound) · Cool / Mysterious / Monochrome or limited palette / Daylight

Inspiration: Inkbound: Autumn Maples in Ink

**Related techniques** · [`scroll`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/scroll.js#L52) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
scroll: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/scroll.js#L52
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Autumn Maples in Ink” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Twin towers · Red maples · Bamboo sails. Block in large color masses, then shape roofs and hills with short strokes along their slopes. Keep clock edges crisp and distant peaks loose. Anchor strokes to objects so they never slide with the camera.
Monochrome or limited palette, Daylight, Cool, Mysterious. Final value and color references: #514F4B, #716F69, #94918B, #B6B3AD, #E7E4DA.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.46, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Swept eaves on twin towers resemble rich ink on wet paper. Foothills fade to white. Vermilion belongs only to shoreline maples, drawing the eye to the ferry.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="works-portal"></a>

## Desert Storybook · `works-portal`

[![Desert Storybook](../images/works-portal.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-portal)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-portal) · Warm / Mysterious / High saturation / Daylight

Inspiration: Sira: Escape Through a Portal

**Runnable example** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`sandCity`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7) · [`caravan139`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/caravan139.js#L80) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, inspect the runnable example (?model=works-portal). Reuse its geometry and rendering code as appropriate. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
sandCity: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7
caravan139: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/caravan139.js#L80
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Desert Storybook” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Dune caravan · Domed market. Block in large color masses, then shape roofs and hills with short strokes along their slopes. Keep clock edges crisp and distant peaks loose. Anchor strokes to objects so they never slide with the camera.
High saturation, Daylight, Warm, Mysterious. Starting colors for materials and environment: shadow #592848, highlights #FFC679, accent #B24C32, sea #EB853F, sky #F39D43. Final value and color references: #16716D, #8F7151, #AFBAA5, #F0B36C, #FEFEE9.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.224 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Dunes replace waves and a caravan marks a fine rhythm at their feet. Cool turquoise domes stand out in warm sand, marking the market from afar.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="expression"></a>

## Expressionism · `expression`

[![Expressionism](../images/expression.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=expression)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=expression) · Vibrant / Moody / High saturation / Daylight

Inspiration: Disco Elysium

**Related techniques** · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`impasto`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
impasto: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Expressionism” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Indigo ridges · Swirling brushwork. Curl indigo ridges skyward with diagonal strokes. Lay long curved strokes across peacock-blue water and light the shore in gold and vermilion.
High saturation, Daylight, Vibrant, Moody. Starting colors for materials and environment: shadow #2F153B, highlights #FBE855, accent #EE322C, sea #34677E, sky #DC8C62. Final value and color references: #101747, #512D35, #0A4E6F, #934E2E, #F3B24F.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Indigo ridges tilt toward the spire while long water strokes circle the island. Yellow-orange binds these opposing movements at the shore.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="disco"></a>

## Isometric Oils · `disco`

[![Isometric Oils](../images/disco.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=disco)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=disco) · Nostalgic / Moody / Low saturation / Rain and mist

Inspiration: Disco Elysium

**Related techniques** · [`impasto`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
impasto: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Isometric Oils” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Old harbor · Palette knife. Block in large color masses, then shape roofs and hills with short strokes along their slopes. Keep clock edges crisp and distant peaks loose. Anchor strokes to objects so they never slide with the camera.
Low saturation, Rain and mist, Nostalgic, Moody. Starting colors for materials and environment: exterior walls #C1B8A1, roof #484F49, beams and columns #493932, canopy #8F6934, ground #918055, lights #F6C47A, upper sky #73766E, fog #C9BC9B, mountains #505B58, water #526763. Final value and color references: #576968, #768784, #92948A, #B2A897, #FFECB9.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.785, elevation b=0.615 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Gray-green gives the harbor an aged cast. Nearshore highlights look spread by palette knife. Broken outlines let the eye complete the steps.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="pastel"></a>

## A Belated Sunday · `pastel`

[![A Belated Sunday](../images/pastel.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=pastel)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=pastel) · Soothing / Playful / Bright pastels / Daylight

Inspiration: jiyuan: Starbell Island — A Belated Sunday

**Related techniques** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “A Belated Sunday” as a directly runnable, orbitable 3D scene in Three.js. Style: Painterly rendering. Key features: Pencil sails · Striped lighthouse. Do not use the reference as a background or flatten the model into a plane.

[Composition]
A red-and-white lighthouse rises on a grassy patch. Colored triangular sails scatter across the paper; distant boats fade to a few strokes. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Arrange boats in layers around the central lighthouse. Lock pencil hatching to surfaces. Desaturate and soften distant contours. Rock sailboats slowly. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #303B46, #CF4533, #F6BF50, #84985C, #F0E7D9. Color treatment: Bright pastels. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="illustration"></a>

## Letters in Bloom · `illustration`

[![Letters in Bloom](../images/illustration.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=illustration)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=illustration) · Warm / Mysterious / High saturation / Night

Inspiration: jiyuan: Starbell Island — Letters in Bloom

**Related techniques** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Letters in Bloom” as a directly runnable, orbitable 3D scene in Three.js. Style: Painterly rendering. Key features: Camellias · Turquoise moon. Do not use the reference as a background or flatten the model into a plane.

[Composition]
A huge cyan moon brushes the roof. Red camellias rise from dark waves. Fine woodcut lines run through petals and water. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Set a blue-gray full moon against distant mountains and center warm brown roof tiles. Interleave layers of red blooms with dark teal waves. Keep print misregistration within the fine outlines. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #101F2A, #27585A, #93BAB3, #DD482A, #F4E1BC. Color treatment: High saturation. Lighting: Night.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="neva"></a>

## Minimal Watercolor · `neva`

[![Minimal Watercolor](../images/neva.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=neva)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=neva) · Calm / Cool / Bright pastels / Daylight

Inspiration: Neva

**Related techniques** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`gRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
gRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Minimal Watercolor” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Pale peaks · Vermilion accents. Block in large color masses, then shape roofs and hills with short strokes along their slopes. Keep clock edges crisp and distant peaks loose. Anchor strokes to objects so they never slide with the camera.
Bright pastels, Daylight, Calm, Cool. Starting colors for materials and environment: sky #FFFDF6, fog #FFFDF8, distant peaks #B4C8CE, water #C8DFE3, shadow #415665, highlights #FFF9ED. Final value and color references: #912B2C, #707074, #B3AD93, #CFD7D6, #F3F5F0.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Distant peaks nearly vanish. A few gray-green marks suggest tower and island. One vermilion sail at lower right directs the negative space.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="sketch"></a>

## Flower Post Office · `sketch`

[![Flower Post Office](../images/sketch.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=sketch)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=sketch) · Playful / Warm / Bright pastels / Daylight

Inspiration: jiyuan: Starbell Island — Flower Post Office

**Related techniques** · [`planter`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6) · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
planter: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Flower Post Office” as a directly runnable, orbitable 3D scene in Three.js. Style: Painterly rendering. Key features: Pencil blossoms · Lakeside post office. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Flowering trees ring the post office from shore to eaves. A blue clocktower peeks through pink crowns; a boat rests against the pier. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Use colored-pencil masses for the post office, clock, curving branches and shore. Thin out distant blooms, retain bright pink-blue paper grain and outline the hull finely. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #283650, #5468AF, #D65376, #F7A5C0, #A7DCEB. Color treatment: Bright pastels. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="ink"></a>

## Twin Towers in Ink · `ink`

[![Twin Towers in Ink](../images/ink.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=ink)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=ink) · Calm / Cool / Monochrome or limited palette / Daylight

Inspiration: Original 3D Style Library

**Related techniques** · [`rulerWall`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31) · [`wetRidge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
rulerWall: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31
wetRidge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Twin Towers in Ink” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Vermilion sun · Twin towers. Draw twin towers with precise, dark architectural ink lines. Set a vermilion sun in the upper-right paper white, partly behind a ridge. Let the paper grain show at edges and dot the foliage with red ochre.
Monochrome or limited palette, Daylight, Calm, Cool. Final value and color references: #232927, #616465, #C7351D, #BCB8B1, #F7F4EB.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.117 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Leave a gap between towers where wet ink bleeds into the mountains. A vermilion sun at upper right resembles a seal; only a few red strokes touch the trees.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="paint"></a>

## Hand-Drawn Animation · `paint`

[![Hand-Drawn Animation](../images/paint.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=paint)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=paint) · Soothing / Calm / Low saturation / Daylight

Inspiration: Original 3D Style Library

**Related techniques** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`medium`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
medium: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Hand-Drawn Animation” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Hand-painted animation backgrounds. Block in large color masses, then shape roofs and hills with short strokes along their slopes. Keep clock edges crisp and distant peaks loose. Anchor strokes to objects so they never slide with the camera.
Low saturation, Daylight, Soothing, Calm. Final value and color references: #285671, #717271, #AE9378, #849CB2, #F3D1A8.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Subtle strokes hide in distant color masses. Dark lines finish the near eaves. Together they place the island in a hand-painted background.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="jiangnan"></a>

## Jiangnan in Ochre · `jiangnan`

[![Jiangnan in Ochre](../images/jiangnan.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=jiangnan)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=jiangnan) · Calm / Soothing / Low saturation / Daylight

Inspiration: Original work: Starbell Island

**Related techniques** · [`scroll`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/scroll.js#L52) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
scroll: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/scroll.js#L52
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Jiangnan in Ochre” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Painterly rendering. Emphasize Ochre sunset · Spring willows. Suspend a warm orange-red sun to the left of the spire, leaving pale yellow paper visible in the sky. Diffuse willow-green reflections into spring water in layers. Tighten nearby eaves with ochre ink.
Low saturation, Daylight, Calm, Soothing. Final value and color references: #51352C, #836144, #8DB69E, #E35328, #FFF3CA.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.117 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Block in large shapes, then vary brushwork with object-space noise. Follow the slope of roofs and paint horizontally on water. Protect clock ticks with a separate mask. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
An orange-vermilion sun sits left of the swept eaves. Distant peaks are a thin wash of ochre. Spring water below grows greener layer by layer.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="wash"></a>

## Blossom Lantern Island · `wash`

[![Blossom Lantern Island](../images/wash.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=wash)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=wash) · Calm / Dreamy / Bright pastels / Daylight

Inspiration: jiyuan: Starbell Island — Blossom Lantern Island

**Related techniques** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`gRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
gRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Blossom Lantern Island” as a directly runnable, orbitable 3D scene in Three.js. Style: Painterly rendering. Key features: Pastel grove · Lake lighthouse. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Distant pink trunks dissolve into vertical bands in the lake. A vermilion roof emerges through pale green leaves at the center. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build a small island tower and layers of pink-white flowering trees. Stretch background trunks upward. Blend transparent watercolor edges into reflections while keeping the foreground red roof opaque. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #49786D, #CD5962, #94C5B9, #F2BEC4, #FDF1DA. Color treatment: Bright pastels. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-02"></a>

## Chinese Ink · `starbell-02`

[![Chinese Ink](../images/starbell-02.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-02)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-02) · Rendering & geometry / Live 3D / Monochrome or limited palette / Daylight

Inspiration: jiyuan · Starbell Island 02 · Rendering and Geometry · V2

**Related techniques** · [`wetRidge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
wetRidge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Chinese Ink” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Paper-white water meets pale ink mountains. A vermilion sun hangs at upper right. Use dense ink for trees and boats below the tower.

[Color and light]
Style: Painterly rendering. Main lighting: Daylight. Colors sampled from the reference: #353D3D, #9B6F64, #9CA29D, #BFC0B7, #EBE9DD. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-07"></a>

## Solar Oasis · `starbell-07`

[![Solar Oasis](../images/starbell-07.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-07)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-07) · Themed islands / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 07 · Themed Islands

**Related techniques** · [`sandCity`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7) · [`bedTile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
sandCity: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7
bedTile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Solar Oasis” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Turquoise water circles pale sandstone steps. Low palms and domed towers spread out in daylight.

[Color and light]
Style: Painterly rendering. Main lighting: Daylight. Colors sampled from the reference: #71736C, #6899BF, #D49E6D, #B3ADAD, #EFE4D8. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-13"></a>

## Vermilion Bridge · `starbell-13`

[![Vermilion Bridge](../images/starbell-13.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-13)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-13) · Architecture / Live 3D / Natural colors / Warm sunset light

Inspiration: jiyuan · Starbell Island 13 · Architecture · V2

**Related techniques** · [`rulerWall`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
rulerWall: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Vermilion Bridge” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A vermilion arch bridge crosses an ochre valley. Ink lines trace overlapping eaves. Leave a small patch of turquoise beside the bank.

[Color and light]
Style: Painterly rendering. Main lighting: Warm sunset light. Colors sampled from the reference: #5C2B13, #9B3018, #976229, #D19643, #FECE9F. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-16"></a>

## Twilight Scroll · `starbell-16`

[![Twilight Scroll](../images/starbell-16.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-16)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-16) · Architecture / Live 3D / Natural colors / Rain and mist

Inspiration: jiyuan · Starbell Island 16 · Architecture · V2

**Related techniques** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Twilight Scroll” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
At dusk an old leaning tree shelters a wooden building. Slender trunks emerge from gray-violet mist behind it.

[Color and light]
Style: Painterly rendering. Main lighting: Rain and mist. Colors sampled from the reference: #2A232F, #58565E, #94A09D, #BA9C71, #F5CE8C. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-17"></a>

## Mustard Storybook · `starbell-17`

[![Mustard Storybook](../images/starbell-17.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-17)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-17) · Architecture / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 17 · Architecture · V2

**Related techniques** · [`gRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
gRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Mustard Storybook” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Mustard houses have blue-gray roofs. Dot the gap between pale green slopes and blank water with boats. Soften edges like a picture book.

[Color and light]
Style: Painterly rendering. Main lighting: Daylight. Colors sampled from the reference: #626342, #A4AB63, #A3BAA4, #ACC3C8, #DDDDBA. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-19"></a>

## Floating Rocks · `starbell-19`

[![Floating Rocks](../images/starbell-19.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-19)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-19) · Architecture / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 19 · Architecture · V2

**Related techniques** · [`impasto`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137) · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
impasto: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/oil.js#L137
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Floating Rocks” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A small green-tiled house hangs above a floating red-ochre rock. Use heavy brushwork for the rock face and bright edges of pines.

[Color and light]
Style: Painterly rendering. Main lighting: Daylight. Colors sampled from the reference: #5E493A, #5FA07A, #A9B4A1, #CDBCA9, #FAF6D4. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-29"></a>

## Sunlit Aviary · `starbell-29`

[![Sunlit Aviary](../images/starbell-29.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-29)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-29) · Scene study / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 29 · Scene Studies

**Related techniques** · [`scatter144`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67) · [`shoreline`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L4) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
scatter144: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67
shoreline: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L4
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Sunlit Aviary” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A pale golden aviary and flowers hang in light. Fine threads descend from above; water carries clear blue-green reflections.

[Color and light]
Style: Painterly rendering. Main lighting: Daylight. Colors sampled from the reference: #49455C, #B35E5A, #D5A36B, #A9C9A7, #FCF5D6. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-38"></a>

## Vermilion Wind · `starbell-38`

[![Vermilion Wind](../images/starbell-38.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-38)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-38) · Parallel worlds / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 38 · Parallel Worlds · V3

**Related techniques** · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`rulerWall`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
rulerWall: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Vermilion Wind” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A vermilion sun presses against a paper-colored horizon. Eaves and bare pines lean one way. Bold ink wind patterns circle the tower base.

[Color and light]
Style: Painterly rendering. Main lighting: Daylight. Colors sampled from the reference: #473D2A, #7E806E, #DBAF68, #CCBB91, #F4D694. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-48"></a>

## Wind-Carved Sands · `starbell-48`

[![Wind-Carved Sands](../images/starbell-48.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-48)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-48) · Parallel worlds / Live 3D / Natural colors / Warm sunset light

Inspiration: jiyuan · Starbell Island 48 · Parallel Worlds · V3

**Related techniques** · [`height139`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/caravan139.js#L9) · [`sandCity`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
height139: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/caravan139.js#L9
sandCity: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sandCity101.js#L7
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Wind-Carved Sands” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Wind carves dunes into layers of soft curves. Arches and a little tower rise in the middle of a pink-orange sea of sand.

[Color and light]
Style: Painterly rendering. Main lighting: Warm sunset light. Colors sampled from the reference: #613740, #C26E55, #D59072, #E0A38B, #F7D6A7. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-54"></a>

## A Belated Sunday · `starbell-54`

[![A Belated Sunday](../images/starbell-54.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-54)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-54) · Series 03 / Live 3D / Bright pastels / Daylight

Inspiration: jiyuan · Starbell Island 54 · Series 03 · D03

**Related techniques** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “A Belated Sunday” as a directly runnable, orbitable 3D scene in Three.js. Style: Painterly rendering. Key features: Pencil sails · Striped lighthouse. Do not use the reference as a background or flatten the model into a plane.

[Composition]
A red-and-white lighthouse rises on a grassy patch. Colored triangular sails scatter across the paper; distant boats fade to a few strokes. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Arrange boats in layers around the central lighthouse. Lock pencil hatching to surfaces. Desaturate and soften distant contours. Rock sailboats slowly. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #303B46, #CF4533, #F6BF50, #84985C, #F0E7D9. Color treatment: Bright pastels. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-60"></a>

## Blossom Lantern Island · `starbell-60`

[![Blossom Lantern Island](../images/starbell-60.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-60)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-60) · 72 islands / Live 3D / Bright pastels / Daylight

Inspiration: jiyuan · Starbell Island 60 · 72 Islands Selection · L06

**Related techniques** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`gRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
gRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L32
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Blossom Lantern Island” as a directly runnable, orbitable 3D scene in Three.js. Style: Painterly rendering. Key features: Pastel grove · Lake lighthouse. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Distant pink trunks dissolve into vertical bands in the lake. A vermilion roof emerges through pale green leaves at the center. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build a small island tower and layers of pink-white flowering trees. Stretch background trunks upward. Blend transparent watercolor edges into reflections while keeping the foreground red roof opaque. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #49786D, #CD5962, #94C5B9, #F2BEC4, #FDF1DA. Color treatment: Bright pastels. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-61"></a>

## Letters in Bloom · `starbell-61`

[![Letters in Bloom](../images/starbell-61.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-61)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-61) · 72 islands / Live 3D / High saturation / Night

Inspiration: jiyuan · Starbell Island 61 · 72 Islands Selection · P01

**Related techniques** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Letters in Bloom” as a directly runnable, orbitable 3D scene in Three.js. Style: Painterly rendering. Key features: Camellias · Turquoise moon. Do not use the reference as a background or flatten the model into a plane.

[Composition]
A huge cyan moon brushes the roof. Red camellias rise from dark waves. Fine woodcut lines run through petals and water. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Set a blue-gray full moon against distant mountains and center warm brown roof tiles. Interleave layers of red blooms with dark teal waves. Keep print misregistration within the fine outlines. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #101F2A, #27585A, #93BAB3, #DD482A, #F4E1BC. Color treatment: High saturation. Lighting: Night.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-63"></a>

## Flower Post Office · `starbell-63`

[![Flower Post Office](../images/starbell-63.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-63)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-63) · 72 islands / Live 3D / Bright pastels / Daylight

Inspiration: jiyuan · Starbell Island 63 · 72 Islands Selection · R01

**Related techniques** · [`planter`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6) · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
planter: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Flower Post Office” as a directly runnable, orbitable 3D scene in Three.js. Style: Painterly rendering. Key features: Pencil blossoms · Lakeside post office. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Flowering trees ring the post office from shore to eaves. A blue clocktower peeks through pink crowns; a boat rests against the pier. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Use colored-pencil masses for the post office, clock, curving branches and shore. Thin out distant blooms, retain bright pink-blue paper grain and outline the hull finely. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #283650, #5468AF, #D65376, #F7A5C0, #A7DCEB. Color treatment: Bright pastels. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>
