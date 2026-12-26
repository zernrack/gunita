# Enchanted Garden artwork

## Scene and identity

| File                                    | Native size     | Use                                                         |
| --------------------------------------- | --------------- | ----------------------------------------------------------- |
| `public/art/dawn.webp`                  | 1672 × 941      | Original landscape study, superseded on home                |
| `public/art/portrait.webp`              | 863 × 1823      | Original portrait study, superseded on home                 |
| `public/art/clearing.webp`              | 1672 × 941      | Opaque clearing behind the scrollable garden                |
| `src/app/icon.svg`                      | 20 × 20 viewBox | Transparent mark, favicon and wordmark companion            |
| `src/features/garden/garden.module.css` | Responsive      | Radial light layer, pixel grass, shadows and planting rings |

The new static scenes are original pixel artwork drawn for Dearbloom with seeded shapes, layered ridges, individually placed palms, a stilt house and flowering branches. The indexed PNGs and 16 × 16 action glyphs in `src/components/pixel-icon.tsx` use the repository MIT license. The CSS backgrounds scale with pixelated sampling. No scene script runs on the homepage.

| File                         | Pixels    | Role                                           |
| ---------------------------- | --------- | ---------------------------------------------- |
| `public/art/valley.png`      | 480 × 300 | Wide landing scene                             |
| `public/art/valley-tall.png` | 192 × 392 | Portrait landing scene                         |
| `public/art/meadow.png`      | 336 × 200 | Static clearing during load and WebGL fallback |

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

## Task 3 textures

The six original pixel SVGs in `public/art/flowers/` are `rose.svg`, `sunflower.svg`, `tulip.svg`, `sampaguita.svg`, `lavender.svg` and `daisy.svg`. Each uses an authored 24 × 32 pixel grid with a dark botanical outline and normalized stem anchor (0.5, 30/32). Draw at integer coordinates using crisp edges and nearest-neighbor sampling. The same assets appear in the picker and sealed dialog. Preserve transparent margins. The DOM garden also uses pixel sprites. If an individual image fails, its original inline drawing replaces it. Each renderer decodes one image per species and all flowers of that type reuse its texture.

The original `public/art/blades.svg` is a 18 × 20 transparent tuft anchored at bottom center. These vectors use the same project license. [renderer.ts](../../src/features/garden/engine/renderer.ts) creates two 128 × 128 radial textures for light and shadow. The WebGL scene files total 479,360 bytes before transport compression, including 446,420 bytes for clearing.webp. The renderer samples the landscape to 336 × 200 once, quantizes RGB channels in steps of 16 and scales with nearest sampling. The raw RGBA scene textures occupy about 410 KiB, excluding the original decoded painting, view buffer, driver and browser overhead. All files ship via Workers Static Assets.

The shared tilt and scale bloom needs no frame sheet. Species-specific frames in the table remain proposals. Consider an atlas with padding and pivot metadata only if physical profiling warrants it. No alternate theme or new licensing claim.
