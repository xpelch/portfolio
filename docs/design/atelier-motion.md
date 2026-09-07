# Atelier motion refinement

Scope: preserve the portfolio at207376d and make its existing physical metaphors respond to reading and pointer interaction. Reference synthesis is documented in DESIGN.md. No professional copy, external link, translation, or raster changes.

Implementation:
- Hero: bounded pointer geometry and light, visible-only looping steam, visibility and motion-preference cancellation; event listeners and queued frames cleaned up.
- Folios: one already-visible settling animation per card, cancelled when offscreen/hidden/reduced; link-only folded corner and hover depth.
- Career: CSS view-timeline thread with static fallback.
- Contact: stamp feedback on hover and keyboard focus.

Verification boundary: browser runtime tests exercise DOM behavior in Chromium. Visibility tests simulate the Page Visibility event; this is not OS-level suspend proof. No claim of universal60fps or physical-device testing. The Impeccable detector was unavailable because its engine download failed checksum verification; integrity checks were not bypassed. Source review, lint/build, browser behavior and visual captures remain the acceptance evidence.

Formatting: task-touched files are formatted completely by the deterministic readable-format runner using pinned development-only Prettier. Full-file formatting accounts for the mechanical test-harness diff; no runtime dependency was added.

Final validation: content/assets/scripts, ESLint (no errors; existing bundled-skill warnings), production build, and final runtime proof passed. Runtime includes desktop1440, mobile390 and narrow320 layouts. At320px, name and contact action must remain above the fold; all three proof facts must remain in the document, while the existing larger-viewport proof-strip criteria stay unchanged. Independent initial review found no material blocker. The coordinator inspected the changed source, delegated corrections and desktop/mobile captures.
