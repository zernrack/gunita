---
name: dearbloom-quality-gate
description: Validate Dearbloom application changes before handoff using sequential Bun lint, formatting, Vitest, Playwright, Next.js and vinext builds, type checking, security and privacy checks, Neon environment isolation, mobile rendering verification, and authorized GH AXI pull request and CI workflows. Use for every Dearbloom application code change, regression investigation, release-readiness review, or task delivery.
---

# Dearbloom Quality Gate

## Start here

Read the nearest AGENTS.md, assigned task, current implementation and the relevant sections of the shared baseline at `docs/standards/dearbloom-baseline.md` (paths from the repository root). Treat approved documentation, code contracts, and tests as sources of truth; disclose discrepancies. Follow task scope and security rules.

## Workflow

1. Inspect AGENTS.md, scope, scripts, tests, Git status and assigned acceptance criteria; preserve existing changes.
2. Safely identify nonproduction environments and run applicable sequential checks from verification-matrix.
3. Review security, privacy, visual and runtime risks with the relevant specialist skills and security-checklist.
4. Re-run scoped fixes and document actual test/build outcomes, missing checks, evidence and limitations.
5. Follow delivery-workflow and use `gh-axi` for authorized GitHub operations when available.
6. Provide a completion report; do not claim launch readiness from a clean build alone.

## Reference routing

Read only the references needed for the task, starting with the indicated primary reference.

- [verification-matrix.md](references/verification-matrix.md): required command sequence and evidence standards
- [security-checklist.md](references/security-checklist.md): risk-based security, environment and regression review
- [delivery-workflow.md](references/delivery-workflow.md): authorized GitHub delivery, PR and completion report

## Shared project documents

- `docs/architecture/cache-policy.md` — shared caching boundaries and verification.
- `docs/architecture/system-architecture.md` — deployed/implemented versus planned components.
- `docs/architecture/data-model.md` — actual schema contracts when available.
- `docs/design/design-system.md` — approved UI conventions.
- `docs/security/privacy-boundaries.md` — feature-specific private/public data decisions when established.
- `README.md`, `package.json`, tests and migrations — actual verification sources.

Resolve these paths from the repository root. If a document is not yet created, use the shared baseline and current code; record missing decisions and only establish approved documentation within task scope. Do not invent implementation or approval.
