/**
 * Playground: experiments, interactive toys and notes.
 * Notes link to the real "design decisions" sections in each repo README.
 * Add long-form articles here when they are published (set `href` to the article).
 */
export const notes = [
  {
    title: "Why Reciprocal Rank Fusion instead of a weighted blend",
    excerpt: "BM25 scores have no fixed range; cosine sits between −1 and 1. RRF only uses ranks, so it needs no normalisation or weight tuning before you have labelled data.",
    repo: "rag-document-qa",
    anchor: "#design-decisions",
    tag: "Retrieval",
  },
  {
    title: "Guardrails belong in the parser, not the prompt",
    excerpt: "Telling a model \"only write SELECT\" is not a control. Validating the SQL syntax tree and opening the database read-only is.",
    repo: "llm-text-to-sql-agent",
    anchor: "#guardrails",
    tag: "LLM safety",
  },
  {
    title: "The completed-week rule",
    excerpt: "Usage dated by week start leaks up to six days of the future into a churn feature. It's the most common silent leak in churn models — so it gets its own test.",
    repo: "churnguard-ai",
    anchor: "#design-decisions",
    tag: "ML",
  },
  {
    title: "Flag, don't drop",
    excerpt: "Validation lives in an intermediate dbt model with a rejection reason per row, so every raw row reconciles: raw = fact + rejected.",
    repo: "modern-data-stack-airflow-dbt",
    anchor: "#design-decisions",
    tag: "Data quality",
  },
  {
    title: "Effectively-once from an at-least-once sink",
    excerpt: "foreachBatch can replay a micro-batch after a crash. Idempotent upserts keyed on the window make the replay harmless.",
    repo: "realtime-ecommerce-streaming-pipeline",
    anchor: "#design-decisions",
    tag: "Streaming",
  },
  {
    title: "AI that cannot invent numbers",
    excerpt: "Every number in the comp copilot's answer must match a number in the rep's statement — otherwise it falls back to a grounded template.",
    repo: "sales-incentive-compensation-analytics",
    anchor: "#comp-analyst-copilot-ai",
    tag: "AI guardrails",
  },
];

/** AE_CORE payout curve from SalesComp360's plan book (attainment → payout factor). Below 50% pays 0. */
export const aeCoreCurve: [number, number][] = [
  [0.5, 0.25],
  [1.0, 1.0],
  [1.25, 1.75],
  [1.5, 2.1],
  [2.0, 2.4],
];

export const explorations = [
  "Evaluating text-to-SQL with real LLMs against a gold question set",
  "Uplift modelling for retention — targeting who a play actually changes",
  "Lakehouse table formats (Iceberg) on object storage for the dbt stack",
  "Groundedness scoring for RAG answers",
];
