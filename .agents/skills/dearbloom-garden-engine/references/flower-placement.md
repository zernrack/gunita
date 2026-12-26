# Flower placement and public contracts

## Flower model and placement

Define a public renderer DTO separately from contribution storage. For example, a public flower can have an opaque visual ID, validated species, normalized position, style/variant, and a safe visual state. Omit message text, email, private sender identity, credentials, and other private fields. Do not pass the entire ORM entity or owner DTO into the public scene.

- Keep positions stable across resizing, reloads, and different screens. Use normalized world coordinates or a documented placement grid from the actual source of truth. Deterministic ordering and bounded collision handling beat random placement each render.
- Establish valid planting areas with margins and nonplantable zones. Make placement rules explicit; clamp or reject invalid values as appropriate. Render placement from the persisted result when persistence is implemented.
- Preserve existing flowers, maintain legible overlap, and define a graceful crowded-garden policy (cluster, bounded visual subset, paginated/list access if approved). Never silently drop or delete contributions to solve a rendering issue.
- Use original assets for rose, sunflower, tulip, sampaguita, lavender, and daisy if approved. Avoid generating more variants than the assigned task needs. Keep serializable theme configuration independent of rendering and business logic.

## Placement requirements

Document world-space coordinate units, supported species and themes, valid bounds/obstacles, stable ordering and collision fallback, deterministic allocation strategy, and the server's authoritative placement result when persistence exists. Write pure placement tests with seeded or fixed inputs, including invalid coordinates, near-capacity conditions and repeated renders. Do not invent a persisted schema or capacity cap until the assigned implementation approves it. Reference the same flower/asset definitions used by the design system.

## Shared cache policy

Neon transactions own placements and counts. Render the newly confirmed placement from the write result without waiting for KV convergence. If public snapshot caching is added, invalidate affected views after commit and prevent stale reads from undoing the confirmed state. See `docs/architecture/cache-policy.md`.

## Ground interaction

Use the versioned XZ plan in [the garden contract](../../../../docs/architecture/garden-engine.md). Map validated roots to terrain height Y. Raycast against flower volumes before intersecting soil, reject paths and occupied beds, and break ties by authored order. Drag, pinch and cancellation never confirm a tap. Keep List spots equivalent to direct selection. Show rings only during planting.


## Living garden

Preserve plan v4 across nine areas with 200 locations. Keep paths behind the last row, test full-area navigation and never let scenery consume a planting tap.
