# Ajey · Portfolio95 V2

A professional portfolio and seven-channel personal multiverse. Built as a new, independent repository; Portfolio95 remains separate.

**Live:** https://ajey95.github.io/Portfolio95-V2/

Professional Mode opens by default. Multiverse Mode places an antenna-equipped retro TV on a dark stage. Normal scrolling rotates its physical dial and tunes seven channels. Number buttons, previous/next controls and the dial itself work with touch and keyboard. Open a world to read, then explore source-linked case studies shared by both modes.

## Run

Use Node 22.12+ or Node 24 LTS.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

The configured base path is `/Portfolio95-V2/`. Vite prints the full local URL. Hash routes work on GitHub Pages without rewrite rules.

## Content

Five case studies cover ImmunoGraph MCP, DrawArch MCP, Maatla, TrolleyMakers and BioGym Arena. Each distinguishes implementation, contribution, evaluation and limitations. BioGym is labelled Planned. Maatla explicitly credits AI-assisted implementation. No invented performance metrics, credentials, family details or favourite books/dishes.

- [Content and pinned sources](docs/CONTENT-SOURCES.md)
- [Design specification and intentional adaptations](docs/DESIGN.md)
- [Learning guide](docs/LEARNING.md)
- [Verification record](docs/QA.md)
- [Project context](PROJECT_CONTEXT.md)

## Profile PDF

`public/ajey-profile.pdf` is a clearly labelled repository-based summary, not a separately supplied verified resume. It is generated from the shared data:

```sh
node scripts/export-profile.mjs
python -m pip install reportlab
python scripts/build-profile.py
```

Commit the resulting PDF when updating the public profile. The PDF script is optional build tooling; the website build needs only Node.

## Implementation

React + Vite, plain CSS, Lucide icons and locally bundled fonts. Creative Mode is lazy-loaded. No analytics, account, backend, API key, remote font calls or third-party tracking. Sound starts off. Reduced-motion preferences and the motion pause button disable ambient/static animation. The optional drum pad creates short synthesized tones only after explicit opt-in.

Images are original generated artwork, copied into the repository; the screen and all controls are native HTML. Mascots are original SVG. Cartoon/anime names are references to favourites, not licensed character artwork. Font packages include their SIL Open Font License; Lucide uses the ISC license. React, Vite and testing dependencies retain their upstream licenses.

## Deploy

GitHub Actions runs the tests, builds `dist`, uploads the artifact and deploys Pages. Repository Settings → Pages must use **GitHub Actions**. The workflow requires only the repository's short-lived `GITHUB_TOKEN` with `contents: read`, `pages: write`, and `id-token: write`.

Do not add credentials or personal files to `public/`. Everything in that folder is published. To host at a custom domain root, change Vite's `base`, the metadata URLs and the Pages domain together.

## Channel interiors (28 November 2026)

The seven worlds now have dedicated full-page layouts and nine original generated assets. Direct link: https://ajey95.github.io/Portfolio95-V2/#/creative/storybook/read

- Storybook: cloth-book shelf, illustrated open spread, six reading chapters and page controls.
- Toonverse: original CRT scene, twenty text-based favourite entries, six filters and selectable storytelling notes.
- AI Lab: navy/teal project console, three verified project selectors, real architecture and build/learning notes.
- Robotics: workshop scene, actual RFID/controller/output flow, expandable blueprint notes, roadmap and optional muted rhythm bench.
- Food: café scene, menu notes, morning/evening atmosphere and original Snack Puff.
- Family: home/dog scene, values path, public community record and Paw Pal greeting.
- Projects HQ: searchable/category-filtered archive, real diagrams, stacks, status, source links and shared case studies covering all eleven PRD areas.

See [channel requirements and fidelity ledger](docs/CHANNEL-IMPLEMENTATION.md), [world design system](docs/WORLD-DESIGN.md), and [asset provenance](docs/WORLD-ASSETS.md). Nineteen automated tests cover routing, source integrity and visitor interactions. Full-page and viewport screenshots are in `docs/qa/worlds/`.
