/** The ten target roles. Projects reference these ids in `roles`. */
export const roles = [
  { id: "data-analyst", label: "Data Analyst" },
  { id: "senior-data-analyst", label: "Senior Data Analyst" },
  { id: "bi-engineer", label: "BI Engineer" },
  { id: "data-engineer", label: "Data Engineer" },
  { id: "senior-data-engineer", label: "Senior Data Engineer" },
  { id: "ai-data-engineer", label: "AI Data Engineer" },
  { id: "ai-engineer", label: "AI Engineer" },
  { id: "ai-product-manager", label: "AI Product Manager" },
  { id: "analytics-engineer", label: "Analytics Engineer" },
  { id: "business-analyst", label: "Business Analyst" },
] as const;

export type RoleId = (typeof roles)[number]["id"];

export const categories = [
  {
    id: "analytics",
    label: "Analytics",
    title: "Analytics",
    kicker: "Business intelligence",
    intro:
      "Dashboards, SQL analysis and commercial analytics that turn data into decisions an executive can act on — KPI reporting, customer and HR analytics, healthcare data and portfolio strategy.",
  },
  {
    id: "data-engineering",
    label: "Data Engineering",
    title: "Data Engineering",
    kicker: "Pipelines & platforms",
    intro:
      "Batch and streaming pipelines, medallion warehouses, dbt models and orchestration — built with idempotency, testing and data quality as first-class concerns.",
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    title: "Artificial Intelligence",
    kicker: "Applied AI & ML",
    intro:
      "LLM agents, retrieval-augmented generation and machine learning wired into real data stacks — with guardrails, evaluation and honest numbers.",
  },
  {
    id: "product",
    label: "Product Management",
    title: "Product Management",
    kicker: "Concept case studies",
    intro:
      "Product thinking applied to my own builds: problem discovery, personas, PRDs, roadmaps and success metrics. These are clearly labelled concept case studies — not professional product-management roles.",
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];
