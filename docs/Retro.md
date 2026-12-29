[← Home](../README.md)

# Retro (12)

[Neon Pixels](#neon) · [Chunky Pixels](#coarse) · [Pixel Art in 3D](#hd2d) · [8-Bit Pixels](#bit8) · [Retro 3D](#retro) · [1-Bit Dithering](#obradinn) · [Pixel Art](#pixel) · [Neon Pixel Harbor](#hyperlight) · [Four-Color Handheld](#works-gameboy) · [Pixel Skybridge](#starbell-15) · [Brick Cloud Islands](#starbell-26) · [Pixel Bay](#starbell-39)

<a name="neon"></a>

## Neon Pixels · `neon`

[![Neon Pixels](../images/neon.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=neon)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=neon) · Vibrant / Mysterious / High saturation / Night

Inspiration: Hyper Light Drifter / Narita Boy

**Related techniques** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`neonSky`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
neonSky: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Neon Pixels” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Pixel and retro rendering. Emphasize Glowing pixels. Render into a low-resolution buffer and upscale with nearest-neighbor filtering. Limit tonal levels and bridge them with ordered dithering. Flicker small pixel clusters on the water while keeping the clock legible.
High saturation, Night, Vibrant, Mysterious. Final value and color references: #16154C, #521273, #294B8A, #7631B0, #F997E7.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Scale down an offscreen buffer at the viewport aspect ratio. Disable mipmaps and upscale with NearestFilter. Align dithering to the low-resolution grid and check pixel edges in motion. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Purple shadows preserve building outlines. Pink highlights cluster in pixel blocks near shore. Broken color in the reflections stands out more than the lamps.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="coarse"></a>

## Chunky Pixels · `coarse`

[![Chunky Pixels](../images/coarse.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=coarse)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=coarse) · Nostalgic / Mysterious / Low saturation / Rain and mist

Inspiration: The Last Door / Undertale

**Related techniques** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`palette`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
palette: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Chunky Pixels” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Pixel and retro rendering. Emphasize Foggy harbor · Tonal blocks. Render into a low-resolution buffer and upscale with nearest-neighbor filtering. Limit tonal levels and bridge them with ordered dithering. Flicker small pixel clusters on the water while keeping the clock legible.
Low saturation, Rain and mist, Nostalgic, Mysterious. Starting colors for materials and environment: shadow #392B53, highlights #F9EDB1, accent #F08558, sea #47A5AB, sky #99D7D7. Final value and color references: #2A5564, #8E5439, #4A6E77, #688A96, #D2AD7A.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Scale down an offscreen buffer at the viewport aspect ratio. Disable mipmaps and upscale with NearestFilter. Align dithering to the low-resolution grid and check pixel edges in motion. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Fog compresses the mountains into coarse bands. Nearby tiles retain square edges. Step back and scattered highlights join into a shoreline.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="hd2d"></a>

## Pixel Art in 3D · `hd2d`

[![Pixel Art in 3D](../images/hd2d.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=hd2d)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=hd2d) · Nostalgic / Warm / Natural colors / Daylight

Inspiration: Octopath Traveler II / Triangle Strategy

**Related techniques** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Pixel Art in 3D” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Pixel and retro rendering. Emphasize Five tones · Macro focus. Render into a low-resolution buffer and upscale with nearest-neighbor filtering. Limit tonal levels and bridge them with ordered dithering. Flicker small pixel clusters on the water while keeping the clock legible.
Natural colors, Daylight, Nostalgic, Warm. Final value and color references: #14566C, #904F39, #2B7489, #5296A7, #B2B5A7.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Scale down an offscreen buffer at the viewport aspect ratio. Disable mipmaps and upscale with NearestFilter. Align dithering to the low-resolution grid and check pixel edges in motion. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Tiny color steps build the near windows, while the lens softens distant peaks. Pixel edges and macro depth of field give the island toy scale.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="bit8"></a>

## 8-Bit Pixels · `bit8`

[![8-Bit Pixels](../images/bit8.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=bit8)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=bit8) · Nostalgic / Playful / High saturation / Daylight

Inspiration: Shovel Knight / VVVVVV

**Related techniques** · [`palette`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15) · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
palette: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “8-Bit Pixels” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Pixel and retro rendering. Emphasize Limited palette · Bold shapes. Render into a low-resolution buffer and upscale with nearest-neighbor filtering. Limit tonal levels and bridge them with ordered dithering. Flicker small pixel clusters on the water while keeping the clock legible.
High saturation, Daylight, Nostalgic, Playful. Starting colors for materials and environment: shadow #211842, highlights #FFF1BB, accent #FF464D, sea #1487E7, sky #528CFF. Final value and color references: #2C4D89, #AC4E3C, #386EAF, #4894D4, #F2D093.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Scale down an offscreen buffer at the viewport aspect ratio. Disable mipmaps and upscale with NearestFilter. Align dithering to the low-resolution grid and check pixel edges in motion. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
The sea uses few blues. The shoreline turns in pixel steps. Red is concentrated in so few roof pixels that it stands out even more at small scale.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="retro"></a>

## Retro 3D · `retro`

[![Retro 3D](../images/retro.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=retro)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=retro) · Nostalgic / Eerie / Low saturation / Daylight

Inspiration: SIGNALIS / Crow Country

**Related techniques** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`indexed101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L51) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
indexed101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L51
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Retro 3D” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Pixel and retro rendering. Emphasize Low resolution · Tonal steps. Render into a low-resolution buffer and upscale with nearest-neighbor filtering. Limit tonal levels and bridge them with ordered dithering. Flicker small pixel clusters on the water while keeping the clock legible.
Low saturation, Daylight, Nostalgic, Eerie. Starting colors for materials and environment: shadow #352954, highlights #F5DDAC, accent #B05E54, sea #45829A, sky #A7A1CE. Final value and color references: #134B5C, #6B5850, #316774, #518694, #A6B7CF.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Scale down an offscreen buffer at the viewport aspect ratio. Disable mipmaps and upscale with NearestFilter. Align dithering to the low-resolution grid and check pixel edges in motion. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Angular ridges and water bands remain distinct. Low-resolution sampling compresses complex buildings into small patches with the hard edges of early three-dimensional graphics.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="obradinn"></a>

## 1-Bit Dithering · `obradinn`

[![1-Bit Dithering](../images/obradinn.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=obradinn)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=obradinn) · Mysterious / Nostalgic / Monochrome or limited palette / Daylight

Inspiration: Return of the Obra Dinn

**Related techniques** · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`cell81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L43) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
cell81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L43
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “1-Bit Dithering” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Pixel and retro rendering. Emphasize Two-color print · Offset dots. Render into a low-resolution buffer and upscale with nearest-neighbor filtering. Limit tonal levels and bridge them with ordered dithering. Flicker small pixel clusters on the water while keeping the clock legible.
Monochrome or limited palette, Daylight, Mysterious, Nostalgic. Starting colors for materials and environment: sky #FAF4DF, fog #FAF4DF, distant peaks #746550, water #968B7B, shadow #201610, highlights #FAF4DF. Final value and color references: #393128, #635C51, #8D8779, #CEC8B6, #F3EDD8.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Scale down an offscreen buffer at the viewport aspect ratio. Disable mipmaps and upscale with NearestFilter. Align dithering to the low-resolution grid and check pixel edges in motion. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Use only ink black and paper white. Dot density supplies every gray. One stroke nearly suffices for the ridge, but fine incisions crowd the near shore.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="pixel"></a>

