Portfolio site for **Nguyen Dinh Duc** (Duc Nguyen) — Brand Marketing. Built with [Next.js](https://nextjs.org) 16 (App Router, Turbopack) and TypeScript, no UI framework — hand-written CSS throughout.

All content (bio, project write-ups, case studies, images) lives in one file: `content/content.ts`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build

```bash
npm run build
```

Every route in the site prerenders as static HTML (`next build` reports every page as `○`/`●` — no server-only routes), so it deploys cleanly to any static-friendly host.

## Deploy

### Netlify

This repo includes a `netlify.toml` using the official [`@netlify/plugin-nextjs`](https://github.com/netlify/next-runtime) plugin — Netlify auto-installs it on first deploy. Two options:

- **Netlify UI**: [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import an existing project" → pick this repo from GitHub. Build command and output are already set via `netlify.toml`; no extra config needed.
- **Netlify CLI**: `npx netlify-cli deploy --build --prod` from the project root (requires `netlify login` first).

### GitHub

```bash
git remote add origin <your-repo-url>
git push -u origin master
```

Then connect the repo on Netlify (or Vercel, which also auto-detects Next.js with zero config).
