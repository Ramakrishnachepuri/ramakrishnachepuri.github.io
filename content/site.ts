/**
 * Global site configuration.
 * Change contact details, links and hero copy here — every page reads from this file.
 */

/** The one place the contact email lives. Change it here and it updates everywhere. */
export const CONTACT_EMAIL = "ramakrishna.chepuri95@gmail.com";

export const site = {
  name: "Ramakrishna Chepuri",
  shortName: "RC",
  url: "https://ramakrishnachepuri.github.io",
  location: "Dallas, Texas",
  tagline: "Data · Engineering · Intelligence",
  /** Small mono line shown top-right of the header (like an editorial masthead). */
  masthead: "Data & AI, end to end",
  description:
    "Ramakrishna Chepuri — Data & AI professional in Dallas, Texas, working across data engineering, analytics, artificial intelligence and business strategy.",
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

export const hero = {
  label: "DATA · ENGINEERING · INTELLIGENCE",
  headline: ["I turn complex data into clarity.", "And intelligence into impact."],
  intro: [
    "I'm Ramakrishna Chepuri, a Data & AI professional working at the intersection of data engineering, analytics, artificial intelligence and business strategy.",
    "My journey spans biotechnology, business development, enterprise analytics and modern data platforms. I enjoy solving complex business problems, building scalable systems and transforming raw information into meaningful decisions.",
  ],
  /** Large burgundy display phrase at the foot of the hero's left column. Edit freely. */
  signature: "Data to decisions.",
  signatureCaption: "From raw information to meaningful decisions.",
  caption: "Ramakrishna Chepuri · Dallas, Texas",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/work/", label: "Selected Work" },
  { href: "/experience/", label: "Experience" },
  { href: "/playground/", label: "Playground" },
  { href: "/story/", label: "My Story" },
] as const;

/** Education. Leave `school` empty to hide it (the Bachelor's institution was not provided). */
export const education: { degree: string; school: string }[] = [
  { degree: "Master's in Business Analytics", school: "The University of Texas at Dallas" },
  { degree: "Bachelor's in Biotechnology", school: "" },
];
