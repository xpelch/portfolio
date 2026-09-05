# Modular Atelier composition preserves the translation invariant

Status: accepted for the current source revision, 2026-09-05. Supersedes the exact six-component folder prescription in ADR-0003; its translation requirement remains unchanged.

The portfolio now composes its entry, projects, library and Contact through modules under `components/atelier/`. The page coordinates language, navigation, project selection, commands and optional audio. This replaces the former requirement that the page consist of exactly six components under `components/sections/`.

The change follows the user's revised reading journey and avoids forcing presentation into obsolete component boundaries. Public anchors remain `top`, `projects`, `experience`, `about`, `stack` and `contact`. The library groups related profile, career and tools content; native career details reduce visible density while retaining full descriptions. Project dossiers provide focused reading without replacing public evidence links.

All user-facing prose continues to come from typed bilingual translations, including the `atelier` narrative block. Existing professional facts must remain unchanged. ADR-0002 key parity and ADR-0003's ban on inline bilingual prose remain in force. Component count and directory names are not substitutes for those behavioral contracts.

Verification must check rendered destinations, complete expanded disclosure content and both languages. Existing scenic screenshots or tests that assume every career description is initially visible do not establish the revised behavior. Runtime and independent visual review are required for the new layout.
