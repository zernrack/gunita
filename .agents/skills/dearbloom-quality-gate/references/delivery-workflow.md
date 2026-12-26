# Delivery, GH AXI and handoff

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

## Delivery evidence

Record the branch/diff review, exact checks and outcomes, any missing skills or environments, and actual PR/CI status when authorized. Use the installed `gh-axi` instructions; do not invent CLI flags or automatically merge/deploy. Note if changes are local-only. Do not include real private data or credentials in PRs or screenshots.

## Shared cache policy

Report dry-run scope and failures, local binding evidence, namespace isolation and any missing or unverified bindings. Record remote provisioning and deployment separately. A local simulation or argument check cannot confirm remote readiness. Never provision or deploy without separate authorization. See `docs/architecture/cache-policy.md`.

Audit removed renderer imports, dependencies and unused assets. Report actual WebGL, fallback and device coverage separately. Include before/after, camera and planting evidence and measured payloads.


## Living garden

Record actual house, customization, planting and navigation interactions alongside images. Report measured hardware and untested mobile limits. Preserve Worker and KV isolation.
