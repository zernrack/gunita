# Garden interaction and Task 3 rendering brief

## Working DOM preview

The [shared baseline](../standards/gunita-baseline.md) governs product constraints. This preview has no canvas, server contribution, live clock or owner view. The [model](../../src/features/garden/model.ts) is the authoritative list of twelve fixed positions and six initial species. It stores only an index-to-species map.

The camera is a horizontal scrollport over a world as tall as the garden and as wide as the larger of 850 CSS pixels or 116% of the viewport. The browser clamps movement from zero to world width minus visible width. Start centered. Native touch scrolling and a mouse drag over five pixels move the scene. Recenter restores the midpoint. Tab focus follows spots into view. List spots offers the same choices without dragging. No zoom is required.

1. Choose a flower, then any available plus. Tapping an empty spot first also works. Dashed focus and the status identify a tentative position. Change it by tapping another free spot.
2. Inspecting a planted spot shows its species and sealed state. It cannot be overwritten. Invalid indices and duplicate attempts leave the original model intact.
3. Write a note opens the composition sheet. Validate trimmed text, with a demo maximum of 500 UTF-16 units. Anonymous is the default. Signing requires a name of up to 48 units. Closing discards the draft.
4. Confirmation clears the fields, adds only the species, and updates the status and count. The flower rises from 12% scale and a slight tilt to its resting pose in 720ms. Paused or reduced motion shows the final flower immediately.
5. A full demo offers reset. Confirming restores the fictional six and recenters. Reloading also discards changes. The twelve-slot limit is specific to the preview.

## Proposed Task 3 contract

These are design inputs for PixiJS. No persistence or capacity policy is approved.

- Define a serializable scene with a version, theme key, ordered spot IDs and coordinates. Example position for the fourth preview spot is `{"id":"s4","x":0.55,"y":0.46}`. Convert percentages to fractions once. Project into world space before applying the camera. Keep the anchor stable across resizes, validate finite coordinates and restrict planting to authored spots. Reserve the canopy, cottage, foreground and control margins. The preview centers lie between x 0.20–0.82 and y 0.46–0.73.
- Use opaque visual IDs, allowlisted species, a spot ID and a public visual state such as sealed. Derive display positions from the configuration. Pass no raw records, note text, signer names, private IDs or credentials. Owner reading stays outside the scene even after the reveal.
- React owns the picker, accessible HTML list, status, errors, focus and composition. The renderer emits intent against a spot ID. Keep collision checks and allocation pure. Reject occupied spots, preserve existing positions, then offer the next free spot in stable order. When writes exist, wait for an authoritative result, deduplicate retries, and animate only the confirmed position. On conflict retain the draft for correction.
- Render sky and ridge, then canopy and distant buildings, lawn with light patches, ground shadows, flowers sorted by base y and stable ID, selected highlight, foreground leaves and a bounded effect layer. Keep the DOM controls above the scene. Use the [sprite brief](asset-catalog.md). Expand hit regions to at least 44 CSS pixels, resolve ties by nearest center then ID, and provide next/previous or list selection where regions overlap.
- Empty gardens show one invitation and open spots. Sparse scenes can animate individual blooms. For dense scenes propose coarse clusters, visible-region culling and a paginated DOM list covering every flower. Keep a complete count. Do not silently drop contributions.
- On mobile retain the world and crop around the focal spot. Recompute bounds on resize and rotation without reallocating positions. Preserve browser zoom, vertical page scrolling and keyboard access. Respect reduced motion, pause while hidden, and keep keyboard focus visible after a sheet closes.

## Renderer lifecycle and verification

Load PixiJS only on a scene route. Wait for a measurable host, mount one renderer, show a loading status and guard asynchronous texture work against unmount. Diff by ID. Reuse textures, avoid React updates per frame and release owned listeners, observers, tickers, canvas and textures on teardown. Reference-count shared assets across remounts. Test repeated navigation and context loss. If WebGL or assets fail, show the static artwork where available, a retry control and the full HTML selector and spot list. Keep unfinished input intact during renderer recovery.

Proposed test targets are a 33ms frame budget during panning on an entry-level phone and 16.7ms on a capable phone, an initial device pixel ratio cap of 2 and at most eight simultaneous decorative particles. Measure time to interaction, texture memory, frame times and retained resources after ten remounts with empty, sparse and crowded fixtures. Reduce effects and resolution before reducing access to flowers. These are targets awaiting device measurements.
