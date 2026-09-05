# Atelier delivery verification

Verified locally on 2026-09-05 after the user's rejection and revised scope. The current code uses no scenic backgrounds or paper textures, uniform controls, aligned projects, closed career disclosures, and integrated navigation preferences.

## Evidence

- Content, assets and script contract tests passed.
- ESLint and the production Next.js build passed.
- Browser proof passed for desktop EN/FR, mobile EN/FR, 320px FR and tablet EN.
- Native career disclosures were opened and read by keyboard; complete professional copy was checked and the closed overview restored.
- Dossier Tab/Shift+Tab, Escape, exact focus/scroll restoration, language continuity and destination focus passed.
- Fresh direct links and reloads restore the destination after translations load; focus and the heading below the header were verified on desktop EN and mobile FR.
- Strict UTF-8 decoding and replacement-character checks protect both translation files.
- Mouse/touch interactions, Back/Forward history, resizing an open dossier, 200% text with reachable close/navigation, and a blocked portrait request passed.
- Audio starts only after opt-in; mute and denied-resume recovery passed. Document visibility handling was simulated in the browser; real operating-system backgrounding and perceived audio quality were not assessed.
- Independent visual review found no outstanding material defect against the latest feedback; see `atelier-review.md`. This does not imply user acceptance.

The detailed local outputs and screenshots are generated under `logs/visual/` by `npm test`. They are intentionally not versioned. The final build also confirms removal of the short decorative steam animation, so there is no ongoing decorative motion to finish offscreen. Existing external LinkedIn availability can be provider-blocked; that is separate from the local navigation checks.

## Reproduce

Run `npm test` from the repository root with Chrome or Edge installed. For the local production demo, run `npm run start -- --port 3001` after building.
