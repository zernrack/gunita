# Verified optional email recovery and tests

## Optional email recovery

Only implement recovery when it is in scope. Keep email optional for the host and never require it for a guest. Distinguish a verified owner recovery address from an unverified claim. Use Resend when approved; do not make delivery success or email provider availability a sign of ownership.

1. For address enrollment, require existing owner authorization and verify address control before activating recovery. Avoid storing unnecessary personal data.
2. For recovery requests, return consistent public responses to reduce address/garden enumeration. Apply rate limiting, Turnstile where implemented, and appropriate cooldowns. Never send recovery mail to an unverified replacement address.
3. Use a short-lived, single-use, purpose-bound recovery token generated securely and stored as a digest with expiry/consumed state. Send only a private recovery link to the verified address. Do not put reusable credentials in that URL. Avoid logging recovery URL tokens and strip sensitive URL state after exchange.
4. Avoid consuming a token solely on a GET (email link scanners may follow it). Perform an explicit, protected exchange with atomic validation and consumption. Reject expired, altered, replayed, revoked, or wrong-garden tokens.
5. Establish the authorized session only on successful recovery. Define and implement session revocation or rotation policy. Return neutral failures with safe retry guidance.

Use the actual transaction/atomic-query semantics supported by the installed database driver. Do not assume an interactive transaction is available via neon-http; use a supported strategy without changing providers unnecessarily.

## Verification

Add focused tests against mocked/isolated development data for:

- Public route without a valid session; wrong-garden ownership; missing, revoked, and expired sessions.
- Public invite ID never conferring private access; private state not leaking via response, HTML/RSC, or cache.
- CSRF rejection, malformed and oversized inputs, duplicate writes, and anonymous submissions subject to abuse controls.
- Recovery responses that do not enumerate addresses; wrong purpose, wrong garden, expiry, replay, atomic one-use and revocation behavior (when implemented).
- Owner-only edit/delete; post-deletion behavior; token and secret redaction.
- Before/at/after message reveal with authorized and unauthorized actors.

Run applicable quality gates using nonproduction data only. Report any untested live email delivery, real Turnstile verification, session behavior or concurrency limitations. Never claim production safety from mock tests alone.

## Recovery boundaries

Reserve verified email for optional recovery; do not add mandatory registration. Include request enumeration, one-use atomic exchange, expiry, replay, mail delivery errors and session rotation in accepted recovery tests. Use only development/mocked mail delivery when running automated tests. Document actual providers and configuration; do not claim a live email or Turnstile check without verification.

## Shared cache policy

Keep recovery email, tokens, digests, and exchange state out of KV and shared caches. Use authoritative atomic consumption and bypass shared caching for recovery responses, including errors. See `docs/architecture/cache-policy.md`.
