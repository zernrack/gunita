---
name: gunita-art-direction
description: Design and review Gunita's mobile-first Filipino-inspired memory garden with Kunchen Lavish, including visual identity, tokens, original botanical assets, themes, responsive screens, flower selection, planting and reveal interaction prototypes, accessibility, and implementation review. Use for Gunita branding, design system, new screens, substantial visual changes, or Task 2; not routine backend work.
---

# Gunita Art Direction

## Establish the brief

Read the nearest AGENTS.md, the assigned task, any existing brand/design files, and current screens before proposing changes. Preserve approved decisions. Verify the installed framework and design tooling rather than assuming its API.

Gunita is **one** experience: a person plants a virtual flower with a heartfelt text message in someone else's garden. The authorized garden owner reads the message after the configured New Year's reveal. Brand: Gunita. Tagline: Let your words bloom.

Treat memories, gratitude, encouragement, and wishes as optional writing prompts, not separate modules. Do not design account registration, photo uploads, mailboxes, wishing ponds, social feeds, or a full gardening simulator.

## Use Lavish for significant UI/UX work

1. Discover `lavish-axi` and inspect its installed instructions. If available, use it for visual exploration, screen prototypes, design decisions, and visual review. Do not invent commands or claim it ran when unavailable.
2. Identify the page's primary action, audience (owner or guest), data visibility, and states. Make prototypes honest: label simulated or unimplemented behavior and use fictional content.
3. Develop one cohesive design direction before producing multiple screens. Propose alternatives only when a decision is actually open; use the task's accepted scope.
4. Establish shared tokens and accessible components, then prototype the key flow at mobile and desktop widths.
5. Implement only when the task requests implementation, using existing Tailwind, shadcn/ui, and Motion conventions. Keep Lavish a development tool, not a dependency.
6. Compare the implemented result with the prototype. Inspect rendered pages, not merely code; document deviations and screenshots or preview links when available. If Lavish cannot run, disclose that and proceed with a grounded design review only when permitted.

## Visual language

- Aim for warm, nostalgic, magical, calm, and distinctly Filipino, with original art. The value is emotional expression, not novelty or decoration for its own sake.
- Use botanical illustration, paper and natural textures sparingly, rounded shapes, atmospheric light, and gentle movement. Give the garden visual priority over chrome and text.
- Explore cream/ivory, sage or forest green, marigold warmth, muted rose, and an optional midnight palette as starting points, not final approved colors. Select and test an actual palette in Task 2. Reserve high-contrast semantic colors for actions, focus, status, and errors.
- Pair readable body typography with at most one expressive display face; favor local assets and fallbacks. Avoid hard-to-read script for forms or long messages.
- Prefer original or appropriately licensed art. Develop original shapes and asset direction for rose, sunflower, tulip, sampaguita, lavender, and daisy; do not copy another game's garden, stock artwork without permission, or Ornami's distinctive assets. Provide a source/license record when needed.
- Explore Enchanted Garden, Probinsya (respectful Filipino countryside details), and Midnight Dream as theme candidates. Commit only the number of themes approved by the task. Keep the same interaction model across themes.

## Design the flow and states

- Landing: concise invitation and clear create-garden action; no renderer or heavy scene initialization.
- Create: name, theme if implemented, relevant configuration and privacy expectations; avoid an account signup funnel.
- Public garden: owner-selected public name, visual flowers/count, clear plant action and reveal status. Never depict private messages, private names, or owner access controls as publicly visible.
- Contribution: select a flower by visible name and meaning, write text, choose signed or anonymous identity, review and plant. No photo control. Label fields; keep the submission CTA above or accessible to the keyboard on small screens.
- Success: confirm only a successful real submission; show the newly planted flower or appropriate fallback and a create-your-own CTA.
- Owner reveal: clearly distinguish locked, unlocked, loading, error, and unauthorized states. Only show message text after trusted authorization and reveal. Never simulate a countdown as access control.
- Sharing: share the public invite URL and owner-approved public content, not credentials or sealed text.

Design empty, sparse, busy, loading, disabled, validation, failure/retry, unavailable renderer, reduced-motion, and long-content states as applicable.

## Responsive/accessibility review

Review at a narrow mobile width (approximately 320px), typical 375–430px mobile widths, and wider desktop layouts. Test touch and keyboard operation, visible focus, labels, meaningful names for flower choices, sufficient contrast, form zoom/keyboard behavior, and content wrapping. Use appropriately large touch targets (aim for 44px where practical). Avoid clipping and horizontal scrolling. Keep accessibility independent of canvas and color alone. Honor reduced motion, including a nonanimated planting/reveal state.

## Deliver for a design task

Provide the accepted visual direction and rationale; reusable token/component proposals or implemented sources where requested; key screen/state coverage; visual review findings and screenshots/prototype links if available; original asset requirements; and explicit unresolved design decisions. Report Lavish use accurately. Run or request `gunita-quality-gate` for implementation changes when available. Do not begin garden-engine or database work just because it is implied by the prototype.
