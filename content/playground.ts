/**
 * Playground: interactive experiments and short technical notes.
 * Notes link to the design decision sections in each repository README.
 * `area` decides where a note is shown: AI notes come first on the page.
 */
export const notes: { title: string; excerpt: string; repo: string; anchor: string; tag: string; area: "ai" | "data" }[] = [
  {
    title: "Guardrails belong in the parser, not the prompt",
    excerpt: "Telling a model to \"only write SELECT\" does not stop it. Checking the parsed SQL and opening the database in read only mode does.",
    repo: "llm-text-to-sql-agent",
    anchor: "#guardrails",
    tag: "LLM safety",
    area: "ai",
  },
  {
    title: "Why I use Reciprocal Rank Fusion",
    excerpt: "BM25 scores have no fixed range, while cosine similarity stays between −1 and 1. RRF only looks at ranks, so I do not need to normalise scores or tune weights before I have labelled data.",
    repo: "rag-document-qa",
    anchor: "#design-decisions",
    tag: "Retrieval",
    area: "ai",
  },
  {
    title: "AI that cannot make up numbers",
    excerpt: "Every number in the comp assistant's answer must match a number in the rep's statement. If even one does not match, the answer falls back to a safe template.",
    repo: "sales-incentive-compensation-analytics",
    anchor: "#comp-analyst-copilot-ai",
    tag: "AI guardrails",
    area: "ai",
  },
  {
    title: "The completed week rule",
    excerpt: "If usage is dated by the start of the week, a churn feature can see up to six days into the future. This leak is easy to miss, so it has its own test.",
    repo: "churnguard-ai",
    anchor: "#design-decisions",
    tag: "Machine learning",
    area: "ai",
  },
  {
    title: "Flag bad rows, do not drop them",
    excerpt: "Validation happens in an intermediate dbt model that gives each bad row a rejection reason. So every raw row is accounted for: raw rows equal loaded rows plus rejected rows.",
    repo: "modern-data-stack-airflow-dbt",
    anchor: "#design-decisions",
    tag: "Data quality",
    area: "data",
  },
  {
    title: "Correct results from a sink that can repeat",
    excerpt: "After a crash, foreachBatch can process the same micro batch again. Upserts keyed on the time window make that repeat harmless.",
    repo: "realtime-ecommerce-streaming-pipeline",
    anchor: "#design-decisions",
    tag: "Streaming",
    area: "data",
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
