# Enchanted Garden renderer

Implemented in Task 3 for fictional data. Production capacity and art approval remain open. See [interaction](../design/garden-interaction-spec.md), [assets](../design/asset-catalog.md) and [system boundaries](system-architecture.md).

## Projection and layers

[model.ts](../../src/features/garden/model.ts) defines clearing version 1, six species and an ordered set of twelve roots. The logical world is 100 × 100, origin top left, +y down. The original Task 2 spot percentages describe markers. Add five vertical units once to obtain ground anchors. Roots lie in the inclusive meadow x 18–84, y 49–79 excluding the bottom-left growth x 18–23, y 69–79. Remaining space is scenery. Only exact authored roots qualify. Each pair is over ten world units apart. A free list in authored order, finite bounds and species checks reject invalid or duplicate plants. Full fixtures retain every entry and offer reset.

A public record looks like `{"id":"3","x":55,"y":51,"species":"Rose","state":"sealed"}`. IDs currently identify visual slots only. A ghost is local tentative state. The projection copies fields explicitly, one sprite per ID, sorted by ground y then slot. Selection and one most recent slot are transient visual cues. Never extend this with messages, identities, tokens, credentials, complete records or access results.

[renderer.ts](../../src/features/garden/engine/renderer.ts) uses PixiJS 8.24.0 directly. The sky, distant plants and sunlit terrain share the original painting. Independent layers add a warm glow, root shadows, depth-scaled sprites, six foreground grass clumps and seven points of light. The glow travels at 94% of horizontal camera speed and grass at 103.5%. No displaced terrain or separate mountain textures. Stem sway is phase-offset by x. A confirmed ghost opens from 12% with a small tilt and overshoot over 720ms. Selection increases scale and the DOM draws the ring. Quiet mode draws the resting pose on changes only.

## Camera and lifetime

[Camera](../../src/features/garden/engine/camera.ts) projects x onto max(850px, 116% viewport width) and y onto viewport height, then multiplies by zoom. Scroll offsets are clamped to scaled dimensions minus viewport. Zoom keeps the world point under the pivot where possible. A resize observer preserves the central world position within new bounds. The canvas covers only the viewport at up to 2× device density. The scroll layer projects the same roots into semantic buttons. Pointer capture starts on movement. Click suppression after drag or pinch leaves keyboard activation available.

[useGarden](../../src/features/garden/use-garden.ts) waits for a measurable browser host and dynamically imports the renderer. Inline vectors appear immediately. Parallel image decoding precedes WebGL2 setup. Each instance owns its canvas, textures (bypassing global texture cache), stage and animation frame. Reconciliation reuses sprites by visual ID and textures by species. It removes obsolete ghosts. Frames never write React state. Visibility and intersection observers suspend frames. Effect cleanup disconnects observers and listeners, aborts pending initialization, cancels frames, removes the canvas and destroys stage, owned textures and renderer. Late decodes cannot attach a stale scene. A lost context, failed import, unavailable WebGL2 or failed decode leaves the HTML garden and offers retry without remounting the form.

## Local observations

One Chrome run on Apple M2 (ANGLE Metal), 390 × 844 CSS pixels at DPR 1, Vite development server. A temporary browser harness imported camera, renderer and model (137 ms), then decoded assets and initialized WebGL (167 ms before first draw). For each count it updated the same renderer with synthetic public flowers, waited two frames and panned one pixel per animation callback for 60 callbacks. The high-density inputs deliberately bypassed the demo allocator.

| Sprites | Animation callbacks/s | Update CPU ms |
| ------- | --------------------- | ------------- |
| 0       | 59.8                  | <0.1          |
| 10      | 59.8                  | 0.3           |
| 50      | 59.8                  | 0.2           |
| 100     | 59.8                  | 0.2           |
| 200     | 59.8                  | 0.7           |

These short samples measure browser frame pacing and synchronous reconciliation, excluding GPU completion. All sprites remained in the scene. Dense shapes overlap, so large persistent gardens need a separately designed grouping or list policy. Disposal left zero host canvases. This does not establish heap stability, mobile GPU performance, thermal behavior or a product limit. Test sustained pan, pinch, memory and recovery on physical entry-level phones before choosing production budgets. Aim for 33ms frames on constrained phones and 16.7ms where supported. Task 4 must reconcile confirmed server positions by stable ID, preserve drafts on conflicts and handle retries before playing a single bloom.

## Verification evidence

The local Worker build emitted a 311.21 kB renderer chunk (88.84 kB gzip). Chrome requested it on the preview alone. In a warm local server run the garden reached Pixi mode about 336 ms from document navigation. This single observation includes page work and excludes network distance. The garden scene files are accounted for in the [catalog](../design/asset-catalog.md). Local simulated KV listed zero keys after a fictional planting.

Chrome Playwright covered ten return trips with one canvas on entry and zero on departure, actual context loss during composition, failed sprite recovery, missing WebGL, keyboard-only planting with the painting blocked, touch emulation, wheel zoom, stationary roots and responsive layout. The test also checked network, logs and browser storage for synthetic draft leakage. No production data or infrastructure was used.
