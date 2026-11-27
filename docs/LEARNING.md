# Learn by changing one thing at a time

The owner asked for the complete V2 build. The PRD's suggested milestone pauses are recorded as learning exercises here rather than treated as additional commands to stop implementation.

| Milestone | Read | Try |
|---|---|---|
| 0. Run the project | package.json, index.html, vite.config.js | Run the dev server and explain the production base path. |
| 1. HTML and accessibility | App.jsx | Tab through the page. Explain why links and buttons have different roles. |
| 2. Data and provenance | data/projects.js | Trace one claim back to a pinned README. |
| 3. CSS system | styles.css | Change one colour token and inspect both modes. |
| 4. React composition | Professional.jsx, ProjectList.jsx | Explain props, rendering and shared data. |
| 5. Navigation | navigation.js | Open a deep link, refresh it and use Back. Explain hash routes. |
| 6. State | ProjectList.jsx | Add a category in data and observe the filter options. |
| 7. Creative shell | Creative.jsx | Identify the image, native screen text and native rotary knob. |
| 8. Scroll animation | Creative.jsx trackRange / scroll effect | Explain the mapping from scroll fraction to channel and dial angle. |
| 9. Accessible world pages | worlds/WorldPage.jsx | Open a world, check title focus, use direct channel links and return to the TV. |
| 10. Optional audio | worlds/DrumPad.jsx | Explain why audio begins only after user opt-in. |
| 11. Verification | src/test/portfolio.test.jsx, docs/QA.md | Break a route intentionally, see the test fail, then restore it. |
| 12. Deployment | .github/workflows/pages.yml | Explain build, artifact upload and Pages deployment. |

## How the TV works

A tall document section contains one sticky stage. Normal scroll position is divided by the available travel distance. A clamped fraction from 0 to 1 controls 288 degrees of knob rotation. Rounding that fraction times six selects one of seven channels. Scroll events are passive; work is scheduled once per animation frame. There is no wheel interception, scroll lock or continuous JavaScript rendering loop.

Direct channel buttons also scroll to the corresponding position. The hash is replaced during tuning so a long wheel gesture does not create hundreds of browser history entries. Opening a world navigates to a full themed page. Its title receives focus, normal document scroll stays available, and Back to the TV restores the current channel. Project details leave the TV and use the same data and component as Professional Mode.

## Architecture

```text
src/data/* ──┬── Professional ── ProjectList ── ProjectDetail
            └── Creative TV / WorldPage ── ChannelContent ── seven world components
navigation.js ── App (mode, route, last channel)
scripts/export-profile.mjs ── scripts/build-profile.py ── public/ajey-profile.pdf
```

Useful documentation: [React](https://react.dev/learn), [Vite](https://vite.dev/guide/), [MDN details](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details), [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).


## Change a world

1. Edit shared source-backed facts in `src/data/projects.js` / `projectInsights.js`; both modes consume them.
2. Edit personal-interest chapters, title notes and roadmaps in `src/data/worlds.js`.
3. Edit the dedicated component under `src/worlds/` and its scoped styles in `worlds.css`.
4. Keep controls native. Try keyboard page navigation, project search, or the A/S/D rhythm keys.
5. Run `npm test` and `npm run build`, then inspect 320px and desktop views. The nine channel journey tests are in `src/test/worlds.test.jsx`.

The project lessons are editorial readings of documented design, not invented first-person claims. AudioContext is created only after opt-in and a pad action; hiding the document mutes it. Root data attributes apply theme, pause and hidden-tab behavior. Small-screen diagrams stack or become numbered sequences; the hardware buttons remain controller inputs.
