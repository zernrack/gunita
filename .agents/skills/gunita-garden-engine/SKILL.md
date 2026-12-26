---
name: gunita-garden-engine
description: Implement and review Gunita's interactive 2.5D PixiJS memory garden, including client-side renderer lifecycle, original flower sprites, themes, deterministic flower placement, planting feedback, hit testing, touch and keyboard access, mobile performance, cleanup, fallback views, and private/public scene boundaries. Use for garden scenes, flower rendering, animations, resizing, interaction or performance bugs, and Task 3 or later garden tasks.
---

# Gunita Garden Engine

## Start with the existing architecture

Read AGENTS.md, task scope, accepted art-direction decisions, relevant source/tests, and package.json. Check the installed PixiJS version and its documentation before using APIs; do not assume APIs across major versions. Use the existing Next.js App Router / vinext + Vite / Cloudflare Workers setup and Bun. Use PixiJS for the 2.5D environment, Motion for surrounding DOM interactions, and Zustand only if meaningful shared client state requires it.

Use `gunita-art-direction` and discover `lavish-axi` for significant visual or interaction changes. Do not replace the approved identity. If engine-only task scope does not include persistence or real submission, keep fixtures clearly marked as simulations.

## Rendering architecture

- Load PixiJS only on the garden experience; keep the landing page and unrelated routes free of canvas imports and initialization. Place browser-only code behind a focused Client Component boundary and avoid reading DOM/WebGL APIs at module evaluation time.
- Keep React responsible for accessible DOM UI, authorization-derived view state, and composition. Keep Pixi responsible for visual scene objects, layers, hit testing, and animations. Keep services, selectors, validation, and database access outside the renderer.
- Use serializable config for themes, flower types, public placement, and scene dimensions (no textures, DOM nodes, credentials, or private messages). Prefer a small renderer adapter with explicit mount/update/resize/dispose lifecycle, rather than recreating the entire scene for each React render.
- Compose backdrop, ground/path, flowers, optional foreground and bounded decorative effects in predictable layers. Separate deterministic world coordinates from viewport transforms.
- Preserve authored asset aspect ratios. Prefer optimized statically bundled, original/appropriately licensed sprites; reuse textures and sprites where practical. Keep loading progress/error states visible, and provide a DOM fallback if assets or the renderer fail.

## Flower model and placement

Define a public renderer DTO separately from contribution storage. For example, a public flower can have an opaque visual ID, validated species, normalized position, style/variant, and a safe visual state. Omit message text, email, private sender identity, credentials, and other private fields. Do not pass the entire ORM entity or owner DTO into the public scene.

- Keep positions stable across resizing, reloads, and different screens. Use normalized world coordinates or a documented placement grid from the actual source of truth. Deterministic ordering and bounded collision handling beat random placement each render.
- Establish valid planting areas with margins and nonplantable zones. Make placement rules explicit; clamp or reject invalid values as appropriate. Render placement from the persisted result when persistence is implemented.
- Preserve existing flowers, maintain legible overlap, and define a graceful crowded-garden policy (cluster, bounded visual subset, paginated/list access if approved). Never silently drop or delete contributions to solve a rendering issue.
- Use original assets for rose, sunflower, tulip, sampaguita, lavender, and daisy if approved. Avoid generating more variants than the assigned task needs. Keep serializable theme configuration independent of rendering and business logic.

## Interaction and lifecycle

1. Initialize with a valid host size; handle loading, resize, orientation changes, and cancellation during unmount. Use one owned renderer per mounted scene; tolerate React development remounts.
2. Support click/tap with deliberate targets. Keep page scrolling usable and avoid capturing gestures outside the garden. Use DOM buttons/list or equivalent keyboard-accessible controls labeled by flower type and state. Keep selected IDs synchronized between canvas and DOM; do not emit private details as visual labels.
3. When the task implements planting, make the server authoritative for validation, creation, and returned placement. Disable duplicate submissions and make retries safe. On success animate that returned flower once; on failure restore/retain the form and show an honest error. Never count an unconfirmed write as success. For a prototype, distinguish local simulation from persisted data.
4. Make effects short, bounded, and interruptible. Reduced motion should use a static state change, not an alternate continuous animation. Provide pause or reduced-motion behavior for ongoing decorative motion.
5. Dispose of owned event subscriptions, observers, tickers, timers, sprites, and renderer resources on teardown. Handle async loads completing after unmount; do not destroy textures shared with a still-mounted scene. Remove stale listeners when the input model changes.

## Performance and verification

- Keep texture dimensions and total memory appropriate to mobile; prefer atlases when useful, scale renderer resolution with a tested cap, and avoid excessive overdraw, per-frame allocations, unbounded particles, or state updates every tick.
- Pause or reduce background/offscreen work; update only when needed where the design permits, and avoid unnecessary polling. Use measurements rather than claiming a fixed device FPS target without testing. A low-powered touchscreen may need fewer effects or a lighter fallback.
- Test narrow portrait, typical mobile, landscape/resize, desktop, empty/sparse/crowded gardens, asset failure, viewport changes, navigation/remount, touch and keyboard selection, duplicate/retry behavior, and reduced motion. Observe actual rendering when available.
- Add focused pure-function tests for placement/DTO boundaries and lifecycle behavior where feasible. Assert public data has no unauthorized private fields, even after the reveal time; the owner-only message path is separate. Do not treat client countdowns or selection events as authorization.
- Run `gunita-quality-gate` if available. Report observed limitations such as untested mobile hardware, untested WebGL fallback, or unavailable integration; do not claim validation from code inspection alone.
