# Dearbloom cache policy

Task 2.1 configures and locally verifies the vinext KV adapter. No remote namespace, Git connection, deployed binding, propagation time or deployment was verified. No garden data cache has been implemented.

## Source of truth

| Layer                 | Responsibility                                                                                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Neon PostgreSQL       | Authoritative gardens, contributions, placements, counts, private messages, ownership, sessions, recovery tokens, reveal instants and transactions when implemented |
| Cloudflare Workers    | Render the app and, when implemented, validate input, authorize each operation, check trusted time and project safe public fields                                   |
| Workers KV            | Disposable vinext data and eligible public ISR artifacts. Further non-sensitive public caching requires explicit review                                             |
| Workers Static Assets | Bundled flower art, fonts, scene illustrations and future sprites and textures                                                                                      |

## Installed behavior

The installed vinext 1.4.9 project scanner in `dist/utils/project.js` sets `hasISR` when it detects `cacheComponents: true` in [next.config.ts](../../next.config.ts). No route exports a revalidation interval or uses getStaticProps. The @vinext/cloudflare 1.5.1 deploy preflight requires a persistent handler even when this heuristic is the only signal.

[The Vite plugin](../../vite.config.ts) now declares `vinext({ cache: { data: kvDataAdapter() } })`. The adapter resolves `env.VINEXT_KV_CACHE` at runtime. A missing binding is a configuration error. The default vinext origin ISR strategy can store page artifacts through that handler. No additional CDN adapter, response store or application cache is configured. The Next.js fallback keeps its own framework behavior.

### Three independent clocks

1. **Physical retention.** The installed adapter uses KV `expirationTtl` of 2,592,000 seconds (30 days) from a write by default. A longer finite entry expiry extends retention to at least that interval, rounded up within KV limits. This does not promise 30 days of fresh content.
2. **Logical freshness.** Positive revalidation intervals make entries stale when crossed. vinext may serve stale public content during regeneration. A hard expiry makes the next read miss even if bytes remain in KV. The adapter skips writes with effective revalidation zero. This alone is insufficient protection for private routes.
3. **Visibility.** The adapter uses KV's default read cache (normally 60 seconds) and caches tag markers in an isolate for up to five seconds by default. Changes, deletes and negative lookups can take 60 seconds or longer to converge. Neither number guarantees visibility. See [How KV works](https://developers.cloudflare.com/kv/concepts/how-kv-works/).

Tag invalidation writes timestamps under a separate key. Immediate expiry rejects older entries once observed. A stale profile permits stale reads pending refresh or its expiry. Path-prefix invalidation scans stored tag metadata, so entries missing metadata can be skipped. Neither operation is a global synchronous purge. The adapter does not attach the entry retention TTL to tag markers.

App Router ISR keys normally include the build ID. New build identities select new HTML, RSC and route keys. Old entries can remain until expiry and may be matched again if an identity is reused. Deploying does not clear the namespace, markers or arbitrary data keys. Never rely on deployment to erase data or invalidate all fetch results. Recheck `vinext/dist/server/isr-cache.js`, `vinext/dist/shims/cdn-cache.js` and the adapter's `dist/cache/kv-key.js` and `kv-data-adapter.runtime.js` on upgrades.

## Eligibility and failure handling

