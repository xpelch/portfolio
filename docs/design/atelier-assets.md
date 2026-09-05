# Atelier asset provenance — current and historical

## Current revision status

The later user correction removed all scenic and texture backgrounds. The four
generated WebP files listed below and their adjacent JSON sidecars have been
removed from `public/`; they are historical experiments, not shipping assets.
Their original PNGs remain outside the repository at the paths recorded here.
Do not restore them based on this provenance archive or its old placement notes.

The three inherited raster files in the section below remain in the repository.
Their visual pixels are unchanged; provenance metadata records the known
repository origin and explicitly does not invent creator or licensing details.
The profile photograph remains content, not a background. The authored optional
audio recipe remains current. Prior image verification describes the earlier
checkpoint only and does not certify the revised UI.

The three Atelier environments and the paper texture were generated on 2026-09-05 using built-in image_gen.imagegen, not CLI. The desk and library used public/images/creative-workshop.webp as their continuity reference. Their original PNGs remain outside the repository at C:/Users/lib/.codex/generated_images/01a072f7-da6d-74c1-b463-859f7dd8dc70/.

## Arrival environment

The removed `public/images/creative-workshop.webp` was the illustrated full-screen arrival, 1536 × 1024. It was an imagegen edit of an earlier workshop composition from the same session. The resulting original is `C:/Users/lib/.codex/generated_images/01a072da-87b3-7651-b3e9-764677af555e/exec-47ce05da-5161-4647-8c25-17fe3b88a5c3.png`. The final edit prompt below was recovered from the orchestrator's session record; it is not a reconstruction from pixels. The earlier source-generation prompt and exact arrival WebP packaging options are not available in this document.

### Exact arrival edit prompt

Repaint this exact cozy developer workshop composition as a beautiful hand-painted Studio Ghibli inspired animated film background, much more clearly illustrated and painterly rather than photorealistic. Preserve exact object locations and framing: lamp on right, laptop center, notebook lower left, coffee cup lower right, shelves left and window upper right, forest green walls. Use simplified lovingly drawn forms, visible soft gouache brushwork, matte surfaces, soft cel-painted outlines and broad golden sunlight shapes. Warm comforting fantastical slice-of-life atmosphere, gentle amber late afternoon, a room you want to stay in. Keep the original image's sophisticated restrained palette, but stronger Japanese animation background art feeling. No characters, no added text, no UI, no watermark. Full bleed 3:2 landscape image. Maintain desk objects' positions for interactive web hotspots.

## Inherited raster origins

The following existing files trace to repository commit `12e9dfd` (`feat(portfolio): redesign developer portfolio`) in `https://github.com/xpelch/portfolio.git`:

- `public/images/profile-shoreline.jpg`: retained portrait insert in the library.
- `public/images/developer-workspace.png`: retained Open Graph/Twitter metadata image at the time of this record.
- `public/images/developer-workspace-cutout.png`: retained repository asset; not referenced by the new Atelier components.

Their original photographer/generator, acquisition URL, source prompt and licensing metadata are not recorded in the inspected repository history. Repository origin is recorded honestly; no generated prompt or ownership claim has been invented. The redesign does not alter their visual pixels.

## Provenance storage and verification

Impeccable `embed-prompt` used its **adjacent JSON sidecar fallback for WebP**: each generated file had a `.webp.json` containing the exact generation prompt. The tool did not embed these prompts inside WebP raster bytes. Those sidecars were removed with the abandoned images; the exact prompts remain in this archive. PNG/JPEG inherited assets carry a concise repository-origin record inside their image metadata. The JPEG COM reader did not recover longer origin strings; the short repository/commit form was verified by `--read`, while this document retains the fuller provenance limitations.

The historical `embed-prompt --scan public/images` reported **7 rasters, 0 missing** before the four generated assets were removed. All seven records round-tripped at that checkpoint. Sharp-decoded raw pixel SHA-256 hashes matched before and after each verified provenance pass; no visual re-encoding was performed. This is not the current shipping inventory. Per-file historical evidence, including storage mechanism, is in local `logs/design/atelier-provenance-check.json`.

## Historical paper texture — removed from public

The removed `public/images/atelier/paper.webp` was a 768 × 768 generated cotton-paper texture, packaged with Sharp resize to 768 square, WebP quality 82 and effort 6. Original: `C:/Users/lib/.codex/generated_images/01a072da-87b3-7651-b3e9-764677af555e/exec-defb42d0-67ea-45f0-9ab4-8c89e81abda6.png`. No source edits beyond packaging. Its former 560px repeating background treatment is superseded; the revised UI uses solid colors.

### Exact paper prompt

