# Enchanted Garden artwork

## Scene and identity

| File                                    | Native size     | Use                                                         |
| --------------------------------------- | --------------- | ----------------------------------------------------------- |
| `docs/design/review/dawn.webp`          | 1672 × 941      | Original landscape study, superseded on home                |
| `docs/design/review/portrait.webp`      | 863 × 1823      | Original portrait study, superseded on home                 |
| `docs/design/review/clearing.webp`      | 1672 × 941      | Archived walkthrough clearing                               |
| `src/app/icon.svg`                      | 20 × 20 viewBox | Transparent mark, favicon and wordmark companion            |
| `src/features/garden/garden.module.css` | Responsive      | Radial light layer, pixel grass, shadows and planting rings |

The new static scenes are original pixel artwork drawn for Dearbloom with seeded shapes, layered ridges, individually placed palms, a stilt house and flowering branches. The indexed PNGs and 16 × 16 action glyphs in `src/components/pixel-icon.tsx` use the repository MIT license. The CSS backgrounds scale with pixelated sampling. No scene script runs on the homepage.

| File                         | Pixels    | Role                                 |
| ---------------------------- | --------- | ------------------------------------ |
| `public/art/valley.png`      | 480 × 300 | Wide landing scene                   |
| `public/art/valley-tall.png` | 192 × 392 | Portrait landing scene               |
| `public/art/meadow.png`      | 336 × 200 | Static clearing for the DOM fallback |

The three original paintings were generated for this project with OpenAI image generation, then encoded locally as WebP. The portrait uses the original dawn composition as its reference. No artwork from the experience reference was imported. The icon, CSS shapes and botanical vectors were authored in this repository. Original project contributions are distributed under the repository MIT license to the extent rights apply. No exclusivity is claimed for generated artwork. Task 3 retains a flattened distant landscape and terrain. Independent warm light, sprites and foreground blades supply depth.

Pixelify Sans Variable is bundled from `@fontsource-variable/pixelify-sans` under SIL OFL 1.1. Plus Jakarta Sans comes from `@fontsource-variable/plus-jakarta-sans` (variable normal, SIL OFL 1.1). The earlier interface used Lucide React icons under ISC with MIT terms for Feather derivatives. See [notices](../../public/art/notices.txt). Review captures in `docs/design/review/` are Chrome screenshots of the local Worker build.

## Flowers

All six are original inline SVG drawings in [flower.tsx](../../src/features/garden/flower.tsx). The accessible name is the first column. Each uses a transparent 84 × 110 viewBox with a common root at approximately (42, 104). Every species can occupy any free spot. The guest can change position before confirming. Meanings are writing prompts only.

| Name       | Prompt                       | Silhouette and color                           | Proposed production bloom            |
| ---------- | ---------------------------- | ---------------------------------------------- | ------------------------------------ |
| Rose       | Love and affection           | Layered crimson cups with a pink spiral        | Outer petals ease away from the coil |
| Sunflower  | Hope and positivity          | Two rings of gold rays around a dark seed disk | Rays open from behind the disk       |
| Tulip      | Appreciation and admiration  | High coral points with a peach folded cup      | Cup rises and tips part              |
| Sampaguita | Sincerity and remembrance    | Compact ivory rosette with pale yellow heart   | White layers unfold in succession    |
| Lavender   | Peace and comfort            | Three violet spires with lilac tips            | Florets brighten from base to tip    |
| Daisy      | Happiness and new beginnings | Slender white rays and a bright amber button   | Rays spread into a flat fan          |

## Picker and fallback art

The six original pixel SVGs in `public/art/flowers/` are `rose.svg`, `sunflower.svg`, `tulip.svg`, `sampaguita.svg`, `lavender.svg` and `daisy.svg`. Each uses an authored 24 × 32 pixel grid with a dark botanical outline and normalized stem anchor (0.5, 30/32). Draw at integer coordinates using crisp edges and nearest-neighbor sampling. The same assets appear in the picker and sealed dialog. Preserve transparent margins. The DOM garden also uses pixel sprites. If an individual image fails, its original inline drawing replaces it.

The original `public/art/blades.svg` is a transparent tuft for the DOM fallback. The three WebP studies now live beside the offline walkthrough, outside Worker Static Assets. Their relative links still resolve.

## Riverside scene

All procedural art below was authored for Dearbloom under the project license. The supplied references informed detail density and camera readability only. There are no model downloads or imported game textures.

- [landscape.ts](../../src/features/garden/engine/landscape.ts) builds the stepped banks, stream, house, bridge, trees, flowering shrubs and bamboo fence. Seeded texels on a 768 × 480 sRGB canvas cover a 48 × 30 ground plane with nearest filtering and no mip chain. Raw RGBA is 1,474,560 bytes before browser copies. Geometry and material color supply the remaining details.
- [botany.ts](../../src/features/garden/engine/botany.ts) creates six opaque vertex-colored models in local Y-up units. Roots are (0, 0, 0). The sunflower head is at 1.58, daisy at 1.02 and the other stems reach 1.24. Lavender adds three spires. Shapes follow the silhouettes above. Each model merges its petals, leaves and stem for instancing. No animated texture sheets or downloaded mesh files are required.
- [scene.tsx](../../src/features/garden/engine/scene.tsx) owns the simple ground shadow, ring highlights, daylight, fog and moving pollen. No remote assets, audio, shadow maps or compositing passes.

## Sanctuary models

[Living](../../src/features/garden/engine/living.tsx) adds original procedural box models under the repository license. Dimensions are world units. The Keeper stands about 1.95 high with a salakot 1.16 wide, on a foot-centered origin. The [Keeper model](../../src/features/garden/engine/keeper.ts) builds modular arms, boots, hair, embroidered clothes, glasses and accessories in one instanced batch. The existing landscape house gains pots, a 0.57 × 0.70 calendar, latch, lantern and 0.90 hanging chime. Butterfly wings span about 0.47 together. Two grass tufts use five blades each. No downloaded models, extra textures or audio. The [house glyph](../../src/components/pixel-icon.tsx) is original 16 × 16 vector art shared with the simple view.
