// All data files the browser demo needs, imported in one place so the demo can be copied into
// another site by changing only these paths.
import catalog from "../../../data/medbridge/lab_catalog.json";
import family from "../../../data/medbridge/family.json";
import i18n from "../../../data/medbridge/i18n.json";
import glossary from "../../../data/medbridge/glossary_terms.json";
import medicineTerms from "../../../data/medbridge/medicine_terms.json";
import type { I18n } from "../lib/types";

export const catalogData = catalog as unknown as { note: string; tests: { id: string; name: string; aliases: string[]; units: string[]; plausible: [number, number]; source: string; about: Record<string, string> }[] };
export const familyData = family as {
  note: string;
  lab: string;
  members: { id: string; name: string; relation: string; age: number; sex: string; medicines: { name: string; label: string; note: string }[]; reports: { date: string; panels: (string | number)[][] }[] }[];
};
export const i18nData = i18n as unknown as I18n;
export const glossaryTerms = (glossary as { terms: Record<string, string> }).terms;
export const medicineTermsData = (medicineTerms as { terms: Record<string, string[]> }).terms;

/** Where the demo fetches static files (sample reports, cached medicines, recorded answers). */
export const DEMO_BASE = "/demo/medbridge";
