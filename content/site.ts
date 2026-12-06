/**
 * Global site configuration.
 * Contact details, links and hero copy live here, and every page reads from this file.
 */

/** The one place the contact email lives. Change it here and it updates everywhere. */
export const CONTACT_EMAIL = "ramakrishna.chepuri95@gmail.com";

export const site = {
  name: "Ramakrishna Chepuri",
  shortName: "RC",
  url: "https://ramakrishnachepuri.github.io",
  location: "Dallas, Texas",
  role: "Data & AI Consultant",
  tagline: "Analytics · Data Engineering · AI · Product",
  /** Small mono line shown top right of the header. */
  masthead: "Data & AI Consultant",
  description:
    "Ramakrishna Chepuri is a Data & AI Consultant in Dallas, Texas, working across analytics, data engineering, artificial intelligence and product management.",
  /** Set to false to hide the "Open to new opportunities" indicator. */
  openToWork: true,
  email: CONTACT_EMAIL,
  links: {
    github: "https://github.com/Ramakrishnachepuri",
    linkedin: "https://www.linkedin.com/in/ramakrishna-chepuri/",
    tableau: "https://public.tableau.com/app/profile/ramakrishna.chepuri1672/vizzes",
  },
  githubUser: "Ramakrishnachepuri",
} as const;

/** The four areas the work spans, in the order they are shown. */
export const areas = ["Analytics", "Data Engineering", "Artificial Intelligence", "Product Management"] as const;

export const hero = {
  label: "Data & AI Consultant",
  headline: "Connecting data, intelligence and business.",
  intro:
    "I'm Ramakrishna Chepuri, a Data & AI professional with experience across insurance, life sciences, biotechnology and enterprise technology. My work focuses on building reliable data solutions, uncovering meaningful insights and exploring how artificial intelligence can solve business problems.",
  caption: "Ramakrishna Chepuri · Dallas, Texas",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/work/", label: "Selected Work" },
  { href: "/experience/", label: "Experience" },
  { href: "/playground/", label: "Playground" },
  { href: "/story/", label: "My Story" },
] as const;

/** Education, newest first. */
export const education: { degree: string; school: string }[] = [
  { degree: "Master's in Business Analytics", school: "The University of Texas at Dallas" },
  { degree: "Bachelor's in Biotechnology", school: "Dr. M.G.R. Educational and Research Institute, Chennai" },
];
