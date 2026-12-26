---
name: dearbloom-access-control
description: Design, implement, and security-test Dearbloom's registration-free garden ownership, private owner sessions, optional verified email recovery, authorization, token lifecycle, deletion, and anonymous contribution abuse controls using Neon, Drizzle, and Cloudflare Workers. Use for garden creation, management, owner access, recovery, authorization or security regressions; not public garden visuals alone.
---

# Dearbloom Access Control

## Start here

Read the nearest AGENTS.md, assigned task, current implementation and the relevant sections of the shared baseline at `docs/standards/dearbloom-baseline.md` (paths from the repository root). Treat approved documentation, code contracts, and tests as sources of truth; disclose discrepancies. Follow task scope and security rules.

## Workflow

1. Inspect current schema, services, environment and task-specific authorization requirements.
2. Read ownership-model; separate public/guest from owner privileges, including after reveal.
3. Read session-lifecycle for secure token generation, cookies, revocation, CSRF and server-only enforcement.
4. Read recovery-flow only for recovery or related tests; keep verified email optional.
5. Use `dearbloom-new-year-reveal` when message access is involved and `dearbloom-quality-gate` for code changes.
6. Record and test approved contracts; do not introduce authentication, recovery or other unassigned features.

## Reference routing

Read only the references needed for the task, starting with the indicated primary reference.

- [ownership-model.md](references/ownership-model.md): public/owner trust boundaries, contributions, deletion and access matrix
- [session-lifecycle.md](references/session-lifecycle.md): credential/token policy, cookies, scope and session tests
- [recovery-flow.md](references/recovery-flow.md): verified email, one-time recovery, abuse prevention and verification

## Shared project documents

- `docs/architecture/cache-policy.md` — shared caching boundaries and verification.
- `docs/architecture/data-model.md` — actual schema and constraints.
- `docs/security/privacy-boundaries.md` — approved public/private data matrix.
- `docs/security/ownership-and-recovery.md` — approved decisions and lifecycle once relevant tasks implement them.

Resolve these paths from the repository root. If a document is not yet created, use the shared baseline and current code; record missing decisions and only establish approved documentation within task scope. Do not invent implementation or approval.
