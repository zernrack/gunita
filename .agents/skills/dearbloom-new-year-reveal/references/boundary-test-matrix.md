# Reveal boundary test matrix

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

## Gate release

A test that merely changes a frontend timer does not verify authorization. Assert the actual server response before, exactly at and after T, with correct/incorrect and revoked/expired owner sessions and unauthenticated visitors. Inspect initial HTML/RSC/API and cache behavior. Test with trusted clock injection rather than waiting for midnight. Record load test scope separately from boundary correctness.

## Shared cache policy

When public caching exists, repeat the matrix at T − 1 ms, T and T + 1 ms with stale public state suggesting both early opening and continued locking. Check fresh server authorization independently, including revocation. Inspect caches for leakage before and after reveal. See `docs/architecture/cache-policy.md`.


## Living garden

At both sides of midnight, vary Keeper visibility, door animation and lantern state. Future server authorization must return the same decision regardless of these visuals.
