[← Home](../README.md)

# Toon (17)

[Jewel Cove](#works-slack) · [Bold Ink Comics](#hades) · [Rhythmic Cel Shading](#hifirush) · [Rubber Hose Animation](#rubber) · [Cel-Shaded Waves](#works-inktide) · [Duotone Print](#lab-twotone) · [Watercolor Plains](#botw) · [Sky Festival](#sky-regatta) · [Surf Comics](#surf) · [Vivid Comics](#bold) · [Cinematic Cartoon](#ittakestwo) · [Grotesque Cartoon](#psychonauts) · [Cel Shading · cel](#cel) · [Cel Shading · starbell-01](#starbell-01) · [Comic Book Print](#starbell-03) · [Orange Soda Observatory](#starbell-10) · [Bubble Town](#starbell-35)

<a name="works-slack"></a>

## Jewel Cove · `works-slack`

[![Jewel Cove](../images/works-slack.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-slack)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-slack) · Soothing / Calm / High saturation / Daylight

Inspiration: Slackwater

**Related techniques** · [`bedTile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59) · [`coast95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L52) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
bedTile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59
coast95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L52
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Jewel Cove” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Shallow-water caustics · Brick-red roofs. Let the sandy bed show through turquoise shallows. Cast moving patches of light onto it with two ripple layers at different speeds. Make brick-red roofs the strongest warm accent and leave calm water by the pier.
High saturation, Daylight, Soothing, Calm. Starting colors for materials and environment: shadow #185060, highlights #FFF3DC, accent #DE5A3A, sea #38D6BA, sky #4FA3E8. Final value and color references: #106679, #907152, #93B8B5, #EDAF72, #E7FCFA.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Light patches reach the edges of the steps. The roof occupies little space, yet its brick red against green water draws the eye back from the bay to the clocktower.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="hades"></a>

## Bold Ink Comics · `hades`

[![Bold Ink Comics](../images/hades.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=hades)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=hades) · Vibrant / Mysterious / Low key / Night

Inspiration: Hades

**Related techniques** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`editions81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L5) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
editions81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L5
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Bold Ink Comics” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Heavy ink · Crosshatched shadows. Fill the unlit faces with heavy ink, varying hatch weight where the walls turn. Separate the spire from the night sky with a hairline of fiery rim light. Sparks rise slowly below the windows.
Low key, Night, Vibrant, Mysterious. Starting colors for materials and environment: sky #E3A055, fog #FFDB93, distant peaks #934548, water #20737A, shadow #231631, highlights #FFBF65. Final value and color references: #1B344F, #B22B37, #294F6A, #8C7368, #CEAD77.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Deep blue mountain shadows overlap. Red roofs peek through ink lines. Hatching tightens around corners, making the few lit steps look especially sharp.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="hifirush"></a>

## Rhythmic Cel Shading · `hifirush`

[![Rhythmic Cel Shading](../images/hifirush.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=hifirush)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=hifirush) · Vibrant / Playful / High saturation / Daylight

Inspiration: Hi-Fi Rush

**Related techniques** · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`atlas`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/list.js#L3) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
atlas: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/list.js#L3
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Rhythmic Cel Shading” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Halftone dots · Speed lines. Restrict halftone dots to midtones. Flash short speed lines along the frame edges as the camera accelerates and retract them when it stops. Keep the clock clear.
High saturation, Daylight, Vibrant, Playful. Starting colors for materials and environment: exterior walls #FFEBC7, roof #F04321, beams and columns #202340, canopy #80C839, ground #A9D625, lights #FFE02C, upper sky #1380DE, fog #87E8FF, mountains #1264A5, water #1675BA. Final value and color references: #325049, #FA4C2B, #1190D4, #90D12C, #F6F7F6.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Speed lines rush from the frame edges toward the spire. Bright lime crowns alternate with blue wave patterns, dividing the island into rhythmic beats of color.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="rubber"></a>

## Rubber Hose Animation · `rubber`

[![Rubber Hose Animation](../images/rubber.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=rubber)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=rubber) · Playful / Nostalgic / Monochrome or limited palette / Daylight

Inspiration: Cuphead / MOUSE: P.I. For Hire

**Runnable example** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`rubberTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/rubberTown.js#L41) · [`pulse`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/chorus.js#L153) · [`rubberReel`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/reel.js#L8) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, inspect the runnable example (?model=rubber). Reuse its geometry and rendering code as appropriate. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
rubberTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/rubberTown.js#L41
pulse: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/chorus.js#L153
rubberReel: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/reel.js#L8
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Rubber Hose Animation” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Color and monochrome · Vintage film. Give the ink outlines a slight wobble and the mast a springy sway for a hand-drawn feel. Add subtle film flicker and a switch between color and monochrome.
Monochrome or limited palette, Daylight, Playful, Nostalgic. Final value and color references: #505050, #6C6C6C, #8F8F8F, #AEAEAE, #D2D2D2.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Thick black lines lift white walls and boats out of gray water. Curved eaves, plump treetops and film grain make even stone look ready to bend to the beat.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="works-inktide"></a>

## Cel-Shaded Waves · `works-inktide`

[![Cel-Shaded Waves](../images/works-inktide.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-inktide)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-inktide) · Vibrant / Playful / High saturation / Daylight

Inspiration: Ink Tide: Ocean Racing

**Related techniques** · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`swell`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
swell: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L114
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Cel-Shaded Waves” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Shallow waves · Whitecaps. Describe the tower planes with stepped values and crisp shadows. Taper outlines with distance. Simplify foam into shapes moving along the shore without photorealistic noise.
High saturation, Daylight, Vibrant, Playful. Starting colors for materials and environment: shadow #35276C, highlights #FFF0D2, accent #FF3D62, sea #33E3FF, sky #4728CC. Final value and color references: #A94837, #1A7299, #5192AE, #93AAA6, #FAE8CA.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Whitecaps flatten into long arcs radiating from the island. Flat planes of mountain and sea make broken whites at the shore especially lively.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lab-twotone"></a>

## Duotone Print · `lab-twotone`

[![Duotone Print](../images/lab-twotone.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-twotone)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-twotone) · Cool / Calm / Monochrome or limited palette / Daylight

Inspiration: An Nuonie: Candlelight in the Snow: A Cel-Shaded 3D Diorama

**Related techniques** · [`plate128`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14) · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
plate128: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L14
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Duotone Print” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Indigo shadows · Cream walls. Describe the tower planes with stepped values and crisp shadows. Taper outlines with distance. Simplify foam into shapes moving along the shore without photorealistic noise.
Monochrome or limited palette, Daylight, Cool, Calm. Starting colors for materials and environment: shadow #294970, highlights #FAEFD4, accent #294970, sea #EBDCBC, sky #FAEFD4. Final value and color references: #2A2756, #4348A6, #938A96, #C4BAAB, #F1E8C3.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Squint at the two value masses: white tower and sail form a diagonal. Deep indigo stands for both water and shadow.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="botw"></a>

## Watercolor Plains · `botw`

[![Watercolor Plains](../images/botw.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=botw)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=botw) · Soothing / Calm / Natural colors / Daylight

Inspiration: The Legend of Zelda: Breath of the Wild

**Related techniques** · [`makeStrokeTexture`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/aw-botw/strokes.js#L6) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
makeStrokeTexture: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/palette77/aw-botw/strokes.js#L6
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Watercolor Plains” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Grasslands · Misty blue hills. Describe the tower planes with stepped values and crisp shadows. Taper outlines with distance. Simplify foam into shapes moving along the shore without photorealistic noise.
Natural colors, Daylight, Soothing, Calm. Starting colors for materials and environment: exterior walls #FFF1C4, roof #DD7046, beams and columns #604036, canopy #78AC49, ground #AFCB4A, lights #FCE58A, upper sky #52B3F4, fog #DDF4EE, mountains #6696BC, water #2C9CD1. Final value and color references: #2B88BA, #8D776B, #8CB1D3, #D7E769, #F7F9F1.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Water and mountain mist share a transparent blue. Grass slopes and tiles have crisp shadow breaks. Soft distance meets sharp foreground at the shoreline.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="sky-regatta"></a>

## Sky Festival · `sky-regatta`

[![Sky Festival](../images/sky-regatta.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=sky-regatta)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=sky-regatta) · Playful / Vibrant / High saturation / Daylight

Inspiration: Original work: Starbell Island

**Related techniques** · [`airMail`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5) · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
airMail: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/airMail.js#L5
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Sky Festival” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Striped balloons · Sea breeze. Describe the tower planes with stepped values and crisp shadows. Taper outlines with distance. Simplify foam into shapes moving along the shore without photorealistic noise.
High saturation, Daylight, Playful, Vibrant. Starting colors for materials and environment: shadow #215377, highlights #FFF6C9, accent #E14932, sea #4EABC4, sky #72BFEA. Final value and color references: #185368, #706B54, #2B8FB2, #93B6B4, #EBF2EF.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
A near balloon blocks a corner of water. Distant balloons shrink to colored dots. Their changing sizes lead to the horizon.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="surf"></a>

## Surf Comics · `surf`

[![Surf Comics](../images/surf.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=surf)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=surf) · Vibrant / Playful / High saturation / Daylight

Inspiration: Illustration to 3D: Nine Approaches

**Related techniques** · [`bowWave`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L115) · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
bowWave: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L115
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Surf Comics” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Speedboats · Spray · Halftone dots. Describe the tower planes with stepped values and crisp shadows. Taper outlines with distance. Simplify foam into shapes moving along the shore without photorealistic noise.
High saturation, Daylight, Vibrant, Playful. Final value and color references: #A42837, #2E8FB2, #8FAAD2, #FEC43A, #FDE4C2.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Foam and a speedboat cut a foreground diagonal. Halftone dots tighten into the distance. The tower stands in the wake as a fixed reference for speed.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="bold"></a>

## Vivid Comics · `bold`

[![Vivid Comics](../images/bold.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=bold)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=bold) · Vibrant / Playful / High saturation / Warm sunset light

Inspiration: Hades / Pyre

**Related techniques** · [`dusk101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7) · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
dusk101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Vivid Comics” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Screen-printed sunset · Violet halftones. Place a round sun behind the spire and slice fine horizontal lines through its lower half. Layer gold-orange, magenta and deep violet, retaining creamy walls and black halftone dots.
High saturation, Warm sunset light, Vibrant, Playful. Starting colors for materials and environment: shadow #210D3D, highlights #FFF3C8, accent #D32B63, sea #37486C, sky #FFA053. Final value and color references: #210D3D, #37486C, #D32B63, #FFA053, #FFF3C8.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.117 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Sunset resembles a gold seal overprinted behind the tower. Lines slice the lower sun; magenta and indigo bands tighten toward the sea.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="ittakestwo"></a>

## Cinematic Cartoon · `ittakestwo`

[![Cinematic Cartoon](../images/ittakestwo.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=ittakestwo)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=ittakestwo) · Soothing / Playful / High saturation / Daylight

Inspiration: It Takes Two

**Related techniques** · [`planter`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6) · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
planter: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/workshop.js#L6
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Cinematic Cartoon” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Terracotta planters · Soft reflections. Describe the tower planes with stepped values and crisp shadows. Taper outlines with distance. Simplify foam into shapes moving along the shore without photorealistic noise.
High saturation, Daylight, Soothing, Playful. Starting colors for materials and environment: exterior walls #FFDFA2, roof #E65A28, beams and columns #874531, canopy #72AC38, ground #8AB943, lights #FFCD5B, upper sky #61B1EF, fog #FFEAD2, mountains #86ABA8, water #3BAFBA. Final value and color references: #907156, #26A6BA, #B6D069, #ADD1DA, #EDF0EF.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Tiles and flower boxes have rounded bright rims. Sunlight bouncing off water gives even the shaded foot of the wall a soft blue-green glow.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="psychonauts"></a>

## Grotesque Cartoon · `psychonauts`

[![Grotesque Cartoon](../images/psychonauts.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=psychonauts)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=psychonauts) · Playful / Eerie / High saturation / Daylight

Inspiration: Psychonauts 2

**Related techniques** · [`rubberTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/rubberTown.js#L41) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
rubberTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/rubberTown.js#L41
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Grotesque Cartoon” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Crooked roofs · Spiral trees. Describe the tower planes with stepped values and crisp shadows. Taper outlines with distance. Simplify foam into shapes moving along the shore without photorealistic noise.
High saturation, Daylight, Playful, Eerie. Starting colors for materials and environment: exterior walls #F2CD91, roof #C7562B, beams and columns #753F29, canopy #9CA129, ground #A2AB5B, lights #FFC05C, upper sky #589CCE, fog #FFE4B9, mountains #638B9F, water #397E9D. Final value and color references: #6C7069, #E96549, #3095A9, #89B8CA, #D4B093.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Crooked ridges and curled crowns flare outward together. The tower is central, yet the surrounding diagonals make it look ready to topple.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="cel"></a>

## Cel Shading · `cel`

[![Cel Shading](../images/cel.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=cel)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=cel) · Playful / Vibrant / Natural colors / Daylight

Inspiration: Guilty Gear -Strive- / Dragon Ball FighterZ

**Runnable example** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`celRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31) · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, inspect the runnable example (?model=cel). Reuse its geometry and rendering code as appropriate. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
celRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Cel Shading” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Toon shading. Emphasize Stepped shading. Describe the tower planes with stepped values and crisp shadows. Taper outlines with distance. Simplify foam into shapes moving along the shore without photorealistic noise.
Natural colors, Daylight, Playful, Vibrant. Final value and color references: #2E3155, #52934C, #5097C6, #9CC7D7, #F6F0CF.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Index tonal bands with the dot product of the normal and key light direction. Separate light, penumbra and shadow, then add local highlights. Do not substitute a full-screen posterization filter. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
The tower jumps directly from light to shadow. Roof, water and crowns each retain broad local colors so silhouettes read even at small scale.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="starbell-01"></a>

## Cel Shading · `starbell-01`

[![Cel Shading](../images/starbell-01.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-01)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-01) · Rendering & geometry / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 01 · Rendering and Geometry

**Related techniques** · [`celRamp`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31) · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
celRamp: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L31
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Cel Shading” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
White clouds hang over a turquoise sea under clear skies. Cherry-pink crowns encircle a red-roofed clocktower. Light and shade form clean, broad shapes.

[Color and light]
Style: Toon shading. Main lighting: Daylight. Colors sampled from the reference: #5F6367, #1FA2C6, #B2A4A4, #69C5FB, #E8F5FA. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-03"></a>

## Comic Book Print · `starbell-03`

[![Comic Book Print](../images/starbell-03.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-03)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-03) · Rendering & geometry / Live 3D / Natural colors / Warm sunset light

Inspiration: jiyuan · Starbell Island 03 · Rendering and Geometry · V2

**Related techniques** · [`plate81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44) · [`dusk101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
plate81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L44
dusk101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Comic Book Print” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A large golden sun sits behind the spire. Horizontal halftone lines cut the purple-red sky. Vivid roofs and blue water complement each other.

[Color and light]
Style: Toon shading. Main lighting: Warm sunset light. Colors sampled from the reference: #333869, #31588D, #B35686, #3994AD, #E7B893. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-10"></a>

## Orange Soda Observatory · `starbell-10`

[![Orange Soda Observatory](../images/starbell-10.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-10)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-10) · Themed islands / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 10 · Themed Islands

**Related techniques** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Orange Soda Observatory” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
An orange-and-white striped dome and an enormous telescope form an asymmetrical silhouette against clear soda blue.

[Color and light]
Style: Toon shading. Main lighting: Daylight. Colors sampled from the reference: #29445B, #D9552D, #07D4E2, #F2A35C, #F6F3E4. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-35"></a>

## Bubble Town · `starbell-35`

[![Bubble Town](../images/starbell-35.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-35)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-35) · Scene study / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 35 · Scene Studies

**Related techniques** · [`clayTown`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46) · [`clayTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
clayTown: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/clayTown.js#L46
clayTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/toys.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Bubble Town” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Blue shallows surround a ring of pastel houses. Plump domes and candy trees spread around a small square.

[Color and light]
Style: Toon shading. Main lighting: Daylight. Colors sampled from the reference: #B46A53, #51B2AF, #63DAE3, #D7CA9B, #D7F3EE. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>
