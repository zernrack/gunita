# Dearbloom system boundaries

The [baseline](../standards/dearbloom-baseline.md) defines the product. This describes the Task 3.2 implementation, pending review.

- The Next.js App Router serves a public landing page and a fictional preview at `/preview/garden`. The vinext/Vite build targets Workers. Standard Next.js remains the fallback. The home link disables prefetch and only a mounted garden requests [the engine](garden-engine.md).
- The Worker renders the same public shell for every visitor. Workers Static Assets serves the locally bundled art, fonts and browser code. The existing vinext adapter uses `VINEXT_KV_CACHE` under the [cache policy](cache-policy.md). No garden snapshots, sprites, input or preview mutations go through application KV code.
- In the browser, Garden owns the picker, dialogs, selection, count and temporary species map. Compose owns the form fields. It validates locally, resets the form and calls a zero-argument confirmation. Only the chosen species and fixed slot participate in planting. Nothing submits, logs or stores a note. Closing the sheet discards the draft. Reset restores the six fictional entries.
- A pure projection supplies public flower records with version 4 area-local XZ positions to a lazy Three.js and React Three Fiber renderer. HTML controls stay available across renderer failures. Neither renderer nor model imports infrastructure. The date label confers no access.

## Persistence handoff

The existing server-only Neon HTTP/Drizzle factory is unused by the preview. Future work must define request validation, public selectors, transactional placement services and idempotent confirmations. Validate coordinates against the versioned bed plan (stable area ID and zero-based local spot ID, fixed XZ root, terrain height Y) and resolve concurrent collisions in Neon. Return only an allowlisted visual record and authoritative count to the public scene. Keep private messages, signatures, sessions, recovery credentials and owner responses separate from scene data and shared caches. Authorize every private operation and compare trusted server time to the stored UTC instant. The initial Manila midnight on January 1, 2027 corresponds to December 31, 2026 at 16:00 UTC. No database schema, access check or reveal service ships here.

## Naming and deployment compatibility

Task 3.1 renamed Gunita to Dearbloom. The package is now `dearbloom`. The checkout and GitHub repository `zernrack/gunita` retain their original names. Earlier screenshots, measurements and the Lavish study filename `gunita.html` record the original review. New [mobile](../design/review/dearbloom-home390.png) and [desktop](../design/review/dearbloom-home1440.png) captures show the new wordmark.

The owner renamed the existing Cloudflare Worker to `dearbloom`. The explicit name in cloudflare.config.ts matches that Worker independently of the package name. Keep `VINEXT_KV_CACHE`, the build variables `GUNITA_KV_PREVIEW_ID` and `GUNITA_KV_PRODUCTION_ID`, and their isolation tests unchanged. Keep the logical names `gunita-cache-dev` (local simulation), `gunita-cache-preview` and `gunita-cache-production` from the [cache policy](cache-policy.md). Reuse existing resources. The initial provisioning instructions are for first-time setup only.

After merge, the owner can rename the repository to `dearbloom` in GitHub Settings → General. Verify the destination, copy its clone URL, run `git remote set-url origin <verified-url>` and `git fetch origin`. Check the Cloudflare GitHub app's access, the connected repository in the existing Worker's Settings → Builds and a trusted branch preview before relying on automatic builds.

## Decorative sanctuary

Garden owns the in-memory [visit and appearance](../design/living-garden.md). Garden holds the preview greeting separately from scene data. The porch DOM owns its uncommitted draft. The single canvas receives preset IDs, local effects and visual flowers. No identity, auth data or draft crosses this boundary. Future persistence must validate approved public presets independently of owner access and preserve atomic placement uniqueness by garden, plan version, area and root. The preview adds no Worker binding, storage, API or KV cache entry.
