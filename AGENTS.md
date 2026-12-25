<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Gunita scope

Gunita is a mobile-first Filipino-inspired memory garden. The intended MVP centers on planting a flower with a text message, shared by link and opened on New Year's Day. Keep work within the assigned task. Exclude uploads, traditional accounts, mailboxes, ponds and feeds. Install future integrations only when needed.

## Development rules

- Use Bun and maintain one bun.lock. Preserve LICENSE, src/, the @/* alias, strict TypeScript and the Next.js fallback alongside vinext for Cloudflare Workers.
- Use Kunchen Lavish (`lavish-axi`) for significant UI/UX design, prototyping and review. Keep it a development tool only, outside runtime dependencies.
- Keep the modular monolith organized by feature. Put shared UI in src/components and feature code in src/features. Keep src/app routes and Server Actions thin. Use selectors for reads, services for business logic and writes, schemas for external input and contracts for internal data.
- Keep database clients in src/db and mark private modules with server-only. Validate server bindings lazily in src/lib/env. Share security and validation helpers in src/lib/security and src/lib/validation when needed.
- Never access production databases during development or testing. Isolate development and preview Neon credentials. Never fall back to production, log secrets, commit private environment files or expose secrets through VITE_, NEXT_PUBLIC_ or client props.
- Keep builds independent of a live database. Review generated SQL before applying migrations. Do not deploy or provision resources without explicit authorization.
- Prefer small typed modules and accessible, mobile-first Tailwind markup. Use ESLint and Prettier. Add Vitest tests under tests/unit, isolate future tests/integration data and cover user-visible flows under tests/e2e with Playwright.
- Run `bun run typecheck`, `bun run lint`, `bun run format:check`, `bun run test`, `bun run test:e2e`, `bun run build` and `bun run build:vinext` before handoff. Report failures and skipped checks accurately.
- Use Conventional Commits with an imperative summary and optional scope, for example `chore(db): configure Neon HTTP client`. Keep commits focused and omit generated build artifacts.
