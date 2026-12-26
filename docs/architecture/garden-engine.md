# Enchanted Garden renderer

Task 3.2 replaces the flat PixiJS renderer with Three.js 0.188.0 and React Three Fiber 9.8.2. The approved change enables spatial occlusion, visible changes in viewpoint and picking directly on the ground. The garden remains a temporary preview. There is no server write, reveal check, new API or cache layer.

## Model and placement

[model.ts](../../src/features/garden/model.ts) keeps all 24 existing Home meadow spots, including the six sample flowers. Eight additional areas reserve the two stream corners (local indices 18 and 23) for scenery, leaving 22 roots each. The preview holds 200 flowers, with 194 slots available initially. The normalized 100 × 100 layout still drives the DOM fallback. Each marker (u, v) gives a root (u, v + 5). Version 4 preserves the conversion from the root to X = (u − 51) × 0.14 and Z = (v + 5 − 64) × 0.17. Plantable ground is level at Y = 0. Y increases upward. Terrain beyond the beds includes a recessed stream and raised bridge.

A public flower contains only id, x, z, species and sealed or ghost state. Phase and yaw derive from world position. Ghost is local only. No Three objects, input, identity, database entities, session data or access decisions enter this projection. The fixture map permits a single species per root. Root order and numeric IDs remain stable when sorted by depth. Rendering never reallocates positions.

[Picking](../../src/features/garden/engine/scene.tsx) casts an orthographic ray through the pointer. Intersect the closest flower volume first (radius 0.66 centered 0.96 above its foot), then eligible Home meadow landmarks in exploration mode, then the Y = 0 plane. In planting mode the inverse map rejects non-finite points and positions outside normalized bounds [18,84] × [37,92] or inside [18,23] × [69,79]. Snap within 1.25 units to the nearest authored root in original order. Reject an occupied bed without moving to another. This bounds spacing even for repeated taps. Outside planting, tapping empty terrain clears inspection. Use the numbered list for overlap and offscreen objects. The current product and scene capacity is 200 spots. No database constraint exists yet. Each area has a local coordinate frame. Use (plan version, area ID, local root index) for uniqueness. The same local index in two areas represents different flowers. Only the active area is projected into the scene. The garden-wide count includes all areas.

## View and rendering

Orthographic projection keeps targets legible across the bed. Rotating the camera changes foreshortening and visibility while preserving scale with distance. [Orbit](../../src/features/garden/engine/orbit.ts) bounds yaw to ±0.86 radians, elevation to 0.46–1.07 and zoom to 0.8–2. Home is (0.23, 0.66, 1). Camera distance is 24 units and the default scale fits 12 horizontal and 14.5 vertical units. Above default zoom, selection centers a root. Dragging at least six CSS pixels, multiple pointers and cancellation suppress tap selection. Wheel capture stays on the clearing. Arrow keys, buttons, gesture-free placement and reduced motion are covered in the [interaction spec](../design/garden-interaction-spec.md).

[Scene art](../design/asset-catalog.md) is procedural. One static instanced batch draws the setting. Six species reuse merged geometry with vertex colors. Instance capacity grows as necessary. A separate batch of disks simulates contact shade. Hemisphere and directional light, fog, wind and twelve drifting lights give depth. Lighting uses no shadow pass. A 0.82 canvas pixel ratio and nearest scaling keep the DOM sharp while limiting fragment work. The landing page loads neither renderer nor model data. Drei and a shared React state library were unnecessary.

## Ownership and failure

[use-garden.tsx](../../src/features/garden/use-garden.tsx) probes WebGL2 in a cancellable frame, releases the probe context and lazy-loads one Fiber Canvas. The entry point does no browser work on the server. React owns controls and local composition. Scene setup binds orbit events, observes visibility and size, and keeps live props without React updates per frame. Demand invalidation runs continuously only for visible motion. Pause or reduced motion stops wind and bloom. Selection, zoom and resize still invalidate.

Fiber manages the canvas and declarative nodes. The scene disposes its generated turf texture, manually owned instanced meshes, geometry and materials. Replaced instance buffers are released independently of shared geometry. Cleanup disconnects observers, removes context and pointer listeners, clears the active element and cancels pending initialization. Unsupported WebGL2, initialization error or timeout (12s), failed turf creation or context loss switches to the DOM view. A retry remounts the scene while React keeps the garden. Inline drawings cover failed picker art.

