# Rendering lifecycle, mobile performance and verification

## Interaction and lifecycle

1. Initialize with a valid host size; handle loading, resize, orientation changes, and cancellation during unmount. Use one owned renderer per mounted scene; tolerate React development remounts.
2. Support click/tap with deliberate targets. Keep page scrolling usable and avoid capturing gestures outside the garden. Use DOM buttons/list or equivalent keyboard-accessible controls labeled by flower type and state. Keep selected IDs synchronized between canvas and DOM; do not emit private details as visual labels.
3. When the task implements planting, make the server authoritative for validation, creation, and returned placement. Disable duplicate submissions and make retries safe. On success animate that returned flower once; on failure restore/retain the form and show an honest error. Never count an unconfirmed write as success. For a prototype, distinguish local simulation from persisted data.
4. Make effects short, bounded, and interruptible. Reduced motion should use a static state change, not an alternate continuous animation. Provide pause or reduced-motion behavior for ongoing decorative motion.
5. Dispose of owned event subscriptions, observers, render loops, timers, geometry, materials, textures, and renderer resources on teardown. Handle async loads completing after unmount; do not destroy textures shared with a still-mounted scene. Remove stale listeners when the input model changes.

## Performance and verification

- Keep texture dimensions and total memory appropriate to mobile; prefer atlases when useful, scale renderer resolution with a tested cap, and avoid excessive overdraw, per-frame allocations, unbounded particles, or state updates every tick.
- Pause or reduce background/offscreen work; update only when needed where the design permits, and avoid unnecessary polling. Use measurements rather than claiming a fixed device FPS target without testing. A low-powered touchscreen may need fewer effects or a lighter fallback.
- Test narrow portrait, typical mobile, landscape/resize, desktop, empty/sparse/crowded gardens, asset failure, viewport changes, navigation/remount, touch and keyboard selection, duplicate/retry behavior, and reduced motion. Observe actual rendering when available.
- Add focused pure-function tests for placement/DTO boundaries and lifecycle behavior where feasible. Assert public data has no unauthorized private fields, even after the reveal time; the owner-only message path is separate. Do not treat client countdowns or selection events as authorization.
- Run `dearbloom-quality-gate` if available. Report observed limitations such as untested mobile hardware, untested WebGL fallback, or unavailable integration; do not claim validation from code inspection alone.

## Review evidence

For the 3D garden, record the renderer's actual initialization/disposal behavior, asset loading strategy, resize/mobile and reduced-motion evidence, fallback behavior, and representative sparse/crowded scene measurements where practical. Establish performance budgets from measured results, not arbitrary guarantees. Do not require backend features that the current task excludes. Add approved technical decisions to the system-architecture or garden-engine documentation.

## Mobile 3D review

Bound pixel ratio, batch repeated geometry and profile overdraw and draw calls. Prefer vertex colors, nearest filtering and contact shadows to post-processing. Stop frames offscreen and under reduced motion. Test lost contexts, texture failure and remounts. Dispose manually owned resources and let Fiber release declarative ones. Measure empty, 10, 50, 100 and crowded fixtures. Separate desktop evidence from hardware phone results.


## Living garden

Batch accessories, chime and wings. Confirm changing a preset retains the canvas and static landscape. Check animation teardown, pause and real crowded-area performance.
