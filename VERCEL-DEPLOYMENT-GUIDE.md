# Portfolio Deployment Guide

This workspace is best deployed as multiple public apps, with `portfolio` acting as the main landing page.

## Recommended hosting map

### Deploy on Vercel

- `portfolio`
  - Static portfolio hub.
  - After each project is deployed, paste its public URL into `portfolio/projects-config.js`.

- `dcsa-club-portal-main`
  - Next.js app.
  - Add these environment variables in Vercel:
    - `NEXT_PUBLIC_SUPABASE_URL`
    - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`

- `inft-2202-lab-main`
  - Static Webpack frontend plus Vercel serverless API in `api/products`.
  - Add this environment variable in Vercel:
    - `MONGODB_URI`
  - The project now uses same-origin API calls instead of hardcoded `localhost`.

## Deploy somewhere else, then link back to the portfolio

- `assignment3-main`
  - This assignment depends on a Docker stack with PHP, Node, and Postgres.
  - Keep the Docker version for coursework and publish it on a container-capable platform if you want a public demo.
  - Good fit: Render, Railway, or Fly.io.

- `texual-pokedex-main`
  - This project is a Python Textual app.
  - To make it public, run the Textual Web server on a Python host and then link that URL from the portfolio.

## Suggested order

1. Deploy `dcsa-club-portal-main` to Vercel.
2. Deploy `inft-2202-lab-main` to Vercel with `MONGODB_URI`.
3. Deploy `portfolio` to Vercel.
4. Update `portfolio/projects-config.js` with each live URL.
5. Deploy `assignment3-main` and `texual-pokedex-main` to non-Vercel hosts if you want them publicly reachable.

## What changed in this workspace

- `portfolio` now uses `projects-config.js` so the modal can show real launch links and hosting status.
- `portfolio/vercel.json` marks the portfolio as a clean static Vercel deploy.
- `inft-2202-lab-main` now has Vercel serverless product endpoints in `api/products`.
- `inft-2202-lab-main` frontend now calls the current origin instead of `http://localhost:3001`.
