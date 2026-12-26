# Public invitation sharing and verification

## Share interaction

- Provide one clear share action with native Web Share when supported and a user-initiated clipboard copy or selectable URL fallback when unavailable. Only claim success after the relevant host/browser action succeeds; handle rejection and permissions gracefully.
- Keep public invite sharing available independently of owner authentication, while owner-only customized exports stay protected.
- Make buttons accessible, touch-friendly, labeled, and honest about state. Support retry on export failure and no native share on unsupported clients. Don't assume that a platform allows direct posting through the web.
- Keep shared text concise and invite a single action, e.g. plant a flower before New Year's Day. Do not force a platform, require a registration, or add tracking that exposes personal data.

## Verify and deliver

Test safe URLs, invalid/long slugs and names, missing garden states, locked and unlocked public preview privacy, private export authorization, unsupported Web Share, rejected clipboard action, image generation failure, text overflow, and narrow mobile layouts. Inspect actual generated portrait/landscape images for readable content and safe margins. Verify Open Graph response content type/dimensions and canonical link, and cache/private behavior under applicable toolchains and the nonproduction Workers runtime.

Provide a preview image or screenshot when available, actual verified output dimensions, tests/checks run, platform caveats, and unverified runtime/native share behavior. Never claim images were posted to a social platform unless a separately authorized action actually completed.

## Accessible fallbacks

Confirm share/copy/download actions only after success; handle cancellation without a misleading error. Keep share CTA, description and preview consistent with the approved garden theme and public URL. Review the prototype and output with `dearbloom-art-direction` for major UI work; never claim actual platform posting unless separately authorized and verified.
