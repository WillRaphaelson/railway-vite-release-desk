# Release Desk

A Vite and React release dashboard with browser-side routing and sample releases in `src/releases.js`.

Use Node.js 24. Run `npm ci`, then `npm run dev`. Open the home page and visit `/releases/v1-2` directly. Run `npm run build` to produce `dist/`.

Fork this repository and create a Railway Website from the fork. After it deploys, open the nested release URL and refresh it. Railway's SPA fallback serves the app shell so React Router can select the release. Enable PR Environments to preview the channel-badge change.
