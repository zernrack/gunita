# Dearbloom journeys

The [shared baseline](../standards/dearbloom-baseline.md) defines privacy and season boundaries. The only application routes delivered here are the landing page and the local garden simulation. The design study is fictional and carries no launch or owner approval.

## Implemented

- **Visitor at /** reads the invitation and follows How it works or Explore the garden. The latter opens `/preview/garden`. There is no creation submission.
- **Guest in the preview** orbits six sample flowers, opens the picker, chooses a species and taps a soil ring to preview a rooted model. Write a note confirms the location. Cancel clears the preview. When WebGL fails the illustrated view supports the same flow. List spots works with the keyboard and without a visible landscape. The composition drawer becomes a centered dialog on larger screens. An empty message or missing signature focuses the invalid field. A taken spot explains why the guest must choose another. Confirmation simulates a bloom and increments the count. Reload or reset restores the sample arrangement.
- **Public inspection** shows species, count, sealed state and the date. The preview never retains message or name after submission. Its reveal label is explanatory only. No device clock can unlock a flower.

## Design study only

Open [the walkthrough](../design/review/walkthrough.html) from a local checkout. Pick a state or follow the sample buttons. Switch widths to compare phone and desktop. This is a series of state examples. Inputs do not flow between examples.

| Actor and entry          | Action and outcome                                                                                                                   | Exception and visibility                                                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Host from Create         | Name an Enchanted Garden without signing up. Preview a public invitation.                                                            | Explain that the name is public. Never put private owner access in a share link.                                                                        |
| Guest from invitation    | View the garden and choose a flower. Empty gardens invite the first note. Crowded gardens offer groups.                              | Show counts and sealed flowers even when the visitor cannot read notes.                                                                                 |
| Contributor from a spot  | Compose anonymously or sign, then plant.                                                                                             | Validation invites correction. Proposed request failure keeps a draft for retry. Only success increments the real count in a future service.            |
| Owner from private entry | Verify access. Before Jan 1, 2027 at 00:00 Asia/Manila, show a lock. After the trusted instant, invite the authorized owner to read. | Loading withholds text. Unavailable offers retry. Unauthorized returns to the public view. Only the fictional authorized example shows a received note. |
| Host from invitation     | Inspect the public address, simulated copy confirmation and portrait story composition.                                              | The example uses a reserved domain. No clipboard write, export or publication. Only public fields belong in a future share preview.                     |

## Review record

The Lavish study `gunita.html` (session `62e4a15a10fbe201`, closed) covered 21 states in both widths. The initial review used a serif draft. The requested Plus Jakarta Sans is now bundled in the app. The responsive sheet, separate portrait art and persistent preview notice distinguish the implementation from the sketches. See [review evidence](../design/review/) and [design findings](../design/design-system.md).

The public [experience reference](https://play-the-last-tree.vercel.app/) was inspected at its entry screen in Chrome. The transferable idea was a clear action within an environment. No game assets or mechanics were imported.

Open decisions include final artwork, crowd grouping, production placement density, real retry semantics and owner and invitation copy. No owner, sharing or reveal logic is implemented.

## Implemented sanctuary preview

From Home meadow, Visit bahay kubo opens a fictional public greeting. Edit welcome note previews a signed public greeting locally until reset or reload. View Calendar, switch the lantern or stir the silent wind chime. Garden Keeper opens temporary preset controls including visibility. Return with Escape or Back to garden. Confirming a simulated flower can trigger a celebration in any area. See [Living garden](../design/living-garden.md). None of these gestures identifies an owner or grants access.
