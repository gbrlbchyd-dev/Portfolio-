# Gabriel Bichayda — Retro Pixel Developer Portfolio

A responsive, accessible retro-pixel developer portfolio built with **React 18 + Vite 6 + TypeScript + Tailwind CSS v3**, featuring the **Ice Blueprint & Ink** default palette (`ICE`, `POCKET`, `NAVY`, `AMBER`), self-hosted pixel fonts, Web Audio square-wave UI feedback, CRT scanline toggle, LinkedIn profile card, Experience & Education timeline, filterable Certifications & Training, and plain-text / print resume export.

## Customizing Your Content

All profile, LinkedIn, education, experience, certifications, and project data live in **`src/data/projects.ts`**, and images live in **`public/assets/`** (also update `<title>` / meta descriptions in `index.html` if you change your headline). Every commit merged to `main` automatically triggers a fresh Cloudflare Workers deployment.

### 1. Profile Picture (`PROFILE`)
1. Place a square image in `public/assets/` (e.g., `public/assets/avatar.jpg`).
2. Update `PROFILE` in `src/data/projects.ts`:
   ```ts
   avatarSrc: '/assets/avatar.jpg',
   avatarAlt: 'Portrait of Gabriel Bichayda',
   avatarIsPhoto: true, // set true for full-color photos (skips pixel tint/scaling)
   ```

### 2. Education (`EDUCATION` & `LINKEDIN_PROFILE.education`)
Update both the summary line on the LinkedIn card and the `EDUCATION` array in `src/data/projects.ts`:
```ts
export const EDUCATION: EducationEntry[] = [
  {
    id: 'university-slug',
    school: 'University Name',
    degree: 'Bachelor of Science',
    fieldOfStudy: 'Computer Science',
    period: '2021 – 2025',
    location: 'Manila, Philippines',
    honors: 'Dean’s Lister',
    activities: 'Developer Student Club',
    highlights: ['Web Engineering', 'Algorithms'],
  },
];
```

### 3. Experience (`QUEST_LOG`)
Add entries (newest first) to `QUEST_LOG` in `src/data/projects.ts`:
```ts
{
  id: 'company-slug',
  period: '2025 – Present',
  role: 'Frontend Developer',
  organization: 'Company Name',
  location: 'Remote',
  summary: 'Built accessible React & TypeScript interfaces...',
  stack: ['React', 'TypeScript', 'Tailwind CSS'],
  status: 'CURRENT', // 'CURRENT' | 'PREV'
}
```

### 4. Adding a Project (`PROJECTS`)
1. Place a `16:9` image in `public/assets/project-my-app.png`.
2. Append a `Project` entry to `PROJECTS` in `src/data/projects.ts`:
   ```ts
   {
     id: 'my-project',
     number: '04',
     title: 'MY PROJECT',
     category: 'frontend', // 'frontend' | 'systems' | 'webgl'
     year: '2026',
     description: 'Concise 1-sentence description.',
     tags: ['React', 'TypeScript'],
     thumbnail: '/assets/project-my-app.png',
     thumbnailAlt: 'Screenshot of My Project',
     thumbnailIsPhoto: true, // optional for crisp non-pixel screenshots
     demoSummary: 'Case study overview shown inside the Demo modal.',
     metrics: [
       { label: 'STACK', value: 'React 18' },
       { label: 'PERF', value: '99/100' },
       { label: 'HOST', value: 'Cloudflare' },
     ],
     architectureHighlights: ['Key engineering decision...'],
     codeUrl: 'https://github.com/gbrlbchyd-dev/my-project',
     liveUrl: 'https://my-project.example.com', // optional Live Site button in modal
   }
   ```

### 5. Certifications & Training (`CERTIFICATIONS`)
Edit `CERTIFICATIONS` in `src/data/projects.ts` with `kind: 'certification' | 'training'`, `issued`, `credentialId`, `credentialUrl` (enables the `Verify` button), and `skills`.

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

## Deploying to Cloudflare

This portfolio works out of the box on both **Cloudflare Workers (Static Assets)** (via `wrangler.jsonc`) and **Cloudflare Pages**, with `public/_headers` automatically applying cache and security headers inside `dist/`.

### Option A — Cloudflare Workers Static Assets (Recommended by Cloudflare)
1. Push this repository to `https://github.com/gbrlbchyd-dev/Portfolio-`.
2. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Import a repository**.
3. Select `gbrlbchyd-dev/Portfolio-` and confirm:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy` (reads `wrangler.jsonc` with `assets.directory = "./dist"`)
4. Deploy — or run directly from your terminal:
   ```bash
   npm install
   npm run deploy:cf
   ```

### Option B — Cloudflare Pages
1. Open **Workers & Pages** → **Create** → **Pages** → **Connect to Git** and select `gbrlbchyd-dev/Portfolio-`.
2. Set build options:
   - **Framework preset:** `Vite` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable (optional):** `NODE_VERSION` = `20` (or `22`)
3. Save and Deploy — or upload directly via CLI:
   ```bash
   npm install
   npm run deploy:cf-pages
   ```
