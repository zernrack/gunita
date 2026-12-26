# Enchanted Garden interaction

The [garden engine](../architecture/garden-engine.md) runs only on `/preview/garden`. The stack migration is approved. The riverside composition is implemented and open to review.

## Explore

Drag horizontally to orbit or vertically to change elevation. Focus the clearing and use the arrow keys for the same movement. Wheel, pinch or use the zoom controls. Rotate garden steps through views. Recenter restores the original framing. A flower opens a sealed status sheet with species and reveal information. It never shows draft contents or an identity.

## Plant

1. Choose Plant a flower, then a species. Open roots gain small ground rings. Tap the soil near one or choose List spots. A smaller model and bright ring identify the proposed location. Tap elsewhere to change it. Invalid soil gives guidance. Occupied locations show the sealed dialog. Cancel drops the selection.
2. Write a note opens the existing accessible sheet. A note needs nonblank text up to 500 UTF-16 units. Anonymous is the default. Signing requires a name of up to 48 units. Invalid fields receive focus. Escape closes and discards the draft.
3. Plant in preview clears the draft and inserts one local flower. The stem grows for 850ms, with a small overshoot. The count and live status update even with motion disabled. A full area offers Next area to jump to the next available spot group. Only a full garden offers reset as the main action. Reset restores six fictional entries.

## Alternative views

List spots exposes numbered locations, species and occupancy, including offscreen or overlapping flowers. It also allows choosing a root first. Keyboard users can complete the entire flow without gestures. The illustrated fallback pans instead of orbiting and retains the same picker, composition, inspection, reset and pause controls. Reduced motion skips growth and continuous movement.

## Garden areas

Tap the area name above the garden to see available counts and switch areas. Home meadow has 24 spots. Eight other areas have 22 each. All share one count and one reset. Moving keeps a selected species if the destination has room, clears the old ghost and recenters the camera. List spots and the illustrated fallback follow the active area. No stored messages or live presence are involved.

## Home meadow expansion

The [phone](review/expanded390.png) and [desktop](review/expanded1440.png) captures show the two new rows. Spots 13–18 face the house and spots 19–24 face the stream. The path and fence sit beyond them. The illustrated fallback maps the extended root range into the existing meadow so the new row stays above the action bar. All twelve new ring centers were exercised in Chrome at six viewport sizes.

## Review evidence before expansion

The initial Lavish riverside study prompted a request for richer detail. The implementation adds layered foliage, pixel-scale ground variation, glints on the stream and hand-built botanical silhouettes. The follow-up compared [previous](review/dearbloom-scene390.png), [phone](review/river390.png), [desktop](review/river1440.png), [rotated](review/turn.png), [empty](review/density0.png) and [crowded](review/density200.png) captures. Density fixtures bypass the preview allocator for rendering measurements. See [soil](review/soil.png), [ghost](review/ghost.png), [opening](review/opening.png) and [settled](review/planted.png). Browser interaction tests independently exercise the controls.

## Historical Task 3 review

[Local Lavish comparison](review/pixi-lavish.jpg) used the existing Plus Jakarta Sans, ivory and green design system. Review session `14a76db0289ccf08` originally paired Task 2 captures with the smooth WebGL draft. The subsequent request for a retro pixel feel led to the latest Worker views at [390px](review/pixi-390.jpg) and [1440px](review/pixi-1440.jpg). The painting, labels and picker remain familiar. Foreground scale, ground anchors, zoom buttons and the [translucent placement](review/pixi-placement.jpg) are deliberate changes. The first landscape capture clipped the dock, so [667 × 375](review/pixi-667.jpg) now uses compact rows. Chrome captures at 320, 375 and 768px also retained the scene and controls. Physical touch ergonomics and owner approval remain unverified.

The retro revision keeps the original painting as the source and uses a reduced landscape grid, six individually drawn pixel sprites and stepped sway. Squared controls and solid shadows echo the pixel silhouettes while Plus Jakarta Sans keeps small labels readable. Compare the [original phone](review/final-garden390.jpg) with the [updated picker](review/pixi-picker.jpg). The subsequent site-wide pixel revision uses Pixelify Sans, pixel controls, an illustrated landing page and a static pixel meadow during loading and fallback. Failed flower images retain an independent inline vector backup.

## Home meadow visits

Follow the [living garden interaction](living-garden.md) for porch selection, camera return and the optional Garden Keeper. Explore mode accepts landmark taps after checking flowers. Selecting a species removes landmark actions until the planting flow ends. List spots remains available regardless of scenery.
