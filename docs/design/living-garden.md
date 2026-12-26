# A visit to the bahay kubo

Task 3.3 adds a decorative visit to the existing preview. Planting remains the primary action. The house, Keeper and environment are presentation only. No account, live presence, messaging or care system is involved.

## Interaction

In Home meadow, visit with the house button, tap the building or tap the visible Keeper to go directly to customization. Dragging and pinching remain navigation. Flowers have priority, and planting disables scenery picks. The porch shares the view with the garden. Back to garden or Escape restores the previous orbit and any root focus. Paused and reduced-motion visits cut directly to the view.

- The fictional public greeting welcomes visitors with “Tuloy po!” Calendar explains the sealed door and the January 1, 2027 midnight Manila date. Neither reads the browser clock or offers an unlock operation.
- Lantern swaps amber for muted wood. Wind chime starts a silent 1.6-second swing and changes the status text. The Keeper editor clears foreground flower models for a portrait and restores them on exit. The placement map stays intact.
- The native modal keeps focus inside. It scrolls on short screens and sits beside the subject in landscape. The simple view offers the same text and controls without 3D motion or a modeled portrait. Return restores focus to the house control.

## Garden Keeper

Edit welcome note simulates an owner editing a public greeting. Type up to 300 characters, review the signed text, then choose Apply to preview. Cancel or leaving discards edits. Use default or apply blank text to restore the fictional greeting. The local preview has no real owner role. Future garden creation and edits must validate the greeting separately from sealed notes and require server authorization for changes.

The optional Keeper name signs the public greeting and labels the porch button. It uses a 24-character input limit. Blank names restore “Garden Keeper”. This nickname lives only in the preview DOM state, separate from scene data and owner identity. Reset or reload clears it.

The [public preset contract](../../src/features/garden/sanctuary.ts) accepts a boolean visible flag and seven allowlisted string keys. Skin selects the tone, hair selects the cut, shade selects the hair color, outfit selects the silhouette, fabric selects the clothing color, accessory selects headwear and eyewear selects optional glasses. Overalls, tunic, barong, sundress, cardigan, sailor and poncho each have distinct geometry. Caps, ribbons and berets take their color from the outfit. No gender, identity, credential or image fields. Edits are immediate and temporary. Restore sample garden returns to the default outfit, visibility and lantern.

Each mounted scene gets one opening wave of up to 2.2 seconds. The Keeper pauses at the path, walks out and back for eight seconds after 18 seconds of rest, and returns to the porch for visits. A new confirmed local root triggers a 1.65-second celebration. Two butterflies approach the flower for 2.4 seconds. A canceled draft, ghost, or rejected placement does not produce a new root. Quiet mode ends reactions and keeps text feedback. Area switches clear the current bloom and keep the appearance.

## Garden continuity

Home meadow has 24 positions. Palm bend, Mango grove, Lily bank, Bamboo walk, Sunlit bank, Orchid bend, Fern hollow and Petal grove each have 22. Butterflies borrow a different accent for each area. The six samples leave 194 of 200 positions available. Once an area fills, Next area selects the next available area automatically on activation. The guest can watch the last bloom before leaving.

## Design review

The local Lavish porch study used Dearbloom's existing Home meadow capture, pixel font and green, cream and gold tokens. Feedback requested richer character details. The model uses layered fringe, eye highlights, cheek color, woven hat edging, cuffs, pocket stitching and a flower accent. Chrome review caught a sunflower obscuring the portrait and led to the foreground adjustment. These are implemented choices open to review.

See the [engine contract](../architecture/garden-engine.md) for ownership and measurement. Future authorized changes may validate an expressly public greeting and versioned appearance on the server. Keep draft notes, house state, reactions and camera state out of storage and shared caches. Only a verified owner and trusted server time against the authoritative reveal record may enable future private reads.

### Preview captures

Chrome WebGL on the local Worker shows the [desktop porch](living-garden/porch1440.png), [mobile Keeper](living-garden/keeper390.png), [custom outfit and flower](living-garden/jade.png) and [planting reaction](living-garden/celebrate33.png). The later [wardrobe editor](living-garden/wardrobe.png) and [personalized greeting](living-garden/tala.png) show the updated controls in development Chrome. These are documentation images only. The interaction tests cover actual navigation, focus, preset changes, planting, count updates and return.
