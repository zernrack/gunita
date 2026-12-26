# Social image layouts and asset rendering

## Social images and metadata

- Use established Dearbloom tokens, typography, and original/appropriately licensed botanical assets. Prefer the visual garden and a readable, brief CTA. Avoid fabricating contribution totals or representing placeholder content as real.
- Prepare a portrait story composition at 1080 x 1920 as an initial design size, if requested; keep important text and CTA comfortably inside safe margins for platform overlays. For link previews, use a landscape composition such as 1200 x 630 if the target flow requires it. Verify current target requirements rather than promising universal automatic cropping.
- Use Satori + an appropriate Resvg renderer when required by the task. Check current package/API support on vinext and Workers, including WASM initialization, fonts, asset resolution and output limits. Avoid assuming native binaries or browser DOM APIs are available in the Worker.
- Bundle approved fonts/assets and avoid runtime fetches to untrusted user-supplied URLs. Handle long labels, multilingual text, missing glyphs, fallback fonts, emoji/rendering limitations, and user-controlled text safely. Do not render HTML from visitors.
- Build one image layout from allowlisted typed input, and separate rendering from network endpoints. Validate dimensions, content type, buffer size and error behavior. Prefer deterministic public images; no R2 or other new service unless explicitly approved.
- Set public metadata (title, description, canonical link, image URL) from public fields. Only cache truly public deterministic previews if authorized by app policy; owner-specific or private exports must never be served through a shared cache. Avoid leaking sensitive data in file names, image URLs or metadata.
- Ensure the generated image is downloadable even where native sharing is unsupported. Verify actual bytes and visually inspect output; a successful response is not proof that fonts, clipping, or composition are correct.

## Layout contract and handoff

Use the approved brand and design tokens, asset catalog, and appropriate dimensions for the assigned export. Specify safe areas, maximum text lengths/fallback behavior, font availability, and approved public content inputs. Keep example sizes as starting points, verify current target-platform constraints, inspect actual rendered output, and do not introduce file uploads or object storage. Record accepted templates and image-generation compatibility in design documentation.

## Shared cache policy

Cache only reviewed deterministic public sharing assets. Exclude private content and owner-specific exports from KV and other shared caches even after explicit export consent. Refresh affected public image versions after authorized changes. See `docs/architecture/cache-policy.md`.

A future 3D garden image may depict allowlisted public geometry and flowers. Exclude owner overlays, identities and private text from the public render path.


## Living garden

Future public scenes may depict the house and explicitly approved public Keeper appearance. Exclude private notes, owner credentials, recovery data and any unapproved visual fields.
