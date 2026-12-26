# Verification matrix and test evidence

## 1. Inspect scope and environment

Read AGENTS.md, the assigned task and acceptance criteria, package.json scripts, README.md test/preview instructions, Git status and diff. Preserve user changes; do not reset unrelated files. Identify the installed skills and relevant checks. Use Bun and the existing lockfile; use actual project scripts rather than inventing commands.

Classify the work as UI, rendering, business/database, security/ownership/reveal, infrastructure, or documentation. Select tests accordingly. Treat changes to task scope, production infrastructure, and unauthorized delivery as out of scope. Never begin the next task automatically.

Before running tests, migrations, or previews verify an explicitly nonproduction Neon environment when live access is required; never silently fall back to production. Prefer fixtures/mocks for automated tests. Do not inspect or emit secret values. Keep missing credentials a reported limitation, not a reason to use production or fabricate passing results.

## 2. Run the checks sequentially

Use the current AGENTS.md and README.md as the source of truth. For the standard Dearbloom application workflow, run applicable existing scripts in this order, recording exit status and concise findings for each:

1. `bun run lint`
2. `bun run format:check`
3. `bun run test`
4. `bun run test:e2e` according to scope and README.md
5. `bun run build`
6. `bun run build:vinext`
7. `bun run typecheck`

Do not run the two builds or route generation concurrently; they can share generated route declarations under .next. Follow framework-specific guidance if route type generation is necessary. A failure is not a pass merely because later checks run. Resolve scoped regressions and rerun affected checks. Missing scripts, uninstalled browser, or unavailable preview credentials are skipped/unverified with a reason, not successful. Avoid changing tests solely to hide real regressions.

For significant UI/UX changes, use `dearbloom-art-direction` and `lavish` (using `lavish-axi`) if available to review rendered mobile and desktop states. For garden changes, use `dearbloom-garden-engine`. For runtime changes, exercise an authorized local or nonproduction Workers preview where available. Record screenshots/preview evidence for substantial UI changes when possible. Do not deploy merely to validate a local task.

## Acceptance and reporting

Run actual scripts in the order required by AGENTS.md and package.json. A script missing from the project is unverified, not a pass. A mock database, desktop renderer inspection, successful build or ordinary smoke test is not evidence of live Neon connectivity, device performance, authorization or midnight load safety. Record test scope, results and evidence; distinguish blocking failures from out-of-scope future features. Use `lavish` (CLI `lavish-axi`) for significant visual reviews when available.

## Shared cache policy

Verify kvDataAdapter() and VINEXT_KV_CACHE in Worker output. Exercise local simulation, separate preview and production IDs, and rejection of missing or equal IDs. Test hits, misses, stale reads, expiry and invalidation when applicable. Check public and private boundaries with isolated fixtures. Run both deployment dry runs from the cache policy. See `docs/architecture/cache-policy.md`.

Exercise actual WebGL orbit, zoom, raycasting, validated XZ placement, context loss and DOM fallback. Inspect geometry and texture release. Check renderer isolation on home, mobile GPU costs and Worker asset delivery under vinext.


## Living garden

Exercise WebGL and simple-view porch access, camera restore, lantern, chime, Keeper visibility and presets, planting celebration and animation cleanup. Check nine areas, all 200 roots, six samples, 194 vacancies, full-area navigation, obstruction and device costs.
