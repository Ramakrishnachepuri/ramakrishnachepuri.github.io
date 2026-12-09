/**
 * The project categories used by every project list and filter on the site.
 *
 * Each project in content/projects.ts lists the categories it belongs to in `expertise`
 * (a project can be in several). Every heading, description, breadcrumb, filter and count is
 * derived from this list and that field, so add or change a category only here.
 *
 * Routes (static export, so they work on GitHub Pages with refresh and back/forward):
 *   All Projects           /work/
 *   any other category     /work/category/<id>/
 */

export const ALL_CATEGORY = "all" as const;

export const expertise = [
  {
    id: "data-engineering",
    label: "Data Engineering",
    heading: "Data Engineering projects",
    description:
      "Pipelines, warehouses, streaming and ETL. I build pipelines that can be rerun safely and are tested at each step, so people can trust the numbers they produce.",
  },
  {
    id: "ai-genai",
    label: "AI & GenAI",
    heading: "AI & GenAI projects",
    description:
      "AI agents, LLM apps, RAG, Text-to-SQL and machine learning, including MedBridge AI. Each one has guardrails and says clearly what it was tested on.",
  },
  {
    id: "bi-analytics",
    label: "BI & Analytics",
    heading: "BI & Analytics projects",
    description:
      "Tableau dashboards and SQL work for reporting and analysis. In each one I try to give a clear answer to the question the business is asking.",
  },
  {
    id: "analytics-engineering",
    label: "Analytics Engineering",
    heading: "Analytics Engineering projects",
    description:
      "Transformation and data modelling with dbt, SQL, star schemas and shared metric definitions, so every report calculates a number the same way.",
  },
  {
    id: "business-analytics",
    label: "Business Analytics",
    heading: "Business Analytics projects",
    description:
      "Analysis that starts from a business question: churn and revenue at risk, sales compensation, HR attrition, portfolio strategy and product concepts.",
  },
] as const;

export type ExpertiseId = (typeof expertise)[number]["id"];
export type CategorySlug = ExpertiseId | typeof ALL_CATEGORY;

export const allCategory = {
  id: ALL_CATEGORY,
  label: "All Projects",
  heading: "Selected work",
  description:
    "Every project I have built, across data engineering, AI, BI, analytics engineering and business analytics. Choose an area to see only those projects. Each project says what data it uses and how far along it is.",
} as const;

/** All Projects first, then each category, in the order they are shown. */
export const categoryOptions = [allCategory, ...expertise] as const;

export const isExpertiseId = (v: unknown): v is ExpertiseId => typeof v === "string" && expertise.some((c) => c.id === v);

/** Unknown or missing values fall back to All Projects. */
export const resolveCategory = (v: unknown): CategorySlug => (isExpertiseId(v) ? v : ALL_CATEGORY);

export const categoryInfo = (slug: CategorySlug) => categoryOptions.find((c) => c.id === slug) ?? allCategory;

export const categoryHref = (slug: CategorySlug) => (slug === ALL_CATEGORY ? "/work/" : `/work/category/${slug}/`);
