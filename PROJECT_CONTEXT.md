# Portfolio95 V2 context

## Goal and direction

Build the supplied Ajey Multiverse PRD in a new repository. Source updated technical/profile information from public GitHub repos. The owner's later visual direction overrides the light creative concept: entirely dark stage, old cartoon box TV with antennas, scroll-rotated knob and seven channels.

## Delivered implementation

- Independent React/Vite site in Ajey95/Portfolio95-V2; existing Portfolio95 untouched during this build.
- Professional default; shared project cases, filters, About/contact and generated profile PDF.
- Creative: passive scroll-tuned sticky TV, native rotary dial, seven channels, readable dialogs, original SVG mascots, muted-by-default optional drum pad, motion pause and reduced-motion CSS.
- Hash routing supports GitHub Pages refreshes. Lazy Creative import, local fonts, no backend or secrets.
- Source register distinguishes proposals, prototypes and released tools. Maatla contribution includes AI assistance. No unverified metrics/credentials or private family details.

## Verification and hosting

- Node 24 used locally. `npm test`: 10 passed. `npm run build`: passed.
- In-app browser checks from 320px to 1536px, plus 844×390 landscape; see docs/QA.md.
- Public URL: https://ajey95.github.io/Portfolio95-V2/
- Direct TV URL: https://ajey95.github.io/Portfolio95-V2/#/creative/storybook
- GitHub Actions Pages workflow. Pages is enabled; first successful run: 46058570333.

## Maintenance

Edit `src/data/` first, update source pins, then regenerate PDF via scripts/export-profile.mjs and scripts/build-profile.py. Learning exercises and component map are in docs/LEARNING.md. The PDF is a repository-based summary, not an independently supplied resume. No current verified certificate collection was available in reviewed sources.

## Remaining optional work

Physical-device Safari checks, owner-authored current resume/certificates, a custom domain, and future content additions. These do not block the current static site. Do not promote BioGym or robot drumming plans to completed work without new evidence.
