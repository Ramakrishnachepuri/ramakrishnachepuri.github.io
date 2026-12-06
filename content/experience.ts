/**
 * Professional experience — the single source for the /experience timeline and the homepage snapshot.
 *
 * HOW TO UPDATE
 * - Replace every value marked PLACEHOLDER (role, dates, location) with your real details.
 * - Reorder the array to put the most recent role first (the order below is a guess: Globe Life first,
 *   then the order the companies were listed).
 * - `focus` lists the areas you gave for each role. Keep it factual.
 * - Add verified outcomes to `highlights` (one sentence each). Leave it empty rather than guessing.
 */

export const PLACEHOLDER_ROLE = "Role — to be added";
export const PLACEHOLDER_DATES = "Dates — to be added";

export type Experience = {
  id: string;
  company: string;
  /** PLACEHOLDER until filled in. */
  role: string;
  /** PLACEHOLDER until filled in, e.g. "Jan 2024 — Present". */
  dates: string;
  /** Optional, e.g. "Dallas, Texas". Empty string hides it. */
  location: string;
  industry: string;
  /** One-line framing of the work, built only from the focus areas provided. */
  summary: string;
  focus: string[];
  /** Stack mentioned for this role (only what was provided). */
  stack: string[];
  /** Verified outcomes. Empty until provided. */
  highlights: string[];
};

export const experience: Experience[] = [
  {
    id: "globe-life",
    company: "Globe Life",
    role: PLACEHOLDER_ROLE,
    dates: PLACEHOLDER_DATES,
    location: "",
    industry: "Insurance",
    summary:
      "Enterprise insurance analytics and cloud data engineering — building the pipelines and BI that analysts and the business rely on.",
    focus: ["Enterprise insurance analytics", "Cloud data engineering", "ETL", "Business intelligence"],
    stack: ["Databricks", "Snowflake", "PySpark", "Python", "SQL"],
    highlights: [],
  },
  {
    id: "milliporesigma",
    company: "MilliporeSigma",
    role: PLACEHOLDER_ROLE,
    dates: PLACEHOLDER_DATES,
    location: "",
    industry: "Life sciences",
    summary:
      "Data integration, analytics and reporting on a modern data platform in a life sciences setting.",
    focus: ["Life sciences data", "Data integration", "Analytics & reporting", "Modern data platforms"],
    stack: ["Snowflake"],
    highlights: [],
  },
  {
    id: "mettler-toledo",
    company: "Mettler Toledo",
    role: PLACEHOLDER_ROLE,
    dates: PLACEHOLDER_DATES,
    location: "",
    industry: "Precision instruments",
    summary: "Data integration, ETL and data warehousing feeding business intelligence and enterprise analytics.",
    focus: ["Data integration", "ETL", "Data warehousing", "Business intelligence", "Enterprise analytics"],
    stack: [],
    highlights: [],
  },
  {
    id: "genetix-biotech",
    company: "Genetix Biotech Asia Private Limited",
    role: PLACEHOLDER_ROLE,
    dates: PLACEHOLDER_DATES,
    location: "",
    industry: "Biotechnology",
    summary: "Data integration, ETL and data warehousing feeding business intelligence and enterprise analytics.",
    focus: ["Data integration", "ETL", "Data warehousing", "Business intelligence", "Enterprise analytics"],
    stack: [],
    highlights: [],
  },
  {
    id: "xcelris-genomics",
    company: "Xcelris Genomics",
    role: PLACEHOLDER_ROLE,
    dates: PLACEHOLDER_DATES,
    location: "",
    industry: "Genomics",
    summary: "Where science met the commercial side: data reporting, product management and business development.",
    focus: ["Data reporting", "Product management", "Business development"],
    stack: [],
    highlights: [],
  },
];

export const industries = ["Insurance", "Life sciences", "Precision instruments", "Biotechnology", "Genomics"];
