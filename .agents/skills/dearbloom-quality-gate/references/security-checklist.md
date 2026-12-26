# Task-specific security, privacy and regression checklist

## 3. Validate the task-specific risks

- Product: one core action, planting a text-only flower; no new accounts, uploads, separate modules or unsupported infrastructure. No placeholder behavior reported as finished functionality.
- UI: check narrow and wide viewports, touch, keyboard, visible focus, label/contrast, long messages, loading/failure states, reduced motion and honest success. Check that share links contain public IDs only.
- Garden: verify resize, stable flower placement, renderer initialization/disposal, fixture versus persisted states, crowded/sparse scenes, reduced motion, fallback, leaks and measured performance when available. No private data in visual DTOs or scene assets.
- Database: confirm reviewed PostgreSQL migrations, constraints, appropriate indexes, stable schema, no hidden production target, and safe retry/duplicate handling. Do not apply production/destructive migrations. Check that builds do not need live Neon credentials.
- Ownership/reveal: use a controllable server clock in tests. For implemented routes, test just before, exactly at, and after configured UTC reveal; include the Asia/Manila midnight conversion, unauthorized visitor, cross-garden access, expired/revoked credentials and missing sessions. Authorize every private read/write. Owner-only access remains required after reveal. A browser clock or client countdown must never authorize messages.
- Privacy: inspect public HTML/RSC payloads, API results, public scene DTOs, error/log paths, generated sharing images, and caching rules as applicable. Ensure messages/credentials do not leak before reveal, unauthorized recipients cannot read them afterward, and personalized responses bypass shared caches. Render user text safely; check Zod input limits, CSRF controls, rate limiting, anonymous abuse controls, and recovery/deletion when implemented.
- Infrastructure: preserve current Workers/vinext, Neon and environment configuration, one Bun lockfile, and Next.js fallback. Keep secrets, generated outputs and unrelated dependencies out of changes.

Record tests and evidence covering the implemented subset; do not require code for features explicitly out of scope.

## Cross-reference the authoritative policies

Read `docs/standards/dearbloom-baseline.md` for shared product/security constraints and approved task-specific documents. For authorization and reveal logic, review the access-control and new-year-reveal skill references instead of reinventing policy. Verify public/private DTO fields in tests. Report any documented policy that is not yet implemented; never rewrite the expected policy merely to make an existing implementation pass.

## Shared cache policy

Check public cache eligibility field by field. Inspect framework cache entries as well as HTML, RSC and HTTP headers. Exclude private data and decisions. Exercise stale or missing KV data and verify Neon transactions, ownership checks and trusted-time reveal remain independent of it. See `docs/architecture/cache-policy.md`.

Allowlist 3D visual DTOs. Inspect meshes, hit targets, labels and diagnostics for private data. Treat camera state and bloom as presentation only.


## Living garden

Reject extra identity properties in appearance. The fictional welcome note, door, calendar and decorative Keeper convey neither ownership nor online status. Inspect scene props for private fields and verify local-only preview behavior.
