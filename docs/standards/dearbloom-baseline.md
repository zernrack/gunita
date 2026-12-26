# Dearbloom — Shared Development Baseline

This document records the agreed project constraints for the six local Dearbloom skills. It is not an implementation status report, launch approval, legal privacy notice, or substitute for AGENTS.md. Follow explicit task scope; if project rules, source contracts and documents conflict, report and resolve the discrepancy instead of silently changing the rules.

## Stable product constraints

- Dearbloom is a mobile-first, Filipino-inspired interactive memory garden. Tagline: Let your words bloom.
- One primary action: plant a chosen virtual flower with a heartfelt text message. Memories, gratitude, affection, encouragement and wishes are optional prompts, not separate modules.
- Garden creation and guest participation are account-free. Verified email is optional owner recovery only.
- Text-only contributions can be signed or anonymous. No image/video uploads, separate mailboxes, ponds, social feeds, direct messaging, real-time multiplayer or payments in the MVP.
- Six initial flower choices: rose, sunflower, tulip, sampaguita, lavender and daisy.
- Initial reveal default: January 1, 2027, 00:00 Asia/Manila, equivalent to December 31, 2026, 16:00 UTC. Store an authoritative configurable UTC timestamp for each garden. Never change existing scheduled instants silently.
- A public invite ID is not a private credential. Only the verified, authorized garden owner may read their message contents after the reveal. Before reveal, private text is inaccessible even to the owner. Public access remains restricted to approved visual data afterward.

## Architecture and privacy boundaries

- Existing foundation: Next.js App Router with vinext/Vite for Cloudflare Workers, traditional Next.js fallback, strict TypeScript, Bun, Tailwind, modular feature organization, Neon PostgreSQL, Drizzle and the Neon HTTP driver.
- Use Three.js and React Three Fiber for the bounded 3D garden with an accessible DOM fallback, Motion for DOM animation, Zustand only when shared state is justified, shadcn/ui where needed. Introduce Resend, Turnstile and Satori/Resvg only as relevant tasks implement recovery, anti-abuse and sharing.
- Neon is authoritative. Workers KV is approved only as the vinext persistent cache backend and for explicitly reviewed, non-sensitive public data. Isolate development, preview and production. Treat cache state as disposable and eventually consistent. Keep authorization, recovery, sessions and reveal decisions outside shared caches. The adapter and binding are implemented and verified locally. Remote namespace provisioning and deployment remain unverified.
- No D1, R2, Redis, Durable Objects, Queues, Cloudflare Images or additional infrastructure without explicit approval. Use static bundled licensed/original assets. No photo-upload subsystem.
- Keep database access, private credentials, input validation and authorization server-side. Never use production data or credentials in local tests and previews. Keep production migration/deployment actions separately authorized.
- Public URLs, HTML/RSC, API responses, scene DTOs, logs, analytics, share images and shared caches must not leak private text, credentials or recovery tokens. Owner-only exports require explicit authorization and consent.
- Use one canonical public/owner contract per feature; use UTC and trusted server time rather than browser clocks; use database integrity and retry-safe writes as implementation needs.
- Do not claim that prototypes, mocks, tests, or integrations are functional or production-ready when unverified.

## Design direction and documentation status

Warm, nostalgic, magical, calm and Filipino-inspired is the agreed artistic direction. Embellishments must not obscure content or harm mobile performance. Theme concepts: Enchanted Garden (recommended initial default), Probinsya and Midnight Dream. Specific palette values, typography, final illustrations and responsive details are design decisions to be approved and documented in Task 2, not predefined implementation requirements. Treat the actual approved shared tokens and code as authoritative for UI details once established.

## Shared documentation routing

Create/update the following only when the relevant task establishes the decision. Do not create empty placeholder files or present proposed values as approved. Use root-relative paths, not duplicates of rules in multiple skill files.

| Document | Intended source of truth | Establish during |
| --- | --- | --- |
| `docs/product/user-journeys.md` | Approved prototype/user flows, actor/state visibility | Task 2 |
| `docs/design/brand-guidelines.md` | Approved logo, art, palette, typography, tone | Task 2 |
| `docs/design/design-system.md` | Token semantics, component/state conventions | Task 2 |
| `docs/design/asset-catalog.md` | Asset paths, species/themes, source/license, dimensions and fallbacks | Tasks 2–3 |
| `docs/architecture/cache-policy.md` | KV scope, isolation, data boundaries, deployment and verification | Task 2.1 |
| `docs/architecture/system-architecture.md` | Actual architecture and boundaries; distinguish planned from implemented | Tasks 3–4 and later |
| `docs/architecture/garden-engine.md` | Renderer lifecycle, model and placement decisions | Task 3.2 |
| `docs/architecture/data-model.md` | Approved schema, migration and public DTO contracts | Task 4 |
| `docs/security/privacy-boundaries.md` | Feature-specific data allowlists and visibility rules | Tasks 4–8 and later |
| `docs/security/ownership-and-recovery.md` | Approved session/recovery lifecycle | Tasks 5 and 10 |
| `docs/security/reveal-policy.md` | Actual server reveal behavior and boundary tests | Task 8 |
| `docs/design/social-image-templates.md` | Accepted share image composition and safe fields | Task 9 |

Current AGENTS.md owns project-level instructions and tool routing. Each SKILL.md owns task workflow; its references own specialized guidance. Shared documentation and existing code should agree; when they do not, surface the discrepancy and update the authoritative source only within scope. Use the installed `lavish` skill (CLI `lavish-axi`) for significant UI/UX when available and `gh-axi` for authorized GitHub operations. Local tool versions and actual verification evidence remain authoritative.

## Living garden boundaries

Preserve nine garden areas and 200 configured planting positions. The [bahay kubo and Garden Keeper](../design/living-garden.md) support the one planting action. The Keeper is an optional decorative avatar. No live presence, player control, farming, progression or private access through environmental state. Appearance and greeting are preview-only.
