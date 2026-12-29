# Portfolio

A React and JavaScript portfolio with a featured project viewer, linked project previews and a standalone HTML export.

## Run locally

Use Node.js 24 and npm. From the repository root, run

    npm ci
    npm run dev

Open the URL printed by Vite.

## Customize

- Edit the name, availability and placeholder contact address in `src/data/profile.js`.
- Edit the FORME, LuxeSpace and Mint Dental case studies in `src/data/projects.js`. Each project uses a unique hash for its detail view.
- The hero viewer in `src/components/Showcase.jsx` shares the gallery project list.
- Layout and typography live in `src/styles/`. Figtree is distributed with its license in `public/OFL.txt`.

The three projects are demos. Optional integrations are identified in their walkthroughs.

Mint Dental is a fictional clinic demo. Its homepage includes a [portrait from Pexels](https://www.pexels.com/photo/774909/).
