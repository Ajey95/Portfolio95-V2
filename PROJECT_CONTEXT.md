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
