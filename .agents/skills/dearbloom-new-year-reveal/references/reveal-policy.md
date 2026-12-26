# Server-authoritative reveal and accessible countdown

## Start with the existing contract

Read AGENTS.md, assigned task, garden and ownership contracts, access control, server selectors/services, installed framework docs and current tests. Use `dearbloom-access-control` for owner authorization and `dearbloom-quality-gate` before handoff. Use `dearbloom-art-direction` and Lavish for significant reveal UI/UX changes when available.

For the initial season, the default is January 1, 2027, 00:00 Asia/Manila (December 31, 2026, 16:00 UTC). Resolve a configured local time and IANA timezone into an unambiguous server-side UTC instant; don't scatter date literals through UI or assume the viewer's timezone. Preserve an existing configurable schedule. If a timezone/date feature is requested, validate supported zones, resolve ambiguous/nonexistent local times according to a documented policy, and test conversion. Do not automatically change existing gardens' stored reveal times.

## Enforce a single trusted reveal rule

Implement one testable server-owned policy combining authenticated garden ownership and a trusted current time against the stored reveal instant. A useful pure time predicate is `now >= revealAt`; it is necessary but insufficient for access because ownership and active state must also be checked.

- Public visitors can see only approved visual metadata/counts and public reveal status, regardless of time. Neither a public slug nor a reached timestamp grants owner access.
- A verified owner before reveal can see approved non-sensitive status/counts but not sealed text or private sender metadata. An owner at or after reveal can access only that garden's authorized messages, subject to deletion and other policies.
- Prefer queries/serializers that do not select or expose unnecessary sealed columns. Do not depend on CSS hiding, client filtering, unguessable flower IDs, or client countdowns.
- Exclude sealed content from public or locked API responses, HTML/RSC payloads, props, scene configuration, generated social images, logs, analytics, error reports, and all shared caches. Prevent unauthorized access after unlocking as well.
- Derive status from server time and the stored UTC timestamp per relevant request. Do not create a cron job merely to flip visibility at midnight. Guard concurrent requests; avoid caching stale authorization or locked/unlocked states across users.
- Use private/no-store behavior for owner/private responses under both Next.js and vinext. Verify actual framework and deployment behavior rather than assuming a route flag guarantees privacy.

## Countdown and reveal experience

Keep the countdown a display of time remaining, not a credential. Return only safe public time/status inputs when appropriate, render sensible server/first-client states to avoid hydration mismatch, and reconcile with a fresh authorized server check after crossing zero, resuming an inactive tab or refreshing. Avoid aggressive polling or triggering synchronized request loops at midnight; use a bounded retry/backoff with clear failure handling. When server time is not yet verified, show a loading or still-sealed state rather than unlocking locally.

For the owner, distinguish locked, ready-to-open, revealed, expired/unauthorized, empty garden, and network/loading states. Keep text private even when visual flowers are public. Respect reduced motion; celebration animation is optional and must not delay access to already authorized text. Maintain accessible buttons, status labels and a nonanimated opening path. A visitor never reads private contributions just because the calendar changed.

Use the installed framework's time/serialization APIs. Confirm timezone display and an explicit date in the UI where helpful, without conflating the viewer's clock with the stored reveal instant.

## Single source of truth

The shared baseline records the approved initial default; use the persisted UTC reveal instant and trusted server clock as the actual source of truth. Do not duplicate date literals in views or use a client countdown as access control. Link feature-specific implementation decisions to `docs/security/privacy-boundaries.md` and `docs/security/reveal-policy.md` when established.

## Shared cache policy

Use trusted server time and the authoritative Neon reveal instant. Verify ownership independently of public garden snapshots. Cached countdowns never control access. Keep both locked and unlocked private content outside KV, framework caches and shared responses. See `docs/architecture/cache-policy.md`.

Any future 3D opening animation is presentation only. The server must authorize each read independently of the renderer.


## Living garden

The door, calendar, lighting and Keeper reactions are presentation only. Only server-verified ownership, trusted time and authoritative reveal records permit reads. Keep private text out of scenes and shared caches.
