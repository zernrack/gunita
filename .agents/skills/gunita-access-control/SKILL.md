---
name: gunita-access-control
description: Design, implement, and security-test Gunita's registration-free garden ownership, private owner sessions, optional verified email recovery, authorization, token lifecycle, deletion, and anonymous contribution abuse controls using Neon, Drizzle, and Cloudflare Workers. Use for garden creation, management, owner access, recovery, authorization or security regressions; not public garden visuals alone.
---

# Gunita Access Control

## Establish the trust boundaries

Read AGENTS.md, the assigned task, existing schema/migrations, server services, environment and security utilities, tests, and installed runtime documentation. Preserve the account-free product. Do not introduce account registration, passwords, mandatory email, or a new infrastructure provider.

Model three distinct actors: public/guest, authorized garden owner, and the trusted server. A public garden slug or flower ID identifies an object; it never proves ownership. Anonymous sender choice affects display only, not validation or abuse enforcement.

Use the existing Neon/Drizzle server-only data layer and Cloudflare Workers runtime. Keep secrets, private payloads and storage operations outside Client Components. Keep API/route handlers thin; validate with Zod and delegate policy to server services/selectors. Use `gunita-new-year-reveal` when message retrieval is involved and `gunita-quality-gate` for code changes.

## Ownership and session lifecycle

- Generate opaque owner credentials and session tokens with a cryptographically secure generator. Separate them from public IDs, store secure digests of high-entropy tokens where feasible, and never embed reusable owner credentials in public URLs, share images, analytics, logs, error details or rendered scene metadata.
- Use secure, HTTP-only cookies for sessions (Secure in production), appropriate SameSite/path settings, and explicit expiration. Define renewal, revocation and replacement behavior; avoid permanent unbounded sessions. Document any localhost-only cookie behavior.
- Return sensitive credentials only through the intended private setup flow, and avoid retaining plaintext in browser storage. Reject unauthenticated operations rather than treating a public slug as a fallback.
- Require server-side ownership verification for each private read, edit, report-management operation and deletion. Scope database lookups to the verified garden; reject cross-garden ID substitution.
- Apply Origin/CSRF protections as appropriate for authenticated mutations. Use allowlisted redirect destinations if any are needed. Set private/no-store behavior for ownership and authentication responses.
- When garden creation or planting is performed, enforce input limits, server-validated placement and retry safety. Use database constraints or atomic operations to prevent duplicates or race conditions. Never trust client-reported owner IDs, sender status, or flower state.

## Optional email recovery

Only implement recovery when it is in scope. Keep email optional for the host and never require it for a guest. Distinguish a verified owner recovery address from an unverified claim. Use Resend when approved; do not make delivery success or email provider availability a sign of ownership.

1. For address enrollment, require existing owner authorization and verify address control before activating recovery. Avoid storing unnecessary personal data.
2. For recovery requests, return consistent public responses to reduce address/garden enumeration. Apply rate limiting, Turnstile where implemented, and appropriate cooldowns. Never send recovery mail to an unverified replacement address.
3. Use a short-lived, single-use, purpose-bound recovery token generated securely and stored as a digest with expiry/consumed state. Send only a private recovery link to the verified address. Do not put reusable credentials in that URL. Avoid logging recovery URL tokens and strip sensitive URL state after exchange.
4. Avoid consuming a token solely on a GET (email link scanners may follow it). Perform an explicit, protected exchange with atomic validation and consumption. Reject expired, altered, replayed, revoked, or wrong-garden tokens.
5. Establish the authorized session only on successful recovery. Define and implement session revocation or rotation policy. Return neutral failures with safe retry guidance.

Use the actual transaction/atomic-query semantics supported by the installed database driver. Do not assume an interactive transaction is available via neon-http; use a supported strategy without changing providers unnecessarily.

## Public contributions and deletion

Validate flower type, message length, optional sender, and public garden status on the server. Render text safely, avoid HTML interpretation, and keep private messages out of public scene payloads. Apply rate limits to guest submissions and recovery; validate Turnstile on the server when required. Preserve authorized owner deletion and content reporting within task scope; avoid exposing report text or sender metadata unnecessarily. Define deletion effects for active sessions, recovery tokens and related contributions; do not silently leak deleted records through cache or exports.

## Verification

Add focused tests against mocked/isolated development data for:

- Public route without a valid session; wrong-garden ownership; missing, revoked, and expired sessions.
- Public invite ID never conferring private access; private state not leaking via response, HTML/RSC, or cache.
- CSRF rejection, malformed and oversized inputs, duplicate writes, and anonymous submissions subject to abuse controls.
- Recovery responses that do not enumerate addresses; wrong purpose, wrong garden, expiry, replay, atomic one-use and revocation behavior (when implemented).
- Owner-only edit/delete; post-deletion behavior; token and secret redaction.
- Before/at/after message reveal with authorized and unauthorized actors.

Run applicable quality gates using nonproduction data only. Report any untested live email delivery, real Turnstile verification, session behavior or concurrency limitations. Never claim production safety from mock tests alone.
