# Portfolio

A React and JavaScript portfolio with a WebGL sculpture, linked project previews and a standalone HTML export.

## Run locally

Use Node.js 24 and npm. From the repository root, run

    npm ci
    npm run dev

Open the URL printed by Vite.

## Customize

- Edit the name, availability and placeholder contact address in `src/data/profile.js`.
- Replace the sample entries in `src/data/projects.js` and store new homepage previews in `src/assets/projects/`. Use the existing inline imports to keep the offline export self-contained.
- Update the sample gallery introduction in `src/components/ProjectList.jsx` and the service and bio text in `src/App.jsx`.
- The animation lives in `src/components/Field.jsx`. Browsers without WebGL 2 display `src/assets/still.jpg`.
- Layout and typography live in `src/styles/`. Figtree is distributed with its license in `public/OFL.txt`.

The Linear, Astro and Vite screenshots are examples from third-party websites. Replace them with your own projects before publishing.

## Build and verify

| Command | Purpose |
| --- | --- |
| `npm run build` | Build the site in `dist/` and generate `Portfolio.html` for offline viewing. |
| `npm run preview` | Preview the production build locally. |
| `npm test` | Build, check project links and motion controls, capture responsive screenshots and report scroll timing. Requires Google Chrome. |
| `npm run format` | Format source files, scripts and tests with Prettier. |

The Playwright checks in `tests/` use local builds and mock project destinations. Screenshots go to `test-results/`. Build output, dependencies and local test results are excluded from Git.
