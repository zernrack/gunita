# Enchanted Garden artwork

## Scene and identity

| File                                    | Native size     | Use                                                           |
| --------------------------------------- | --------------- | ------------------------------------------------------------- |
| `public/art/dawn.webp`                  | 1672 × 941      | Landscape landing art, central sky reserved for type          |
| `public/art/portrait.webp`              | 863 × 1823      | Reframed portrait landing art, bottom-right hut               |
| `public/art/clearing.webp`              | 1672 × 941      | Opaque clearing behind the scrollable garden                  |
| `src/app/icon.svg`                      | 48 × 48 viewBox | Transparent mark, favicon and wordmark companion              |
| `src/features/garden/garden.module.css` | Responsive      | Radial light layer, clipped grass, shadows and planting rings |

The three paintings were generated for this project with OpenAI image generation, then encoded locally as WebP. The portrait uses the original dawn composition as its reference. No artwork from the experience reference was imported. The icon, CSS shapes and botanical vectors were authored in this repository. Original project contributions are distributed under the repository MIT license to the extent rights apply. No exclusivity is claimed for generated artwork. Task 3 retains a flattened distant landscape and terrain. Independent warm light, sprites and foreground blades supply depth.

Plus Jakarta Sans comes from `@fontsource-variable/plus-jakarta-sans` (variable normal and italic, SIL OFL 1.1). Lucide React supplies interface icons under ISC with MIT terms for Feather derivatives. See [notices](../../public/art/notices.txt). Review captures in `docs/design/review/` are Chrome screenshots of the local Worker build.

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

The six original pixel SVGs in `public/art/flowers/` are `rose.svg`, `sunflower.svg`, `tulip.svg`, `sampaguita.svg`, `lavender.svg` and `daisy.svg`. Each uses an authored 24 × 32 pixel grid with a dark botanical outline and normalized stem anchor (0.5, 30/32). Draw at integer coordinates using crisp edges and nearest-neighbor sampling. The same assets appear in the picker and sealed dialog. Preserve transparent margins. The inline originals remain available to the picker and fallback even if a sprite fails. Each renderer decodes one image per species and all flowers of that type reuse its texture.

The original `public/art/blades.svg` is a 18 × 20 transparent tuft anchored at bottom center. These vectors use the same project license. [renderer.ts](../../src/features/garden/engine/renderer.ts) creates two 128 × 128 radial textures for light and shadow. Together the static scene files total 479,360 bytes before transport compression, including 446,420 bytes for clearing.webp. The renderer samples the landscape to 336 × 200 once, quantizes RGB channels in steps of 16 and scales with nearest sampling. The raw RGBA scene textures occupy about 410 KiB, excluding the original decoded painting, view buffer, driver and browser overhead. All files ship via Workers Static Assets.

The shared tilt and scale bloom needs no frame sheet. Species-specific frames in the table remain proposals. Consider an atlas with padding and pivot metadata only if physical profiling warrants it. No alternate theme or new licensing claim.
