# Projector Multiverse

## Current approved direction — 29 November 2026
The owner requested a projected screen with a numbered remote, then explicitly rejected content opening in boxes. Scene objects now change native writing and interactions in the world itself. Professional mode remains unchanged. Work continues on `projector`; `latest`, `simple` and `main` are preserved.

## Interaction model
- Standby retains the film projector, warm beam and ivory remote. Number keys 1–7 tune channels except inside editable controls; Escape toggles the remote. Power, pause and Professional exit remain available.
- AI Lab: the laptop console reveals project notes as unboxed cyan writing; the book stack reveals research notes. Project selection, all case-study leaves and source links remain accessible.
- Robotics: the workbench reveals chalk diagrams, contribution notes and the explicitly labelled roadmap. The drum object reveals playable round pads in the same scene. Audio remains opt-in.
- Food: actual biryani and kaju katli illustrations are clickable dishes on a wooden foreground table. Selection changes handwriting on the café wall. The lamp changes morning/evening light.
- Family: Dolly responds with hearts and a greeting, the wall frame reveals values, and the doorway reveals community work. Handwriting stays on the illustrated wall.
- Projects: physical folder-shaped objects reveal paginated writing directly over the archive's parchment surface. Search, all five projects, source/evidence/demo links and complete factual case-study content remain available. No modal or internally scrolling workspace exists.
- Storybook retains the supplied Bala Bharatam cover, Telugu pages and corner-drag book engine. Toonverse retains the previously approved cartoons, memory cards and filters; the selected animation no longer has a second rounded screen frame.
- On narrow screens scene art flows into a matching surface for readable content. Long content scrolls with the document, without nested scrolling panels.

## Projected-screen treatment
A near-black surround, softly glowing edges, subtle static film grain, warm light falloff and a vignette cover the continuous scene. Decorative optics are pointer-events:none and aria-hidden. No flashing grain or continuous flicker is introduced. Existing transition/pause/reduced-motion support remains.

## Implementation
`src/modes/Projector.jsx` owns projection/remote state. `src/worlds/InhabitedWorld.jsx` owns the five object-driven interiors; `inhabited.css` supplies scene-surface styling. Removed the old panel rendering, focus-lock and dead workspace CSS. All content and controls are native HTML. Existing project facts and evidence links come from the shared data modules. No new dependencies or production image assets were added.

## Visual fidelity review
New concept reference (local only): generated_images/01a21890-3859-7942-bf57-dbe4afc69176/exec-3cafb0ea-6bef-4f66-a83a-a352bc69c63d.png. Compared concept and rendered lab with view_image: retained dark surround, soft projected edges, cyan unboxed writing, object hotspots, robot/desk composition and a discreet remote. Intentional adaptations: reuse the approved moon-free lab art and original illustration palettes, native paginated factual text instead of concept copy, accessible captions/controls, and a narrower projection border for readable phone layouts. No factual claims were copied from the concept image.

Visual fixes from browser review: café heading moved off the painted window onto clear plaster; food labels explicitly retain cream contrast over the dark wooden table. Dish sizing was rechecked after the contrast fix.

## Verification
37 Vitest tests pass, including direct object interactions, lab notes, archive search/page boundaries/return state, garage pads, Dolly/values/community, remote/keyboard/input isolation, book cover and Professional shell restoration. Production build passes.

Browser checks: all seven channels; five new interiors at 1280x720 and 320x568, additional 390x844 screenshots, café at 768x1024, book opening/page controls, cartoon filtering/selection, pause, and Professional exit. Layout audit found zero horizontal overflow, missing local images or floating panels; decorative optics did not intercept input. No app console errors were observed. Screenshots and machine-readable checks live outside the repo in `work/projector-qa/inhabited-*`. Physical Safari and external-media service uptime are not claimed.
