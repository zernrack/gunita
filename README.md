# Dearbloom

**Let your words bloom.**

Dearbloom is a mobile-first, Filipino-inspired memory garden. The planned experience lets someone share a garden link without registering. Visitors plant flowers containing text messages for the owner to read on New Year's Day. The landing page links to an interactive 3D Enchanted Garden preview at `/preview/garden`. It discards drafts and resets on reload. Creation and owner access remain design studies. See [journeys](docs/product/user-journeys.md) and the [garden specification](docs/design/garden-interaction-spec.md).

See [naming and deployment compatibility](docs/architecture/system-architecture.md#naming-and-deployment-compatibility) before changing repository or Worker settings.

The [garden engine](docs/architecture/garden-engine.md) uses Three.js and React Three Fiber, with a lightweight illustrated fallback. Drag to orbit, use the zoom controls or focus the garden and press arrow keys. Choose a flower and tap a ring or use List spots.

## Get started

Use Bun 1.5.0 and a recent Node.js runtime for the framework CLIs (verified with Node 26.15.1). From the repository root run

```sh
bun install --frozen-lockfile
bun run dev:vinext
```

Open [localhost:3001](http://localhost:3001). The homepage and builds work without credentials. For the original Next.js toolchain, run `bun run dev` and open [localhost:3000](http://localhost:3000).

The application uses Next.js App Router, strict TypeScript and Tailwind CSS. vinext and Vite target Cloudflare Workers. Workers Static Assets serves artwork. The vinext data adapter uses the simulated VINEXT_KV_CACHE binding locally. Prerendering, CDN adapters and image optimization remain unset. See the [cache policy and Dashboard setup](docs/architecture/cache-policy.md) before connecting GitHub or running any deployment. Remote builds require separate preview and production KV IDs. Vite uses PostCSS for Tailwind. Next.js uses its Turbopack rule and may statically render the landing page independently.

## Environment and Neon isolation

When adding database access, copy `.env.example` to `.dev.vars` for local Workers or `.env.local` for Next.js and Bun scripts. Keep these files private. Configure each remote Worker separately with its own variables and secret.

| Server key   | Value                                                               |
| ------------ | ------------------------------------------------------------------- |
| APP_ENV      | Exactly development, preview or production                          |
| APP_URL      | Public HTTP(S) origin for this instance, including its local port   |
| DATABASE_URL | Private Neon PostgreSQL connection URL with user, host and database |

Use a development branch and role locally, an isolated branch and role per preview, and production credentials exclusively in the production runtime. Keep production secrets out of development shells, builds, tests and preview environments. Verify the branch in Neon before assigning a secret. APP_ENV cannot establish which database a URL targets.

Pass the complete Worker bindings object to `createDb(env)` in server code, or call `createDb(process.env)` in Next.js. The factory validates only that source with Zod, then constructs Drizzle over Neon serverless HTTP. Missing values fail at call time. Never merge binding sources, log connection URLs, serialize server configuration or use VITE_ or NEXT_PUBLIC_ for secrets.

### Future migrations

Once tables are approved, define them under `src/db/schema/**/*.ts`. Run `bun run db:generate`, review the SQL and metadata under `drizzle/`, and commit them with the schema. Verify the target is a disposable development branch before running `bun run db:migrate`. The local Drizzle Kit config supplies credentials only for APP_ENV=development with a valid URL. Use a separate approved release workflow for other environments. There are no tables or migrations yet.

## Modular monolith

Create directories as their first implementation lands. The @/* alias resolves to src/*.

- `src/app/` owns routing, layouts and pages. Route handlers and Server Actions validate input and delegate.
- `src/components/` holds shared UI. Keep feature-specific UI and behavior in `src/features/<feature>/`.
- Features use selectors for reads, services for business rules and writes, Zod schemas for external input and contracts for internal data structures.
- `src/db/` owns server-only database access and future table definitions. `src/lib/env/` validates configuration. Reserve `src/lib/security/` and `src/lib/validation/` for shared controls and validators.
- `tests/unit/` uses Vitest with mocked infrastructure. Reserve `tests/integration/` for isolated integration tests. `tests/e2e/` uses Playwright.

## Commands and verification

Use `bun run` before each script name. In particular, `bun run test` invokes Vitest.

| Script                                   | Purpose                                                             |
| ---------------------------------------- | ------------------------------------------------------------------- |
| dev:vinext / build:vinext / start:vinext | Run locally, build the Worker, or preview the build                 |
| dev / build / start                      | Develop, build or serve with Next.js                                |
| typecheck                                | Generate Next.js route types and run TypeScript                     |
| lint                                     | Run ESLint                                                          |
| format / format:check                    | Write formatting or check it with Prettier                          |
| test / test:e2e                          | Run unit tests or the mobile and desktop garden tests               |
| db:generate / db:migrate                 | Generate SQL or apply reviewed development migrations               |
| deploy:vinext                            | Existing remote deployment script. Excluded from local verification |

Run lint, format:check, test, test:e2e, build, build:vinext and typecheck sequentially. For browser tests, install Chromium once with `bunx --no-install playwright install chromium`, then run `bun run test:e2e`. Alternatively use `PLAYWRIGHT_CHANNEL=chrome bun run test:e2e` with installed Chrome. Playwright starts vinext on port 3199 and checks responsive layouts, placement, draft privacy, keyboard interaction and reduced motion. No test needs a database.
