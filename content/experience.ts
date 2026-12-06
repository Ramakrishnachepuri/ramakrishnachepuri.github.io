/**
 * Professional experience, newest first. The single source for the /experience timeline
 * and the homepage summary.
 *
 * `role` is a portfolio role label, not an official job title (a note on the page says so).
 */

export const ROLE_LABEL = "Data Consultant";
export const ROLE_NOTE = "Note: I use Data Consultant here as a portfolio label to describe the work. It is not an official job title.";

export type Experience = {
  id: string;
  company: string;
  role: string;
  dates: string;
  industry: string;
  focus: string[];
  summary: string;
};

export const experience: Experience[] = [
  {
    id: "globe-life",
    company: "Globe Life",
    role: ROLE_LABEL,
    dates: "March 2024 – Present",
    industry: "Insurance",
    focus: ["Enterprise Analytics", "Data Engineering", "AI & Automation"],
    summary:
      "I work on enterprise data platforms at Globe Life, supporting insurance analytics, business intelligence and reporting. Most of my work is on the data engineering side. I build and maintain ETL pipelines with Databricks, PySpark, Python and SQL, and I work with data in Snowflake so that analysts and business teams can find the data they need and trust it. I also work on AI and automation, looking at how these tools can help the business once the data underneath is reliable.",
  },
  {
    id: "milliporesigma",
    company: "MilliporeSigma",
    role: ROLE_LABEL,
    dates: "July 2023 – May 2024",
    industry: "Life Sciences",
    focus: ["Life Sciences Analytics", "Data Engineering", "Data Innovation"],
    summary:
      "At MilliporeSigma I worked on data integration, analytics and reporting for life sciences business operations. I brought data from different sources together on Snowflake and worked on making it more reliable and easier to access, so that teams could do better analysis with it.",
  },
  {
    id: "mettler-toledo",
    company: "Mettler Toledo",
    role: ROLE_LABEL,
    dates: "April 2020 – July 2022",
    industry: "Precision Instruments",
    focus: ["Data Integration", "Data Warehousing", "Business Intelligence"],
    summary:
      "At Mettler Toledo I worked on enterprise data integration and data warehousing. I built ETL processes that moved and transformed data from business systems into the warehouse, and I supported the reports and BI dashboards that business teams used for analysis.",
  },
  {
    id: "genetix-biotech",
    company: "Genetix Biotech Asia",
    role: ROLE_LABEL,
    dates: "February 2018 – April 2020",
    industry: "Biotechnology",
    focus: ["Data Analytics", "Data Integration", "Business Intelligence"],
    summary:
      "At Genetix Biotech Asia I worked on data integration, reporting and analysis for a biotechnology business. I combined data from different systems through ETL, prepared reports and supported business intelligence, so that decisions were based on clear numbers.",
  },
  {
    id: "xcelris-genomics",
    company: "Xcelris Genomics",
    role: ROLE_LABEL,
    dates: "April 2017 – January 2018",
    industry: "Genomics and Life Sciences",
    focus: ["Product Management", "Business Development", "Data Reporting"],
    summary:
      "My career started at Xcelris Genomics. I worked across genomics products, business development and data reporting, and I handled customer requirements. Here I learnt how scientific products are sold and what the commercial side of a business needs from data.",
  },
];

export const industries = ["Insurance", "Life Sciences", "Precision Instruments", "Biotechnology", "Genomics"];
