/**
 * Every project on the site. Each entry becomes a card and a case-study page at /work/<slug>/.
 *
 * HONESTY RULES (keep them when you edit):
 * - Numbers in `results` must come from the repo (README, artifacts) or the dashboard itself.
 * - Projects built on synthetic data say so in `dataNote`.
 * - Product concepts use status "Concept" and are never presented as professional experience.
 *
 * To add a project: copy an entry, give it a unique `slug`, set `category`, `status`, `roles`,
 * and (optionally) `repo` — the GitHub sync then adds stars/language/last-updated automatically.
 */
import type { CategoryId, RoleId } from "./roles";

export type Status = "Completed" | "In development" | "Concept";

export type DiagramNode = { label: string; sub?: string; accent?: boolean };
export type Diagram = {
  lanes: { title: string; nodes: DiagramNode[] }[];
  /** Optional caption for a feedback loop or note shown under the diagram. */
  note?: string;
};

export type Metric = { value: string; label: string; note?: string };
export type Shot = { src: string; alt: string; caption: string; width: number; height: number };

export type ConceptDetail = {
  personas: { name: string; need: string; pain: string }[];
  requirements: { priority: "Must" | "Should" | "Could"; text: string }[];
  roadmap: { phase: "Now" | "Next" | "Later"; items: string[] }[];
  metrics: { name: string; definition: string; type: "North star" | "Input" | "Guardrail" }[];
  risks: string[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: CategoryId;
  status: Status;
  statusNote?: string;
  featured?: boolean;
  roles: RoleId[];
  /** GitHub repo name under the user's account (metadata synced at build time). */
  repo?: string;
  /** Tableau Public workbook (repoUrl + sheet) for interactive embeds. */
  tableau?: { workbook: string; sheet: string };
  /** Card / hero image (must be a real screenshot or an asset in /public). */
  image?: { src: string; alt: string; width: number; height: number };
  dataNote: string;
  overview: string;
  problem: string;
  solution: string;
  architecture?: Diagram;
  stack: string[];
  methodology: string[];
  results: Metric[];
  resultsNote?: string;
  sample?: { title: string; code: string };
  screenshots?: Shot[];
  learnings: string[];
  openItems?: string[];
  concept?: ConceptDetail;
  related?: string[];
};

const TABLEAU_PROFILE = "https://public.tableau.com/app/profile/ramakrishna.chepuri1672/viz";
export const tableauViewUrl = (workbook: string, sheet: string) => `${TABLEAU_PROFILE}/${workbook}/${sheet}`;
export const tableauEmbedUrl = (workbook: string, sheet: string) =>
  `https://public.tableau.com/views/${workbook}/${sheet}?:showVizHome=no&:embed=y&:toolbar=bottom&:tabs=no`;

export const projects: Project[] = [
  /* ───────────────────────────── ARTIFICIAL INTELLIGENCE ───────────────────────────── */
  {
    slug: "llm-text-to-sql-agent",
    title: "LLM Text-to-SQL Agent",
    tagline: "Ask the warehouse a business question in plain English — get guarded SQL, the rows and a summary.",
    category: "ai",
    status: "Completed",
    statusNote: "Pipeline complete and tested; evaluation with a real LLM is on the roadmap.",
    featured: true,
    roles: ["ai-engineer", "ai-data-engineer", "analytics-engineer", "ai-product-manager", "data-engineer"],
    repo: "llm-text-to-sql-agent",
    dataNote: "Portfolio project on a synthetic, seeded retail star schema. Not run in production.",
    overview:
      "An LLM agent that answers natural-language questions over a data warehouse. It retrieves the relevant tables, writes SQL, validates it with parser-based guardrails, runs it read-only against DuckDB, repairs its own SQL when execution fails, and summarises the result in plain English.",
    problem:
      "Business teams wait on analysts for simple questions, and naïve text-to-SQL is risky: models write valid queries with the wrong business definition (revenue that includes cancelled orders) or SQL that should never touch a database.",
    solution:
      "Retrieve only the schema a question needs, send the business glossary with every prompt so metrics are computed the way the business defines them, treat every generated query as untrusted input checked on its syntax tree, and feed database errors back to the model for a bounded retry.",
    architecture: {
      lanes: [
        { title: "Ask", nodes: [{ label: "Business question" }] },
        {
          title: "Ground",
          nodes: [
            { label: "Schema retrieval", sub: "BM25 or embeddings + FK bridge tables" },
            { label: "Prompt builder", sub: "DDL + descriptions + glossary" },
          ],
        },
        { title: "Generate", nodes: [{ label: "LLM provider", sub: "OpenAI-compatible or offline mock", accent: true }] },
        {
          title: "Verify",
          nodes: [
            { label: "SQL guardrails", sub: "sqlglot AST · allow-list · LIMIT", accent: true },
            { label: "DuckDB", sub: "read-only · no external access" },
          ],
        },
        { title: "Answer", nodes: [{ label: "Answer + SQL + rows + trace" }] },
      ],
      note: "Guardrail rejections and DuckDB errors go back to the model with its failed SQL — retried up to N times, every attempt recorded in the trace.",
    },
    stack: ["Python", "DuckDB", "sqlglot", "FastAPI", "Typer CLI", "Streamlit", "OpenAI-compatible API", "pytest", "Docker", "GitHub Actions"],
    methodology: [
      "Seeded a deterministic retail star schema (500 customers, 80 products, 5,000 orders) so every run is reproducible.",
      "Built a semantic catalog and business glossary in code — net revenue, AOV and gross margin are defined once and sent with every prompt.",
      "Implemented keyword (BM25-style) and embedding schema retrievers, then a BFS over the foreign-key graph to add the bridge tables a join needs.",
      "Wrote guardrails on the parsed syntax tree: single statement, query root only, no DDL/DML anywhere in the tree, table allow-list, blocked table functions, LIMIT injection.",
      "Opened DuckDB read-only with external access disabled as defense in depth, and covered both with tests that run bad SQL directly.",
      "Built an execution-accuracy harness: 18 business questions with hand-written gold SQL in a deliberately different style.",
    ],
    results: [
      { value: "16 / 18", label: "Execution accuracy (88.9%)", note: "Offline rule-based mock provider — measures the pipeline, not an LLM." },
      { value: "79", label: "Automated tests", note: "Guardrails, retrieval, retry loop, API, providers, evaluation." },
      { value: "7", label: "Guardrail check families", note: "Parse, single statement, query root, no DDL/DML, allow-list, blocked functions, LIMIT." },
    ],
    resultsNote: "LLM evaluation is not yet measured; the two mock misses (out-of-vocabulary phrasing, year-over-year growth) are documented in the repo.",
    sample: {
      title: "Real output · offline provider",
      code: `$ t2s ask "What is the revenue by product category?"
Tables: orders, order_items, products

Result (5 rows):
category          | net_revenue
Electronics       | 834131.42
Sports & Outdoors | 789228.15
Apparel           | 452663.82
Home & Kitchen    | 421758.71
Beauty            |  83226.04

# LIMIT 200 was injected by the guardrail`,
    },
    learnings: [
      "The most common analytics text-to-SQL failure isn't a syntax error — it's a valid query with the wrong definition. A glossary in every prompt is the cheapest fix.",
      "\"Only write SELECT\" in a prompt is not a control. AST validation plus a read-only connection is.",
      "A mock provider that speaks the same prompt protocol makes the agent loop testable in CI with no key and no flakiness.",
    ],
    openItems: ["Publish evaluation with one or two real models", "Few-shot example retrieval", "Column-level allow-list / PII masking", "Snowflake / BigQuery adapters via sqlglot"],
    related: ["rag-document-qa", "analyst-copilot-concept"],
  },
  {
    slug: "rag-document-qa",
    title: "RAG Document Q&A",
    tagline: "Ask questions about your own PDFs and Markdown — answers that cite their sources.",
    category: "ai",
    status: "Completed",
    statusNote: "Retrieval evaluated; generation-quality scoring is on the roadmap.",
    roles: ["ai-engineer", "ai-data-engineer", "data-engineer"],
    repo: "rag-document-qa",
    dataNote: "Portfolio project. The sample documents and evaluation set were written for the repo; companies and facts in them are fictional.",
    overview:
      "A retrieval-augmented generation service built the way a data pipeline should be: clear stages, swappable interfaces, settings in config and an evaluation you can measure. It runs end to end — demo and tests included — without an API key or a model download.",
    problem:
      "Teams keep knowledge in PDFs and docs that nobody can search well, and generic chatbots answer confidently without showing where the answer came from.",
    solution:
      "Boundary-aware chunking with section metadata, hybrid BM25 + dense retrieval fused with Reciprocal Rank Fusion, optional cross-encoder reranking, and generation that must cite passages — with a key-free extractive mode that can't make anything up.",
    architecture: {
      lanes: [
        { title: "Ingest", nodes: [{ label: "PDF · Markdown · TXT" }, { label: "Loaders", sub: "page + section metadata" }] },
        { title: "Prepare", nodes: [{ label: "Cleaning", sub: "unicode · hyphenation · unwrap" }, { label: "Chunking", sub: "sentence-boundary + overlap" }] },
        { title: "Index", nodes: [{ label: "Embedder", sub: "MiniLM · OpenAI · hash" }, { label: "Vector store + BM25", sub: "FAISS · Chroma · NumPy" }] },
        { title: "Retrieve", nodes: [{ label: "Hybrid search", sub: "dense + BM25" }, { label: "RRF fusion", accent: true }, { label: "Cross-encoder rerank", sub: "optional" }] },
        { title: "Answer", nodes: [{ label: "Generator", sub: "LLM or extractive", accent: true }, { label: "Answer + citations" }] },
      ],
      note: "FastAPI exposes /ingest, /query and /health; a Streamlit UI sits on top.",
    },
    stack: ["Python", "sentence-transformers", "FAISS", "Chroma", "BM25 (from scratch)", "FastAPI", "Streamlit", "pytest", "Docker"],
    methodology: [
      "Chunked along paragraph and sentence boundaries so a fact spanning a boundary lands whole in at least one chunk; Markdown split on headings first so citations read like \"runbook.md, § Backfills\".",
      "Gave every chunk a content-hash ID so re-ingesting the same file is idempotent.",
      "Implemented BM25 with the Lucene IDF (always positive, unlike the common Okapi variant on small corpora) with a regression test.",
      "Fused rankings with RRF rather than a weighted blend — no score normalisation or weight tuning before labelled data exists.",
      "Evaluated hit-rate@k and MRR@k on 24 paraphrased questions, matching relevance on content rather than chunk IDs.",
    ],
    results: [
      { value: "1.000 / 0.931", label: "Vector hit@4 / MRR", note: "MiniLM-L6-v2, 24 questions, chunk 800/120." },
      { value: "0.979", label: "MRR with cross-encoder rerank", note: "All three retrieval modes converge on this small corpus." },
      { value: "44", label: "Automated tests", note: "No network or model downloads." },
    ],
    resultsNote: "A tiny corpus (24–39 chunks) — a sanity check of the pipeline, not a benchmark. Generation quality isn't scored yet.",
    learnings: [
      "On paraphrased questions dense retrieval alone beat hybrid on MRR; hybrid earns its keep on identifiers and rare terms.",
      "Retrieve broadly, rerank narrowly: the expensive model only scores the candidates.",
      "Dependency injection (a tiny hashing embedder) keeps the whole test suite offline and fast.",
    ],
    openItems: ["Faithfulness / answer-correctness evaluation", "Incremental re-indexing and deletion", "Streaming answers", "Auth, rate limiting and tracing"],
    related: ["llm-text-to-sql-agent"],
  },
  {
    slug: "churnguard-ai",
    title: "ChurnGuard AI",
    tagline: "Churn prediction with explanations, revenue at risk, and an AI copilot that drafts the retention play.",
    category: "ai",
    status: "Completed",
    featured: true,
    roles: ["ai-engineer", "ai-data-engineer", "senior-data-analyst", "analytics-engineer", "ai-product-manager", "data-engineer"],
    repo: "churnguard-ai",
    dataNote: "Every number comes from synthetic data generated by the repo. Not run against real customers.",
    overview:
      "ChurnGuard scores every active customer's risk of cancelling in the next 30 days, explains why, converts that into expected revenue at risk, and drafts the retention play and outreach email for the team that owns the account.",
    problem:
      "Subscription revenue leaks quietly — an expired card, a champion who leaves, a run of bad support tickets. The signals are spread across billing, product and help desk, and nobody can read them for thousands of accounts.",
    solution:
      "A point-in-time-correct feature pipeline, a calibrated gradient-boosting model with per-customer SHAP drivers, a business layer that ranks by expected revenue at risk rather than probability, and an LLM that writes — but never decides — inside guardrails.",
    architecture: {
      lanes: [
        { title: "Sources", nodes: [{ label: "Customers & plans" }, { label: "Invoices & payments" }, { label: "Usage & tickets" }] },
        { title: "Warehouse", nodes: [{ label: "DuckDB raw → staging" }, { label: "Point-in-time features", sub: "24 features · 5 families" }, { label: "14 DQ checks" }] },
        { title: "Model", nodes: [{ label: "Time-based split" }, { label: "LightGBM + Platt", accent: true }, { label: "TreeSHAP drivers" }] },
        { title: "Business", nodes: [{ label: "Revenue at risk", sub: "p × MRR" }, { label: "Segments & plays" }] },
        { title: "Act", nodes: [{ label: "Retention copilot", sub: "LLM or template", accent: true }, { label: "FastAPI · Streamlit" }] },
      ],
    },
    stack: ["Python", "DuckDB", "SQL", "LightGBM", "scikit-learn", "TreeSHAP", "FastAPI", "Streamlit", "OpenAI-compatible API", "pytest", "Docker"],
    methodology: [
      "Simulated a B2B SaaS business: 4,440 customers over 24 months with hidden traits that drive both observed data and churn; injected realistic dirt for the staging layer to fix.",
      "Built monthly snapshot features where every value uses only information that existed before the snapshot — completed weeks only, CSAT only after resolution — and proved it with a mutation-tested point-in-time test.",
      "Trained on older snapshots, calibrated on the next two and tested on the four after; hyperparameters chosen on the calibration window only.",
      "Reported LightGBM side by side with a logistic-regression baseline — and said plainly where the baseline is as good.",
      "Guarded the copilot: valid JSON, length limits, no mention of churn scores, discount caps, no contact emails in prompts, deterministic fallback.",
    ],
    results: [
      { value: "49.3%", label: "Churned MRR captured in top decile", note: "Ranking by expected revenue at risk, hold-out set." },
      { value: "4.01×", label: "Top-decile lift", note: "vs 3.67× for the logistic baseline." },
      { value: "0.721", label: "ROC-AUC", note: "Baseline 0.724 — the boosted model wins on PR-AUC and lift, not AUC." },
      { value: "14 / 14", label: "Data quality checks passing" },
    ],
    resultsNote: "Synthetic hold-out set (10,734 rows, 2.97% churn). Saved revenue can only be measured with a controlled experiment on real customers.",
    learnings: [
      "Rank by expected revenue at risk, not probability: 8% on a $4,000 account outweighs 60% on a $49 one.",
      "The completed-week rule closes the most common silent leak in churn models.",
      "LLM as a writer, not a decider — the system keeps working with no key, in CI, or when the provider is down.",
    ],
    openItems: ["Uplift modelling", "Holdout-controlled retention experiments", "Rolling recalibration & drift monitoring", "dbt port of the SQL layer"],
    related: ["churnguard-product-concept"],
  },

  /* ───────────────────────────── DATA ENGINEERING ───────────────────────────── */
  {
    slug: "realtime-ecommerce-streaming-pipeline",
    title: "Real-time E-commerce Streaming Pipeline",
    tagline: "Kafka → Spark Structured Streaming → Postgres and a parquet lake, with effectively-once results.",
    category: "data-engineering",
    status: "Completed",
    featured: true,
    roles: ["data-engineer", "senior-data-engineer", "ai-data-engineer"],
    repo: "realtime-ecommerce-streaming-pipeline",
    dataNote: "Reference project on synthetic clickstream data. Numbers show what the pipeline produces, not business figures.",
    overview:
      "An end-to-end streaming pipeline for clickstream and order events. It validates and quarantines bad records, de-duplicates on event_id, handles late data with watermarks, and keeps three real-time metrics current: revenue per minute, top products and cart abandonment.",
    problem:
      "Real-time metrics are only useful if they're right: duplicates, late events and malformed records quietly corrupt dashboards, and a crash mid-batch can double-count revenue.",
    solution:
      "Bronze/silver lake layers with data-quality rules evaluated in Spark, watermark-bounded de-duplication, windowed aggregations, and idempotent upserts so a replayed micro-batch can never double-write.",
    architecture: {
      lanes: [
        { title: "Source", nodes: [{ label: "Python producer", sub: "Faker sessions · late / duplicate / malformed injection" }] },
        { title: "Messaging", nodes: [{ label: "Apache Kafka (KRaft)", sub: "6 partitions · key = session_id", accent: true }] },
        {
          title: "Stream processing",
          nodes: [
            { label: "Parse + DQ rules" },
            { label: "Watermark + dedupe", sub: "10-min watermark" },
            { label: "Windowed aggregations", sub: "tumbling · session windows", accent: true },
          ],
        },
        { title: "Lake", nodes: [{ label: "Bronze events", sub: "all records + dq_errors" }, { label: "Silver events", sub: "valid, de-duplicated" }] },
        { title: "Serving", nodes: [{ label: "PostgreSQL gold", sub: "revenue · products · sessions" }, { label: "DQ batch metrics" }] },
      ],
      note: "File sinks are exactly-once via Spark's metadata log; Postgres sinks use idempotent upserts keyed on window or batch.",
    },
    stack: ["Python", "Apache Kafka 3.8 (KRaft)", "PySpark 3.5 Structured Streaming", "RocksDB state store", "PostgreSQL 16", "Parquet", "Docker Compose", "pytest", "GitHub Actions"],
    methodology: [
      "Defined an event contract keyed by session_id so each session stays ordered within a partition.",
      "Simulated a funnel (view → cart → checkout → purchase) with drop-off and deliberate fault injection.",
      "Ran six streaming queries with explicit output modes and delivery guarantees, documented in a table.",
      "Implemented DQ rules in both Spark and pure Python, with quarantine and per-batch metrics.",
      "Wrote an end-to-end streaming test and a local demo that reuses the production wiring without Kafka.",
    ],
    results: [
      { value: "119 / 24,672", label: "Bad records caught and quarantined", note: "Five DQ rules across 15 micro-batches (30 simulated minutes)." },
      { value: "6", label: "Streaming queries with stated delivery guarantees", note: "Exactly-once file sinks; idempotent upserts for Postgres." },
      { value: "55.45%", label: "Cart abandonment computed", note: "2,500 sessions closed by the watermark." },
    ],
    resultsNote: "From one local `make demo` run (seed 42) on synthetic data.",
    sample: {
      title: "Real output · make demo",
      code: `cart abandonment (sessions closed by the watermark)
sessions_closed=2500  with_cart=1028  purchased=473
abandoned=570  abandonment_rate=0.5545

data quality (15 micro-batches)
total_records=24672  invalid_records=119
errors_by_rule: invalid_event_time=23 invalid_event_type=19
  malformed_json=23 missing_user_id=28 negative_price=26`,
    },
    learnings: [
      "foreachBatch is at-least-once — idempotent upserts are what make the result effectively-once.",
      "Watermarks are a business decision as much as a technical one: they decide when a session is 'closed'.",
      "A no-Kafka local harness that reuses the real query wiring keeps tests honest.",
    ],
    related: ["modern-data-stack-airflow-dbt"],
  },
  {
    slug: "modern-data-stack-airflow-dbt",
    title: "Modern Data Stack: Airflow + dbt",
    tagline: "Idempotent, backfill-safe ELT over ~3M real NYC taxi trips a month, tested at every layer.",
    category: "data-engineering",
    status: "Completed",
    roles: ["data-engineer", "senior-data-engineer", "analytics-engineer", "bi-engineer"],
    repo: "modern-data-stack-airflow-dbt",
    dataNote: "Runs on the public NYC TLC yellow taxi trip records (real public data). Local runs, not a benchmark.",
    overview:
      "A batch ELT pipeline over the public NYC TLC trip records. Each month is extracted, loaded raw into DuckDB, modelled with dbt into a star schema, tested, and summarised in a data-quality report. Airflow orchestrates one month per DAG run; the same code runs as a CLI and in CI.",
    problem:
      "Monthly public data arrives late, changes schema over the years and contains refunds and bad records. Pipelines that silently drop rows or double-load on retry erode trust in every downstream number.",
    solution:
      "One month = one partition = one DAG run, end to end. Partition overwrite instead of merge, schema-drift mapping at load, a flag-don't-drop validation layer, and a DQ report that reconciles every row.",
    architecture: {
      lanes: [
        { title: "Source", nodes: [{ label: "NYC TLC parquet", sub: "monthly, public CDN" }, { label: "Zone lookup", sub: "dbt seed" }] },
        { title: "Airflow DAG", nodes: [{ label: "wait_for_source", sub: "sensor · reschedule" }, { label: "extract", sub: "atomic download" }, { label: "load_raw", sub: "partition overwrite", accent: true }] },
        { title: "dbt", nodes: [{ label: "seed → run → test", sub: "--vars month", accent: true }] },
        { title: "DuckDB warehouse", nodes: [{ label: "raw → staging" }, { label: "intermediate", sub: "DQ flags · rejection_reason" }, { label: "marts", sub: "fct_trips · dims · daily revenue" }] },
        { title: "Quality", nodes: [{ label: "DQ report", sub: "markdown + JSON" }] },
      ],
    },
    stack: ["Apache Airflow 2.10", "dbt-core", "dbt-duckdb", "DuckDB", "Python", "Docker Compose", "PostgreSQL (Airflow metadata)", "pytest", "GitHub Actions"],
    methodology: [
      "Made source_month the partition key everywhere: landing file, raw delete/insert, dbt var and incremental unique_key.",
      "Used delete+insert incremental strategy so a corrected re-publish replaces a month entirely.",
      "Mapped drifting source columns case-insensitively onto a fixed raw contract.",
      "Recorded the first rule each rejected row failed — duplicate, outside file month, invalid duration, negative amount, missing zone.",
      "Layered tests: generic dbt tests, custom generic and singular tests, and a pipeline DQ report that fails the task on a failed check.",
      "CI runs the full dbt project on a committed 5,018-row sample, then re-runs the month to prove row counts don't change.",
    ],
    results: [
      { value: "2,964,624", label: "Raw rows reconciled · Jan 2024", note: "2,926,968 in fct_trips + 37,656 rejected (1.27%)." },
      { value: "3,007,526", label: "Raw rows reconciled · Feb 2024", note: "2,966,758 + 40,768 rejected (1.36%)." },
      { value: "64 / 64", label: "dbt tests passing", note: "Both months." },
    ],
    resultsNote: "Re-running January produced identical row counts; loading February appended without touching January.",
    sample: {
      title: "Real output · DQ report 2024-01",
      code: `| Check                        | Result | Detail                                     |
|------------------------------|--------|--------------------------------------------|
| row_reconciliation           | pass   | raw 2964624 = fct 2926968 + rejected 37656 |
| reject_rate_within_threshold | pass   | reject rate 1.27% (threshold 10%)          |
| dbt_tests_passed             | pass   | 0 failing/erroring dbt tests               |`,
    },
    learnings: [
      "Flag, don't drop: validation in SQL with a rejection reason makes every row reconcilable.",
      "catchup=False plus explicit backfills means history never loads by surprise.",
      "One code path for Airflow, CLI and CI removes a whole class of 'works in the DAG' bugs.",
    ],
    openItems: ["Snowflake / BigQuery dbt target", "Object storage + Iceberg", "Source freshness alerting", "BI layer on the revenue mart"],
    related: ["sql-data-warehouse", "realtime-ecommerce-streaming-pipeline"],
  },
  {
    slug: "sql-data-warehouse",
    title: "SQL Data Warehouse (Medallion)",
    tagline: "A modern SQL Server warehouse: ERP + CRM sources through bronze, silver and gold into a star schema.",
    category: "data-engineering",
    status: "Completed",
    roles: ["data-engineer", "senior-data-engineer", "bi-engineer", "analytics-engineer"],
    repo: "SQL-Data-Warehouse-Project",
    dataNote: "Portfolio project on sample ERP and CRM CSV extracts.",
    overview:
      "A data warehousing and analytics solution in SQL Server that consolidates sales data from two source systems — ERP and CRM — into a single, analysis-ready star schema using the medallion architecture.",
    problem:
      "Sales data split across an ERP and a CRM, with quality issues in both, can't support reliable reporting until it's integrated into one model.",
    solution:
      "Bronze stores raw extracts as-is, silver cleanses, standardises and normalises, and gold models business-ready fact and dimension tables — with documented quality checks on silver and gold and a data catalog.",
    architecture: {
      lanes: [
        { title: "Sources", nodes: [{ label: "CRM CSVs", sub: "customers · products · sales" }, { label: "ERP CSVs", sub: "customers · locations · categories" }] },
        { title: "Bronze", nodes: [{ label: "Raw tables", sub: "bulk load procedure" }] },
        { title: "Silver", nodes: [{ label: "Cleansed & standardised", sub: "load procedure", accent: true }] },
        { title: "Gold", nodes: [{ label: "Star schema", sub: "facts + dimensions (views)", accent: true }] },
        { title: "Consume", nodes: [{ label: "SQL analytics & reporting" }] },
      ],
      note: "Quality checks run on the silver and gold layers; the gold model is documented in a data catalog.",
    },
    stack: ["SQL Server", "T-SQL", "Stored procedures", "Medallion architecture", "Dimensional modelling"],
    methodology: [
      "Designed bronze, silver and gold layers with DDL scripts per layer.",
      "Loaded bronze from six CSV extracts with a stored procedure; transformed into silver with a second procedure.",
      "Modelled gold as fact and dimension objects for analytical queries.",
      "Wrote quality-check scripts for silver and gold and a data catalog for stakeholders.",
    ],
    results: [],
    learnings: [
      "Integrating two systems is mostly a data-quality problem; standardise early, in silver.",
      "Documenting the gold model is what makes a warehouse usable by analysts.",
    ],
    related: ["sql-data-analytics", "modern-data-stack-airflow-dbt"],
  },

  /* ───────────────────────────── ANALYTICS ───────────────────────────── */
  {
    slug: "salescomp360",
    title: "SalesComp360",
    tagline: "Sales incentive compensation and commercial-performance analytics for a life-sciences company.",
    category: "analytics",
    status: "Completed",
    featured: true,
    roles: ["senior-data-analyst", "data-analyst", "business-analyst", "analytics-engineer", "bi-engineer", "senior-data-engineer"],
    repo: "sales-incentive-compensation-analytics",
    image: { src: "/images/projects/salescomp360-statement.webp", alt: "SalesComp360 rep incentive statement generated by the comp engine", width: 1200, height: 720 },
    dataNote: "Everything is fictional — \"Veridia Diagnostics\" doesn't exist; all data comes from a seeded synthetic generator.",
    overview:
      "An end-to-end incentive compensation (ICM/SPM) platform for a diagnostics company selling across the Americas. Raw ERP, CRM and HR extracts flow through a DuckDB medallion pipeline; every sale is credited to the right people; payouts are calculated from versioned plan definitions; and the results become comp-effectiveness analytics, SOX-style controls, rep statements and an AI comp-analyst copilot.",
    problem:
      "Sales comp is one of the largest controllable costs in a commercial organisation and one of the most error-prone. Every quarter the same questions come back: did we pay the right people the right amount, is the plan working, were quotas fair, and what will we owe at year end?",
    solution:
      "Effective-dated crediting in SQL, stateful payout math in tested Python, an auditable line for every payout, analytics for cost of sales, pay-for-performance and quota fairness, a back-tested liability forecast, what-if plan modelling and a copilot that can't invent numbers.",
    architecture: {
      lanes: [
        { title: "Sources", nodes: [{ label: "ERP", sub: "invoices · credit memos · FX" }, { label: "CRM / SPM", sub: "territories · splits · quotas" }, { label: "HR", sub: "reps · hierarchy · events" }] },
        { title: "Medallion (DuckDB)", nodes: [{ label: "Bronze → Silver" }, { label: "Gold credit ledger", sub: "59,795 credit rows", accent: true }, { label: "DQ gate", sub: "25 checks" }] },
        { title: "Comp engine", nodes: [{ label: "Plan book (YAML)" }, { label: "Curves · true-ups · draws · SPIFFs", accent: true }] },
        { title: "Insight", nodes: [{ label: "Analytics", sub: "CoS · P4P · fairness · forecast" }, { label: "10 SOX-style controls" }] },
        { title: "Deliver", nodes: [{ label: "Copilot", sub: "numeric grounding guardrail" }, { label: "FastAPI · Streamlit · statements" }] },
      ],
    },
    stack: ["Python", "DuckDB", "SQL", "YAML plan book", "FastAPI", "Streamlit", "OpenAI-compatible API", "pytest", "Docker", "GitHub Actions"],
    methodology: [
      "Credited every invoice line as of its crediting date: clawback window, account alignment (with a mid-year realignment), 70/30 split credit, territory-to-rep with vacancies to house, overlay and manager rollups.",
      "Proved the ledger reconciles to net invoiced revenue in the DQ gate.",
      "Calculated attainment year to date at fixed plan FX (constant currency) and paid in local currency.",
      "Stamped every payout line with run id, plan version, inputs snapshot and a human-readable explanation.",
      "Back-tested the year-end liability forecast from the Q3 close and modelled plan changes by re-running the full engine.",
    ],
    results: [
      { value: "2.52%", label: "Incentive cost of sales", note: "$2.68M payout on $106.4M net revenue." },
      { value: "0.969", label: "Pay-for-performance (Spearman)", note: "Attainment vs payout % of target." },
      { value: "−0.61", label: "Quota fairness signal", note: "Harder quota-to-potential → lower attainment." },
      { value: "−1.6%", label: "Year-end liability forecast error", note: "Forecast at Q3 close vs actual." },
    ],
    resultsNote: "Synthetic FY2026 run (seed 42), straight from artifacts/metrics.json. 85 automated tests.",
    screenshots: [
      {
        src: "/images/projects/salescomp360-statement.webp",
        alt: "Incentive compensation statement for a fictional account executive",
        caption: "A rep statement generated by the engine — every line with its calculation and line id (fictional data).",
        width: 1200,
        height: 720,
      },
    ],
    learnings: [
      "Crediting is set-based joining over effective dates — SQL's strength. Payout math is stateful — clearer as small pure Python functions.",
      "YTD cumulative settlement makes true-ups, returns and late credits self-correcting without special cases.",
      "A comp explanation with a wrong number is worse than none: every number the LLM writes must match the facts.",
    ],
    related: ["salescomp360-product-concept"],
  },
  {
    slug: "strategic-portfolio-superstore",
    title: "Strategic Business Portfolio Analysis",
    tagline: "A BCG growth-share matrix on Superstore — which manufacturers are stars, cash cows, question marks or dogs.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "senior-data-analyst", "bi-engineer", "business-analyst"],
    tableau: { workbook: "StrategicBusinessPortfolioAnalysis-Superstore", sheet: "BCGMATRIX" },
    image: { src: "/images/tableau/strategic-portfolio-superstore.webp", alt: "BCG growth share matrix dashboard in Tableau", width: 999, height: 826 },
    dataNote: "Tableau Public dashboard built on the Superstore sample dataset.",
    overview:
      "A strategy dashboard that places manufacturers on a BCG growth-share matrix for both orders and sales, with a 'years to compare' control and a ranked view of the top 20 manufacturers.",
    problem: "Category and vendor managers need to know where to invest, maintain or divest — not just who sold the most last year.",
    solution:
      "Classify each manufacturer by market share and growth rate into the four BCG quadrants, side by side for orders and sales, so the portfolio decision is visible at a glance.",
    stack: ["Tableau", "Calculated fields", "Parameters"],
    methodology: [
      "Computed market share and growth rate per manufacturer over a selectable comparison window.",
      "Mapped manufacturers into four quadrants for orders and for sales.",
      "Paired the matrix with a top-20 manufacturer ranking by orders and sales.",
    ],
    results: [],
    learnings: ["A strategy framework becomes useful when the comparison window is a control, not a constant."],
  },
  {
    slug: "ecommerce-sales-dashboard",
    title: "E-commerce Sales Dashboard",
    tagline: "Year-to-date executive view: sales, profit and orders vs prior year, by market, category and segment.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "bi-engineer", "business-analyst", "senior-data-analyst"],
    tableau: { workbook: "EcommerceSalesDashboard-RamakrishnaChepuri", sheet: "Dashboard1" },
    image: { src: "/images/tableau/ecommerce-sales.webp", alt: "E-commerce sales dashboard in Tableau", width: 1599, height: 876 },
    dataNote: "Tableau Public portfolio dashboard.",
    overview:
      "An executive YTD dashboard with KPI cards for sales, profit and order quantity against the prior year, market share by sales, category YTD vs PYTD, and month-by-month customer acquisition rank by market.",
    problem: "Leaders need a single screen that answers 'are we ahead of last year, where, and why' without digging through reports.",
    solution: "KPI cards with prior-year deltas and sparklines, a category variance view and a market acquisition bump chart, filterable by market and customer segment.",
    stack: ["Tableau", "Table calculations", "KPI design"],
    methodology: [
      "Built YTD and prior-YTD measures with variance indicators.",
      "Designed KPI cards with trend sparklines for sales, profit and quantity.",
      "Added a market-share donut, category variance bars and a customer-acquisition rank chart.",
    ],
    results: [],
    learnings: ["Executives read deltas before totals — lead with the comparison."],
  },
  {
    slug: "hr-analytics-dashboard",
    title: "HR Analytics Dashboard",
    tagline: "Attrition by department, age, education, job role and gender — on one interactive screen.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "bi-engineer", "business-analyst"],
    tableau: { workbook: "Book1_17141825808670", sheet: "HRANALYTICS" },
    image: { src: "/images/tableau/hr-analytics.webp", alt: "HR analytics attrition dashboard in Tableau", width: 1579, height: 926 },
    dataNote: "Tableau Public portfolio dashboard.",
    overview:
      "A people-analytics dashboard with headline KPIs (employee count, attrition count and rate, active employees, average age) and breakdowns of attrition by department, age group, education field, job satisfaction by role and gender.",
    problem: "HR teams need to see where attrition concentrates before they can design retention programmes.",
    solution: "KPI header plus drill-down views by department, age band, education field and role, filterable by education.",
    stack: ["Tableau", "Bins & parameters", "Dashboard design"],
    methodology: [
      "Defined attrition KPIs and an adjustable age-bin size.",
      "Built department, education-field and gender-by-age attrition views.",
      "Added a job-satisfaction matrix by job role.",
    ],
    results: [],
    learnings: ["Attrition rate without the denominator misleads — show counts and rates together."],
  },
  {
    slug: "covid-19-india-dashboard",
    title: "COVID-19 in India",
    tagline: "Healthcare analytics: cases, deaths, testing and vaccination by state, age and gender.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "bi-engineer", "business-analyst"],
    tableau: { workbook: "Covid-19inIndiaDashboardAnalysis_17142593161950", sheet: "Dashboard1" },
    image: { src: "/images/tableau/covid-19-india.webp", alt: "COVID-19 in India dashboard in Tableau", width: 1799, height: 1026 },
    dataNote: "Tableau Public dashboard on public COVID-19 data for India.",
    overview:
      "A public-health dashboard with a state map of deaths, cases over time (confirmed, cured, deaths), age and gender distributions, ICMR testing labs and testing by state, first vs second doses and doses by vaccine.",
    problem: "Pandemic data was abundant but fragmented; decision-makers needed one view across outcomes, testing and vaccination.",
    solution: "A single dashboard that links geography, demographics, testing capacity and vaccination progress, filterable by state.",
    stack: ["Tableau", "Maps", "Time series"],
    methodology: [
      "Combined case, testing and vaccination tables at state level.",
      "Built a choropleth of deaths and a cumulative time series of cases.",
      "Added demographic donuts and vaccination progress bars.",
    ],
    results: [],
    learnings: ["Healthcare dashboards need context next to counts — testing capacity changes what case numbers mean."],
  },
  {
    slug: "sql-data-analytics",
    title: "SQL Data Analytics",
    tagline: "Exploration, segmentation and reporting in pure SQL — from database discovery to customer and product reports.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "senior-data-analyst", "business-analyst", "bi-engineer"],
    repo: "sql-data-analytics-project",
    dataNote: "Portfolio project on a SQL Server gold-layer star schema (dim_customers, dim_products, fact_sales) with sample data.",
    overview:
      "A structured collection of SQL scripts for exploration, analytics and reporting: database and dimension exploration, measures, magnitude and ranking, change over time, cumulative and performance analysis, segmentation, part-to-whole and final customer and product reports.",
    problem: "Analysis that lives in ad-hoc queries can't be reviewed, repeated or trusted.",
    solution: "A numbered, repeatable sequence of analysis scripts that ends in reusable customer and product report views.",
    architecture: {
      lanes: [
        { title: "Warehouse", nodes: [{ label: "Gold star schema" }] },
        { title: "Explore", nodes: [{ label: "Database & dimensions" }, { label: "Measures & magnitude" }] },
        { title: "Analyse", nodes: [{ label: "Ranking · change over time" }, { label: "Cumulative · performance", accent: true }, { label: "Segmentation · part-to-whole" }] },
        { title: "Report", nodes: [{ label: "Customer report" }, { label: "Product report" }] },
      ],
    },
    stack: ["SQL Server", "T-SQL", "Window functions", "Date functions", "CTEs"],
    methodology: [
      "Explored schema, dimensions and measures before analysing.",
      "Used window functions for running totals, moving averages and year-over-year performance.",
      "Segmented customers and products and computed part-to-whole contributions.",
      "Packaged results into customer and product report scripts.",
    ],
    results: [],
    learnings: ["Numbering analysis steps turns a pile of queries into a reviewable method."],
    related: ["sql-data-warehouse"],
  },

  /* ───────────────────────────── PRODUCT (CONCEPTS) ───────────────────────────── */
  {
    slug: "churnguard-product-concept",
    title: "ChurnGuard as a Product",
    tagline: "Concept case study: taking a churn model from notebook to a product customer-success teams adopt.",
    category: "product",
    status: "Concept",
    roles: ["ai-product-manager", "business-analyst", "senior-data-analyst"],
    dataNote: "A concept case study written around my ChurnGuard AI prototype. Not a shipped product or a professional PM role.",
    overview:
      "If ChurnGuard AI were a product, what would it take for a customer-success team to trust it and use it every week? This concept frames the problem, users, requirements, roadmap and the metrics that would prove value.",
    problem:
      "Most churn models die after the demo: scores without reasons, lists without owners, and no way to show retention actually improved.",
    solution:
      "Position the product around a weekly call list with reasons and a drafted play, keep humans in the loop, and make measured saved MRR (via holdout experiments) the north star rather than model accuracy.",
    architecture: {
      lanes: [
        { title: "Signals", nodes: [{ label: "Billing · usage · support" }] },
        { title: "Score", nodes: [{ label: "Calibrated risk + drivers" }] },
        { title: "Prioritise", nodes: [{ label: "Revenue at risk", accent: true }] },
        { title: "Act", nodes: [{ label: "Play + drafted email", sub: "human review" }] },
        { title: "Learn", nodes: [{ label: "Holdout experiment", sub: "saved MRR", accent: true }] },
      ],
    },
    stack: ["PRD", "Personas", "Opportunity sizing", "Roadmap", "Success metrics", "Experiment design"],
    methodology: [
      "Problem discovery: mapped where churn signals live and who owns each response.",
      "Defined personas and jobs-to-be-done for CSMs, RevOps and leadership.",
      "Wrote prioritised requirements (MoSCoW) and a Now / Next / Later roadmap.",
      "Chose a north-star metric that measures business outcome, with input and guardrail metrics.",
    ],
    results: [],
    concept: {
      personas: [
        { name: "Customer Success Manager", need: "Know which accounts to call this week and what to say.", pain: "Signals scattered across billing, product and help desk." },
        { name: "RevOps / Billing lead", need: "Catch involuntary churn — failed payments, unpaid invoices — early.", pain: "Finds out at cancellation." },
        { name: "VP Customer Success", need: "See MRR at risk by segment and prove the team's impact.", pain: "Can't separate saved revenue from accounts that would have stayed anyway." },
      ],
      requirements: [
        { priority: "Must", text: "Weekly ranked list by expected revenue at risk, with plain-English reasons per account." },
        { priority: "Must", text: "One recommended play per account, chosen only from drivers the team can change." },
        { priority: "Must", text: "Drafted outreach is review-before-send; nothing is sent automatically." },
        { priority: "Should", text: "CRM write-back of tasks with an approval workflow." },
        { priority: "Should", text: "Holdout group built into every campaign to measure saved MRR." },
        { priority: "Could", text: "What-if scoring: 'if we fix the support issue, how does risk change?'" },
      ],
      roadmap: [
        { phase: "Now", items: ["Call list + reasons + drafted play (prototype exists)", "Pilot with one CS pod"] },
        { phase: "Next", items: ["CRM integration", "Holdout-controlled campaigns", "Rolling recalibration"] },
        { phase: "Later", items: ["Uplift targeting", "Time-to-churn for renewal planning"] },
      ],
      metrics: [
        { name: "Saved MRR (incremental)", definition: "Retained MRR in treated vs holdout accounts, per month.", type: "North star" },
        { name: "Weekly active CSMs", definition: "Share of CSMs who act on at least one recommended account a week.", type: "Input" },
        { name: "Play completion rate", definition: "Recommended plays marked done within 7 days.", type: "Input" },
        { name: "Calibration gap", definition: "Predicted vs observed churn rate per decile.", type: "Guardrail" },
        { name: "Unsent-draft edits", definition: "Share of drafts heavily rewritten — a proxy for copilot quality.", type: "Guardrail" },
      ],
      risks: ["Teams distrust scores without reasons", "Outreach to healthy accounts creates noise", "Model drift after pricing changes"],
    },
    learnings: [
      "The product is the weekly workflow, not the model.",
      "Measuring value needs a holdout from day one — it can't be added later.",
    ],
    related: ["churnguard-ai"],
  },
  {
    slug: "salescomp360-product-concept",
    title: "SalesComp360 as a Product",
    tagline: "Concept case study: a comp-operations product that earns trust from reps, managers and finance at once.",
    category: "product",
    status: "Concept",
    roles: ["ai-product-manager", "business-analyst", "senior-data-analyst"],
    dataNote: "A concept case study written around my SalesComp360 prototype. Not a shipped product or a professional PM role.",
    overview:
      "Incentive comp has three customers with different needs: reps want to understand their pay, managers want motivating plans, and finance wants accurate, auditable cost. This concept frames SalesComp360 as a product that serves all three.",
    problem:
      "Comp disputes, shadow spreadsheets and late surprises at year end — because the calculation is opaque to reps and hard to audit for finance.",
    solution:
      "Make every payout explainable (line-level explanations and a copilot), make the plan testable before launch (what-if modelling), and make the close auditable (controls and reconciliation).",
    architecture: {
      lanes: [
        { title: "Design", nodes: [{ label: "Plan what-if", sub: "cost before launch" }] },
        { title: "Calculate", nodes: [{ label: "Credit → payout", accent: true }] },
        { title: "Explain", nodes: [{ label: "Statements + copilot" }] },
        { title: "Control", nodes: [{ label: "Controls + disputes" }] },
        { title: "Forecast", nodes: [{ label: "Liability forecast", accent: true }] },
      ],
    },
    stack: ["PRD", "Personas", "Stakeholder mapping", "Roadmap", "Success metrics"],
    methodology: [
      "Mapped the three customer groups and the questions each asks every quarter.",
      "Prioritised requirements around trust: explainability, auditability, predictability.",
      "Defined success metrics for each group plus guardrails for accuracy.",
    ],
    results: [],
    concept: {
      personas: [
        { name: "Account Executive", need: "Understand exactly why I was paid this and what I need for the next tier.", pain: "Opaque statements; waits days for answers." },
        { name: "Sales Comp Analyst", need: "Close the quarter accurately and answer disputes fast.", pain: "Spreadsheets and manual reconciliations." },
        { name: "Finance Controller", need: "Accurate accruals and audit-ready evidence.", pain: "Year-end liability surprises." },
      ],
      requirements: [
        { priority: "Must", text: "Every payout line carries its inputs, plan version and a human-readable explanation." },
        { priority: "Must", text: "Crediting reconciles to net invoiced revenue before any payout is calculated." },
        { priority: "Must", text: "Copilot answers only with numbers present in the rep's statement." },
        { priority: "Should", text: "What-if plan modelling with cost-of-sales impact by role." },
        { priority: "Should", text: "Dispute workflow with segregation of duties." },
        { priority: "Could", text: "Manager views with row-level security." },
      ],
      roadmap: [
        { phase: "Now", items: ["Statements, controls and copilot (prototype exists)"] },
        { phase: "Next", items: ["Monthly periods", "Manager self-service views", "Warehouse-backed disputes"] },
        { phase: "Later", items: ["Plan-design assistant", "Multi-year clawbacks"] },
      ],
      metrics: [
        { name: "Disputes per 100 reps per quarter", definition: "Lower is better; measures explainability.", type: "North star" },
        { name: "Time to close", definition: "Days from period end to approved payouts.", type: "Input" },
        { name: "Copilot self-serve rate", definition: "Rep questions answered without an analyst.", type: "Input" },
        { name: "Forecast error at Q3", definition: "Projected vs actual annual payout.", type: "Guardrail" },
        { name: "Control exceptions", definition: "Open exceptions at close.", type: "Guardrail" },
      ],
      risks: ["A single wrong number destroys rep trust", "Plan changes mid-year", "Data-access sensitivity across managers"],
    },
    learnings: ["In comp, trust is the product — explainability beats features."],
    related: ["salescomp360"],
  },
  {
    slug: "analyst-copilot-concept",
    title: "Analyst Copilot",
    tagline: "Concept case study: a governed, self-serve analytics assistant for business teams.",
    category: "product",
    status: "Concept",
    roles: ["ai-product-manager", "ai-engineer", "business-analyst"],
    dataNote: "An AI product concept built on my Text-to-SQL and RAG prototypes. Not a shipped product or a professional PM role.",
    overview:
      "Business users ask the same data questions every week and wait on analysts for answers. This concept defines an assistant that answers governed questions from the warehouse and the team's documentation — and knows when to hand off to a human.",
    problem:
      "Self-serve BI still requires knowing where data lives and how metrics are defined; generic AI chat answers confidently with the wrong definitions.",
    solution:
      "Combine the Text-to-SQL agent (governed metrics, guardrails, read-only execution) with RAG over metric documentation, show the SQL and sources for every answer, and route ambiguous or high-stakes questions to an analyst.",
    architecture: {
      lanes: [
        { title: "Ask", nodes: [{ label: "Question in Slack / web" }] },
        { title: "Understand", nodes: [{ label: "Intent + clarifying question" }] },
        { title: "Answer", nodes: [{ label: "Text-to-SQL", sub: "governed metrics", accent: true }, { label: "RAG", sub: "metric docs" }] },
        { title: "Trust", nodes: [{ label: "Show SQL + sources" }] },
        { title: "Escalate", nodes: [{ label: "Hand off to analyst", accent: true }] },
      ],
    },
    stack: ["AI product strategy", "PRD", "Personas", "Evaluation design", "Success metrics"],
    methodology: [
      "Problem discovery around the analyst request queue.",
      "Defined trust requirements: transparency, governed definitions, refusal over guessing.",
      "Designed an evaluation plan before any launch: execution accuracy on a gold question set.",
    ],
    results: [],
    concept: {
      personas: [
        { name: "Business manager", need: "Quick, correct answers to recurring questions.", pain: "Waits days in the analyst queue." },
        { name: "Data analyst", need: "Spend time on deep work, not repeat requests.", pain: "Repeat questions and metric disputes." },
        { name: "Data governance lead", need: "One definition of every metric, enforced.", pain: "Shadow definitions in spreadsheets." },
      ],
      requirements: [
        { priority: "Must", text: "Read-only, allow-listed access; every query validated before it runs." },
        { priority: "Must", text: "Every answer shows its SQL, row count and the metric definition used." },
        { priority: "Must", text: "Ask a clarifying question or refuse rather than guess." },
        { priority: "Should", text: "Column-level masking for PII." },
        { priority: "Should", text: "Analyst review queue for low-confidence answers." },
        { priority: "Could", text: "Scheduled answers ('send me this every Monday')." },
      ],
      roadmap: [
        { phase: "Now", items: ["Guarded Text-to-SQL and RAG prototypes (exist)", "Gold question set from the analyst queue"] },
        { phase: "Next", items: ["Real-LLM evaluation", "Slack interface", "Clarifying questions"] },
        { phase: "Later", items: ["Warehouse adapters (Snowflake, BigQuery)", "Usage-based metric catalog improvements"] },
      ],
      metrics: [
        { name: "Correct self-served answers / week", definition: "Answers accepted without analyst correction.", type: "North star" },
        { name: "Execution accuracy", definition: "Matches gold SQL results on the evaluation set.", type: "Input" },
        { name: "Escalation rate", definition: "Share of questions routed to an analyst.", type: "Input" },
        { name: "Wrong-answer reports", definition: "User-flagged incorrect answers.", type: "Guardrail" },
      ],
      risks: ["Over-trust in fluent wrong answers", "Metric definitions drift from the catalog", "Cost and latency at scale"],
    },
    learnings: ["For AI products, the evaluation set is the spec."],
    related: ["llm-text-to-sql-agent", "rag-document-qa"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = () => projects.filter((p) => p.featured);
export const projectsByCategory = (c: CategoryId) => projects.filter((p) => p.category === c);
