[← Home](../README.md)

# Linework (11)

[Copperplate Engraving](#etch) · [Black-Figure Pottery](#pottery) · [Lake District Travel Print](#travel) · [Blue Ink Comics](#lab-blueink) · [Gothic Line Art](#gothic) · [Golden Fields](#field) · [Lantern Pup · pencil](#pencil) · [Medieval Manuscript](#manuscript) · [Crescent Lane](#starbell-12) · [White City Negative](#starbell-33) · [Lantern Pup · starbell-59](#starbell-59)

<a name="etch"></a>

## Copperplate Engraving · `etch`

[![Copperplate Engraving](../images/etch.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=etch)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=etch) · Nostalgic / Solemn / Monochrome or limited palette / Daylight

Inspiration: Original 3D Style Library

**Related techniques** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Copperplate Engraving” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Linework and prints. Emphasize Hatched stone · Broken reflections. Use heavy contours and fine interior lines that follow the turns of stone walls and eaves. Model tone with line spacing rather than gradients. Reduce distant strokes and lock textures to surfaces.
Monochrome or limited palette, Daylight, Nostalgic, Solemn. Final value and color references: #6D5A47, #988772, #B8A892, #D4C5AE, #F7E9CE.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Detect silhouettes from neighboring depth differences and creases from normal differences. Sample hatching in object space, tightening in shadow and fading with distance. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Mountain and sea both reveal bare paper. Dense hatching gives nearshore rocks weight; a few broken lines describe distant slopes.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="pottery"></a>

## Black-Figure Pottery · `pottery`

[![Black-Figure Pottery](../images/pottery.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=pottery)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=pottery) · Solemn / Nostalgic / Monochrome or limited palette / Warm sunset light

Inspiration: Apotheon

**Related techniques** · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Black-Figure Pottery” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Linework and prints. Emphasize Terracotta · Black glaze · Blue sea. Use heavy contours and fine interior lines that follow the turns of stone walls and eaves. Model tone with line spacing rather than gradients. Reduce distant strokes and lock textures to surfaces.
Monochrome or limited palette, Warm sunset light, Solemn, Nostalgic. Starting colors for materials and environment: shadow #201717, highlights #DC763D, accent #F8BC68, sea #21525A, sky #D68C5F. Final value and color references: #2A1B19, #285658, #914F2E, #6A7864, #EFA567.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Detect silhouettes from neighboring depth differences and creases from normal differences. Sample hatching in object space, tightening in shadow and fading with distance. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Terracotta joins roof tiles and walls into one mass. Black glaze darkens the corners. Distant sunlight reflects the warmth of clay onto the sea.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="travel"></a>

## Lake District Travel Print · `travel`

[![Lake District Travel Print](../images/travel.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=travel)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=travel) · Calm / Nostalgic / Natural colors / Daylight

Inspiration: Illustration to 3D: Nine Approaches

**Related techniques** · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Lake District Travel Print” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Linework and prints. Emphasize Vermilion print · Ribbon clouds. Use heavy contours and fine interior lines that follow the turns of stone walls and eaves. Model tone with line spacing rather than gradients. Reduce distant strokes and lock textures to surfaces.
Natural colors, Daylight, Calm, Nostalgic. Final value and color references: #336F53, #B14E31, #6AB0C5, #ADC6B8, #F7DBA6.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Detect silhouettes from neighboring depth differences and creases from normal differences. Sample hatching in object space, tightening in shadow and fading with distance. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Red sun, spire and white sail become clean geometric shapes. Broad flat blue water leaves room as if for a travel poster title.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lab-blueink"></a>

## Blue Ink Comics · `lab-blueink`

[![Blue Ink Comics](../images/lab-blueink.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-blueink)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-blueink) · Calm / Playful / Monochrome or limited palette / Daylight

Inspiration: Sira: Canyon City

**Related techniques** · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`inkBrushTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
inkBrushTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L10
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Blue Ink Comics” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Linework and prints. Emphasize Cobalt ink · Red clock face. Use heavy contours and fine interior lines that follow the turns of stone walls and eaves. Model tone with line spacing rather than gradients. Reduce distant strokes and lock textures to surfaces.
Monochrome or limited palette, Daylight, Calm, Playful. Starting colors for materials and environment: shadow #123F87, highlights #FFFEF5, accent #E03930, sea #80BCEC, sky #E8FAFF. Final value and color references: #AE1512, #758AAB, #96A6BC, #BAC6D5, #E8EAE6.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Detect silhouettes from neighboring depth differences and creases from normal differences. Sample hatching in object space, tightening in shadow and fading with distance. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Fine blue lines divide white walls into small planes. Water has more blank paper than strokes. A spot of cinnabar on the clock catches the eye first.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="gothic"></a>

## Gothic Line Art · `gothic`

[![Gothic Line Art](../images/gothic.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=gothic)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=gothic) · Mysterious / Moody / Low key / Night

Inspiration: Hollow Knight / Hollow Knight: Silksong

**Related techniques** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Gothic Line Art” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Linework and prints. Emphasize Cold rain mist · Silver spire. Use heavy contours and fine interior lines that follow the turns of stone walls and eaves. Model tone with line spacing rather than gradients. Reduce distant strokes and lock textures to surfaces.
Low key, Night, Mysterious, Moody. Final value and color references: #0D1631, #192C52, #355187, #4C6EAA, #CED5E6.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Detect silhouettes from neighboring depth differences and creases from normal differences. Sample hatching in object space, tightening in shadow and fading with distance. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Silver lines skim the spire edges. Slender verticals tighten toward the top, contrasting with curved ripples below.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="field"></a>

## Golden Fields · `field`

[![Golden Fields](../images/field.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=field)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=field) · Warm / Calm / Natural colors / Daylight

Inspiration: Illustration to 3D: Nine Approaches

**Related techniques** · [`gMark`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
gMark: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gouache.js#L24
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Golden Fields” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Linework and prints. Emphasize Ochre strokes · Blue-green hills. Use heavy contours and fine interior lines that follow the turns of stone walls and eaves. Model tone with line spacing rather than gradients. Reduce distant strokes and lock textures to surfaces.
Natural colors, Daylight, Warm, Calm. Final value and color references: #8B6B4F, #9ACCC3, #EFC452, #CECC8D, #F0F1D9.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Detect silhouettes from neighboring depth differences and creases from normal differences. Sample hatching in object space, tightening in shadow and fading with distance. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Ochre lines weave the island outline. Blue-green mountain shadows are as faint as an underdrawing. A golden foreground leads gently to the red roof.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="pencil"></a>

## Lantern Pup · `pencil`

[![Lantern Pup](../images/pencil.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=pencil)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=pencil) · Nostalgic / Calm / Low saturation / Daylight

Inspiration: jiyuan: Starbell Island — Lantern Pup

**Related techniques** · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Lantern Pup” as a directly runnable, orbitable 3D scene in Three.js. Style: Linework and prints. Key features: Pencil rooftops · Puppy lanterns. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Bare paper extends to the pier. Fine pencil marks form brown eaves and pink treetops. A turn reveals a small boat by the shore. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Describe the wooden house, tower, puppy lanterns and mast with fine dark brown lines. Crosshatch shadows, reserve paper white and sparsely tint the gray-pink treetops. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #342920, #7F6450, #AE957C, #E6C3B2, #FDFBF5. Color treatment: Low saturation. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="manuscript"></a>

## Medieval Manuscript · `manuscript`

[![Medieval Manuscript](../images/manuscript.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=manuscript)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=manuscript) · Solemn / Mysterious / Natural colors / Daylight

Inspiration: Pentiment / Inkulinati

**Related techniques** · [`manuscriptFrame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L24) · [`goldLeaf`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
manuscriptFrame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L24
goldLeaf: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/gild128.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Medieval Manuscript” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Linework and prints. Emphasize Gold leaf · Ultramarine · Cinnabar. Use heavy contours and fine interior lines that follow the turns of stone walls and eaves. Model tone with line spacing rather than gradients. Reduce distant strokes and lock textures to surfaces.
Natural colors, Daylight, Solemn, Mysterious. Starting colors for materials and environment: shadow #392440, highlights #F9E4AF, accent #B62D24, sea #215788, sky #DCB260. Final value and color references: #1B3176, #50714E, #918F6D, #B2B296, #EBD9B2.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Detect silhouettes from neighboring depth differences and creases from normal differences. Sample hatching in object space, tightening in shadow and fading with distance. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Ultramarine water sets off gold-leaf tiles. Cinnabar touches only a few corners. The island resembles an illuminated initial in a manuscript margin.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="starbell-12"></a>

## Crescent Lane · `starbell-12`

[![Crescent Lane](../images/starbell-12.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-12)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-12) · Themed islands / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 12 · Themed Islands

**Related techniques** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`medium`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
medium: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Crescent Lane” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A crescent lights leaning timber houses and spires. Black-and-white window grids contrast sharply with the snow.

[Color and light]
Style: Linework and prints. Main lighting: Night. Colors sampled from the reference: #181A21, #3C424D, #525760, #777F88, #D1D6DC. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-33"></a>

## White City Negative · `starbell-33`

[![White City Negative](../images/starbell-33.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-33)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-33) · Scene study / Live 3D / Monochrome or limited palette / Daylight

Inspiration: jiyuan · Starbell Island 33 · Scene Studies

**Related techniques** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “White City Negative” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
White walls stand out against black negative space. Reduce arches and towers to thin lines and interrupted outlines.

[Color and light]
Style: Linework and prints. Main lighting: Daylight. Colors sampled from the reference: #020202, #5F5F5F, #ABABAB, #ECECEC, #F4F4F4. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-59"></a>

## Lantern Pup · `starbell-59`

[![Lantern Pup](../images/starbell-59.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-59)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-59) · 72 islands / Live 3D / Low saturation / Daylight

Inspiration: jiyuan · Starbell Island 59 · 72 Islands Selection · K01

**Related techniques** · [`inkPaperTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53) · [`drawing101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
inkPaperTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ink-textures.js#L53
drawing101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L33
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Lantern Pup” as a directly runnable, orbitable 3D scene in Three.js. Style: Linework and prints. Key features: Pencil rooftops · Puppy lanterns. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Bare paper extends to the pier. Fine pencil marks form brown eaves and pink treetops. A turn reveals a small boat by the shore. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Describe the wooden house, tower, puppy lanterns and mast with fine dark brown lines. Crosshatch shadows, reserve paper white and sparsely tint the gray-pink treetops. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #342920, #7F6450, #AE957C, #E6C3B2, #FDFBF5. Color treatment: Low saturation. Lighting: Daylight.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>
