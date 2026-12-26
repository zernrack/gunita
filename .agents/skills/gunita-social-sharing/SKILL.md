---
name: gunita-social-sharing
description: Design and implement privacy-safe social sharing for Gunita, including public garden invite URLs, native share and copy-link fallback, Open Graph metadata, story-ready Satori/Resvg images, accessible download flows, asset licensing and Cloudflare Workers compatibility. Use for share cards, previews, story exports, metadata, sharing bugs, and privacy review of generated images; not public message disclosure.
---

# Gunita Social Sharing

## Inspect context and define public content

Read AGENTS.md, assigned task, existing routes, ownership/reveal policy, brand assets and design system, installed package versions and framework docs. Use `gunita-art-direction` and Lavish for substantial visual work. Use `gunita-access-control` and `gunita-new-year-reveal` for private data boundaries, and `gunita-quality-gate` for implementation checks.

Gunita is a text-only flower garden. Social sharing invites participation; it does not publish a private inbox or introduce photo uploads. Use the canonical public garden URL containing only a public slug/identifier, validate it against the approved app origin, and encode user-controlled segments safely. Never share session IDs, owner/recovery credentials, private routes, or sensitive query parameters.

Define an explicit allowlist of safe share-card/metadata fields (for example approved public garden name, theme, safe aggregate flower count, public URL, and public branding). Derive the payload server-side where appropriate; never serialize a whole garden/flower record or owner DTO. Public previews must not leak sealed text or private sender details at any time. After unlock, owner-selected content may be exported only through an explicit authorized sharing action with a clear preview and consent; never publish it automatically or through default public Open Graph endpoints.

## Share interaction

- Provide one clear share action with native Web Share when supported and a user-initiated clipboard copy or selectable URL fallback when unavailable. Only claim success after the relevant host/browser action succeeds; handle rejection and permissions gracefully.
- Keep public invite sharing available independently of owner authentication, while owner-only customized exports stay protected.
- Make buttons accessible, touch-friendly, labeled, and honest about state. Support retry on export failure and no native share on unsupported clients. Don't assume that a platform allows direct posting through the web.
- Keep shared text concise and invite a single action, e.g. plant a flower before New Year's Day. Do not force a platform, require a registration, or add tracking that exposes personal data.

## Social images and metadata

- Use established Gunita tokens, typography, and original/appropriately licensed botanical assets. Prefer the visual garden and a readable, brief CTA. Avoid fabricating contribution totals or representing placeholder content as real.
- Prepare a portrait story composition at 1080 x 1920 as an initial design size, if requested; keep important text and CTA comfortably inside safe margins for platform overlays. For link previews, use a landscape composition such as 1200 x 630 if the target flow requires it. Verify current target requirements rather than promising universal automatic cropping.
- Use Satori + an appropriate Resvg renderer when required by the task. Check current package/API support on vinext and Workers, including WASM initialization, fonts, asset resolution and output limits. Avoid assuming native binaries or browser DOM APIs are available in the Worker.
- Bundle approved fonts/assets and avoid runtime fetches to untrusted user-supplied URLs. Handle long labels, multilingual text, missing glyphs, fallback fonts, emoji/rendering limitations, and user-controlled text safely. Do not render HTML from visitors.
- Build one image layout from allowlisted typed input, and separate rendering from network endpoints. Validate dimensions, content type, buffer size and error behavior. Prefer deterministic public images; no R2 or other new service unless explicitly approved.
- Set public metadata (title, description, canonical link, image URL) from public fields. Only cache truly public deterministic previews if authorized by app policy; owner-specific or private exports must never be served through a shared cache. Avoid leaking sensitive data in file names, image URLs or metadata.
- Ensure the generated image is downloadable even where native sharing is unsupported. Verify actual bytes and visually inspect output; a successful response is not proof that fonts, clipping, or composition are correct.

## Verify and deliver

Test safe URLs, invalid/long slugs and names, missing garden states, locked and unlocked public preview privacy, private export authorization, unsupported Web Share, rejected clipboard action, image generation failure, text overflow, and narrow mobile layouts. Inspect actual generated portrait/landscape images for readable content and safe margins. Verify Open Graph response content type/dimensions and canonical link, and cache/private behavior under applicable toolchains and the nonproduction Workers runtime.

Provide a preview image or screenshot when available, actual verified output dimensions, tests/checks run, platform caveats, and unverified runtime/native share behavior. Never claim images were posted to a social platform unless a separately authorized action actually completed.
