/** Roles listed on each case study ("Relevant roles"). Projects reference these ids in `roles`. */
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
  { id: "healthcare-data-analyst", label: "Healthcare Data Analyst" },
] as const;

export type RoleId = (typeof roles)[number]["id"];

export const categories = [
  {
    id: "ai",
    label: "Artificial Intelligence",
    title: "Artificial Intelligence",
    kicker: "Agents, LLMs and machine learning",
    intro:
      "AI agents, LLM applications, Text-to-SQL, RAG, machine learning and predictive analytics. Each project is built on clean, well structured data, has guardrails, and says clearly what it was tested on.",
  },
  {
    id: "analytics",
    label: "Analytics",
    title: "Analytics",
    kicker: "BI and reporting",
    intro:
      "Tableau dashboards, SQL analysis, BI and business reporting, including healthcare and sales analytics. In each one I try to give a clear answer to the question the business is asking.",
  },
  {
    id: "data-engineering",
    label: "Data Engineering",
    title: "Data Engineering",
    kicker: "Pipelines and platforms",
    intro:
      "Data pipelines, warehousing, ETL, data modelling and streaming. I build pipelines that can be rerun safely and are tested at each step, so people can trust the numbers they produce.",
  },
  {
    id: "product",
    label: "Product Management",
    title: "Product Management",
    kicker: "Proposed concepts",
    intro:
      "Product ideas I wrote around my own AI and analytics prototypes. Each one covers the problem, the users, the requirements, a roadmap and how success would be measured. These are proposed concepts. They are not shipped products, and I did not do them in a product manager role.",
  },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

/**
 * Areas of expertise used by the project filter ("Explore my expertise").
 * A project can belong to more than one area: see `expertise` on each project.
 */
export const expertise = [
  { id: "data-engineering", label: "Data Engineering" },
  { id: "ai-genai", label: "AI & GenAI" },
  { id: "bi-analytics", label: "BI & Analytics" },
  { id: "analytics-engineering", label: "Analytics Engineering" },
  { id: "business-analytics", label: "Business Analytics" },
] as const;

export type ExpertiseId = (typeof expertise)[number]["id"];
