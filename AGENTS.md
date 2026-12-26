<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Dearbloom Contributor Guide

Dearbloom is a mobile-first, Filipino-inspired memory garden where hosts invite loved ones to plant virtual flowers containing sealed, heartfelt text messages. The garden owner opens the messages on New Year's Day.

Tagline: Let your words bloom.

## Product Boundaries

- Focus on one core interaction: planting a flower with a text message. Memories, gratitude, encouragement, and wishes are writing prompts, not separate product modules.
- Keep garden creation and guest participation account-free. Do not introduce registration, passwords, or mandatory email addresses.
- Reserve verified email for optional owner access recovery.
- Support signed or anonymous contributions. Do not require guests to upload anything.
- Keep garden links shareable while separating public identifiers from private owner credentials.
- Enforce ownership verification and New Year's Day message restrictions on the server. Only authorized owners may read unlocked messages.
- For the initial 2027 season, default to January 1, 2027, at midnight in Asia/Manila. Keep the reveal instant configurable, store it in UTC, and compare it with trusted server time.
- Keep previews honest. Do not present unfinished functionality, simulated submissions, or placeholder data as operational.
- Do not introduce uploads, albums, traditional user accounts, separate mailboxes, wishing ponds, social feeds, direct messaging, real-time multiplayer, payments, controllable players, or unrelated game mechanics within the MVP.
- The bahay kubo, decorative Garden Keeper and environmental reactions support planting. Never imply online presence, grant access through scenery or add farming, progression, multiplayer or profile requirements.
- Implement only the requested task scope. Do not prematurely introduce persistence, recovery, or other future functionality.

## Architecture and Style

- Read the installed Next.js guides before modifying framework-specific code. Verify vinext support for the APIs used.
- Use Bun, one bun.lock, strict TypeScript, named feature exports, PascalCase components, kebab-case files, and the `@/` import alias. Preserve LICENSE and the `src/` layout.
- Keep `src/app` responsible for routes, metadata, and composition. Route handlers and Server Actions should validate input, delegate business logic, and translate results into responses.
- Organize related components, hooks, configuration, and services under `src/features/<feature>`.
- Use selectors for reads, services for business logic and writes, schemas for external input, and contracts for internal data. Apply these conventions where useful instead of creating empty modules.
- Keep credentials, database access, and infrastructure operations in server-only modules. Keep business rules independent of React and storage implementations.
- Keep the database client in `src/db`; validate server bindings lazily in `src/lib/env`.
- Prefer Server Components and isolate browser behavior in focused Client Components.
- Use `src/components/ui` for shared shadcn/ui primitives and `src/app/globals.css` for shared Tailwind design tokens.
- Keep feature-specific animations and styles local. Extract helpers into `src/lib` only when genuinely reused.
- Avoid unnecessary dependencies, duplication, and premature abstractions. Use Zod for external input validation, ESLint and Prettier for code quality.

## UI, UX, and Art Direction

- Prioritize small touchscreens while supporting desktop layouts.
- Maintain a warm, nostalgic, magical, calm, and distinctly Filipino visual identity. Dearbloom should feel emotionally meaningful, not like a complex gardening simulator.
- Make the garden the focal point. Keep creation, flower selection, message composition, planting, and reveal simple to understand.
- Preserve the established design system, typography, and visual language. Avoid unnecessary redesigns.
- Use Kunchen Lavish (skill: `lavish`, CLI: `lavish-axi`) for significant UI/UX design, prototyping, and implementation review when available. Treat Lavish as a development tool, not a runtime dependency.
- Use shadcn/ui and Tailwind for interface components, Motion for interface animations, and Zustand only when shared client state is justified.
- Maintain keyboard operation, visible focus, descriptive labels, readable contrast, and reduced-motion support.
- Provide meaningful loading, empty, success, and error states. Provide accessible alternatives to canvas-only interactions.
- Keep the landing page lightweight and free of unnecessary canvas initialization or remote font downloads.
- Use original or appropriately licensed flower illustrations, textures, fonts, and decorative assets. Do not reproduce Ornami's distinctive artwork or reuse assets unless authorized and suitable for Dearbloom.

## 3D Retro Garden Development

- Use Three.js and React Three Fiber for the interactive garden. Use Drei only for a justified need. Render original low-poly geometry with pixel-art-inspired textures. Keep DOM typography crisp.
- Load the garden renderer only on routes and experiences that need it. Initialize browser-dependent rendering in focused Client Components.
- Keep scene rendering, bounded orbit controls, animation, deterministic world coordinates, validated XZ ground-plane placement, and business rules separate. Keep flower types, public placement data, and themes serializable.
- Prefer instanced geometry, shared materials, efficient asset loading, and bounded particle effects. Optimize for small screens and mobile GPU performance.
- Dispose of owned geometry, materials, textures, event listeners, animation loops, and renderer resources when scenes are destroyed.
- Provide touch-friendly selection, keyboard-accessible DOM controls and a non-WebGL fallback.
- Respect reduced-motion preferences and provide controls for nonessential ongoing animation where appropriate.
- Do not send private messages, sender identities that should remain sealed, or owner credentials in public scene data.
- Ensure crowded gardens remain usable and performant; do not render an unlimited number of expensive effects at once.
- Preserve nine areas and 200 planting locations. Keep interactive landmarks and preset-based Garden Keeper customization in serializable public contracts. Bound paths and reaction states, reuse mobile-friendly low-poly geometry and materials, and provide keyboard, fallback and reduced-motion equivalents. See `docs/design/living-garden.md`.
- Follow the `dearbloom-garden-engine` skill when available.

