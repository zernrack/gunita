# Enchanted Garden interaction

Task 3 implements a local preview at `/preview/garden`. [Engine details](../architecture/garden-engine.md) define coordinates, ownership of resources and measurements. This is a design implementation awaiting review.

## Explore

- Drag with a mouse or one finger inside the clearing. A six-pixel threshold separates a click from a drag. Pinch and wheel adjust zoom around the pointer between 1× and 2×. Browser Ctrl/Command zoom remains available. The zoom buttons work from the center. Recenter restores the whole starting view. Keyboard users can focus the clearing and pan with arrows, tab to individual spots, or use List spots.
- Every spot has an HTML hit target at the projected root and a name with its number and occupancy. Free marks are raised square plus buttons. An occupied spot highlights its flower and opens only the species, sealed status and Manila date. The list also reaches flowers outside the crop. No message or sender is in the scene.
- The preview begins with six flowers. An empty fixture has all twelve plus signs. A full fixture retains all twelve flowers and offers reset. This demo density has no bearing on future contribution limits.

## Plant

1. Choose any of the six named flowers and tap a plus, or start from a plus and choose a species. A translucent flower, dashed outline and spot number preview the position. A taken spot explains the conflict without replacing either flower. Select another open spot to move the ghost.
2. Write a note opens the existing accessible sheet. A note needs nonblank text up to 500 UTF-16 units. Anonymous is the default. Signing requires a name of up to 48 units. Invalid fields receive focus. Escape closes and discards the draft.
3. Plant in preview resets the fields and confirms one local species at that slot. A stem-rooted rise and tilt settles in 720ms. Count and status announce the result, including when motion is disabled. No network submission or reveal check occurs. Restore sample garden resets only this demonstration.

## Alternative views

Pause or system reduced motion stops decorative animation and skips bloom. The accessible controls, dialogs and focus restoration stay in React. During loading or failure the Task 2 DOM scene remains usable, including inline SVG flowers independent of the sprite requests. Simple view offers retry. If the painting is unavailable a green background and List spots remain. At short landscape heights the controls share compact rows so planting remains reachable.

## Visual review

[Local Lavish comparison](review/pixi-lavish.jpg) used the existing Plus Jakarta Sans, ivory and green design system. Review session `14a76db0289ccf08` originally paired Task 2 captures with the smooth WebGL draft. The subsequent request for a retro pixel feel led to the latest Worker views at [390px](review/pixi-390.jpg) and [1440px](review/pixi-1440.jpg). The painting, labels and picker remain familiar. Foreground scale, ground anchors, zoom buttons and the [translucent placement](review/pixi-placement.jpg) are deliberate changes. The first landscape capture clipped the dock, so [667 × 375](review/pixi-667.jpg) now uses compact rows. Chrome captures at 320, 375 and 768px also retained the scene and controls. Physical touch ergonomics and owner approval remain unverified.

The retro revision keeps the original painting as the source and uses a reduced landscape grid, six individually drawn pixel sprites and stepped sway. Squared controls and solid shadows echo the pixel silhouettes while Plus Jakarta Sans keeps small labels readable. Compare the [original phone](review/final-garden390.jpg) with the [updated picker](review/pixi-picker.jpg). The subsequent site-wide pixel revision uses Pixelify Sans, pixel controls, an illustrated landing page and a static pixel meadow during loading and fallback. Failed flower images retain an independent inline vector backup.
