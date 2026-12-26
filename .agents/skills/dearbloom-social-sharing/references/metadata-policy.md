# Public data allowlist and metadata policy

## Inspect context and define public content

Read AGENTS.md, assigned task, existing routes, ownership/reveal policy, brand assets and design system, installed package versions and framework docs. Use `dearbloom-art-direction` and Lavish for substantial visual work. Use `dearbloom-access-control` and `dearbloom-new-year-reveal` for private data boundaries, and `dearbloom-quality-gate` for implementation checks.

Dearbloom is a text-only flower garden. Social sharing invites participation; it does not publish a private inbox or introduce photo uploads. Use the canonical public garden URL containing only a public slug/identifier, validate it against the approved app origin, and encode user-controlled segments safely. Never share session IDs, owner/recovery credentials, private routes, or sensitive query parameters.

Define an explicit allowlist of safe share-card/metadata fields (for example approved public garden name, theme, safe aggregate flower count, public URL, and public branding). Derive the payload server-side where appropriate; never serialize a whole garden/flower record or owner DTO. Public previews must not leak sealed text or private sender details at any time. After unlock, owner-selected content may be exported only through an explicit authorized sharing action with a clear preview and consent; never publish it automatically or through default public Open Graph endpoints.

## Cache and data separation

Build invite metadata from explicitly public fields; never serialize entire garden/flower entities. Check canonical origin, malformed slugs, private routes, query parameters and personalized content. After reveal, default public Open Graph images remain public-only. Explicit owner-selected private exports require authorization and preview/consent; do not put private content in a public metadata URL or shared cache. Reference the actual reveal and ownership policy; test both locked and unlocked public states.

## Shared cache policy

Only deterministic allowlisted public metadata and public assets qualify for cache review. Invalidate affected previews after authorized changes commit. Revealed messages remain private unless the authorized owner explicitly selects an export. That export remains outside shared caches. See `docs/architecture/cache-policy.md`.
