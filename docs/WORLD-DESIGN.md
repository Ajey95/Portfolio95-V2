# Channel design system

The channel concepts translate PRD section 5 into seven distinct full pages. They retain the existing TV entrance and professional mode. Generated artwork is decorative; every heading, book, filter, card, diagram label and action is native UI. Generated concept wording about projects is not authoritative: the pinned shared project data overrides it.

| World | Palette / typography | Composition and interaction |
|---|---|---|
| Storybook | Parchment #eee0c2, burgundy #632e36, gold; Georgia / Instrument Serif | Illustrated library hero; six cloth books; open-book detail spread with labelled previous/next pages; Telugu source link. |
| Toonverse | Warm paper #f4e9cd, cobalt #304dc1, coral, yellow; Kalam / DM Sans | Retro illustrated hero; filters; sticker/ticket memory wall; selected title's storytelling note. |
| AI Lab | Navy #101c28, teal #82d2ca; DM Sans / IBM Plex Mono | Illustrated lab hero; project selector; actual four-step architecture; build/lessons columns; source actions and learning focus. |
| Robotics | Slate #283638, copper #ce9565; monospace labels / sans | Illustrated workbench; readable blueprint and project notes; roadmap; planned drummer and muted drum machine. |
| Food | Cream #f5e6ce, tomato #8f4431, coffee #52382c; menu serif / Kalam | Café hero and illustration; atmospheric morning/evening choice; menu-style personal notes; gentle steam and Snack Puff. |
| Family | Cream #f3efdf, sage #4d6b50, orange #d7945e; gentle serif / sans | Home/dog illustration; values path; public community note; Paw Pal greeting interaction. |
| HQ | Paper #eeeade, navy #24363b, teal, orange; serif / sans | Project archive, filters/search, two-column project files with real diagrams, stacks and source actions; separate planned work. |

## Shared chrome

Global wordmark, visible mode toggle and motion control. World bar has Back to TV, full world name and contact action. Seven-channel navigation is visible and keyboard accessible; it wraps on phones. Bottom previous/next and surprise controls remain within Creative Mode. All controls minimum 44px where practical.

## Responsive and motion contract

At mobile width, hero text precedes illustration, reading spreads become stacked pages, diagram nodes stack with directional arrows, galleries reduce columns, and controls wrap. No decorative sprite covers content. Each world has at most three ambient elements. Disable decorative animation for reduced motion, explicit pause, or hidden document. Asset images have explicit dimensions; only the active world's images load, and downstream art is lazy-loaded.

## Copy inventory

Full world names and headings follow the PRD. Storybook shelf labels: Fantasy, Thriller, Adventure, Romance, Old books, Telugu roots. Toon filters: All, Anime, Classic cartoons, Adventure, Comedy, Action. Project statuses and content derive from src/data/projects.js. Food atmosphere controls are Morning and Evening, not favourite-dish controls. Robot drummer is always labelled Future build idea / Planned. Personal title/food/family details not supplied by the owner are not invented.

Concept references live in docs/design/worlds. Original generated assets live in public/art/worlds. The final fidelity and PRD traceability checks are recorded in docs/CHANNEL-IMPLEMENTATION.md.
