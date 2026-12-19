# Gabriel Bichayda — Retro Pixel Developer Portfolio

A responsive, accessible retro-pixel developer portfolio built with **React 18 + Vite 6 + TypeScript + Tailwind CSS v3**, featuring the **Ice Blueprint & Ink** default palette (`ICE`, `POCKET`, `NAVY`, `AMBER`), self-hosted pixel fonts, Web Audio square-wave UI feedback, CRT scanline toggle, LinkedIn profile card, Experience & Education timeline, filterable Certifications & Training, and plain-text / print resume export.

## Customizing Your Content

All profile, LinkedIn, education, experience, certifications, and project data live in one typed file:

- `src/data/projects.ts`

## Local Development

```bash
npm install
npm run dev
```

Production build check (runs TypeScript strict project build + Vite bundle):

```bash
npm run build
```

## Deploying to Vercel

### Option A — GitHub + Vercel (Recommended)
1. Push this directory to a GitHub repository.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Verify the build settings (auto-detected via `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Node.js Version:** `20.x` or `22.x`
4. Click **Deploy**. Every subsequent `git push` triggers a fresh production or preview deployment automatically.

### Option B — Vercel CLI
From inside this project folder on your machine:

```bash
npm install
npm run build
npx vercel
npx vercel --prod
```
