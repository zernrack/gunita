---
name: gunita-quality-gate
description: Validate Gunita application changes before handoff using sequential Bun lint, formatting, Vitest, Playwright, Next.js and vinext builds, type checking, security and privacy checks, Neon environment isolation, mobile rendering verification, and authorized GH AXI pull request and CI workflows. Use for every Gunita application code change, regression investigation, release-readiness review, or task delivery.
---

# Gunita Quality Gate

## 1. Inspect scope and environment

Read AGENTS.md, the assigned task and acceptance criteria, package.json scripts, README.md test/preview instructions, Git status and diff. Preserve user changes; do not reset unrelated files. Identify the installed skills and relevant checks. Use Bun and the existing lockfile; use actual project scripts rather than inventing commands.

Classify the work as UI, rendering, business/database, security/ownership/reveal, infrastructure, or documentation. Select tests accordingly. Treat changes to task scope, production infrastructure, and unauthorized delivery as out of scope. Never begin the next task automatically.

Before running tests, migrations, or previews verify an explicitly nonproduction Neon environment when live access is required; never silently fall back to production. Prefer fixtures/mocks for automated tests. Do not inspect or emit secret values. Keep missing credentials a reported limitation, not a reason to use production or fabricate passing results.

## 2. Run the checks sequentially

Use the current AGENTS.md and README.md as the source of truth. For the standard Gunita application workflow, run applicable existing scripts in this order, recording exit status and concise findings for each:

1. `bun run lint`
2. `bun run format:check`
3. `bun run test`
4. `bun run test:e2e` according to scope and README.md
5. `bun run build`
6. `bun run build:vinext`
7. `bun run typecheck`

Do not run the two builds or route generation concurrently; they can share generated route declarations under .next. Follow framework-specific guidance if route type generation is necessary. A failure is not a pass merely because later checks run. Resolve scoped regressions and rerun affected checks. Missing scripts, uninstalled browser, or unavailable preview credentials are skipped/unverified with a reason, not successful. Avoid changing tests solely to hide real regressions.

For significant UI/UX changes, use `gunita-art-direction` and `lavish-axi` if available to review rendered mobile and desktop states. For garden changes, use `gunita-garden-engine`. For runtime changes, exercise an authorized local or nonproduction Workers preview where available. Record screenshots/preview evidence for substantial UI changes when possible. Do not deploy merely to validate a local task.

## 3. Validate the task-specific risks

- Product: one core action, planting a text-only flower; no new accounts, uploads, separate modules or unsupported infrastructure. No placeholder behavior reported as finished functionality.
- UI: check narrow and wide viewports, touch, keyboard, visible focus, label/contrast, long messages, loading/failure states, reduced motion and honest success. Check that share links contain public IDs only.
- Garden: verify resize, stable flower placement, renderer initialization/disposal, fixture versus persisted states, crowded/sparse scenes, reduced motion, fallback, leaks and measured performance when available. No private data in visual DTOs or scene assets.
- Database: confirm reviewed PostgreSQL migrations, constraints, appropriate indexes, stable schema, no hidden production target, and safe retry/duplicate handling. Do not apply production/destructive migrations. Check that builds do not need live Neon credentials.
- Ownership/reveal: use a controllable server clock in tests. For implemented routes, test just before, exactly at, and after configured UTC reveal; include the Asia/Manila midnight conversion, unauthorized visitor, cross-garden access, expired/revoked credentials and missing sessions. Authorize every private read/write. Owner-only access remains required after reveal. A browser clock or client countdown must never authorize messages.
- Privacy: inspect public HTML/RSC payloads, API results, public scene DTOs, error/log paths, generated sharing images, and caching rules as applicable. Ensure messages/credentials do not leak before reveal, unauthorized recipients cannot read them afterward, and personalized responses bypass shared caches. Render user text safely; check Zod input limits, CSRF controls, rate limiting, anonymous abuse controls, and recovery/deletion when implemented.
- Infrastructure: preserve current Workers/vinext, Neon and environment configuration, one Bun lockfile, and Next.js fallback. Keep secrets, generated outputs and unrelated dependencies out of changes.

Record tests and evidence covering the implemented subset; do not require code for features explicitly out of scope.

## 4. Review and deliver safely

Review final diff and status for unrelated work, accidental secrets, generated artifacts, risky config, unnecessary dependencies, regressions and acceptance criteria. Verify what has actually run. A clean build is not evidence that live database connectivity, authorization, or real mobile behavior was tested.

For GitHub operations, discover `gh-axi` and use its documented installed interfaces for supported PR inspection/update, diff review, and CI checks. If unavailable, disclose this and use an approved alternative only if authorized. The task must authorize normal feature-branch delivery before committing, pushing, or creating/updating a PR; otherwise recommend a Conventional Commit message and stop. Do not merge into main, force-push, bypass required checks, self-approve on behalf of the user, or initiate production deployments without explicit authorization. Respect the repo's existing delivery workflow.

## 5. Completion report

Provide:

- Summary and acceptance criteria met
- Files/dependencies changed and key decisions
- Skills and tools actually used (including Lavish/GH AXI only if used)
- Verification table: command/check, pass/fail/skipped, evidence/limitation
- Security/privacy and environment isolation findings
- Visual review evidence if applicable
- Unverified or remaining limitations, including unavailable live checks
- Expected or authorized Conventional Commit summary
- PR URL and actual CI status if an authorized PR exists; otherwise note that no PR was created

Never claim production readiness or deployability if blocking checks, privacy requirements, or runtime verification remain unresolved. Separate a task's completion within scope from overall launch readiness.