- Eligible now are generic public rendering artifacts. Both `/` and `/preview/garden` render the same public material for everyone. The garden is a fictional client component. Its draft fields never go to a server, and its local placement model contains only species and indices. Inspect [the prototype](../../src/features/garden/garden.tsx) and [composition](../../src/features/garden/compose.tsx) when changing this boundary.
- Future candidates include reviewed non-sensitive configuration, public previews, visual placements, count snapshots and deterministic public social metadata. Allowlist fields before serialization. Never cache an entire database record. Version keys by public garden ID, representation and schema. Reject caching when delayed removal would be unsafe.
- Exclude locked and unlocked private text, private sender identity and other private personal data, credentials, sessions, recovery material, authorization results, reveal decisions, personalized HTML/RSC/API payloads and private owner exports. This includes keys, metadata, errors and redirects. Explicit export consent does not authorize shared caching.
- For future private surfaces, keep sensitive reads and rendering outside shared cache scopes, including cached ancestors and data helpers. Use request-time APIs or `await connection()` from `next/server` where appropriate, a Suspense boundary for request-dependent UI with Cache Components, uncached reads and `fetch(..., { cache: "no-store" })`. Set `Cache-Control: private, no-store` for private responses. Inspect actual cache keys, HTML and RSC on both toolchains. Headers alone cannot prevent framework data reuse. vinext reports partial Cache Components support. See [Next.js connection](https://nextjs.org/docs/app/api-reference/functions/connection).
- Verify ownership against fresh server-side state on every private operation. Compare trusted server time against the stored reveal instant, initially January 1, 2027 at 00:00 Asia/Manila (December 31, 2026 at 16:00 UTC). Deny access if checks cannot complete. Public countdowns and cached state confer no rights.
- For future public reads, regenerate a miss from authoritative data. On a cache error, bypass the cache where safe or return a generic unavailable response. The adapter can throw. Do not assume automatic fallback. Serve stale content only within a reviewed public freshness budget. If data must be current, read Neon directly.
- For future writes, commit placement, contribution and count changes transactionally in Neon. Display the confirmed result immediately. Never use KV read-modify-write counters. After commit, invalidate all affected public views and social metadata, retry failed invalidations safely, and keep stale reads from undoing confirmed UI. Never retry a successful transaction solely because cache maintenance failed.

## Namespace selection

[cloudflare.config.ts](../../cloudflare.config.ts) uses cf 1.4.0 and @cloudflare/vite-plugin 2.2.3. The KV helper accepts an ID and local development options. Dashboard names are operator labels, not binding identifiers.

| Context                                                                    | Logical resource        | Binding selection                                                                                           |
| -------------------------------------------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------- |
| Local Vite development, local production build and local Worker simulation | gunita-cache-dev        | ID omitted, dev.remote false, local state in ignored .cloudflare/state. No remote dev namespace required    |
| Worker Preview                                                             | gunita-cache-preview    | GUNITA_KV_PREVIEW_ID when cf sets isPreview, including production-mode builds, or for explicit preview mode |
| Workers Builds production                                                  | gunita-cache-production | GUNITA_KV_PRODUCTION_ID only for the non-preview main build                                                 |

Both remote IDs must be present and distinct after trimming and case normalization. Configure them as **build variables**, never client-visible variables. Workers Builds supplies [WORKERS_CI and WORKERS_CI_BRANCH](https://developers.cloudflare.com/changelog/post/2025-06-10-default-env-vars/). A non-preview build there fails outside main. Do not override these signals. Verify the actual ID-to-name mapping manually. The checks cannot detect a swapped pair of valid IDs.

All previews using the preview ID share that namespace. For isolation between individual branches, assign each a separate preview-only ID before enabling such builds. Never use an ordinary production version URL as a substitute for an isolated Preview. See [resource isolation](https://developers.cloudflare.com/workers/previews/resources/).

[cf can automatically provision missing resources](https://developers.cloudflare.com/cf/projects/). It does not write generated IDs back to this config. The ID-less local configuration is for simulation and dry runs only. Do not publish local output or use a real local deploy command. Use the configured Workers Builds flow. Do not reuse prebuilt output across targets.

## Manual Dashboard setup

These steps require separate authorization. Connecting Git or saving a new Worker can start a build and publish code. Ensure the intended branch contains this change first.

1. In the intended Cloudflare account open **Storage & databases → Workers KV → Create instance**. Create `gunita-cache-preview` and `gunita-cache-production` separately. Copy each namespace ID from the KV list and compare against its label. Reuse only verified dedicated namespaces. Leave development local. See [KV setup](https://developers.cloudflare.com/kv/get-started/).
2. In **Workers & Pages**, select **Create application → GitHub** for a new Worker, or **dearbloom → Settings → Builds → Connect** for an existing one. Authorize the Cloudflare Workers & Pages GitHub app for `zernrack/gunita` and select that repository. Use Workers, not Pages. Retain the existing cf configuration. Decline any generated Wrangler migration.
3. In build settings set the values below. Under **Build variables and secrets** set both `GUNITA_KV_PREVIEW_ID` and `GUNITA_KV_PRODUCTION_ID` separately in **Production** and **Previews Base**. The preview build compares the two IDs and binds only the preview namespace. Runtime variables cannot satisfy this build check. [Existing branch previews](https://developers.cloudflare.com/workers/ci-cd/builds/api-reference/) may retain an earlier copy of the base settings. Check the branch’s own build variables and update them before retrying. Set `BUN_VERSION=1.5.0` and `NODE_VERSION=26.15.1` to match local verification, subject to availability on the selected build image. cf requires Node 22.19.0 or later. Use Bun for installation with the committed bun.lock. Let bunx honor the Node shebang. Never add `--bun`, production Neon credentials or a custom domain.
4. Under **Settings → Build → Branch control** enable Preview Builds and verify the production branch is main. Restrict builds to trusted sources. The build token needs access to deploy the intended Worker and reference the chosen namespaces. Do not place credentials in the repository. Stop before authorizing any automatic deployment unless the rollout has been approved.
5. After a separately authorized preview, inspect its effective bindings and build log. Confirm the preview ID, static assets and route behavior before permitting production. Verify the production ID separately. If the Dashboard cannot set build variables before initial publication, leave deployment disabled until configured.

| Workers Builds setting | Value                                    |
| ---------------------- | ---------------------------------------- |
| Worker                 | dearbloom                                |
| Root                   | /                                        |
| Production branch      | main                                     |
| Build command          | Leave empty. cf delegates the Vite build |
| Deploy command         | `bunx cf deploy`                         |
| Preview command        | `bunx cf previews deploy`                |
| Preview builds         | Enabled                                  |

See [Git connection](https://developers.cloudflare.com/workers/ci-cd/builds/), [build settings](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/), [branch controls](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/) and [runtime versions](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/).

## Verification

- Run the sequential gate in AGENTS.md. The binding tests exercise local simulation, preview precedence, main-only production and missing or identical IDs. For build-level isolation, use two temporary synthetic IDs in separate local Vite builds with simulated Workers Builds context. Inspect only the selected KV field in `.cloudflare/output/v1/workers/default/worker.config.json`. Rebuild normally afterward.
- Run `bun run deploy:vinext --dry-run` for the static adapter preflight and `bunx cf previews deploy --preview-name task-2 --dry-run` for CLI argument validation. Neither deploys or builds. Run `bunx cf deploy --dry-run --no-provision` for a delegated local build and binding summary.
- Run `bun run start:vinext`. Repeat GETs to both routes with distinct synthetic cookies, first normally and then with the `RSC: 1` header on the same URLs. Inspect status, body, headers and local KV. Use `bunx cf kv keys list --local --namespace-id VINEXT_KV_CACHE` only on the local simulator. The reviewed build returned public HTML and RSC without the cookie markers and left no local cache entries. No route-level hit is claimed.
- A separate disposable Miniflare test used the installed adapter factory with synthetic public entries. It confirmed miss, hit, 30-day storage TTL, stale and hard-expired reads, immediate tag invalidation and skipped writes for zero revalidation. No private test route was added. Local checks cannot demonstrate global convergence, future authorization, deployed bindings or live CI permissions.
