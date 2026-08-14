# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Selected visual target

- Source of truth: `../docs/ui/reference/game-table-main.png` at 1584 × 992.
- Fixed-viewport QA target: 1584 × 992 at device pixel ratio 1.
- Keep all labels, panels, buttons, seats, and states as real React UI. Only use raster assets for the atmospheric background, table surface, and avatar art.
- Visual direction: dark moonlit navy and charcoal, restrained antique gold, dense desktop command-center layout, carved wood and parchment details, no neon and no generic glass dashboard styling.
- Phaser is intentionally excluded from v1; use DOM, CSS, and SVG for the table and interaction layer.
