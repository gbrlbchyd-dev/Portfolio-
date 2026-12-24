# Portfolio Rules
- Stack: React 18, Vite 6, TypeScript (strict), Tailwind CSS v3. Do not install packages or switch CSS frameworks.
- Palette: Use existing tokens in `tailwind.config.ts` (Ice Blueprint & Ink: ICE, POCKET, NAVY, AMBER). Do not introduce arbitrary hex colors unless asked.
- Content: All profile, LinkedIn, education, experience, project, and certification data lives in `src/data/projects.ts`. Do not duplicate content inside components.
- Deploy: Cloudflare Workers (`wrangler.jsonc`) is primary; do not modify `vercel.json` or `worker/` unless asked.
- Verification: Do not run `npm run build` or deploy commands unless explicitly requested.
- Output: Edit only the requested function/array/selector. Return minimal diffs or changed lines only—skip explanations and summaries.
