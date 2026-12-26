# Dearbloom system boundaries

The [baseline](../standards/dearbloom-baseline.md) defines the product. This describes the Task 3 implementation, pending review.

- The Next.js App Router serves a public landing page and a fictional preview at `/preview/garden`. The vinext/Vite build targets Workers. Standard Next.js remains the fallback. The home link disables prefetch and only a mounted garden requests [the engine](garden-engine.md).
- The Worker renders the same public shell for every visitor. Workers Static Assets serves the locally bundled art, fonts and browser code. The existing vinext adapter uses `VINEXT_KV_CACHE` under the [cache policy](cache-policy.md). No garden snapshots, sprites, input or preview mutations go through application KV code.
- In the browser, Garden owns the picker, dialogs, selection, count and temporary species map. Compose owns the form fields. It validates locally, resets the form and calls a zero-argument confirmation. Only the chosen species and fixed slot participate in planting. Nothing submits, logs or stores a note. Closing the sheet discards the draft. Reset restores the six fictional entries.
- A pure projection supplies public flower records to the WebGL renderer. HTML controls stay available across renderer failures. Neither renderer nor model imports infrastructure. The date label confers no access.

## Persistence handoff

The existing server-only Neon HTTP/Drizzle factory is unused by the preview. Future work must define request validation, public selectors, transactional placement services and idempotent confirmations. Validate coordinates against a versioned configuration and resolve concurrent collisions in Neon. Return only an allowlisted visual record and authoritative count to the public scene. Keep private messages, signatures, sessions, recovery credentials and owner responses separate from scene data and shared caches. Authorize every private operation and compare trusted server time to the stored UTC instant. The initial Manila midnight on January 1, 2027 corresponds to December 31, 2026 at 16:00 UTC. No database schema, access check or reveal service ships here.

## Naming and deployment compatibility

Task 3.1 renamed Gunita to Dearbloom. The package is now `dearbloom`. The checkout and GitHub repository `zernrack/gunita` retain their original names. Earlier screenshots, measurements and the Lavish study filename `gunita.html` record the original review. New [mobile](../design/review/dearbloom-home390.png) and [desktop](../design/review/dearbloom-home1440.png) captures show the new wordmark.

The explicit Worker name `gunita` in cloudflare.config.ts preserves the existing deployment target independently of the package name. Keep `VINEXT_KV_CACHE`, the build variables `GUNITA_KV_PREVIEW_ID` and `GUNITA_KV_PRODUCTION_ID`, and their isolation tests unchanged. Keep the logical names `gunita-cache-dev` (local simulation), `gunita-cache-preview` and `gunita-cache-production` from the [cache policy](cache-policy.md). Reuse existing resources. The initial provisioning instructions are for first-time setup only.

After merge, the owner can rename the repository to `dearbloom` in GitHub Settings → General. Verify the destination, copy its clone URL, run `git remote set-url origin <verified-url>` and `git fetch origin`. Check the Cloudflare GitHub app's access, the connected repository in the existing Worker's Settings → Builds and a trusted branch preview before relying on automatic builds.

Treat a future Worker name change to `dearbloom` as a separately approved migration. Inventory routes, domains, secrets, bindings, build variables and triggers, validate preview isolation and plan rollback before any traffic cutover. Keep the current Worker available through verification. Coordinate any build variable renames with configuration and tests. No KV data migration is required for a brand change.