## Pixel Art · `pixel`

[![Pixel Art](../images/pixel.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=pixel)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=pixel) · Nostalgic / Playful / High saturation / Daylight

Inspiration: Original work: Starbell Island

**Runnable example** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, inspect the runnable example (?model=pixel). Reuse its geometry and rendering code as appropriate. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Pixel Art” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Pixel and retro rendering. Emphasize Retro pixels. Render into a low-resolution buffer and upscale with nearest-neighbor filtering. Limit tonal levels and bridge them with ordered dithering. Flicker small pixel clusters on the water while keeping the clock legible.
High saturation, Daylight, Nostalgic, Playful. Final value and color references: #0D5072, #906E71, #55A9D0, #EEC479, #B5EDEB.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Scale down an offscreen buffer at the viewport aspect ratio. Disable mipmaps and upscale with NearestFilter. Align dithering to the low-resolution grid and check pixel edges in motion. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Short horizontal strokes build a deep blue sea. The spire tapers along the pixel grid. Pink crowns separate the island from its cool background.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="hyperlight"></a>

## Neon Pixel Harbor · `hyperlight`

[![Neon Pixel Harbor](../images/hyperlight.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=hyperlight)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=hyperlight) · Vibrant / Mysterious / High saturation / Night

Inspiration: Hyper Light Drifter

