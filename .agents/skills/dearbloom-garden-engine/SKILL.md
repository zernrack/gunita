---
name: dearbloom-garden-engine
description: Implement and review Dearbloom's interactive 3D Three.js and React Three Fiber memory garden, including client-side renderer lifecycle, interactive landmarks, Garden Keeper presets and behaviors, original flower models, themes, deterministic flower placement, planting feedback, hit testing, touch and keyboard access, mobile performance, cleanup, fallback views, and private/public scene boundaries. Use for garden scenes, flower rendering, animations, resizing, interaction or performance bugs, and Task 3 or later garden tasks.
---

# Dearbloom Garden Engine

## Start here

Read the nearest AGENTS.md, assigned task, current implementation and the relevant sections of the shared baseline at `docs/standards/dearbloom-baseline.md` (paths from the repository root). Treat approved documentation, code contracts, and tests as sources of truth; disclose discrepancies. Follow task scope and security rules.

## Workflow

1. Inspect current scene/configuration, approved art, framework and Three.js and React Three Fiber versions; keep the renderer out of unrelated routes.
2. Use `dearbloom-art-direction` and the `lavish` skill (CLI `lavish-axi`) for major visual and interaction changes.
3. Read scene-architecture and flower-placement for model boundaries; keep public DTOs free of private fields.
4. Read rendering-performance for lifecycle, mobile/keyboard interaction, reduced motion and resource budgets.
5. Implement only the requested renderer behavior; distinguish fixtures from persisted submissions.
6. Exercise actual rendering, add focused placement/lifecycle tests and use `dearbloom-quality-gate`.

## Reference routing

Read only the references needed for the task, starting with the indicated primary reference.

- [scene-architecture.md](references/scene-architecture.md): client boundary, layers, data model and dependency choices
- [flower-placement.md](references/flower-placement.md): coordinate and allocation rules, public flower DTO
- [environment-interactions.md](references/environment-interactions.md): porch, focus, Keeper animation and public boundaries
- [rendering-performance.md](references/rendering-performance.md): interaction lifecycle, cleanup, fallback and performance verification

## Shared project documents

- `docs/architecture/cache-policy.md` — shared caching boundaries and verification.
- `docs/design/brand-guidelines.md`, `docs/design/design-system.md`, `docs/design/asset-catalog.md` — approved art and tokens.
- `docs/architecture/system-architecture.md` — accepted renderer architecture.
- `docs/architecture/data-model.md` — approved persistence and public DTO contracts when implemented.
- `docs/architecture/garden-engine.md` — approved placement and lifecycle decisions when established.

Resolve these paths from the repository root. If a document is not yet created, use the shared baseline and current code; record missing decisions and only establish approved documentation within task scope. Do not invent implementation or approval.
