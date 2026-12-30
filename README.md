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

## Enquiries

Production uses the portfolio Worker and the DB binding for portfolio-enquiries. Inspect the enquiries table in D1 Studio. There is no public endpoint for listing submissions. Apply migrations only to the intended database. For local development run the following after npm ci.

    npm run build
    npx wrangler d1 migrations apply DB --local
    npx wrangler dev

The standalone HTML links to the hosted form. Vite alone serves the frontend. The Worker validates requests, limits repeated submissions, and saves each enquiry before requesting an email notification.

Set RESEND_API_KEY as a secret on the portfolio Worker. Set RESEND_FROM to an address on a verified sender domain, or use the Resend test sender with the matching account inbox. The notification_status column shows unconfigured, pending, accepted or failed. Accepted means provider acceptance only. Check D1 directly for missed notifications.

Set booking in src/data/profile.js to the public 15-minute scheduling URL when available. Until then the link requests a call by email. Add approved testimonials as review objects with quote and attribution on projects in src/data/projects.js. The reviews section stays hidden when empty.