Removed the PixiJS dependency, engine/renderer.ts, the previous use-garden.ts lifecycle, overlay rules, sprite decoding and old empty plus controls. The scroll camera remains solely for DOM fallback. Original WebP studies moved outside public to docs/design/review for the offline walkthrough. Worker Static Assets still serves the remaining artwork. No changes to Neon, vinext or [KV](cache-policy.md).

## Local rendering observations before the planting area expansion

Chrome on Apple M2 via ANGLE Metal, 390 × 844 CSS pixels, Vite development server. A Playwright response override injected regular arrays of public flowers directly into the renderer without changing the application allocator. The first terrain batch draw was timed from navigation. One large instanced scenery draw per frame was sampled for about 1.7 seconds, discarding the first four draws. Values are rounded. The first visit included module warm-up.

| Flowers | First draw (ms) | Observed frames/s |
| ------- | --------------- | ----------------- |
| 0       | 2015            | 60                |
| 10      | 759             | 60                |
| 50      | 744             | 60                |
| 100     | 733             | 60                |
| 200     | 710             | 60                |

The terrain batch contains 16,294 boxes. The crowded fixture overlaps heavily, so raw throughput cannot establish a usable capacity. Ten route round trips returned to zero mounted canvases without page errors. This does not measure GPU heap reclamation. Profile memory, fill rate, sustained temperature and input latency on iPhone and Android hardware before scaling up.

## Production build checks

Chrome requested the engine only on entering the garden from home. The local Worker build emitted a 944.12 kB minified engine chunk (250.96 kB gzip estimate from Vite). Next.js produced a 949,092-byte engine chunk. The Worker output also contains a lazy SSR chunk, without a server-side WebGL initialization. Vite flags the client chunk above its 500 kB threshold. In one local run per build, time from clicking Explore to observing the first bloom-state attribute was 853 ms on the Worker simulator and 874 ms on Next.js. This includes navigation and Playwright polling. Both completed placement and returned home with zero canvas elements. Fiber logs a Three.Clock deprecation warning in development. Forced context loss can also produce a cleanup warning.

## Task 4 handoff

Preserve the area ID with the versioned plan and validate the requested root against authoritative occupancy in a Neon transaction. Return an opaque visual ID independently of the placement key, the validated coordinates and the confirmed count. Replace the fixture's numeric ID lookup with an explicit ID-to-bed mapping. Animate only the confirmed write. Define collision, retry and overflow behavior before growing the plan. Keep drafts, sender and authorization data outside public scene responses. Do not depend on a KV refresh for confirmation or access.

## Living garden extension

[Living](../../src/features/garden/engine/living.tsx) uses one additional Fiber-owned instanced batch of up to 192 boxes. Cached colored parts share geometry and material. Reusable transforms articulate limbs, wings and the chime without a skeleton or per-frame React updates. The active area's clock, visible-scene invalidation and existing teardown govern movement. There are no added texture requests, timers, subscriptions, shadow maps or renderer instances. Reset never needs to reallocate the terrain.

The Keeper walks at Z = −5.65 between X = −1.35 and 1.25. The nearest planting row is Z = −4.08. Pose, lantern and door state cannot change the version 4 allocator. House picking uses a bounded box and Keeper picking follows the moving character. A 550ms eased visit overlays the saved orbit with a fixed shot at yaw 0.16 and elevation 0.46 for the house or yaw −0.52 and elevation 0.21 for the portrait. Frame only the unobstructed part of the viewport. The closer elevation is confined to the modal. See [interaction and preset semantics](../design/living-garden.md).

Task 3.3 development measurements used Chrome on Apple M2 Metal at 390 × 844 CSS pixels. Instrumenting the large instanced terrain draw gave about 60 draws/s over short samples for synthetic 0, 10, 50, 100 and 200 flower scenes. First terrain draw was 860, 748, 687, 725 and 677 ms from navigation respectively. These fixtures bypassed distribution to stress one view. Normal rendering shows at most 24 roots. The measurements include development loading and warm caches. They do not establish physical phone frame rates, thermal behavior or GPU memory reclamation.
