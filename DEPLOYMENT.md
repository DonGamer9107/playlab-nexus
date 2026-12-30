# Deployment Guide — PLAYLAB: NEXUS

PLAYLAB: NEXUS is a 100% static client-side Vite application (`base: './'`) with **no backend and no environment variables**.

## 1. Vercel (Primary Production)
- **Live URL:** https://playlab-nexus.vercel.app/
- **Config file:** [vercel.json](./vercel.json)
- **Settings:**
  - Framework Preset: `Vite`
  - Install Command: `npm ci`
  - Build Command: `npm run build`
  - Output Directory: `dist`

## 2. GitHub Pages (Automated CI/CD)
- **Live URL:** https://dongamer9107.github.io/playlab-nexus/
- **Workflow:** [.github/workflows/deploy.yml](./.github/workflows/deploy.yml)
- **Settings:** In GitHub **Settings → Pages → Source**, select **Deploy from a branch** → `gh-pages` / `/(root)`.
- Because `vite.config.ts` sets `base: './'`, all built JS, CSS, manifest, and cover assets resolve cleanly under the `/playlab-nexus/` subpath.

## 3. Render (Static Site)
- **Blueprint file:** [render.yaml](./render.yaml)
- **Settings:**
  - Build Command: `npm ci && npm run build`
  - Publish Directory: `dist`
  - Rewrite Rule: `/*` → `/index.html`

## 4. Continuous Integration
- [.github/workflows/ci.yml](./.github/workflows/ci.yml) runs `npm ci`, `npm test`, and `npm run build` on every push and pull request to `main`.
