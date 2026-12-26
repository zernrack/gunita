# Scene architecture and client boundaries

## Start with the existing architecture

Read AGENTS.md, task scope, accepted art-direction decisions, relevant source/tests, and package.json. Check the installed Three.js and React Three Fiber versions and their documentation before using APIs; do not assume APIs across major versions. Use the existing Next.js App Router / vinext + Vite / Cloudflare Workers setup and Bun. Use Three.js and React Three Fiber for the 3D environment, Motion for surrounding DOM interactions, and Zustand only if meaningful shared client state requires it.

Use `dearbloom-art-direction` and discover `lavish` (using the `lavish-axi` CLI) for significant visual or interaction changes. Do not replace the approved identity. If engine-only task scope does not include persistence or real submission, keep fixtures clearly marked as simulations.

## Rendering architecture

- Load Three.js and React Three Fiber only on the garden experience; keep the landing page and unrelated routes free of canvas imports and initialization. Place browser-only code behind a focused Client Component boundary and avoid reading DOM/WebGL APIs at module evaluation time.
- Keep React responsible for accessible DOM UI, authorization-derived view state, and composition. Keep the Fiber scene responsible for visual scene objects, layers, hit testing, and animations. Keep services, selectors, validation, and database access outside the renderer.
- Use serializable config for themes, flower types, public placement, and scene dimensions (no textures, DOM nodes, credentials, or private messages). Prefer a small renderer adapter with explicit mount/update/resize/dispose lifecycle, rather than recreating the entire scene for each React render.
- Compose backdrop, ground/path, flowers, optional foreground and bounded decorative effects in predictable layers. Separate deterministic world coordinates from viewport transforms.
- Preserve authored asset aspect ratios. Prefer optimized statically bundled, original/appropriately licensed geometry and pixel textures. Reuse geometry and materials where practical. Keep loading progress/error states visible, and provide a DOM fallback if assets or the renderer fail.

## Scene contract

Use a small serializable public view model rather than database entities. Establish renderer initialization, resize, update and disposal boundaries. Treat existing implementation and Three.js and React Three Fiber versions documentation as authoritative; do not introduce APIs or runtime dependencies based on old examples. Use `dearbloom-art-direction` and the official `lavish` skill (CLI `lavish-axi`) for significant interaction changes.

## Shared cache policy

Only reviewed, sanitized public DTOs may enter a shared scene cache. Allowlist visual fields before serialization. Never include private text, sender identity, owner credentials or whole database entities. Treat cached counts and positions as potentially stale. See `docs/architecture/cache-policy.md`.

## Implemented preview

Follow [the renderer contract](../../../../docs/architecture/garden-engine.md) for the shared world projection, raycasting and DOM alternatives, texture ownership and disposal. Reuse the same spot IDs and accessible planting path across WebGL and fallback. Keep stress fixtures separate from the authored preview allocator.

Use one lazy Fiber Canvas. Compose real terrain, instanced low-poly plants, a bounded three-quarter orbit and inexpensive directional lighting with grounded shadows. Keep Three.js object identities out of contracts and effect dependencies stable. Use Drei only for a concrete need.


## Living garden

Keep the landmark, decorative Keeper and transient public reactions separate from flower DTOs. See [environment interactions](environment-interactions.md).
