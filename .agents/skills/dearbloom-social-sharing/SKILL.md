---
name: dearbloom-social-sharing
description: Design and implement privacy-safe social sharing for Dearbloom, including public garden invite URLs, native share and copy-link fallback, Open Graph metadata, story-ready Satori/Resvg images, accessible download flows, asset licensing and Cloudflare Workers compatibility. Use for share cards, previews, story exports, metadata, sharing bugs, and privacy review of generated images; not public message disclosure.
---

# Dearbloom Social Sharing

## Start here

Read the nearest AGENTS.md, assigned task, current implementation and the relevant sections of the shared baseline at `docs/standards/dearbloom-baseline.md` (paths from the repository root). Treat approved documentation, code contracts, and tests as sources of truth; disclose discrepancies. Follow task scope and security rules.

## Workflow

1. Inspect the assigned share flow, approved brand assets, public routes and authorization/reveal policy.
2. Read metadata-policy first; define an allowlisted public share model and canonical public URL.
3. Use sharing-workflow for native share, clipboard and accessible download fallbacks.
4. Read image-layouts for Satori/Resvg exports only when in scope; preserve original/licensed assets and Workers compatibility.
5. Use `dearbloom-art-direction` and Lavish for major visual changes; verify private/public boundaries with access-control/reveal and `dearbloom-quality-gate`.
6. Inspect real generated images and report platform/format limitations without claiming platform posting.

## Reference routing

Read only the references needed for the task, starting with the indicated primary reference.

- [metadata-policy.md](references/metadata-policy.md): public allowlists, origin validation, URLs, private exports and cache rules
- [sharing-workflow.md](references/sharing-workflow.md): sharing interaction, fallback and verification
- [image-layouts.md](references/image-layouts.md): portrait/landscape templates, assets, typography and rendering checks

## Shared project documents

- `docs/architecture/cache-policy.md` — shared caching boundaries and verification.
- `docs/design/brand-guidelines.md`, `docs/design/design-system.md`, `docs/design/asset-catalog.md` — actual approved identity and assets.
- `docs/design/social-image-templates.md` — approved image layouts when implemented.
- `docs/security/privacy-boundaries.md` — safe public data contract.

Resolve these paths from the repository root. If a document is not yet created, use the shared baseline and current code; record missing decisions and only establish approved documentation within task scope. Do not invent implementation or approval.
