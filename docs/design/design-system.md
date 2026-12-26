# Enchanted Garden interface

Implemented in [globals.css](../../src/app/globals.css). The Tailwind v4 theme exposes semantic shadcn colors. The pixel revision applies across the home, preview and dialogs.

| Role                    | CSS properties                      | Values                                                        |
| ----------------------- | ----------------------------------- | ------------------------------------------------------------- |
| Page and dialog         | --background, --popover             | #fff9ec, #fffdf6                                              |
| Text                    | --foreground, --muted-foreground    | #153c32, #4b6256                                              |
| Action and label        | --primary, --primary-foreground     | #164e3c, #fffbea                                              |
| Secondary and highlight | --secondary, --gold, --rose         | #f5e9cf, #ffcb65, #a33750                                     |
| Boundaries              | --border, --input, --ring           | #c9d1b9, #728578, #833369                                     |
| Success, warning, error | --success, --warning, --destructive | #22603f, #884906, #a42837                                     |
| Font                    | --font-display, --font-sans         | Pixelify Sans Variable, Plus Jakarta Sans and system fallback |
| Geometry                | --radius, --shadow                  | 3px, 2px outline, 4px offset and inset shading                |
| Motion                  | --quick, --bloom, --ease-garden     | 180ms, 720ms, cubic-bezier(.22,1,.36,1)                       |

Calculated sRGB contrast ratios are 11.61 for page text, 6.49 for muted dialog text, 9.25 for the primary pair, 8.11 for dark text on gold and 7.02 for form errors on ivory. These describe solid pairs only. Keep the dark gradient behind scene controls and review illustration crops whenever artwork changes. Focus uses a three-pixel purple outline on a white halo.

## Composition

- Use Tailwind’s 4px spacing unit. Favor 8px between controls, 12–16px between related items and 20–28px at surface edges. Use squared controls with a firm raised edge and a two-pixel press state. Minimum icon target 44px, regular action 48px, landing action 56px.
- Display and titles use 700 weight, body text 400–500. Form inputs use 18px. Dates and supporting text are secondary to the action.
- Use the local shadcn Radix sources in `src/components/ui`. Links navigate and buttons change state. Keep a title, description, close control and focus containment in each dialog. Use Field labels and associate errors with inputs. Escape closes the sheet and drops any draft.
- At narrow widths, dialogs rest against the bottom with safe area padding and a scrollable 92dvh limit. At 640px they center. The picker changes from two to three columns at 480px. Portrait landing art has separate framing. Use List spots if the scene is hard to interpret or cannot load.
- Keep transform and opacity effects bounded. Use the existing DOM scale, focus and contrast tokens over the canvas. Only the 3D scene uses reduced pixel resolution. The anchored WebGL bloom lasts 0.85s. The fallback Motion bloom uses 0.72s and a slight overshoot. CSS wind and light loops reverse every 4–6s. Pause stops the loops and skips future blooms. System reduced motion disables the loops, entrance and bloom. The count and status carry the result without animation.

## Review findings

- Pixel lettering wrapped the Explore action at 320px. Narrow widths now reduce its padding and type size. Both landing actions have responsive regression coverage.

- `src/app/home.module.css:80` — the desktop secondary link crossed the ridge. It now has an ivory backing.
- `src/features/garden/garden.tsx:119` — initial direct visits could accept input before hydration. Controls are inert until ready.
- `src/features/garden/garden.module.css:4` — tightened spacing on short screens. Short landscape views use compact rows.