Create a production texture asset for the HTML paper surfaces of a cozy hand-painted animation-inspired developer workshop website. Flat front-on macro study of warm pale ivory handmade cotton paper, full bleed, absolutely no objects, no edges, no text, no marks, no stains, no shadows, no vignette. Extremely fine natural cellulose fibers and subtle irregular cloudy pulp visible only upon close inspection. Very low contrast, refined, soft, natural and imperfect, not digital noise and not coarse grunge. Neutral even diffuse lighting. Uniform warm cream base approximately #f3e6c6. Square 1024x1024 texture suitable for use across readable website stationery; preserve readability when text is overlaid. No border, no lettering, no watermark.

## Authored sound recipe

`components/atelier/useAtelierSound.ts` synthesizes sound locally through WebAudio. It uses no recording, external URL, audio download or third-party asset. A four-second mono white-noise buffer passes through a 700Hz low-pass filter at gain 0.14 to suggest soft rain. Explicit activation sets the master gain to 0.22. Paper uses a 1600Hz high-pass noise burst, 25ms attack, decay to 0.001 at 180ms and a 200ms stop. The lamp uses a sine oscillator sweeping 440Hz to 180Hz over 40ms, decaying to 0.001 at 50ms and stopping at 60ms.

There is no audio context or buffer on initial arrival. Opt-in is not persisted. Muting zeros master gain before suspension; the hidden-document path also mutes/suspends, and unmount closes the context. An unavailable-audio state leaves the visual journey usable. These values describe the current authored recipe, not a promise of a photorealistic soundscape.

## Historical generated deliverables — removed from public

| Asset | Dimensions | Bytes | Original |
| --- | --- | --- | --- |
| public/images/atelier/desk.webp | 1672 × 941 | 179278 | exec-0ea84287-6284-4f1c-ae89-d56bf1c52279.png |
| public/images/atelier/library.webp | 1672 × 941 | 151998 | exec-0ea6e4a4-fe17-4a97-bd1b-40bef9b03bd2.png |

Packaging: existing Sharp dependency, WebP quality 82, effort 6, original dimensions, no compositional edits. Visual inspection: coherent painterly palette and lighting, no people or UI. Book spines contain decorative marks, not semantic text.

Desk placement: overlay project dossiers around x=28–88%, y=25–80%. Laptop occupies far left; cup lower left; lamp upper right. The central wood surface stays available. Use object-position: center for desktop; centered mobile crop preserves useful wood.

Library placement: central forest-green wall clear around x=32–75%, y=25–76%, tabletop baseline at y=83%. An open notebook can cover the center and bottom, while shelves frame it. Centered mobile crop preserves calm wall and tabletop.

## Exact desk prompt

Use case: illustration-story. Asset type: production website environment background, no UI. Input image is a STYLE AND ROOM CONTINUITY REFERENCE, not an edit target. Create a new close overhead-oblique view looking down at the broad walnut desk from the same cozy developer atelier shown in reference. Hand-painted Ghibli-inspired anime background, finely painted wood and soft brush texture, consistent forest green, aged walnut, honey gold and muted parchment palette. Golden afternoon light from upper right with soft window-shadow edges. 16:9 landscape. The desk fills almost the entire frame, broad quiet uninterrupted medium warm walnut surface across center and right (roughly central 65 percent) suitable for live HTML paper dossiers to be overlaid later. Objects ONLY near extreme edges: small partly cropped laptop with blank dark screen upper left, tiny ceramic cup lower left, pencil along far right, hint of brass desk lamp upper right and foliage at top edge. No paper sheets or folders in the center. This is an intimate next camera position within the reference room, rich crafted materials, inviting and organized, never flat clipart or photorealistic. No people, no characters, no words, no letters, no logos, no UI, no watermark.

## Exact library prompt

Use case: illustration-story. Asset type: production website environment background, no UI. Input image is a STYLE AND ROOM CONTINUITY REFERENCE, not an edit target. Create a new intimate straight-on view of the forest-green library/workbench corner within this exact cozy developer atelier. Hand-painted Ghibli-inspired anime background, finely painted aged wood and soft brush texture, consistent forest green, aged walnut, honey gold and muted parchment palette. Golden afternoon light from the right, quiet storybook atmosphere. 16:9 landscape. Composition: a broad low walnut workbench occupies bottom 30 percent of frame. The center 60 percent is a calm softly textured dark forest-green wall, largely clear so live HTML personal notebooks can be overlaid later. A tall bookcase is cropped along far left edge with well-loved dark blue, ochre and olive books; hanging ivy and a small wooden frame near upper left; narrow wall shelf with a few muted books along upper right edge; foliage at far right. Keep both middle wall and central tabletop visually calm and uncluttered. Let light graze the tabletop. NO central book or paper, no prepainted cards. This is another camera position inside reference room with same materials and warmth, crafted and inviting rather than photorealistic or flat clipart. No people, no characters, no words, no letters, no logos, no UI, no watermark.