## Database, Infrastructure, and Security

- Preserve the existing Next.js fallback, vinext, Vite, Cloudflare Workers, and deployment configurations.
- Use Neon PostgreSQL with Drizzle ORM and the Neon serverless HTTP driver for standard persistent application queries. Use an appropriate transaction strategy when multi-step writes require atomicity.
- Use separate development, preview, and production database credentials. Never fall back to production or access production databases during development or testing.
- Keep builds independent of live database access. Use version-controlled migrations, review generated SQL, and never rewrite previously applied migrations.
- Use database constraints and appropriate indexes to enforce integrity and support actual query patterns. Design retryable writes to avoid duplicate contributions.
- Neon PostgreSQL remains authoritative. Cloudflare Workers KV is approved only for the vinext persistent cache adapter and explicitly reviewed, non-sensitive public data. Treat it as disposable and eventually consistent. Isolate development, preview, and production namespaces with no production fallback.
- Keep private messages, sender details, owner credentials, sessions, recovery tokens, personalized responses, and authorization or reveal decisions out of all shared caches. Bypass framework caching on private paths and verify every private operation against authoritative state.
- Use Cloudflare Workers Static Assets for bundled garden artwork. Do not introduce D1, R2, Redis, Durable Objects, Queues, Cloudflare Images, or additional infrastructure without justification and explicit approval.
- Use Resend for verified email recovery, Cloudflare Turnstile and rate limiting for abuse prevention, and Satori/Resvg for social sharing when those features are implemented.
- Treat private flower messages, recovery tokens, and owner credentials as sensitive. Never send sealed content through HTML, RSC payloads, client props, API responses, cached previews, or scene data before authorized reveal.
- Keep messages private to verified owners after reveal. Public invite links do not grant owner access.
- Use cryptographically secure credentials, securely stored token digests where applicable, and secure HTTP-only owner session cookies. Enforce expiration and revocation.
- Validate authorization on every private read and mutation. Apply appropriate CSRF defenses to authenticated mutations, render user-authored text safely, and enforce abuse controls for signed and anonymous submissions.
- Do not publicly cache private or personalized responses, including locked or unlocked message content. Never include private content in generated social images unless explicitly selected for sharing by the authorized owner.
- Keep server-side secrets and local environment files out of version control. Never expose them through `VITE_`, `NEXT_PUBLIC_`, client props, URLs, logs, or analytics.
- Provide reporting and authorized deletion capabilities when implemented. Keep data collection proportionate to the product.
- Keep the primary branch deployable. Do not change deployment adapters or provision new infrastructure without justification and approval.

## Agent Skills and Tool Selection

Discover available project and installed skills before implementation. Activate only the skills relevant to the current task. The following names are preferred routes, not a claim that each skill is already installed.

### Skill Routing

| Task                                        | Preferred Skill or Tool            |
| ------------------------------------------- | ---------------------------------- |
| React and Next.js development               | vercel-react-best-practices        |
| UI components and theming                   | shadcn                             |
| Accessibility and UX review                 | web-design-guidelines              |
| Visual design and significant UI/UX changes | lavish (CLI: lavish-axi)           |
| Dearbloom art direction                     | dearbloom-art-direction            |
| 3D garden rendering and interactions        | dearbloom-garden-engine            |
| Ownership and recovery                      | dearbloom-access-control           |
| New Year's message reveal                   | dearbloom-new-year-reveal          |
| Social sharing and image export             | dearbloom-social-sharing           |
| Code validation and delivery                | dearbloom-quality-gate             |
| Explicit vinext migration                   | migrate-to-vinext                  |
| Cloudflare infrastructure                   | Relevant Cloudflare skills         |
| Neon and Drizzle                            | Relevant installed database skills |
| GitHub operations                           | gh-axi                             |

### Skill Rules

- Select skills automatically according to their descriptions, availability, and task scope.
- Prefer project-specific conventions over generic skill guidance, subject to user instructions and security requirements.
- Avoid loading unrelated or overlapping skills unnecessarily.
- Activate `dearbloom-quality-gate` for all application code changes when available. If it does not exist, run the verification procedures in this guide directly.
- Use the `lavish` skill (CLI: `lavish-axi`) for significant UI/UX changes when available, including new screens, the design system, garden and flower interactions, or major animations. Prototype or review the design, implement it within the existing architecture, and review the result on mobile and desktop. Routine backend and minor nonvisual fixes do not require Lavish.
- Use `gh-axi` for supported GitHub operations when available, including PR inspection, authorized PR creation or updates, diff review, and CI verification. Local Git commands remain suitable for local repository inspection and commits.
- Never perform an unrelated migration simply because a migration skill is installed.
- Never invent tool commands, skill availability, or execution results. If a relevant skill is unavailable, disclose the limitation and follow existing repository conventions. Report the skills and tools actually used.
- Specialized tooling must not become an application runtime dependency.

