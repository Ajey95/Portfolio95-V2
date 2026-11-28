# Portfolio95 V2 context

## Goal and direction

Build the supplied Ajey Multiverse PRD in a new repository. Source updated technical/profile information from public GitHub repos. The owner's later visual direction overrides the light creative concept: entirely dark stage, old cartoon box TV with antennas, scroll-rotated knob and seven channels.

## Delivered implementation

- Independent React/Vite site in Ajey95/Portfolio95-V2; existing Portfolio95 untouched during this build.
- Professional default; shared project cases, filters, About/contact and generated profile PDF.
- Creative: passive scroll-tuned sticky TV, native rotary dial, seven channels with full themed interior pages, original illustrated scenes and SVG mascots, muted-by-default optional drum pad, motion pause and reduced-motion CSS.
- Hash routing supports GitHub Pages refreshes. Lazy TV/world-page imports, local fonts, no backend or secrets.
- Source register distinguishes proposals, prototypes and released tools. Maatla contribution includes AI assistance. No unverified metrics/credentials or private family details.

## Verification and hosting

- Node 24 used locally. `npm test`: 19 passed. `npm run build`: passed.
- In-app browser checks from 320px to 1536px, plus 844×390 landscape; see docs/QA.md.
- Public URL: https://ajey95.github.io/Portfolio95-V2/
- Direct TV URL: https://ajey95.github.io/Portfolio95-V2/#/creative/storybook
- GitHub Actions Pages workflow. Pages is enabled; first successful run: 46058570333.

## Maintenance

Edit `src/data/` first, update source pins, then regenerate PDF via scripts/export-profile.mjs and scripts/build-profile.py. Learning exercises and component map are in docs/LEARNING.md. The PDF is a repository-based summary, not an independently supplied resume. No current verified certificate collection was available in reviewed sources.

## Remaining optional work

Physical-device Safari checks, owner-authored current resume/certificates, a custom domain, and future content additions. These do not block the current static site. Do not promote BioGym or robot drumming plans to completed work without new evidence.


## Full channel interiors — 28 November 2026

`src/worlds/WorldPage.jsx` owns shared world navigation and focus. `ChannelContent` selects one of seven dedicated world components. `/creative/:channel/read` now opens a full page with normal scroll, rather than a modal. Previous/next worlds and teleport remain within Multiverse Mode. The TV route remains unchanged. The same five shared case studies now include goal/users, trade-offs and source-derived engineering lessons. Hardware inputs were corrected to feed STM32 before LCD/buzzer output.

Nine original generated assets and seven concept references are in the repo. Native HTML supplies all content/actions/diagrams. World palettes are explicitly scoped on the root; Storybook must have an explicit palette to outrank the base dark creative theme. Long memory-card titles wrap within 320px layouts. Current channel QA and intentional adaptations: docs/CHANNEL-IMPLEMENTATION.md. Browser screenshots: docs/qa/worlds. No physical Safari or throttled mobile performance measurement has been claimed.

## Normal-zoom TV fix — 28 November 2026

TV typography now uses the cabinet's container width, and the Explore action has a reserved bottom row. Browser checks covered all seven channels at eight viewport sizes (320–1920px wide, including short desktop and landscape phone layouts): no clipped/covered action or heading overlap. Storybook and AI Lab artwork were edited to remove moons; native moon icons were replaced. Current QA evidence is outside the repository in work/tv-zoom-fix.

## Professional visual refresh — 28 November 2026

The professional homepage replaces the circular monogram with an original transparent engineer-workspace illustration. `src/components/ProfessionalArt.jsx` shares decorative, aria-hidden Lucide stickers across project rows, skill groups, About and Contact. `src/professional.css` owns paper/forest/rust styling, desktop and mobile layout, and the illustrated homepage. Creative worlds retain their palettes and TV interaction.

The illustration is fictional decoration, not a photograph of owned equipment. No profile, project status, qualifications, source pins or evidence claims changed. Browser QA covered overview/projects/about/contact at 320, 390, 768 and 1280px, plus 1536x1024 concept review. No horizontal overflow or broken assets observed. Filters, case-study navigation and Multiverse entry/return were exercised. See docs/PROFESSIONAL-DESIGN.md for design decisions and provenance.

## Professional text contrast correction — 28 November 2026

The professional evaluation panel now explicitly pairs its light sage background with forest-green text. Previously it inherited cream text from the shared dark panel, affecting every project case study. Browser checks covered the four main professional pages and all five case studies at 1280, 390 and 320px, plus a return from the dark AI Lab to Professional mode. Computed text-color checks found no remaining below-threshold pairs in these normal states; desktop/mobile screenshots confirmed readable evaluation content. Diagram arrows and tiny project-row icon overhangs are intentional and do not clip text. This is targeted verification, not a full accessibility certification.

