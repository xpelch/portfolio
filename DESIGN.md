# Xavier Pelchat — Atelier

The current visual authority is the warm green atelier introduced through master207376d. This motion refinement preserves its composition, professional copy, imagery and bilingual controls.

## Visual language

Deep green canvas#15211e and layered surfaces#1c2c26/#2c3c32; amber#d1ba78 and pale gold#e0cc95 carry actions and warm lighting. Libre Baskerville supplies display type, Work Sans reading text, Azeret Mono technical labels. Existing handwritten annotations and the transparent developer-atelier.png image remain. Project folios keep12px corners and readable factual columns; the contact surface is a light letter.

## Motion

The focal moment is the miniature workstation: a single entrance, a fine-pointer perspective response capped at2degrees, localized warm light and looping steam while the workstation is visible. Geometry resets on pointer leave, hidden document, offscreen scene or reduced-motion preference. No sound is added. Steam stops offscreen, when the document is hidden, and with reduced motion.

Project folios settle once when first seen, without hiding content or changing document layout. Public project links lift4px and show a small folded corner on hover; keyboard focus exposes that affordance too. Private work remains a non-clickable article. The career timeline uses a scroll-linked amber thread where supported, with a static line elsewhere. The contact stamp responds briefly to hover or focus within the letter.

Durations:280–320ms folio and stamp feedback;620ms folio settling;700ms workstation return;1800ms staggered looping steam. Existing1100ms workstation entrance and240ms command-panel transition remain. Reduced motion removes spatial animation, while links, labels and state remain available.

## References and roles

Refero Symbolic.ai (https://symbolic.ai) informs the paper layering/fold metaphor only. Refero Superr (https://www.superr.ai) informs the tangible object response only. Their typography, palette and page layouts were not imported. Static reference records are inspiration, not evidence of their live motion implementations.

Source boundaries: app/globals.css owns the incumbent system, app/workspace-motion.css owns the hero behavior presentation, app/paper-motion.css owns folios, career thread and correspondence feedback. hooks/usePaperArrival.ts owns bounded viewport animation. No new runtime dependency or raster is needed. Prettier is a development-only deterministic formatting dependency.
