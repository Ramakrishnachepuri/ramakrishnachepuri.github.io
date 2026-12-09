# Project catalog and categories

Every project on the site comes from one list, `projects` in `content/projects.ts`.
The project categories come from one list, `expertise` in `content/categories.ts`.
Every project list, filter, count, heading, description and breadcrumb is worked out from these two
lists, so you never update a number or a page by hand.

## The categories

| Id | Label | Page | What belongs here |
|---|---|---|---|
| `all` | All Projects | `/work/` | Every project (nothing to tag) |
| `data-engineering` | Data Engineering | `/work/category/data-engineering/` | Pipelines, ETL or ELT, streaming, warehouses, ingestion |
| `ai-genai` | AI & GenAI | `/work/category/ai-genai/` | Anything that uses an LLM, RAG, an agent or machine learning, or an AI product concept |
| `bi-analytics` | BI & Analytics | `/work/category/bi-analytics/` | Tableau or Power BI dashboards, SQL analysis and reporting, KPI design |
| `analytics-engineering` | Analytics Engineering | `/work/category/analytics-engineering/` | Transformation and data modelling: dbt, star schemas, medallion layers, semantic or metric definitions |
| `business-analytics` | Business Analytics | `/work/category/business-analytics/` | Work that starts from a business question: churn, revenue, compensation, HR, strategy, product concepts |

## Add a project

1. Copy an entry in `content/projects.ts` and give it a unique `slug`. Its case study is `/work/<slug>/`.
2. Set `expertise` to every category that fits, judged by what the project actually does and the
   tools in its `stack`. Put the main one first: the case study's back link goes to the first category.
3. Fill in the other fields as described in the README (status, roles, repo, data note and so on).
4. Run the checks:

```bash
npm run test:unit     # every project has at least one valid category, every category has a project
npm run build && npm run check:links
npm run test:e2e      # filters, counts, URLs, back/forward and demos on desktop and mobile
```

The e2e test reads the expected counts from the catalog, so it needs no change when you add a project.

## Add or rename a category

Edit `expertise` in `content/categories.ts` (id, label, heading, description). The static page
`/work/category/<id>/` is created at build time from that list. Then tag the projects that belong in it.
The unit test fails if a category has no project.

## Older addresses that still work

- `/work/ai/`, `/work/analytics/` and `/work/data-engineering/` show AI & GenAI, BI & Analytics and Data Engineering.
- `/work/product/` lists the product concepts (projects with `category: "product"`).
- `/work/?area=<id>`, `/work/?category=<id>` and `/?area=<id>` open `/work/category/<id>/`.
- An unknown category, in a query or in `/work/category/<id>/`, opens All Projects.

## Running the e2e tests in this sandbox

```bash
unset HTTP_PROXY HTTPS_PROXY http_proxy https_proxy
export LD_LIBRARY_PATH=/workspace/.tools/libs/usr/lib/aarch64-linux-gnu PLAYWRIGHT_BROWSERS_PATH=/workspace/.tools/pw
npm run test:e2e                                               # against out/
BASE_URL=https://ramakrishnachepuri.github.io npm run test:e2e   # against the live site
```

Elsewhere, `npx playwright install chromium` once is enough.
