# Verification record

28 November 2026. Frontend verification is separate from the upstream project claims described in CONTENT-SOURCES.md.

## Build and automated checks

- `npm test`: 10 tests passed in one file. The runner counts test cases, not individual assertions or browser scenarios.
- Tests cover route fallbacks, cross-mode project preservation, shareable world routes, surprise-channel boundaries, project filtering and navigation, planned-project presentation, Maatla attribution, muted drum-pad defaults, favourites filtering and pinned source records.
- `npm run build`: passed with Vite. Creative Mode is a separate lazy-loaded chunk. Initial JavaScript is approximately 81 KB gzip; creative code approximately 5 KB gzip. The generated TV artwork is approximately 2 MB and loads with Creative Mode.
- Package installation audit reported zero known vulnerabilities at build time. This is not a security certification.

## Browser checks

Used the Codex in-app browser against the real Vite app. Screenshots used the browser screenshot API; no external browser automation or synthetic screenshot composition.

- Professional overview, work, about and contact: no document horizontal overflow at 320, 390 and 768px widths, measured against `documentElement.clientWidth` to account for scrollbars.
- Case-study layout: phone, tablet and desktop; narrowed the large italic heading to prevent text-ink overflow at 320px. Architecture becomes vertical at the smallest breakpoint.
- TV: 320×700, 390×844, 768×1024, 1024×768 and 1536×1024. The desktop and 320px checks exercised all seven channel titles and their action-button bounds. A tablet width cap fixed cabinet overflow.
- Landscape: 844×390. Native 44px channel and explore buttons remain inside the viewport. The compact layout moves the action below the smaller TV.
- Normal page scrolling changed Storybook to Toonverse and rotated the knob. Direct channel buttons, knob arrow-key tuning, previous/next and surprise use the same channel state.
- Open world → project detail → change mode: selected project preserved. Returning to Creative Mode restores the last channel.
- World dialog: Escape closes it and returns focus. Reloading a direct `/creative/food/read` hash restores the Food dialog.
- Selecting the already-active mode does not reset the current channel.
- Filtering Edge & robotics leaves TrolleyMakers as the sole result.
- Drum-pad click with sound off does not enable audio. Audio opt-in state is covered by the automated interaction test; no physical speaker listening test is claimed.
- Pause motion changes the mascot's computed animation to `none`. The reduced-motion CSS rule disables animation and transition; an OS-level preference change was not performed.
- Browser console: no application errors or warnings observed during the checked flows.

## Visual comparison ledger

Concepts: `docs/design/creative-concept.png`, `professional-concept.png`, `detail-concept.png`. Concept and actual browser screenshots were inspected with `view_image`. Native comparison viewport sizes were 1536×1024 (TV), 1216×1312 (professional), and 1490×1056 (detail); the browser reserves a narrow native scrollbar.

| Point | Concept / intent | Render inspection and adjustment |
|---|---|---|
| Stage and palette | Owner's entirely dark stage, warm central TV | Near-black surrounding canvas, walnut cabinet, ivory bezel and olive screen preserved. All seven channel treatments keep the stage dark. |
| Physical object | Antennas, rectangle cabinet, rotary knob | Generated a separable TV asset; native dial overlays its blank plate. Enlarged desktop object and capped tablet width. |
| Live screen | Large readable heading and Explore action | Real HTML, not a screenshot. Desktop serif was strengthened; small-phone headings shortened after detecting a clipped action. |
| Layout | Single focal object and seven-channel rail | Centered sticky TV with numbered rail. Touch and keyboard alternatives added as required by PRD. On tiny phones rail wraps deliberately; landscape action moves outside screen. |
| Professional view | Cream/forest editorial typography, open rows | Local serif/sans pairing, thin rules, numbered project rows and a restrained monogram. Responsive document flow verified. |
| Case study | Main narrative, diagram, evidence sidebar, evaluation band | Shared case-study component preserves this hierarchy. Four meaningful architecture steps replace the concept's illustrative three-step placeholder. |
| Assets and motion | Original character art and brief tuning | Original SVG mascots replace the raster concept character per the PRD's lightweight-art preference. Brief static only on change; pause/reduced-motion support. |
| Copy and evidence | Real owner content | Above-fold copy checked against DESIGN.md. Source-backed projects replace invented concept names. Profile PDF replaces an unverified Resume link. Full world headings remain available when mobile screen headings shorten. |

The implementation follows the owner's revised TV direction and the documented design system. The generated concepts are visual references, not pixel-identical contracts for their invented content. Intentional adaptations include the native segmented mode control, concise screen subtitles, navigation wording Work, source-based profile download, more spacious professional rows, original SVG mascots, and compact-screen controls. No unresolved clipped controls or document horizontal overflow remained in the checked layouts.

## PDF and deployment

- Generated one-page `public/ajey-profile.pdf` from shared project/profile data. Rendered and visually inspected; clickable source links included. Label clearly states repository-based profile.
- New public repository: [Ajey95/Portfolio95-V2](https://github.com/Ajey95/Portfolio95-V2).
- GitHub Pages configured for GitHub Actions with HTTPS. Initial workflow ran before Pages enablement and failed at configure-pages; enablement corrected it. [Run 46058570333](https://github.com/Ajey95/Portfolio95-V2/actions/runs/46058570333) successfully deployed the implementation before final landscape/documentation updates.
- The original Portfolio95 worktree remains at `fe770492d274bee0309f718b5b5d643a28dccf04`.

Limits: Chromium/IAB responsive testing, not physical-device Safari testing. Upstream scientific/voice/hardware deployments were not exercised. No claim of benchmark scores or real-world accuracy is made.