## Latest branch update — 28 November 2026

`simple` preserves commit e3dfc55 (all earlier TV, moon-removal, professional artwork and contrast work). New work continues on `latest`; main is unchanged. The owner explicitly replaced the PRD prohibition on franchise images: real animated cartoons, memory cards and TV stickers are wanted. The later proposal to redesign everything as paper cutouts was withdrawn; retain the approved memory-card/CRT layout.

Storybook is now one cloth-bound volume with a 3D leaf turn, six original black-and-white cartoon illustrations, native Telugu copy and a local Telugu font. Desktop has three facing spreads; phones show all six pages individually. Keyboard, touch swipe, bounded controls, optional English translation, reduced motion and pause-mid-turn recovery are implemented. The six interests remain the owner-supplied interests; no favourite book or author is invented.

Toonverse retains 19 cartoon favourites with filters and a selected CRT display. GIPHY/Tenor media and one official-channel video embed replace generic glyphs. Six transparent stickers decorate the desktop TV, four on mobile. Media/source URLs are centralized in src/data/toonMedia.js. GIFs switch to still renditions on pause, reduced motion, hidden tabs or when offscreen. External provider availability remains an external dependency; image failures retain readable titles. Roll No. 21 uses the provider's 294 KB muted video instead of its 13 MB GIF, plus a local still because Tenor's preview GIF also animates. YouTube clips require an explicit click and start muted.

Food now names chicken biryani and kaju katli, with original watercolour illustrations and Telugu labels. Family names Dolly, the owner's golden-brown retriever, with an illustrated dog greeting. AI Lab now includes the existing recorded Maatla demo link. Existing hardware architecture, roadmap, muted drum experiment, project search and source-backed case studies remain in place.

Validation: 25 Vitest tests pass. Browser checks cover all seven world routes at desktop and 320px, book leaves through the final page at 390px, title/filter/GIF-pause behavior, food atmosphere, Dolly greeting, and normal-zoom TV Explore at 320px and 1280x720. No horizontal overflow or app console errors observed. Evidence is outside the repository in work/latest-qa. Public deployment verification is recorded in the workspace deployment log.

## Corner-drag book and supplied cover — 28 November 2026

The owner supplied the Bala Bharatam image for the storybook cover and explicitly requested its removal from Toonverse. The exact supplied PNG is public/art/book/bala-bharatam-cover.png; no generated replacement or magazine video is used. The six personal-interest pages remain native Telugu text with original illustrations. Toonverse now has 19 entries, and the Gumball home sticker index was adjusted with the media list.

CurlBook uses pinned page-flip 2.0.7 soft-page geometry with pointer capture on four corners. Dragging follows the pointer, releases beyond 35% of book width complete a turn, and short/cancelled drags settle back. This reachable threshold also works on portrait phones. Buttons, keyboard and swipe remain available. BookEngine owns a cancellable, on-demand RAF loop (upstream destroy leaves its continuous loop alive), guards animation timestamps, and removes resize listeners. React templates are cloned into an engine-owned DOM island. Pause/hidden/reduced-motion settling and accessible current-page visibility are retained.

Validation: 27 tests pass, including long/short/cancelled/backward drags, input lock, pause settling, cleanup, cover identity and cartoon/media alignment. Browser verification at 1280px and 390px confirmed the supplied cover, desktop spread turn, portrait forward/backward drag, short-drag return, and the 19-entry Toonverse wall. No physical-device Safari claim. Build and GitHub Pages release evidence are recorded in the workspace log.


## Projector branch — 28 November 2026

Owner approved replacing the creative TV with a full-screen projector/remote experience on new branch `projector`, based on `latest` 859034b. Professional components/styles and its visible header/footer remain unchanged. App renders the new lazy Projector shell only in Creative mode. Old Creative/WorldPage components are retained in git but are no longer mounted by App.

Standby is a near-black projection with original film-projector artwork and native numbered remote. Keys 1-7 tune the seven existing worlds; selection hides the remote into a bottom-right control. Power returns to standby; pause/reduced motion and a Professional exit remain. Existing /read deep links still open the relevant world. No generic website header/footer or hero text appears in Multiverse. Storybook keeps the supplied Bala Bharatam cover and real corner dragging. Toonverse projects media with a horizontal favourites shelf. Lab/garage/cafe/home/archive fill the viewport with their art and expose functional scene objects opening themed, internally scrolling workspaces. Case studies retain all factual details inside the projection.

Implementation/design: src/modes/Projector.jsx, src/modes/projector.css, docs/PROJECTOR-DESIGN.md. New art: public/art/projector/projector.png. Browser QA covered desktop 1280x720 and concept-size 1536x1024, mobile 390x844 and 320x568, scene objects, project search/case-study exit, Dolly greeting, drum pads, remote/power, and a mobile book corner turn. Phone background crops were corrected to retain the dog/robot/archive. All 33 tests pass. External provider-media availability and physical Safari remain outside the verified scope. Deployment evidence lives in the workspace log.


