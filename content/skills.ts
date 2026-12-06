/**
 * Technical expertise, grouped. No percentages or progress bars by design.
 * `evidence` (optional) links a skill group to projects that show it.
 */
export const skillGroups: { title: string; skills: string[]; evidence?: string[] }[] = [
  {
    title: "Programming & databases",
    skills: ["Python", "SQL", "T-SQL", "PySpark", "DuckDB", "PostgreSQL", "SQL Server"],
    evidence: ["sql-data-analytics", "llm-text-to-sql-agent"],
  },
  {
    title: "Data engineering & architecture",
    skills: [
      "ETL / ELT",
      "Medallion architecture",
      "Dimensional modelling",
      "dbt",
      "Apache Airflow",
      "Apache Kafka",
      "Spark Structured Streaming",
      "Databricks",
      "Snowflake",
      "Data warehousing",
    ],
    evidence: ["modern-data-stack-airflow-dbt", "realtime-ecommerce-streaming-pipeline", "sql-data-warehouse"],
  },
  {
    title: "Cloud computing",
    skills: ["AWS", "Azure", "Databricks", "Snowflake", "Docker", "GitHub Actions CI/CD"],
  },
  {
    title: "Analytics & visualization",
    skills: ["Tableau", "Power BI", "KPI & executive reporting", "Exploratory data analysis", "Customer analytics", "Healthcare analytics", "Commercial / sales analytics"],
    evidence: ["salescomp360", "ecommerce-sales-dashboard"],
  },
  {
    title: "AI & machine learning",
    skills: ["LLM applications", "Retrieval-augmented generation", "Text-to-SQL agents", "Embeddings & vector search", "LightGBM", "scikit-learn", "SHAP explainability", "Model evaluation", "FastAPI", "Streamlit"],
    evidence: ["llm-text-to-sql-agent", "rag-document-qa", "churnguard-ai"],
  },
  {
    title: "Product & business strategy",
    skills: ["Problem discovery", "PRDs", "Personas", "Roadmaps & prioritisation", "Success metrics", "Business development", "Incentive compensation analytics"],
    evidence: ["churnguard-product-concept", "salescomp360-product-concept"],
  },
  {
    title: "Data governance & automation",
    skills: ["Data quality frameworks", "dbt tests", "Reconciliation & controls", "Lineage & documentation", "LLM guardrails", "CI/CD automation"],
    evidence: ["modern-data-stack-airflow-dbt", "salescomp360"],
  },
];