**Related techniques** · [`palette`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15) · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
palette: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Neon Pixel Harbor” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Pixel and retro rendering. Emphasize 16 colors · Pink trees · Ruined arches. Render into a low-resolution buffer and upscale with nearest-neighbor filtering. Limit tonal levels and bridge them with ordered dithering. Flicker small pixel clusters on the water while keeping the clock legible.
High saturation, Night, Vibrant, Mysterious. Starting colors for materials and environment: sky #453775, fog #FF8796, distant peaks #393261, water #254B76, shadow #171632, highlights #4CE4E7. Final value and color references: #19456D, #8E3674, #F14E8B, #35E2DE, #F0F6F9.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Scale down an offscreen buffer at the viewport aspect ratio. Disable mipmaps and upscale with NearestFilter. Align dithering to the low-resolution grid and check pixel edges in motion. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Pink crowns and ruined arches share a limited palette. Reserve the brightest cyan for water and wall corners to give the ruins an electronic sheen.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="works-gameboy"></a>

## Four-Color Handheld · `works-gameboy`

[![Four-Color Handheld](../images/works-gameboy.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-gameboy)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-gameboy) · Nostalgic / Playful / Monochrome or limited palette / Daylight

Inspiration: Game Boy DMG-01: Illustrated Anatomy

**Related techniques** · [`palette`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15) · [`indexed101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L51) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
palette: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L15
indexed101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L51
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Four-Color Handheld” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Pixel and retro rendering. Emphasize Four greens · Dot grid. Render into a low-resolution buffer and upscale with nearest-neighbor filtering. Limit tonal levels and bridge them with ordered dithering. Flicker small pixel clusters on the water while keeping the clock legible.
Monochrome or limited palette, Daylight, Nostalgic, Playful. Starting colors for materials and environment: shadow #163B35, highlights #D8E5A7, accent #40775B, sea #97B96B, sky #D8E5A7. Final value and color references: #163429, #517443, #6F914A, #9BBD4D, #E7F594.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Scale down an offscreen buffer at the viewport aspect ratio. Disable mipmaps and upscale with NearestFilter. Align dithering to the low-resolution grid and check pixel edges in motion. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Arrange four pea greens from light to dark, reserving the darkest for outlines. Staggered dots make the water shimmer within a limited value range.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="starbell-15"></a>

## Pixel Skybridge · `starbell-15`

[![Pixel Skybridge](../images/starbell-15.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-15)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-15) · Architecture / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 15 · Architecture · V2

**Related techniques** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Pixel Skybridge” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Tiered red-tiled pavilions rise on floating rocks. A narrow suspension bridge reaches toward the horizon. Stair-step the edges of cyan clouds in pixels.

[Color and light]
Style: Pixel and retro rendering. Main lighting: Daylight. Colors sampled from the reference: #493F50, #92876A, #7CB1C4, #82B0C6, #91D1D5. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-26"></a>

## Brick Cloud Islands · `starbell-26`

[![Brick Cloud Islands](../images/starbell-26.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-26)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-26) · Scene study / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 26 · Scene Studies

**Related techniques** · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`neonSky`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
neonSky: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlasPigments.js#L130
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Brick Cloud Islands” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Under a blue-violet sky, brick houses, clouds and crowns have crisp pixel edges. Tiny white flecks cover the sea.

[Color and light]
Style: Pixel and retro rendering. Main lighting: Daylight. Colors sampled from the reference: #585253, #339ACF, #51A1E4, #A2AEFC, #C0C5BB. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-39"></a>

## Pixel Bay · `starbell-39`

[![Pixel Bay](../images/starbell-39.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-39)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-39) · Parallel worlds / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 39 · Parallel Worlds · V3

**Related techniques** · [`land`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28) · [`printPixel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
land: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28
printPixel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/print.js#L37
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Pixel Bay” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Look obliquely down into a brown harbor. Pixel-cut edges define red-roofed houses, wooden bridges and rocks. Dark water sets off the warm shore.

[Color and light]
Style: Pixel and retro rendering. Main lighting: Daylight. Colors sampled from the reference: #192835, #1C5158, #615437, #A25B4B, #B1B183. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>
