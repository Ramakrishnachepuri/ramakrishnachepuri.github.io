/**
 * "My Story" content. Written only from facts provided — edit to add your own voice and specifics.
 */
export const storyIntro =
  "I didn't start in data. I started in a lab. Each step since — from biotechnology to business development, analytics, data engineering and now AI — added a way of seeing problems that I still use every day.";

export const chapters = [
  {
    id: "biotechnology",
    label: "01",
    title: "Biotechnology",
    lesson: "Rigor",
    body:
      "A Bachelor's in Biotechnology taught me to form a hypothesis, control the variables and trust evidence over opinion. That habit — test it, measure it, prove it — is the same one I bring to a pipeline or a model today.",
  },
  {
    id: "business-development",
    label: "02",
    title: "Business Development",
    lesson: "Context",
    body:
      "Working in genomics on reporting, product and business development put me next to customers and revenue. I learned that the best analysis answers the question the business is actually asking — and that a number nobody trusts changes nothing.",
  },
  {
    id: "business-analytics",
    label: "03",
    title: "Business Analytics",
    lesson: "Clarity",
    body:
      "A Master's in Business Analytics at The University of Texas at Dallas gave me the statistics, SQL and visual storytelling to turn data into decisions — and the discipline to define a metric before computing it.",
  },
  {
    id: "data-engineering",
    label: "04",
    title: "Data Engineering",
    lesson: "Scale",
    body:
      "In enterprise analytics across biotech, life sciences, precision instruments and insurance, I moved down the stack to where data is integrated, modelled and governed — ETL, warehousing, Snowflake, Databricks and PySpark — because reliable insight needs reliable foundations.",
  },
  {
    id: "ai",
    label: "05",
    title: "Artificial Intelligence",
    lesson: "Leverage",
    body:
      "Now I build AI on top of those foundations: agents that query warehouses safely, retrieval systems that cite their sources, models that explain themselves. AI is only as good as the data and the guardrails underneath it — that's where my whole path comes together.",
  },
] as const;

export const perspective = [
  { title: "Scientist", text: "Hypotheses, controls and evidence. I measure before I claim." },
  { title: "Commercial", text: "Revenue, customers and incentives. I start from the business question." },
  { title: "Engineer", text: "Pipelines, tests and guardrails. I build things that keep working." },
];
