#!/usr/bin/env node
/**
 * Build-time sync of public metadata:
 *   - GitHub repos of the site owner  -> data/github-repos.json
 *   - Tableau Public workbooks        -> data/tableau-workbooks.json
 *
 * No API keys. If a source is unreachable (offline build, rate limit), the committed JSON
 * is kept as-is and the build continues. This script never exits non-zero.
 *
 * Optional: set GITHUB_TOKEN in CI to raise the rate limit (the default Actions token works).
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const GITHUB_USER = "Ramakrishnachepuri";
const TABLEAU_PROFILE = "ramakrishna.chepuri1672";
const TIMEOUT_MS = 8000;

async function getJson(url, headers = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { headers: { "User-Agent": "rc-portfolio-sync", ...headers }, signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

async function writeIfChanged(file, data) {
  const target = path.join(root, file);
  const next = JSON.stringify(data, null, 2) + "\n";
  let prev = "";
  try {
    prev = await readFile(target, "utf8");
  } catch {
    /* first run */
  }
  if (prev !== next) await writeFile(target, next);
}

async function syncGithub() {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const list = await getJson(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=updated`, headers);
  if (!Array.isArray(list)) throw new Error("Unexpected GitHub response");
  const repos = {};
  for (const r of list) {
    if (r.fork || r.private) continue;
    repos[r.name] = {
      name: r.name,
      url: r.html_url,
      description: r.description ?? "",
      language: r.language ?? "",
      stars: r.stargazers_count ?? 0,
      forks: r.forks_count ?? 0,
      updatedAt: r.pushed_at ?? r.updated_at,
      topics: r.topics ?? [],
    };
  }
  await writeIfChanged("data/github-repos.json", { user: GITHUB_USER, fetchedAt: new Date().toISOString().slice(0, 10), repos });
  return Object.keys(repos).length;
}

async function syncTableau() {
  const data = await getJson(
    `https://public.tableau.com/public/apis/workbooks?profileName=${TABLEAU_PROFILE}&start=0&count=50&visibility=NON_HIDDEN`,
  );
  const workbooks = (data.contents ?? []).map((w) => ({
    workbook: w.workbookRepoUrl,
    title: w.title,
    defaultView: w.defaultViewRepoUrl,
    views: w.viewCount ?? 0,
    favorites: w.numberOfFavorites ?? 0,
  }));
  if (!workbooks.length) throw new Error("No Tableau workbooks returned");
  await writeIfChanged("data/tableau-workbooks.json", { profile: TABLEAU_PROFILE, fetchedAt: new Date().toISOString().slice(0, 10), workbooks });
  return workbooks.length;
}

for (const [name, fn] of [
  ["GitHub", syncGithub],
  ["Tableau", syncTableau],
]) {
  try {
    const n = await fn();
    console.log(`[sync] ${name}: ${n} items updated`);
  } catch (err) {
    console.warn(`[sync] ${name}: unreachable (${err.message}). Using committed fallback JSON.`);
  }
}
