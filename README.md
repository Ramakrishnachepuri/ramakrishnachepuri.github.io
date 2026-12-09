# ramakrishnachepuri.github.io

Personal portfolio of **Ramakrishna Chepuri** — Data & AI (Dallas, Texas).
Live at **https://ramakrishnachepuri.github.io** once GitHub Pages is enabled.

Built with Next.js (App Router) + TypeScript + Tailwind CSS, exported as a fully static site and deployed
to GitHub Pages by GitHub Actions. No backend, no API keys, no paid services.

---

## Quick start

Requires **Node.js 22.13 or newer** (pdfjs-dist 6 needs it; CI uses Node 22).

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # syncs GitHub/Tableau metadata, then exports the static site to out/
npm run lint         # ESLint
npm run typecheck    # TypeScript
npm run check:links  # verifies every internal link and asset in out/ resolves
npm run test:unit    # catalog checks (every project has a category, every category has a project)
npm run test:e2e     # Playwright: filters, URLs, back/forward and demos on desktop and mobile (needs out/)
```

## Dependencies

Main pinned versions (security update, 2026-12-09): `next` 15.5.29 and `eslint-config-next` 15.5.29
(latest patched 15.5 backport), `pdfjs-dist` 6.5.438 (MedBridge demo reads PDFs in the browser; its worker
`public/demo/medbridge/pdf.worker.min.mjs` is copied from `node_modules/pdfjs-dist/build/` and must be the
same version, so re-copy it whenever pdfjs-dist changes), `postcss` 8.5.34 and `sharp` 0.35.6 (forced for
Next's own copies through `overrides` in `package.json`). `npm audit` reports 0 vulnerabilities.

## Deploying (first time)

1. Push this repository to `github.com/Ramakrishnachepuri/Ramakrishnachepuri.github.io` (branch `main`).
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` (lint → typecheck → build → link check →
   deploy). It also rebuilds weekly so repo stars / last-updated dates and Tableau view counts stay current.

Because this is a *user* site (`<username>.github.io`), it is served from the domain root, so
`basePath` in `next.config.ts` is empty. (For a project site you would set `basePath: "/<repo>"`.)

---

## Where content lives

Everything you will want to edit is plain TypeScript data in `content/` — no component changes needed.

| File | What it controls |
|---|---|
| `content/site.ts` | Name, contact email (`CONTACT_EMAIL` — the only place it is set), social links, hero text, nav, education, the "Open to new opportunities" toggle |
| `content/experience.ts` | The Experience timeline (companies, role label, dates, industry, focus areas, description) |
| `content/projects.ts` | Every project and case study (cards, filters, case-study pages, architecture diagrams) |
| `content/categories.ts` | The project categories used by every filter and count (see `docs/CATALOG.md`) |
| `content/roles.ts` | The roles listed on each case study, and the original work groupings (used for card labels and `/work/product/`) |
| `content/story.ts` | My Story title, intro, the five step journey strip and How I work |
| `content/playground.ts` | Playground notes, the payout curve used by the interactive demo |
| `data/github-repos.json` | Auto-generated GitHub metadata (do not edit by hand) |
| `data/tableau-workbooks.json` | Auto-generated Tableau Public metadata (do not edit by hand) |

### Edit your experience

Open `content/experience.ts`. Each entry has the company, the portfolio role label, dates, industry,
focus areas and a short first person description. Mention tools naturally inside the description;
there are no separate tech badges.
Reorder the array so the most recent role is first.

### Add a project

1. Copy an existing entry in `content/projects.ts` and give it a unique `slug` (this becomes `/work/<slug>/`).
2. Set `expertise` to every category it belongs to, main one first (see `docs/CATALOG.md`).
   Also set `category` (`analytics` · `data-engineering` · `ai` · `product`), `status`
   (`Completed` · `Ongoing experiment` · `Proposed concept`) and the `roles` it is relevant to (ids from `content/roles.ts`).
3. If it has a public repo, set `repo: "<repo-name>"` — stars, language and last-updated are filled in by the
   build-time GitHub sync. Its README description is never shown verbatim; your own `overview` / `tagline` are the manual override.
4. If it is a Tableau Public dashboard, set `tableau: { workbook, sheet }` (from the dashboard URL
   `.../viz/<workbook>/<sheet>`) and save a screenshot under `public/images/tableau/`. The interactive embed loads only when a visitor clicks.
5. Optional: `architecture` (lanes → nodes; set `accent: true` to highlight), `results` (only numbers you can source),
   `sample` (real terminal output), `screenshots`, `learnings`, `openItems`, `related`.
6. Set `featured: true` to show it on the homepage (four look best).

Rules the site follows, worth keeping: projects on synthetic data say so in `dataNote`; product concepts use
status `Concept` and are never presented as professional experience; metrics come from the repo, not memory.

### Swap the hero visual or text

* Hero copy, caption and the burgundy signature line: `content/site.ts` → `hero`.
* The animated Data → Analytics → AI → Product composition is `components/DataToDecision.tsx`
  (pure SVG + CSS; motion stops automatically for visitors who prefer reduced motion).

### Images and the social preview

* Images live in `public/images/`. Prefer `.webp`.
* The social-share image is `public/og.png` (1200×630). To regenerate it after a text change, edit
  `scripts/og/og.html`, run `npm run build`, then `python3 scripts/og/render-og.py` (requires `pip install playwright` and
  `python3 -m playwright install chromium`).
* The logo/favicon is the RC monogram: `components/Monogram.tsx`, `app/icon.svg`, `public/rc-monogram.svg`.

## GitHub & Tableau sync

`scripts/sync-github.mjs` runs before every build. It fetches public repository metadata from the GitHub API and
public workbook metadata from Tableau Public, and writes them to `data/*.json`. If either source is unreachable
(offline, rate-limited) it keeps the committed JSON and the build continues — it never fails the build.
In GitHub Actions it uses the built-in `GITHUB_TOKEN` to avoid rate limits; no secrets are needed.

## Project structure

```
app/                 routes (home, work, work/[slug], work/category/[category], experience, playground, story)
components/          UI components (header, cards, diagrams, Tableau embed, timeline, interactive demos)
content/             all editable content
data/                synced metadata (generated)
lib/                 data helpers
public/              images, og.png, .nojekyll
scripts/             GitHub/Tableau sync, link checker, OG image renderer
.github/workflows/   GitHub Pages deployment
```

## License

Code: MIT. Content and images © Ramakrishna Chepuri.
