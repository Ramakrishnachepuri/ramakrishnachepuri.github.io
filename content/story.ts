/** "My Story" content. */
export const storyTitle = "A journey driven by curiosity.";

export const storyIntro = [
  "My background brings together biotechnology, business development, analytics, data engineering and artificial intelligence. Working across different industries has shaped how I understand business needs, approach problems and build practical technology solutions.",
  "My experience combines scientific understanding, commercial awareness and technical expertise. I enjoy exploring how data and emerging technologies can improve business decisions and create meaningful outcomes.",
];

/** The five steps of the journey strip, in order. */
export const chapters = [
  {
    id: "biotechnology",
    title: "Biotechnology",
    body: "My bachelor's degree taught me to test ideas carefully and to trust evidence.",
  },
  {
    id: "business-development",
    title: "Business Development",
    body: "In genomics I worked with products, customers and reports, and saw what a business needs from data.",
  },
  {
    id: "business-analytics",
    title: "Business Analytics",
    body: "My master's at UT Dallas gave me statistics, SQL and the habit of defining a metric before measuring it.",
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    body: "Enterprise work in biotech, life sciences, instruments and insurance took me into data integration and modelling.",
  },
  {
    id: "ai",
    title: "Artificial Intelligence",
    body: "Now I build AI on top of that base: agents, retrieval and models that need good data and clear guardrails.",
  },
] as const;

export const perspective = [
  { title: "Scientific", text: "I check the numbers before I make a claim, and I say what a result does not show." },
  { title: "Commercial", text: "I start with the business question, the customer and the decision the work will support." },
  { title: "Technical", text: "I build pipelines, models and tests that keep working after the first demo." },
];
