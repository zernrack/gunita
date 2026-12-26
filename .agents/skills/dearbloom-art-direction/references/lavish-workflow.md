# Lavish prototyping and review

## Use Lavish for significant UI/UX work

1. Discover the `lavish` skill (using the `lavish-axi` CLI) and inspect its installed instructions. If available, use it for visual exploration, screen prototypes, design decisions, and visual review. Do not invent commands or claim it ran when unavailable.
2. Identify the page's primary action, audience (owner or guest), data visibility, and states. Make prototypes honest: label simulated or unimplemented behavior and use fictional content.
3. Develop one cohesive design direction before producing multiple screens. Propose alternatives only when a decision is actually open; use the task's accepted scope.
4. Establish shared tokens and accessible components, then prototype the key flow at mobile and desktop widths.
5. Implement only when the task requests implementation, using existing Tailwind, shadcn/ui, and Motion conventions. Keep Lavish a development tool, not a dependency.
6. Compare the implemented result with the prototype. Inspect rendered pages, not merely code; document deviations and screenshots or preview links when available. If Lavish cannot run, disclose that and proceed with a grounded design review only when permitted.

## Deliver for a design task

Provide the accepted visual direction and rationale; reusable token/component proposals or implemented sources where requested; key screen/state coverage; visual review findings and screenshots/prototype links if available; original asset requirements; and explicit unresolved design decisions. Report Lavish use accurately. Run or request `dearbloom-quality-gate` for implementation changes when available. Do not begin garden-engine or database work just because it is implied by the prototype.

## Evidence and handoff

Resolve the actual installed skill name `lavish` and its CLI `lavish-axi` using local documentation; aliases may exist in other harnesses. Store approved design decisions in project documentation, and record the prototype/review location if available. Compare the implemented landing page with the prototype at narrow mobile and desktop sizes. Document differences, accessibility failures, and unresolved creative decisions rather than assuming a concept is approved. Never install a runtime review tool.

Compare real mobile and desktop captures in Lavish. Include empty and populated scenes, different camera angles and bloom frames. Verify camera and placement interactively in a WebGL browser.


## Living garden

Compare actual house and Keeper close-ups across portrait and landscape. Check camera return, lighting, accessories and celebration interactively. Record feedback separately from approval.
