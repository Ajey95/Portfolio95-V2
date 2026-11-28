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


## Living-room broadcast revision — 29 November 2026
Owner direction: keep both physical projector and projected screen visible together. Toonverse becomes a show: sofa seen from behind facing an antique TV, cartoons playing inside its glass, random 5–10 second station changes with brief static; Tom and Jerry must both appear.

Design inventory before implementation: reference exec-1078fb6d-474f-48ee-80fb-79df419ab7f7.png. Outer near-black cinema, bronze existing projector lower-left, warm triangular beam, large glowing rectangular projection upper-right, ivory remote lower-right. Inner room: olive walls and sofa, amber lamp, walnut CRT/stand, centered blank glass for real media. Sofa must stay below the TV, never occluding its glass. Native overlay controls align with tuning knob, pause button and cabinet label; no website heading or card grid. Keep per-world art and all source-backed content. Phone adaptation reserves a foreground strip for projector and remote and a readable scrollable projection above. Long worlds scroll inside the physical projection; scene objects still reveal content in-place.

Broadcast behavior: no immediate repeat, random dwell within 5–10 seconds including the transition, short low-contrast static without full-screen flashes, opt-in audio remains absent, global pause/reduced motion/hidden-tab states stop the broadcast. Manual selection and hold-current-show are available. Official Tom & Jerry GIPHY clip RxttGNeBvkn19zlgXc visually checked: both characters run together in the same shot. The previous Tom-only sticker is replaced in the media record.


### Broadcast visual and interaction verification
Compared the full cinema concept and final browser screenshot with view_image. Retained simultaneous projector/screen, bronze machine, visible warm beam, olive-and-amber living room, rear-facing sofa, antenna CRT, native knob/hold controls and ivory remote. Intentional adaptations: reuse the existing projector silhouette; fit actual source animation inside the CRT instead of generated cartoon artwork; preserve the whole landscape room with narrow side mattes; use a separately generated portrait room on phones to remove the large horizontal-image letterboxing. The initially included programme dropdown and source link were subsequently removed at the owner's request.

### Running projector revision
The foreground machine now uses separate generated body/reel layers. Each reel turns inside a fixed perspective plane, while film perforations travel through the mechanism and the lens/beam glow gently varies. Global pause, hidden-tab and reduced-motion controls stop the effects. Standby keeps the machine stopped. Native TV knob and hold controls replace the removed dropdown/source UI. Browser inspection confirmed independent reel motion, a stationary body, pause/resume and responsive composition at desktop and 390px. All 44 tests and the production build pass. Asset provenance and exact generation prompts are in TOON-LOUNGE-ASSETS.md.

### Film transport and sound
Channel changes now retain the outgoing world until a dark gate closes at 320ms. A perforated film leader moves vertically through the screen, then the new world settles from slight blur/vertical registration into focus. Total duration 1100ms. The effect stays within the projected rectangle; the surrounding room, remote and machine do not flash. There is one dark splice, with no repeated bright flashes. Latest selection wins; a new selection clears both pending timers. Screen input remains inert during transport. Paused/reduced-motion/hidden states resolve immediately to the requested world.

Actual Super 8 projector audio is stored locally as public/audio/projector-loop.mp3 (16 seconds, mono 96 kbps, 193 KB). Credit, source URL, CC BY 4.0 license and excerpt/filter/fade modifications are in public/audio/CREDITS.txt, linked by the remote's small information icon. The recording is by Gaelle Courtois / La Fonderie / Work With Sounds. Audio begins only after a gesture, plays at 18% volume and rises to 34% during the change with a short ramp. Mute persists across visits. Pause, standby, hidden tabs and leaving Creative mode stop playback; blocked playback can retry on the next gesture. No new dependency or media-provider request is needed at runtime.

44 tests pass, covering timing limits/no consecutive repeat, static-before-switch, hold/manual tune, timer cleanup, global pause mid-transition, reduced motion, hidden tabs, paired media record and all prior journeys. Browser checks observed automatic station changes and manual knob/hold/programme selection, actual animated Tom & Jerry and Roll No. 21 playback, book opening/page controls, and every projected channel at 1280x720 and 320x568. Additional Toonverse checks at 390x844 and 844x390. All screen/projector rectangles stayed within the viewport and no horizontal page overflow or workspace panels were found. A shared min-height rule caused tiny-screen TV control overlap; a local override corrected it and browser clicks plus geometry were rechecked. No app console errors observed. Exact 360ms transition and 5–10 second scheduling were verified with fake-timer tests; no physical-device Safari claim.