## Skill References and Project Documentation

- Discover project-local skills under `.agents/skills/`.
- Read the relevant `SKILL.md` and follow its reference routing before implementation.
- Load specialized files under each skill's `references/` directory only when relevant to the assigned task.
- Use `docs/standards/dearbloom-baseline.md` as the shared product and architecture baseline.
- Use `docs/design/` for approved branding, design tokens, component conventions, and artwork specifications.
- Use `docs/product/` for user journeys and product behavior.
- Use `docs/architecture/cache-policy.md` for cache eligibility, KV isolation, invalidation, and deployment verification.
- Use `docs/architecture/` for technical decisions and system contracts.
- Use `docs/security/` for ownership, privacy, recovery, and reveal policies.
- Create or update documentation only when the relevant task establishes or changes a decision. Do not introduce empty placeholders or describe unimplemented features as operational.
- Reuse established design tokens, components, contracts, and architectural decisions in subsequent tasks.
- Keep shared decisions in their authoritative documentation rather than duplicating them across skills.
- Resolve contradictions between documentation, skill references, and implementation before proceeding.
- Distinguish proposed, implemented, and approved decisions. Do not invent approvals.
- Preserve external skills and their installation configurations.

## Verification

Use the actual scripts in package.json. Run required checks sequentially; in particular, never run Next.js and vinext builds or route type generation concurrently because they can share generated files under `.next`.

- `bun run lint`
- `bun run format:check`
- `bun run test`
- `bun run test:e2e` (according to README.md and task scope)
- `bun run build`
- `bun run build:vinext`
- `bun run typecheck`

For applicable changes:

- Review mobile and desktop layouts. Verify keyboard navigation, visible focus, touch targets, and reduced-motion behavior.
- Verify real WebGL rendering, raycasting, camera bounds, resource teardown, mobile performance and fallback behavior. Check route isolation and static asset loading in both Next.js and the vinext Worker build.
- Exercise the Workers runtime preview when modifying runtime behavior and the relevant environment is available and authorized.
- Add Vitest coverage for new business rules under `tests/unit`; isolate data used by integration and Playwright tests.
- Test invalid inputs, authorization failures, token expiry and revocation, duplicate submissions, and abuse controls when those features are implemented.
- Test message access immediately before, at, and after the configured reveal instant, including timezone conversion and attempts by unauthorized users.
- Verify the vinext KV adapter and VINEXT_KV_CACHE binding, isolated local, preview, and production targets, and rejection of production fallback. Exercise hits, misses, expiry, and invalidation where applicable. Verify private responses bypass shared caches and caching never decides ownership or reveal access.
- Check public and private response/cache boundaries. Verify that public scene data and social images contain no unauthorized private content.
- Verify live database connectivity only against an explicitly configured nonproduction environment. Keep mock and live test results distinct.

Never report skipped, failed, or unavailable checks as passing. Report remaining limitations and unverified behavior.

## Development and Delivery Workflow

For every implementation task:

1. Inspect the existing repository, Git status, and AGENTS.md. Preserve existing user changes.
2. Identify and activate relevant skills.
3. Create or reuse the appropriate feature branch within the authorized workflow.
4. Implement only the requested scope.
5. Review changes for regressions, security and privacy risks, and unrelated modifications.
6. Run required verification and quality-gate checks.
7. Commit using Conventional Commits when the requested implementation includes normal delivery; otherwise provide a suggested commit message.
8. Push the feature branch and create or update a pull request using `gh-axi` when GitHub access is available and the task authorizes normal delivery.
9. Report the pull request URL, if created, skills used, validation results, technical decisions, and known limitations.

Do not ask for confirmation at every routine implementation step. Request clarification when requirements are genuinely ambiguous, an architectural change is significant, or an operation exceeds the authorized scope. Do not automatically begin subsequent tasks.

### Pull Request Requirements

Include:

- Summary of changes and key implementation decisions
- Skills used
- Verification and test results, including failures or skipped checks
- Screenshots or preview links for significant UI changes, when available
- Known limitations and unverified behavior
- Breaking changes, if applicable

### Deployment Safety

- Use Cloudflare preview deployments for feature validation only with appropriate authorization and isolated nonproduction credentials.
- Preserve existing deployment configuration.
- Never merge into main, bypass branch protection, force-push shared branches, or initiate production deployment without explicit authorization.
- Never execute production migrations or destructive infrastructure changes without explicit approval.
- Never commit credentials, local environment files, or generated build artifacts.
