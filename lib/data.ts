import githubData from "@/data/github-repos.json";
import tableauData from "@/data/tableau-workbooks.json";
import { site } from "@/content/site";

export type RepoMeta = {
  name: string;
  url: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  updatedAt: string;
  topics: string[];
};

const repos = githubData.repos as Record<string, RepoMeta>;

/** Synced GitHub metadata for a repo (falls back to a plain link if the repo isn't in the synced JSON). */
export function repoMeta(name: string): RepoMeta {
  return (
    repos[name] ?? {
      name,
      url: `https://github.com/${site.githubUser}/${name}`,
      description: "",
      language: "",
      stars: 0,
      forks: 0,
      updatedAt: "",
      topics: [],
    }
  );
}

export const githubFetchedAt = githubData.fetchedAt;

export function tableauViews(workbook: string): number | undefined {
  return tableauData.workbooks.find((w) => w.workbook === workbook)?.views;
}

export const totalTableauViews = tableauData.workbooks.reduce((n, w) => n + w.views, 0);
export const tableauFetchedAt = tableauData.fetchedAt;

export function formatMonthYear(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}