## Inhabited projector worlds — 29 November 2026

This supersedes the preceding projector workspace-panel implementation. The owner rejected opening content in boxes. `InhabitedWorld.jsx` now renders native writing and actual scene-object interactions: lab console/books, garage workbench/drums, café dishes/lamp, Dolly/portrait/doorway and archive folders. All factual case-study sections remain available as paginated notes with source/evidence/demo links. No floating workspaces or internal scroll panels are mounted; old panel CSS was removed. Book and approved Toonverse content remain, and Professional components/styles/data were not changed.

Projection now has a dark surround, soft luminous edges, warm falloff, static film grain and vignette; the overlay cannot intercept clicks. Phones flow the artwork into a matching readable surface. Visual review corrected café text placement and dish-label contrast. 37 tests and production build pass. Desktop/mobile browser checks and concept comparison are described in docs/PROJECTOR-DESIGN.md; evidence is outside the repo in work/projector-qa. Deploy from the existing projector branch via manual pages.yml dispatch. Prior branches remain untouched.


## Visible projector and Toonverse broadcast — 29 November 2026
Owner requested both the film projector and its projected screen in the same frame, plus a sofa facing an old television with cartoons playing inside it. Creative mode now reserves a foreground area for the existing film-projector asset and a warm light beam; the entire projection remains visible while long world content scrolls within the screen. Object interactions remain in-place, without workspace panels. Professional mode is unchanged.

`ToonLounge.jsx` owns a dedicated living-room broadcast inside the projection. Two original generated backgrounds provide landscape and portrait compositions, with native media aligned to the painted CRT glass and native controls over its knob/pause switch. Starts with the verified Tom-and-Jerry-together clip. All 19 cartoons remain selectable. Automatic station changes use random 5–10 second intervals (including 360ms static), with no immediate repeat. Hold preserves the current cartoon; global motion pause, reduced motion and hidden tabs stop automatic switching and animation. Timer cleanup and interrupted transitions are tested. Updated source attribution and art prompts are in docs/TOON-LOUNGE-ASSETS.md.

Verification: 44 Vitest tests passed at implementation. Final browser/deployment evidence is recorded in the workspace deployment log. New layout rules are scoped in src/modes/cinema.css. Continue on projector; prior branches are untouched.

## Running projector and simplified TV — 29 November 2026
The owner requested a moving, realistic projector and removal of the programme dropdown and source link. RunningProjector now layers a generated stationary brass/black body with two independently rotating reels, animated film perforations, lens glow and subtle beam dust. The machine is stationary on standby; active projection respects motion pause, reduced motion and hidden-tab states. This is layered CSS/SVG animation, not a 3D simulation. Native TV tuning knob and hold button remain; all 19 cartoon media/source records remain in data. Professional mode is unchanged.

Validation: 44 tests and production build pass. Browser checks at desktop and 390px confirmed moving reel transforms against a fixed body, pause/resume, removed dropdown/source controls, no horizontal overflow, missing images or console errors. Asset prompts and provenance: docs/TOON-LOUNGE-ASSETS.md. Continue publishing from projector.

## Film changes and recorded projector audio — 29 November 2026
Remote/number-key channel changes now run a 1.1-second screen-local film transition: moving perforated leader, dark shutter closure, incoming world swap at 320ms under the closed gate, then soft focus/registration settling. The machine stays visible; its beam dips and reels accelerate. Input inside the projection is inert until settling completes. Rapid selection cancels stale timers and resolves to the latest channel. Pause, hidden tabs and reduced motion settle immediately without a transition. Direct entry is immediate.

The projector uses an actual Sankyo Sound 502 Super 8 recording by Gaelle Courtois / La Fonderie / Work With Sounds (CC BY 4.0). A local 193 KB MP3 excerpt loops quietly and rises during film changes. Sound requires an interaction, has a persisted remote mute control, and stops on pause, standby, hidden tab or Professional exit. Recording credit is available through the remote information icon and public/audio/CREDITS.txt; the removed cartoon dropdown/source link stays removed. Professional components/styles are unchanged. Implementation: useFilmChange.js, useProjectorSound.js and film-change.css. Browser QA observed screen-local film frames, audio currentTime advancing, mute/unmute, pause and standby at desktop/390px, with no relevant console errors. No physical Safari or subjective listening claim.
`nFinal checks for this revision: 53 Vitest tests passed, production build passed, and git diff --check passed. Desktop 1280x720, phone 390x844 and compact 320x568 remote/transition checks completed. Browser media playback state and time advancement were verified; subjective sound quality and physical Safari were not evaluated.
