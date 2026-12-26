---
name: gunita-new-year-reveal
description: Implement and verify Gunita's server-authoritative New Year's Day countdown, sealed flower visibility, owner-only reveal, UTC/timezone conversion, accessible opening flow, and private response/cache boundaries. Use for countdowns, reveal endpoints or pages, locked states, timezone and clock bugs, access-at-midnight tests, animations, or changes to flower message visibility.
---

# Gunita New Year Reveal

## Start with the existing contract

Read AGENTS.md, assigned task, garden and ownership contracts, access control, server selectors/services, installed framework docs and current tests. Use `gunita-access-control` for owner authorization and `gunita-quality-gate` before handoff. Use `gunita-art-direction` and Lavish for significant reveal UI/UX changes when available.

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

## Verification matrix

Use a fixed/controllable trusted server clock in tests. For a stored instant T:

| Actor | T - 1 ms | T | T + 1 ms |
| --- | --- | --- | --- |
| Unauthenticated public visitor | private text denied | denied | denied |
| Wrong garden owner | denied | denied | denied |
| Verified correct owner | sealed; no text | authorized reveal | authorized reveal |
| Revoked/expired owner session | denied | denied | denied |

Also verify:
- Manila-to-UTC conversion for the initial season and any configured timezone changes.
- Reload, tab sleep/resume, browser clock manipulation, failed network, and concurrent requests at the boundary.
- No leak via API payload, initial HTML/RSC, public scene DTO, logs or share images; no cross-owner/cache bleed.
- Deleted records and invalid sessions remain inaccessible after reveal.
- Mobile and keyboard/reduced-motion reveal paths, if UI changes are in scope.

Use isolated data, both toolchains and a Workers preview when available and authorized. Record mock versus live verification. Do not report production midnight traffic handling as verified without a relevant load test.
