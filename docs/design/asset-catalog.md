# Enchanted Garden artwork

## Scene and identity

| File                                    | Native size     | Use                                                           |
| --------------------------------------- | --------------- | ------------------------------------------------------------- |
| `public/art/dawn.webp`                  | 1672 × 941      | Landscape landing art, central sky reserved for type          |
| `public/art/portrait.webp`              | 863 × 1823      | Reframed portrait landing art, bottom-right hut               |
| `public/art/clearing.webp`              | 1672 × 941      | Opaque clearing behind the scrollable garden                  |
| `src/app/icon.svg`                      | 48 × 48 viewBox | Transparent mark, favicon and wordmark companion              |
| `src/features/garden/garden.module.css` | Responsive      | Radial light layer, clipped grass, shadows and planting rings |

The three paintings were generated for this project with OpenAI image generation, then encoded locally as WebP. The portrait uses the original dawn composition as its reference. No artwork from the experience reference was imported. The icon, CSS shapes and botanical vectors were authored in this repository. Original project contributions are distributed under the repository MIT license to the extent rights apply. No exclusivity is claimed for generated artwork. The flattened panoramas are prototype compositions. Split terrain, middle foliage and foreground occluders into independent assets before production parallax.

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

The current bloom is a shared anchored scale and rotation. For Task 3, propose 168 × 220 RGBA source frames per species at 2× with transparent padding, consistent pivots, trimmed atlas metadata, edge extrusion and separate bud, opening and resting shapes. Preserve aspect ratio and avoid opaque outlines or hit testing by alpha alone. Validate legibility against the grass and performance on hardware before selecting final atlas sizes.

If scenery fails, solid colors and HTML controls remain. If illustration is unavailable, use the picker names, semantic spot labels and List spots to choose and inspect flowers. The future renderer should reuse the same vectors for its static fallback.
