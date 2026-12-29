[← Home](../README.md)

# Lighting (49)

[Rainy Forest Thriller](#alanwake) · [Cool Gray Silhouettes](#inside) · [Layered Glow](#lumen) · [Phosphor Dots](#lab-phosphor) · [Neon Pop](#sayonara) · [Glowing Particles](#glow) · [Volumetric Light](#lab-godray) · [Gate of Lights · works-canyon](#works-canyon) · [Firefly Forest · house-fungi](#house-fungi) · [White Model](#works-switch) · [Eastern Mythology](#wukong) · [Aurora Fjord](#polar-fjord) · [Dream Pool](#lab-dreamcore) · [Body Camera](#lab-bodycam) · [Moonlit Night](#night) · [Alien Gloss](#cocoon) · [Night Voyage · house-pearl](#house-pearl) · [Holographic Foil](#works-holo) · [Wind in the Grass](#ghost) · [Neon Souls](#hauntii) · [Golden Autumn](#autumn) · [Muted Drama](#drama) · [Blue City Nights](#works-bluehour) · [Sci-Fi Wasteland](#ds2) · [Seaside Hill at Dusk](#works-railway) · [Glow Graffiti](#concretegenie) · [Magical Realism](#award-kentucky) · [Firefly Court](#starbell-08) · [Fog Valley Lanterns](#starbell-09) · [Railway in the Mist](#starbell-11) · [Abyssal Gold](#starbell-14) · [Stained Glass Chapel](#starbell-18) · [Iron Gate Lanterns](#starbell-21) · [Misty River](#starbell-22) · [Backlit City](#starbell-23) · [Sunset Steps](#starbell-24) · [Silent Shore](#starbell-27) · [Rock Watch](#starbell-28) · [Stone Gate](#starbell-31) · [Forest Lanterns](#starbell-36) · [Ancient Blue Tree](#starbell-37) · [Emerald Grotto](#starbell-41) · [Golden Passage](#starbell-46) · [Deep Blue Silence](#starbell-47) · [Foggy Shore](#starbell-49) · [Night Ferry](#starbell-50) · [Firefly Forest · starbell-53](#starbell-53) · [Gate of Lights · starbell-56](#starbell-56) · [Night Voyage · starbell-62](#starbell-62)

<a name="alanwake"></a>

## Rainy Forest Thriller · `alanwake`

[![Rainy Forest Thriller](../images/alanwake.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=alanwake)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=alanwake) · Eerie / Moody / Low key / Night

Inspiration: Alan Wake 2

**Related techniques** · [`weather83`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L38) · [`nightCues`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L8) · [`cloudFlash118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/bolt101.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
weather83: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L38
nightCues: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L8
cloudFlash118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/bolt101.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Rainy Forest Thriller” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Cold mist · Flickering windows · Lit clouds. Let sea fog sweep over the pier, occasionally exposing the tower base. Shafts of light through the clouds drift over the water; only a few windows flicker warmly.
Low key, Night, Eerie, Moody. Starting colors for materials and environment: sky #08101E, fog #687879, distant peaks #192A34, water #142733, shadow #060F19, highlights #608087. Final value and color references: #0B1B2A, #142534, #253949, #3B5264, #7B6A55.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Start in the darkest trees and find the lamps below the tower. Rain and mist erase the shoreline; intermittent glimmers give scale to the barely visible harbor.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="inside"></a>

## Cool Gray Silhouettes · `inside`

[![Cool Gray Silhouettes](../images/inside.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=inside)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=inside) · Moody / Mysterious / Monochrome or limited palette / Rain and mist

Inspiration: Inside

**Related techniques** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Cool Gray Silhouettes” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Sea fog · A single cold beam. Lose most of the tower in a fog-gray silhouette. A single cold beam cuts diagonally across the pier. Sea mist swallows the horizon while a boat silhouette crosses the light slowly.
Monochrome or limited palette, Rain and mist, Moody, Mysterious. Starting colors for materials and environment: sky #34464D, fog #B0BDB2, distant peaks #647477, water #435458, shadow #0D1519, highlights #82938F. Final value and color references: #4E5852, #687670, #89978F, #AAB6AB, #FCFEE8.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
A cold beam cuts through the mountains to light the still sea. The tower is nearly featureless; silhouettes of different values establish depth in fog.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lumen"></a>

## Layered Glow · `lumen`

[![Layered Glow](../images/lumen.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lumen)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lumen) · Warm / Dreamy / Natural colors / Warm sunset light

Inspiration: Ori and the Blind Forest / Ori and the Will of the Wisps

**Related techniques** · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`scatter144`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
scatter144: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Layered Glow” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Volumetric light · Haze. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Natural colors, Warm sunset light, Warm, Dreamy. Final value and color references: #383A55, #4E4F67, #906C54, #D4A592, #FAED96.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Light climbs the steps and comes to rest on the tower. Small halos merge into a soft boundary along the water.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lab-phosphor"></a>

## Phosphor Dots · `lab-phosphor`

[![Phosphor Dots](../images/lab-phosphor.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-phosphor)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-phosphor) · Mysterious / Dreamy / Monochrome or limited palette / Night

Inspiration: Xiaoya Xiao Erlang: Winter Phosphor

**Related techniques** · [`screenDabs`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio.js#L3) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
screenDabs: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio.js#L3
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Phosphor Dots” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Afterglow · Dot display. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Monochrome or limited palette, Night, Mysterious, Dreamy. Starting colors for materials and environment: shadow #080E24, highlights #72FFB9, accent #FFA33B, sea #259B81, sky #001424. Final value and color references: #081728, #0C2A36, #1B4D45, #2C6D53, #378766.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Green points cluster at the spire and thin out over the sea. Dark gaps give the matrix the afterglow of a screen just switched off.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="sayonara"></a>

## Neon Pop · `sayonara`

[![Neon Pop](../images/sayonara.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=sayonara)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=sayonara) · Vibrant / Dreamy / High saturation / Night

Inspiration: Sayonara Wild Hearts

**Related techniques** · [`harbour81`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
harbour81: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harbour81.js#L45
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Neon Pop” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Pink moon · Blue and violet light. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
High saturation, Night, Vibrant, Dreamy. Starting colors for materials and environment: sky #180C44, fog #CC3C93, distant peaks #41247D, water #291858, shadow #160D39, highlights #6EDEFB. Final value and color references: #130732, #2D0D4F, #4F116E, #6D1690, #F926B8.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
A full moon accents the violet sky. A pink reflection reaches forward until the blue tower shadow cuts across it.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="glow"></a>

## Glowing Particles · `glow`

[![Glowing Particles](../images/glow.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=glow)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=glow) · Dreamy / Mysterious / Low key / Night

Inspiration: Original 3D Style Library

**Related techniques** · [`scatter144`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67) · [`echoes`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
scatter144: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67
echoes: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Glowing Particles” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Emerald fireflies · Golden wicks. Set mint-green particle edges against dark teal water, with warm gold accents in the tower windows. Increase only the green component of highlights; do not add particles.
Low key, Night, Dreamy, Mysterious. Final value and color references: #02151A, #064038, #13A87A, #53F3BE, #FFE78B.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.171 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
The water is too dark to reveal the shore. Mint lights trace steps and foliage, while the lamp core inside the tower glows warm gold.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lab-godray"></a>

## Volumetric Light · `lab-godray`

[![Volumetric Light](../images/lab-godray.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-godray)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-godray) · Calm / Mysterious / Low saturation / Warm sunset light

Inspiration: An Nuonie: Observation Room 207: Stylized Rendering Study

**Related techniques** · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`visibility101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
visibility101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Volumetric Light” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Sunlit eaves · Scattered mist. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Low saturation, Warm sunset light, Calm, Mysterious. Starting colors for materials and environment: shadow #183355, highlights #FDE8AC, accent #C96B47, sea #508D92, sky #9AB9CD. Final value and color references: #4D4D58, #6F6C73, #A89993, #DBC8B2, #F5EBD1.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
The tower blocks slanting sunlight and leaves a long dark band in the mist. Follow the beam down to a sea nearly as white as paper.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="works-canyon"></a>

## Gate of Lights · `works-canyon`

[![Gate of Lights](../images/works-canyon.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-canyon)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-canyon) · Solemn / Cool / Low saturation / Rain and mist

Inspiration: jiyuan: Starbell Island — Gate of Lights

**Related techniques** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Gate of Lights” as a directly runnable, orbitable 3D scene in Three.js. Style: Realism and lighting. Key features: Snowy stone gate · Cool backlight. Do not use the reference as a background or flatten the model into a plane.

[Composition]
A circular gate pierces a massive stone wall, framing the misty tower tip at its center. Lamps beside the steps are the only warm elements. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Frame the distant tower with a masonry ring, then extend snowy steps and rails toward the viewer. Give the ring enough depth to reveal its inner wall on rotation. Separate planes with cold mist. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #172731, #3C505C, #748694, #ABC1CE, #E7F2F6. Color treatment: Low saturation. Lighting: Rain and mist.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="house-fungi"></a>

## Firefly Forest · `house-fungi`

[![Firefly Forest](../images/house-fungi.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-fungi)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-fungi) · Mysterious / Dreamy / Low key / Night

Inspiration: jiyuan: Starbell Island — Firefly Forest

**Related techniques** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Firefly Forest” as a directly runnable, orbitable 3D scene in Three.js. Style: Realism and lighting. Key features: Fireflies · Midnight reflections. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Drooping branches frame a woodland lighthouse. A small golden window reflects on the water; fireflies blink among tree shadows. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Instance leaves and fireflies separately. Frame the tower with deep blue silhouettes. Keep window light constant, pulse groups of tiny lights and use low-resolution water reflections. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #09192C, #193967, #32628B, #74AECC, #FFD988. Color treatment: Low key. Lighting: Night.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="works-switch"></a>

## White Model · `works-switch`

[![White Model](../images/works-switch.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-switch)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-switch) · Cool / Calm / Monochrome or limited palette / Daylight

Inspiration: Nintendo Switch: Three Generations Explored

**Related techniques** · [`productMaterials`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/product98.js#L7) · [`productShot`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/product98.js#L60) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
productMaterials: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/product98.js#L7
productShot: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/product98.js#L60
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “White Model” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Matte white · Red and blue roofs. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Monochrome or limited palette, Daylight, Cool, Calm. Starting colors for materials and environment: shadow #51647A, highlights #FDFEFE, accent #F54444, sea #B1BBC4, sky #DBE2E8. Final value and color references: #D92B16, #0AB2F1, #B0B2B7, #CDCFD1, #F2F3F0.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
A white ground leaves only pale gray shadows. Red and blue roofs act as landmarks that clarify the orientation of each part.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="wukong"></a>

## Eastern Mythology · `wukong`

[![Eastern Mythology](../images/wukong.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=wukong)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=wukong) · Solemn / Mysterious / Low saturation / Rain and mist

Inspiration: Black Myth: Wukong

**Related techniques** · [`ranges112`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ranges112.js#L92) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
ranges112: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/ranges112.js#L92
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Eastern Mythology” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Ancient pines · Gray tiles · Mountain mist. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Low saturation, Rain and mist, Solemn, Mysterious. Starting colors for materials and environment: exterior walls #B59771, roof #393E47, beams and columns #603322, canopy #4D5942, ground #AC8749, lights #FFB33B, upper sky #9A9181, fog #EEE2CA, mountains #716F72, water #71695A. Final value and color references: #55564C, #757365, #B3A997, #D4C6AD, #FCF3C7.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Gray tiles overlap toward old pines. Mountain fog pushes the background away. Gold beneath the tower emerges like a path to a mountain gate.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="polar-fjord"></a>

## Aurora Fjord · `polar-fjord`

[![Aurora Fjord](../images/polar-fjord.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=polar-fjord)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=polar-fjord) · Cool / Dreamy / Low key / Night

Inspiration: Original work: Starbell Island

**Related techniques** · [`fjord118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L20) · [`veil118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L2) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
fjord118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L20
veil118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L2
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Aurora Fjord” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Flowing aurora · Deep blue bay. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Low key, Night, Cool, Dreamy. Starting colors for materials and environment: shadow #0B132A, highlights #B4FAFF, accent #43E7BB, sea #11384A, sky #040922. Final value and color references: #071D32, #15334D, #1B6A74, #2B8FAB, #A7A58E.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.224 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
A soft green aurora spreads across the horizon. Ice catches only a few cool rays. Deep blue water carries a quiet tower silhouette low in the frame.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lab-dreamcore"></a>

## Dream Pool · `lab-dreamcore`

[![Dream Pool](../images/lab-dreamcore.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-dreamcore)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-dreamcore) · Dreamy / Eerie / Bright pastels / Daylight

Inspiration: Sira: The Same Dream and three other works · Shuang Tang

**Related techniques** · [`bedTile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
bedTile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/coastal.js#L59
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Dream Pool” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize White porcelain · Mint reflections. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Bright pastels, Daylight, Dreamy, Eerie. Starting colors for materials and environment: shadow #839BB8, highlights #FFFAFA, accent #EDABC0, sea #77CFCF, sky #F7DEDA. Final value and color references: #D096AD, #90A9BB, #75D0D4, #AFD3D7, #F8EAE4.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Mint light spills over white pool tiles. Distant pink clouds have almost no shadow. The familiar tower in an implausible pool makes scale ambiguous.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="lab-bodycam"></a>

## Body Camera · `lab-bodycam`

[![Body Camera](../images/lab-bodycam.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=lab-bodycam)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=lab-bodycam) · Moody / Eerie / Low saturation / Rain and mist

Inspiration: Unrecord

**Related techniques** · [`lens`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21) · [`emulsion87`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/reel.js#L4) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
lens: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/lens.js#L21
emulsion87: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/reel.js#L4
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Body Camera” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Scanlines · Color fringing. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Low saturation, Rain and mist, Moody, Eerie. Starting colors for materials and environment: shadow #19232E, highlights #E5EEE5, accent #976B58, sea #466B79, sky #A9B7C1. Final value and color references: #143136, #2E4F51, #6C6E56, #738F8F, #A6B6CE.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Tiles remain legible centrally. The edges darken with subtle color fringing. Scanlines lend static peaks the texture of recorded footage.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="night"></a>

## Moonlit Night · `night`

[![Moonlit Night](../images/night.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=night)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=night) · Calm / Mysterious / Low key / Night

Inspiration: Original work: Starbell Island

**Related techniques** · [`medium`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
medium: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/media.js#L48
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Moonlit Night” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Indigo crescent · Amber windows. Cut a crescent from two offset circles and fix it to the sky sphere behind and left of the spire. Keep windows amber and separate water values with ultramarine.
Low key, Night, Calm, Mysterious. Final value and color references: #162448, #243D83, #4656AB, #ECAD61, #FFF5DD.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.117 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
A crescent hangs left of the spire. Moonlight fades at the mountains. Amber window light reaches the steps and breaks into dots on the water.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="cocoon"></a>

## Alien Gloss · `cocoon`

[![Alien Gloss](../images/cocoon.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=cocoon)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=cocoon) · Dreamy / Mysterious / High saturation / Warm sunset light

Inspiration: Cocoon

**Related techniques** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Alien Gloss” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Spiral wax shells · Hanging blossoms. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
High saturation, Warm sunset light, Dreamy, Mysterious. Starting colors for materials and environment: exterior walls #D4A085, roof #8C4454, beams and columns #482437, canopy #965362, ground #92596C, lights #FFBE60, upper sky #363963, fog #EBB9AB, mountains #54486A, water #364768. Final value and color references: #324F67, #766675, #AE8C8E, #E8CBB0, #FEF9EA.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.224 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
The tower becomes an upward-spiraling wax shell. Highlights slide along the threads. Hanging flower nests give the building a direction of growth.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="house-pearl"></a>

## Night Voyage · `house-pearl`

[![Night Voyage](../images/house-pearl.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=house-pearl)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=house-pearl) · Calm / Dreamy / Low key / Night

Inspiration: jiyuan: Starbell Island — Night Voyage

**Related techniques** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Night Voyage” as a directly runnable, orbitable 3D scene in Three.js. Style: Realism and lighting. Key features: Starry sea · Pearly lighthouse. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Translucent silver fish swim over the tower. Pink-violet lights pass through a colonnade, scattering reflections over the sea. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build an openwork pearl-white lighthouse and glowing colonnade. Fish circle at different radii, tails beating with speed. Keep the sky deep purple and reflect only highlights. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #11122B, #565280, #BCA6D4, #F4BED9, #DDF6FF. Color treatment: Low key. Lighting: Night.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="works-holo"></a>

## Holographic Foil · `works-holo`

[![Holographic Foil](../images/works-holo.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-holo)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-holo) · Vibrant / Dreamy / High saturation / Daylight

Inspiration: Chainsaw Man Holographic Card

**Related techniques** · [`harmony136`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harmonies136.js#L4) · [`collection94`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/resolve94.js#L16) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
harmony136: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/harmonies136.js#L4
collection94: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/resolve94.js#L16
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Holographic Foil” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Angle-dependent holographic foil. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
High saturation, Daylight, Vibrant, Dreamy. Starting colors for materials and environment: shadow #193571, highlights #F4F6FA, accent #4A86EC, sea #2453B1, sky #93C0EC. Final value and color references: #173B64, #346CAA, #7290B2, #EDA64A, #95C2DD.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Orange-pink reflections sweep across cool blue as if a foil card turned slightly. Brilliant foil interrupts otherwise continuous roof shadows.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="ghost"></a>

## Wind in the Grass · `ghost`

[![Wind in the Grass](../images/ghost.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=ghost)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=ghost) · Solemn / Vibrant / High saturation / Warm sunset light

Inspiration: Ghost of Tsushima

**Related techniques** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Wind in the Grass” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Red maples · Silver grass · Dusk. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
High saturation, Warm sunset light, Solemn, Vibrant. Starting colors for materials and environment: exterior walls #DAB381, roof #2C2930, beams and columns #482725, canopy #C5301C, ground #C48B47, lights #FF8831, upper sky #803F61, fog #FFC27A, mountains #5E3849, water #884338. Final value and color references: #55342C, #91532B, #B68736, #D09269, #FECD85.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Red maples cluster over golden grass. Silver grass leans with the wind. Sunset nearly swallows the mountains; only the spire retains a dark accent.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="hauntii"></a>

## Neon Souls · `hauntii`

[![Neon Souls](../images/hauntii.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=hauntii)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=hauntii) · Dreamy / Mysterious / Monochrome or limited palette / Night

Inspiration: Hauntii

**Related techniques** · [`echoes`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
echoes: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Neon Souls” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Charcoal · Constellations · Ghosts. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Monochrome or limited palette, Night, Dreamy, Mysterious. Starting colors for materials and environment: exterior walls #706F79, roof #25232C, beams and columns #262332, canopy #403D4A, ground #59535C, lights #69F7FB, upper sky #100E21, fog #898294, mountains #302A40, water #373647. Final value and color references: #18171B, #4A484F, #706B72, #8E888E, #F2C0DA.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Charcoal sea and mountains merge. Cyan lights appear intermittently around the tower. Tiny pink glints resemble signposts hidden in shadow.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="autumn"></a>

## Golden Autumn · `autumn`

[![Golden Autumn](../images/autumn.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=autumn)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=autumn) · Warm / Nostalgic / Natural colors / Warm sunset light

Inspiration: Original work: Starbell Island

**Runnable example** · [`createViewer`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68) · [`season`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L14) · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, inspect the runnable example (?model=autumn). Reuse its geometry and rendering code as appropriate. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
createViewer: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/scene.js#L68
season: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L14
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Golden Autumn” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Golden autumn. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Natural colors, Warm sunset light, Warm, Nostalgic. Final value and color references: #8D554B, #47757B, #6D908F, #B29272, #FDD6A5.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Red leaves blaze from foothills to island, while the sea retains muted cyan. The warm-cool boundary traces the curved shore.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="drama"></a>

## Muted Drama · `drama`

[![Muted Drama](../images/drama.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=drama)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=drama) · Moody / Solemn / Low key / Rain and mist

Inspiration: INSIDE / Little Nightmares

**Related techniques** · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Muted Drama” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Misty silhouettes · A single gold light. Use cool cyan aerial perspective to separate distant mountains from the shore. Reduce the tower to a dark silhouette. Light the steps and sail with a few golden lamps without washing out the shadows.
Low key, Rain and mist, Moody, Solemn. Final value and color references: #17212A, #334548, #81A5A6, #C2D1BE, #F1C362.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.171 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Cyan mist links small islands below the mountains. The tower becomes a silhouette in front of it. Shore lamps and gold on the sail sit at different depths.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="works-bluehour"></a>

## Blue City Nights · `works-bluehour`

[![Blue City Nights](../images/works-bluehour.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-bluehour)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-bluehour) · Calm / Mysterious / Low key / Night

Inspiration: Night City in Moonlight

**Related techniques** · [`lamps95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L53) · [`finish95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
lamps95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L53
finish95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Blue City Nights” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Amber windows · Flecks of gold. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Low key, Night, Calm, Mysterious. Starting colors for materials and environment: shadow #050A1E, highlights #597AC0, accent #FFBD58, sea #18285A, sky #050A1E. Final value and color references: #0D1932, #15294E, #293969, #566695, #708DD1.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Night blue covers mountains and sea. A few amber windows have just lit up. Their light breaks into short horizontal gold strokes on the water.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="ds2"></a>

## Sci-Fi Wasteland · `ds2`

[![Sci-Fi Wasteland](../images/ds2.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=ds2)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=ds2) · Solemn / Cool / Low saturation / Rain and mist

Inspiration: Death Stranding 2: On the Beach

**Related techniques** · [`shower83`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L7) · [`newWorld`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
shower83: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L7
newWorld: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atlas77.js#L23
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Sci-Fi Wasteland” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Rain-worn outpost. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Low saturation, Rain and mist, Solemn, Cool. Starting colors for materials and environment: exterior walls #9D9990, roof #464C50, beams and columns #343A40, canopy #555841, ground #77735D, lights #FFA636, upper sky #485565, fog #C0C5C7, mountains #404B53, water #36434B. Final value and color references: #36474D, #6C584D, #6A7378, #899295, #EEB374.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Rain has streaked the dark gray walls. Only a few panels glow at the outpost. Cold mist hides the far shore, isolating a little boat nearby.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="works-railway"></a>

## Seaside Hill at Dusk · `works-railway`

[![Seaside Hill at Dusk](../images/works-railway.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=works-railway)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=works-railway) · Nostalgic / Calm / Low saturation / Warm sunset light

Inspiration: Sea Breeze Hill

**Related techniques** · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`dusk101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
dusk101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Seaside Hill at Dusk” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Backlit sunset clouds. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Low saturation, Warm sunset light, Nostalgic, Calm. Starting colors for materials and environment: shadow #302853, highlights #FFB48A, accent #E96646, sea #5A6696, sky #524399. Final value and color references: #3C364B, #6C5377, #875B77, #8F718A, #B68790.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.428 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Purple-red clouds span the horizon. Sunset cuts a path of light across water. Only a thin bright rim outlines the backlit tower.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="concretegenie"></a>

## Glow Graffiti · `concretegenie`

[![Glow Graffiti](../images/concretegenie.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=concretegenie)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=concretegenie) · Dreamy / Soothing / Low key / Night

Inspiration: Concrete Genie

**Related techniques** · [`weather83`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L38) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
weather83: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/weather83.js#L38
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Glow Graffiti” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Glowing vines · Veils of rain. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Low key, Night, Dreamy, Soothing. Starting colors for materials and environment: exterior walls #585462, roof #263149, beams and columns #322A42, canopy #324039, ground #434644, lights #FFB144, upper sky #191B39, fog #68667A, mountains #292E41, water #20263B. Final value and color references: #26313B, #464B57, #348384, #8A9374, #B8A9D2.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Glowing flower vines climb dark walls. Rain stretches bright colors into dashes. Patches of pink and teal reflect below like still-wet paint.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="award-kentucky"></a>

## Magical Realism · `award-kentucky`

[![Magical Realism](../images/award-kentucky.jpg)](https://neta.art/app/3d-skill-book?lang=en&model=award-kentucky)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=award-kentucky) · Mysterious / Nostalgic / Low key / Night

Inspiration: Kentucky Route Zero

**Related techniques** · [`visibility139`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L6) · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`campanile`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
visibility139: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/plates128.js#L6
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
campanile: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/tower.js#L30
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver a single runnable HTML file implementing “Magical Realism” as a freely orbitable Three.js scene. Pin library versions, generate geometry and materials procedurally and require no local assets. Use any reference image only to check composition, color and lighting, never as a flat island or backdrop.

[First frame]
View the clocktower island obliquely from the sea. A foreground boat and pier lead to stone steps. Center attention on the midground clocktower, with distant mountains behind its spire. Style: Realism and lighting. Emphasize Spotlit entrance · Dark backdrop. Use a directional key to define the spire and eaves. Bounce light off the water into shadow. Fade three mountain layers into haze with distance; drift a mist bank sideways at their feet.
Low key, Night, Mysterious, Nostalgic. Starting colors for materials and environment: shadow #110F20, highlights #EBC997, accent #EB6638, sea #2E3041, sky #0E0D18. Final value and color references: #091829, #122E49, #534F4A, #A98A55, #FCC173.

[Blockout and proportions]
Use Y up and sea level y=0. At angle t use island radius r=5.3+0.23sin(3t+0.24)+0.153cos(6t)+0.106sin(11t) and shoreline (x,z)=(r cos t,0.823r sin t). Raise the center and expose rocky cuts at the edge. Place the tower axis at (x,z)=(-0.94,-1.53), with the clock center near (-0.94,5.242,-0.179) facing +Z. Build the stone base, shaft, cornice, spire, dial and hands separately. Leave descending steps along +Z. Extend the pier forward to z≈7. Flank it with low houses and shrubs without blocking the clock.

[Portrait camera]
Perspective camera: near=0.08, far=240. Let q=viewport width/height. Set vertical FOV to 2×atan(tan(17°)×max(1,0.75/q)), converted to degrees before passing it to the camera. Target P=(0,4.16,1.62), azimuth a=0.255, elevation b=0.317 (radians), distance D=max(18.25,14.93/max(0.75,q))×1.225/0.612. Position the camera at P+D×(sin(a)cos(b),sin(b),cos(a)cos(b)), looking at P. In portrait use setViewOffset(w,h,0,round(0.037h),w,h). Keep the entire spire and foreground boat in frame before fine-tuning the distance.

[Shading and motion]
Use directional light for form and hemisphere light only for shadow fill. Layer fog by camera depth, retain blacks under nearby eaves and apply soft glow only to highlights. Use a mirrored camera to render shore objects to a half-resolution texture, excluding the water itself. Distort reflections laterally with two ripple layers at different speeds. Let the boat bob gently. Fix the random seed and time animation in seconds. Support one-finger orbit and pinch or wheel zoom. Recompute projection on resize. Instance repeated geometry, limit pixel ratio and keep text and buttons out of frame.

[Visual checks]
Darkness hangs like curtains. A warm beam at the entrance reaches only a few steps. The tower stands at the edge of the pool of light and the steps lead the eye indoors.
Check these features in the first frame at 390×844. Orbit 90° to inspect the back, occlusion and reflections. Correct camera and silhouettes first, then light and color, and details last. Output complete code including shaders and interaction logic.
```

</details>

<a name="starbell-08"></a>

## Firefly Court · `starbell-08`

[![Firefly Court](../images/starbell-08.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-08)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-08) · Themed islands / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 08 · Themed Islands

**Related techniques** · [`echoes`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
echoes: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/echo.js#L42
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Firefly Court” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Deep green crowns blend with night fog. Fireflies circle the courtyard; a central ring of green light illuminates the ground.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #0A1D1C, #3F4B39, #486C55, #46956B, #9DDB82. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-09"></a>

## Fog Valley Lanterns · `starbell-09`

[![Fog Valley Lanterns](../images/starbell-09.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-09)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-09) · Themed islands / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 09 · Themed Islands

**Related techniques** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Fog Valley Lanterns” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Gray-green mountain mist wraps a stone terrace. A tree of vivid pink blooms reaches upward; a small lamp beneath lights the steps.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #263239, #546063, #6B9896, #BA7B81, #DBACAD. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-11"></a>

## Railway in the Mist · `starbell-11`

[![Railway in the Mist](../images/starbell-11.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-11)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-11) · Themed islands / Live 3D / Monochrome or limited palette / Rain and mist

Inspiration: jiyuan · Starbell Island 11 · Themed Islands

**Related techniques** · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`stairHeight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
stairHeight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Railway in the Mist” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A high stone bridge crosses the misty valley behind the tower. Slender piers divide the sky. Dark brown rubble anchors the foreground.

[Color and light]
Style: Realism and lighting. Main lighting: Rain and mist. Colors sampled from the reference: #2E261E, #544639, #887561, #9C8973, #F8E7C8. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-14"></a>

## Abyssal Gold · `starbell-14`

[![Abyssal Gold](../images/starbell-14.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-14)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-14) · Architecture / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 14 · Architecture · V2

**Related techniques** · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`scatter144`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
scatter144: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L67
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Abyssal Gold” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Black rock walls enclose a deep shaft. A golden pool below the tower supplies the main light. A beam from above hits its center.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #151511, #674E26, #896C2D, #957244, #BBA132. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-18"></a>

## Stained Glass Chapel · `starbell-18`

[![Stained Glass Chapel](../images/starbell-18.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-18)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-18) · Architecture / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 18 · Architecture · V2

**Related techniques** · [`lead101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L24) · [`finish95`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
lead101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L24
finish95: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/studio95.js#L118
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Stained Glass Chapel” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A glowing rose window fills a soaring church facade. Cyan and magenta glass shine against dark stone.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #25292C, #325B60, #6D7976, #599397, #B6C6B7. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-21"></a>

## Iron Gate Lanterns · `starbell-21`

[![Iron Gate Lanterns](../images/starbell-21.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-21)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-21) · Architecture / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 21 · Architecture · V2

**Related techniques** · [`land`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28) · [`visibility101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
land: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/quay.js#L28
visibility101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Iron Gate Lanterns” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Look down into an enclosed stone courtyard. Iron bars and masonry cast hard shadows. A sliver of red light escapes the entrance.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #1A2A30, #304548, #645952, #986D63, #BB9E9F. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-22"></a>

## Misty River · `starbell-22`

[![Misty River](../images/starbell-22.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-22)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-22) · Architecture / Live 3D / Monochrome or limited palette / Rain and mist

Inspiration: jiyuan · Starbell Island 22 · Architecture · V2

**Related techniques** · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`wetRidge`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
wetRidge: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sumiLand.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Misty River” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Only layered pavilion silhouettes remain on a misty cyan river. Water reflects cool light from distant peaks. Keep a low bank in front.

[Color and light]
Style: Realism and lighting. Main lighting: Rain and mist. Colors sampled from the reference: #05080D, #285160, #4F646C, #517B83, #A9D2D3. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-23"></a>

## Backlit City · `starbell-23`

[![Backlit City](../images/starbell-23.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-23)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-23) · Scene study / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 23 · Scene Studies

**Related techniques** · [`village`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158) · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
village: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/village.js#L158
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Backlit City” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Buildings lean inward on both sides of a narrow alley. Wires cross overhead. White daylight at the far end outlines the eaves.

[Color and light]
Style: Realism and lighting. Main lighting: Daylight. Colors sampled from the reference: #1A1B23, #5D5656, #758390, #B3976F, #E8EAE6. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-24"></a>

## Sunset Steps · `starbell-24`

[![Sunset Steps](../images/starbell-24.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-24)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-24) · Scene study / Live 3D / Low key / Warm sunset light

Inspiration: jiyuan · Starbell Island 24 · Scene Studies

**Related techniques** · [`stairHeight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
stairHeight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Sunset Steps” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Between dark houses a shaft of late sunlight descends the stone steps. Warm window light breaks into patches around a corner.

[Color and light]
Style: Realism and lighting. Main lighting: Warm sunset light. Colors sampled from the reference: #181D1F, #525146, #A15B33, #946F4D, #F0D38A. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-27"></a>

## Silent Shore · `starbell-27`

[![Silent Shore](../images/starbell-27.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-27)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-27) · Scene study / Live 3D / Monochrome or limited palette / Rain and mist

Inspiration: jiyuan · Starbell Island 27 · Scene Studies

**Related techniques** · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Silent Shore” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Only a clocktower and tree silhouettes remain on a monochrome coast. Mist erases the distance above the water; black foreground rocks stay sharp.

[Color and light]
Style: Realism and lighting. Main lighting: Rain and mist. Colors sampled from the reference: #262828, #3E4041, #7F807E, #7D8182, #C0C4C5. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-28"></a>

## Rock Watch · `starbell-28`

[![Rock Watch](../images/starbell-28.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-28)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-28) · Scene study / Live 3D / Natural colors / Daylight

Inspiration: jiyuan · Starbell Island 28 · Scene Studies

**Related techniques** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`handMade`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
handMade: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/material100.js#L19
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Rock Watch” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Dark crystals emerge from a fractured lakeshore. A pointed tower rises between rocks. A line of purple reflects on the water.

[Color and light]
Style: Realism and lighting. Main lighting: Daylight. Colors sampled from the reference: #19262F, #414A4C, #1597D0, #99755E, #9DD5E2. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-31"></a>

## Stone Gate · `starbell-31`

[![Stone Gate](../images/starbell-31.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-31)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-31) · Scene study / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 31 · Scene Studies

**Related techniques** · [`stairHeight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
stairHeight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Stone Gate” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Huge upright stones hover on both sides of a dusk-blue canyon. Leave a warmly lit doorway at the end of the steps to a small tower.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #1A213D, #394669, #58688E, #97757D, #A7B0CD. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-36"></a>

## Forest Lanterns · `starbell-36`

[![Forest Lanterns](../images/starbell-36.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-36)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-36) · Scene study / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 36 · Scene Studies

**Related techniques** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Forest Lanterns” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Deep purple branches bend toward the water. Pink-violet lanterns beneath them reflect as bright patches in cyan mist.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #0F1530, #324E72, #436693, #576A9F, #A38CD3. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-37"></a>

## Ancient Blue Tree · `starbell-37`

[![Ancient Blue Tree](../images/starbell-37.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-37)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-37) · Parallel worlds / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 37 · Parallel Worlds · V3

**Related techniques** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Ancient Blue Tree” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A massive trunk rises behind a cottage. Blue twilight surrounds the woods. Yellow windows and moss glow in the foreground.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #0A2E46, #1B5162, #216C95, #2D89B5, #928F5F. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-41"></a>

## Emerald Grotto · `starbell-41`

[![Emerald Grotto](../images/starbell-41.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-41)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-41) · Parallel worlds / Live 3D / Low key / Daylight

Inspiration: jiyuan · Starbell Island 41 · Parallel Worlds · V3

**Related techniques** · [`stairHeight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29) · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
stairHeight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/profile.js#L29
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Emerald Grotto” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Emerald cavern walls enclose mossy steps. Green light falls through cracks. A small patch of gold lights the tower door.

[Color and light]
Style: Realism and lighting. Main lighting: Daylight. Colors sampled from the reference: #14312A, #1E5E53, #57925E, #989959, #97D49E. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-46"></a>

## Golden Passage · `starbell-46`

[![Golden Passage](../images/starbell-46.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-46)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-46) · Parallel worlds / Live 3D / Natural colors / Warm sunset light

Inspiration: jiyuan · Starbell Island 46 · Parallel Worlds · V3

**Related techniques** · [`sunHarbour`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18) · [`dusk101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
sunHarbour: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L18
dusk101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/folio101.js#L7
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Golden Passage” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Golden backlight silhouettes the corridor and gateposts in orange-brown. The sun’s rim picks out bright lines on stone and steps.

[Color and light]
Style: Realism and lighting. Main lighting: Warm sunset light. Colors sampled from the reference: #703314, #AC5927, #E19F5A, #F8C66F, #FEFDD5. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-47"></a>

## Deep Blue Silence · `starbell-47`

[![Deep Blue Silence](../images/starbell-47.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-47)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-47) · Parallel worlds / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 47 · Parallel Worlds · V3

**Related techniques** · [`visibility101`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
visibility101: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/sunlight101.js#L14
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Deep Blue Silence” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
A single beam falls from the upper right into deep blue water. Rubble and buildings reveal cool edges in the gloom.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #0B1A28, #294C64, #396786, #47728F, #88C9E6. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-49"></a>

## Foggy Shore · `starbell-49`

[![Foggy Shore](../images/starbell-49.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-49)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-49) · Parallel worlds / Live 3D / Monochrome or limited palette / Rain and mist

Inspiration: jiyuan · Starbell Island 49 · Parallel Worlds · V3

**Related techniques** · [`ranges`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6) · [`blockprint118`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
ranges: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L6
blockprint118: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/north118.js#L51
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Foggy Shore” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Black pitched roofs and towers reflect in pale gray water. Fog swallows the shore, leaving only a few narrow windows.

[Color and light]
Style: Realism and lighting. Main lighting: Rain and mist. Colors sampled from the reference: #1A1A1A, #5E5E5E, #969696, #C7C7C7, #D5D5D5. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-50"></a>

## Night Ferry · `starbell-50`

[![Night Ferry](../images/starbell-50.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-50)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-50) · Parallel worlds / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 50 · Parallel Worlds · V3

**Related techniques** · [`mooring`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/dockCraft.js#L70) · [`lampPools`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
mooring: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/dockCraft.js#L70
lampPools: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/night88.js#L31
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Design an orbitable Three.js clocktower scene based on “Night Ferry” from Starbell Island. This prompt describes the finished scene, not the original generation instructions.

[Composition]
Night darkens the pier and foliage. A warm lamp outside the house lights the steps. A boat passes beneath its reflection.

[Color and light]
Style: Realism and lighting. Main lighting: Night. Colors sampled from the reference: #1A2227, #4D3327, #344549, #594736, #A4836A. Reserve the clearest shapes for the subject and simplify distant layers.

[Space and interaction]
Model the foreground, clocktower and background separately so they occlude each other correctly as the camera orbits. Support drag to orbit and pinch or scroll to zoom. Preserve the main silhouette when the viewport changes. Share geometry and materials across static parts. Pause rendering offscreen.
```

</details>

<a name="starbell-53"></a>

## Firefly Forest · `starbell-53`

[![Firefly Forest](../images/starbell-53.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-53)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-53) · Series 03 / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 53 · Series 03 · C03

**Related techniques** · [`shoreTree`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
shoreTree: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/trees/canopy162.js#L53
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Firefly Forest” as a directly runnable, orbitable 3D scene in Three.js. Style: Realism and lighting. Key features: Fireflies · Midnight reflections. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Drooping branches frame a woodland lighthouse. A small golden window reflects on the water; fireflies blink among tree shadows. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Instance leaves and fireflies separately. Frame the tower with deep blue silhouettes. Keep window light constant, pulse groups of tiny lights and use low-resolution water reflections. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #09192C, #193967, #32628B, #74AECC, #FFD988. Color treatment: Low key. Lighting: Night.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-56"></a>

## Gate of Lights · `starbell-56`

[![Gate of Lights](../images/starbell-56.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-56)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-56) · Series 03 / Live 3D / Low saturation / Rain and mist

Inspiration: jiyuan · Starbell Island 56 · Series 03 · F03

**Related techniques** · [`Batch`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23) · [`applyLight`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
Batch: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/kit.js#L23
applyLight: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/atmosphere.js#L53
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Gate of Lights” as a directly runnable, orbitable 3D scene in Three.js. Style: Realism and lighting. Key features: Snowy stone gate · Cool backlight. Do not use the reference as a background or flatten the model into a plane.

[Composition]
A circular gate pierces a massive stone wall, framing the misty tower tip at its center. Lamps beside the steps are the only warm elements. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Frame the distant tower with a masonry ring, then extend snowy steps and rails toward the viewer. Give the ring enough depth to reveal its inner wall on rotation. Separate planes with cold mist. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #172731, #3C505C, #748694, #ABC1CE, #E7F2F6. Color treatment: Low saturation. Lighting: Rain and mist.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>

<a name="starbell-62"></a>

## Night Voyage · `starbell-62`

[![Night Voyage](../images/starbell-62.webp)](https://neta.art/app/3d-skill-book?lang=en&model=starbell-62)

[View in 3D](https://neta.art/app/3d-skill-book?lang=en&model=starbell-62) · 72 islands / Live 3D / Low key / Night

Inspiration: jiyuan · Starbell Island 62 · 72 Islands Selection · Q03

**Related techniques** · [`roof`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9) · [`halation`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12) · [`frame`](https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13)

<details>
<summary>Show English prompt · Copy from the code block</summary>

```text
Before implementing, study these reusable techniques. They are not a complete implementation of this scene. Build the subject described below and adapt only the relevant parts. Use frame for camera placement. Retain applicable license notices. If the repository is unavailable, implement from the specifications below.
roof: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/spire.js#L9
halation: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/world/halation144.js#L12
frame: https://github.com/netaart/3d-skill-book/blob/22120cf5017e246a5b6ee0591c952ad3c391ab9e/src/camera.js#L13

Deliver “Night Voyage” as a directly runnable, orbitable 3D scene in Three.js. Style: Realism and lighting. Key features: Starry sea · Pearly lighthouse. Do not use the reference as a background or flatten the model into a plane.

[Composition]
Translucent silver fish swim over the tower. Pink-violet lights pass through a colonnade, scattering reflections over the sea. Place the subject just above center and leave room for controls below. In portrait, keep the entire spire and shoreline in frame. In landscape, extend the environment on both sides without stretching the model.

[Forms and materials]
Build an openwork pearl-white lighthouse and glowing colonnade. Fish circle at different radii, tails beating with speed. Keep the sky deep purple and reflect only highlights. Model foreground, middle distance and background separately. Rotation must reveal thickness, occlusion and parallax without drifting outlines. Main palette: #11122B, #565280, #BCA6D4, #F4BED9, #DDF6FF. Color treatment: Low key. Lighting: Night.

[Camera and interaction]
Drag horizontally with one finger to orbit and vertically to adjust elevation. Zoom with a wheel or pinch, setting a minimum distance to prevent clipping through the model. Ease to a stop on release. On resize, reframe using the subject bounding box without cropping it.

[Performance]
Share geometry and materials, instance repeated objects and merge static meshes. Cap mobile pixel counts. Pause when offscreen or hidden. Dispose of unused textures and render targets on scene changes.
```

</details>
