---
name: Xavier Pelchat — Atelier
description: A calm bilingual developer portfolio with warm solid surfaces and direct reading paths.
colors:
  canvas: "#f5f3eb"
  project-surface: "#faf8f1"
  library-surface: "#faf5e9"
  contact-surface: "#e8edde"
  ink: "#303b31"
  reading-ink: "#343626"
  muted: "#58644f"
  action: "#40583b"
  action-text: "#fffdf7"
  border: "#d9dfd2"
  reading-border: "#d5dcca"
  focus: "#56734e"
  dialog-heading: "#e9eddf"
  dialog-hover: "#e1e7d7"
typography:
  display:
    fontFamily: "Libre Baskerville, Georgia, serif"
    fontSize: "clamp(44px, 4.8vw, 64px)"
    lineHeight: 1.1
  reading-body:
    fontFamily: "Work Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    lineHeight: 1.75
  annotation:
    fontFamily: "Azeret Mono, Consolas, monospace"
    fontSize: "12px"
    lineHeight: 1.6
  navigation:
    fontFamily: "Work Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "14px"
    lineHeight: 1.6
  dialog-control:
    fontFamily: "Work Sans, Segoe UI, system-ui, sans-serif"
    fontSize: ".9rem"
    lineHeight: 1.6
  command-title:
    fontFamily: "Libre Baskerville, Georgia, serif"
    fontSize: "1.6rem"
    lineHeight: 1.25
rounded:
  control: "8px"
  surface: "12px"
spacing:
  project-gap: "20px"
  library-padding: "36px"
  mobile-library-padding: "28px 24px"
components:
  primary-action:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-text}"
    rounded: "{rounded.control}"
    padding: "10px 20px"
  project-surface:
    backgroundColor: "{colors.project-surface}"
    rounded: "{rounded.surface}"
    padding: "24px"
  library-surface:
    backgroundColor: "{colors.library-surface}"
    rounded: "{rounded.surface}"
---

# Design System: Xavier Pelchat — Atelier

## Current authority and verification

This records the source after the user's later corrections on 2026-09-05. The illustrated room, repeated paper texture, irregular corners, tilted objects and theatrical empty staging areas are superseded. The current direction is a calm, warm, organized interface whose narrative comes from the order of professional evidence and careful interactions.

The previous scenic build's passing tests and finish verdict are historical checkpoints. They do not certify this revised UI. Verification results belong in the current runtime proof and independent review, rather than a static status claim in this design reference. See `docs/design/atelier-scope-revision.md` for the scope change to apply to GitHub #1–#7.

## Visual system

Use solid warm ivory, restrained sage and readable dark green. There are no scenic or texture background images. The existing profile photograph remains content, with alternative text, rather than a page backdrop. Uniform 8px control corners and 12px surface corners establish consistency; layout objects and panels are level. Cozy character comes from color, typography, quiet spacing and subtle feedback.

The header is opaque canvas `#f5f3eb`. Dossiers and commands share the off-white `#faf8f1` reading surface and dark `#303b31` ink, with sage `#e9eddf` headings, `#e1e7d7` hover and `#d5dcca` dividers. Focus uses `#56734e` in the shell, with darker green variants on light reading surfaces. Nearby sage and border values in the CSS are component-specific tonal variations, not a separate unrecorded color system; the previous yellow modal palette is superseded.

Libre Baskerville identifies the author and reading titles. Work Sans carries body text and navigation. Azeret Mono distinguishes dates and concise technical metadata. Preserve explicit font fallbacks and selectable HTML text. Reading prose uses 16px with 1.75 line height; small annotations generally use 12px, with some existing project metadata at 11px.

Navigation and supporting summaries use 14px. Dialog controls and explanation text use `.9rem`, metadata `.75rem`–`.85rem`, and the command title `1.6rem`. Dossier descriptions use `1.15rem` while their title scales from `2.5rem` to `4.5rem`. These are observed roles, not a requirement to force every caption into one size. The close glyph also uses `1.6rem` for legibility.

## Composition and density

The shell currently caps at 1120px; library and correspondence at 1080px. These observed limits align the content without recreating a full-screen room. Arrival uses a compact text-only 1.3fr/1fr grid: identity at left, short narrative and action at right. It returns to one column on mobile. Its height follows content, with 68px/56px desktop vertical padding. Chapter padding is 32–56px rather than long staged scroll zones.

The sticky header contains the navigation index, sound and EN/FR controls. At 800px it wraps into two organized rows. Essential destinations stay explicit. Sound and language no longer float at opposite bottom corners.

Three equal project columns share a 20px gap on desktop and become a vertical stack at 850px. Project cards contain the existing selected work and open native dossiers. Their cover treatment is a quiet solid surface, not a physical folder collage.

The profile uses a main reading column and a modest 220px proof/photo sidebar. The career and tools sections use the full available width; there is no persistent 36% empty margin. All career and education details start closed so the complete dated index is visible before reading a long role. Named summaries show date, title and organization; each entry expands independently. All existing descriptions and skills remain in the DOM. Tools use aligned label/value rows and the existing experience summary. Mobile stacks the profile and narrows the inventory to one column at 400px.

Contact is an aligned solid sage surface with a clear email action and the existing external links. It has no tape, rotation or book-edge decoration.

## Interaction and accessibility

Use native scrolling and real public anchors: top, projects, experience, about, stack and contact. Direct navigation focuses its destination. Dossiers and commands use native dialogs, bounded keyboard focus and explicit close controls. Closing a dossier restores its trigger and previous scroll; switching language preserves the selected project and reading position. Reading a dossier does not emit an outbound project event; public evidence links retain that responsibility.

Optional lamp, pause and command controls sit in an ordinary aligned row. Lamp state changes the chapter's solid tint; cup feedback is static while its pause state is active. Sound is off on arrival, created only after deliberate opt-in and can be muted. Its authored WebAudio remains independent of animation preferences. Rejected audio resumes must leave the site usable.

Project hover lifts only 3px and adjusts border/shadow. There is no layout rotation or camera/parallax effect. The reading dialog retains its bounded entry transition. Reduced motion removes animations, transitions and smooth scrolling. Native career disclosures remain functional without bespoke animation.

All interactive controls retain a visible focus treatment and useful touch targets. Backgrounds do not replace alt text or semantic headings. Expanding native details is part of verifying hidden professional content; a document-wide visible-text scan alone cannot validate closed entries.

Long dossier text and links can wrap anywhere within the reading surface. The paper, toolbar and navigation have `min-width: 0`; controls and links cannot exceed their container width. This keeps long content readable on narrow screens without adding horizontal scrolling.

## Maintenance rules

Preserve all professional facts and bilingual parity. New narrative copy belongs in typed translations. Keep decoration subordinate to useful reading and navigation. Do not restore backdrop images, texture URLs, asymmetric radii, panel rotations, fixed scene heights or empty desktop gutters from older files or screenshots.

Source authority is `app/atelier*.css` and `components/atelier/`. `PRODUCT.md` captures product constraints; `.impeccable/surfaces/app-page-tsx.md` captures the current surface brief. Asset provenance remains an archive of produced assets and does not imply that scenic assets ship in the revised UI.
