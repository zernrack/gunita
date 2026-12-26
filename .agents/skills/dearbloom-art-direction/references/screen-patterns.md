# Screen patterns and accessibility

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

## Interaction specification

For each approved flow, record actor, entry, primary action, success/failure states, data visibility, responsive treatment and the implementation status (prototype or functional) in `docs/product/user-journeys.md` or its linked design artifacts. Keep the hero and previews honest: prototypes never send a real message or create a garden. Reuse the same flower labels, tokens and controls across screens.

## Shared cache policy

Future public previews may lag behind Neon. Present counts as snapshots and show planting success only after a confirmed write. Keep simulated planting labeled. Owner reveal UI must wait for fresh server authorization, regardless of cached display state. See `docs/architecture/cache-policy.md`.

Keep garden controls in readable DOM type above the 3D view. Review occlusion at the orbit limits and zoom on small screens. Favor direct soil interaction with planting-only rings and a keyboard list.


## Living garden

Use a contextual porch visit with a visible return. Keep the character clear of foreground plants during editing. Respect reduced motion and offer equivalent text and keyboard actions.
