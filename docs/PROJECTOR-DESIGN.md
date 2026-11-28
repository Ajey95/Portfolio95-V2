# Projector Multiverse

## Approved direction
The owner requested a new branch for a black projection screen and numbered handheld remote. Each channel fills the viewport with its own world, without the website header, footer, hero introductions or shared navigation. Professional mode remains unchanged. Existing personal content, project evidence, supplied book cover and drag-turn interaction are retained.

Branch: projector, based on latest commit 859034b. The older latest/simple/main branches remain intact.

## Implementation choices
- Keep React/Vite and existing hash routes. Non-read creative routes are standby; /read links open their world immediately. Project case studies remain accessible inside the creative projection.
- A black standby scene, original generated film projector, warm beam and native power control. Native ivory remote with LCD, seven keys, previous/next, pause, hide and Professional exit.
- The book sits on a full-screen desk. Toonverse projects animated content above a horizontal favourites shelf. Lab, garage, cafe, home and archive use their existing full-bleed illustrations, with themed object controls opening in-world workspaces. These panels retain actual reading content and evidence; only generic web framing is removed.
- Remote closes on channel selection and remains available in a compact bottom control. Number keys 1-7 tune channels except while typing. Escape closes the current workspace or toggles the remote. Motion pause and reduced motion remain supported.
- Viewport-filling, not browser Fullscreen API: no browser permission or fullscreen trap. Long content can scroll, and workspaces scroll internally. On narrow screens backgrounds focus on the actual robot/dog/archive objects.

## Visual specification
Concept: generated_images/01a21890-3859-7942-bf57-dbe4afc69176/exec-320be048-e819-435e-bc91-c6470f52a3a4.png (local concept only).
Production projector: public/art/projector/projector.png, generated with ImageGen on 28 November 2026, transparent original. No real equipment ownership is implied.

Tokens: near-black #080909 screen; warm ivory #f4e7ca remote; olive #343d1d LCD; red #81251d power; existing per-world palettes. DM Sans for controls, IBM Plex Mono for display/technical objects, Kalam for cafe/home paper objects. Lucide icons. Every control and label is native HTML, not a screenshot.

Intentional adaptations from the idle concept: standby LCD says STANDBY until powered on; a close control and discreet Professional exit are added for usability; transparent projector asset differs in reel arrangement. Existing approved channel illustrations supply the seven world art directions. No extra marketing text added.

## Verification
33 Vitest tests cover prior channel behavior plus standby, remote toggle, channel wrapping, keyboard shortcuts, text-input isolation, scene close/focus restoration, direct book links, case study exit and Professional shell restoration. Browser checks and deployed evidence are recorded in the workspace deployment log. Visual review checks composition, ivory/olive palette, native controls, icon treatment, projector transparency, copy removal, phone crops and readable in-world panels. Physical Safari and hardware-device tests are not claimed.

### Visual fidelity ledger
Compared the generated concept and Browser/IAB screenshot with view_image at 1536x1024. The black full-viewport composition, warm power ring, bottom-left transparent projector, ivory tactile remote/olive LCD, seven native numbered buttons and absence of site chrome are retained. Native remote labels were enlarged for legibility. Fixed beam origin alignment and mobile scene crops. Intentional differences: STANDBY display, added hide/exit controls, different separately generated projector silhouette, responsive remote dimensions. All seven worlds keep their established palettes and artwork; their website hero introductions are absent. No remaining clipped controls or horizontal page overflow observed at the checked sizes, including 844x390 landscape.
