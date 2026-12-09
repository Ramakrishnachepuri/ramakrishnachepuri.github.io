/**
 * Unit checks for the project catalog (content/projects.ts) and categories (content/categories.ts).
 * Run: npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { projects, projectsInCategory, categoryCounts, primaryCategory } from "../../content/projects";
import { ALL_CATEGORY, categoryHref, categoryOptions, expertise, isExpertiseId, resolveCategory } from "../../content/categories";

test("every project has at least one valid category and no duplicates", () => {
  for (const p of projects) {
    assert.ok(p.expertise.length >= 1, `${p.slug} has no category`);
    for (const c of p.expertise) assert.ok(isExpertiseId(c), `${p.slug} has unknown category ${c}`);
    assert.equal(new Set(p.expertise).size, p.expertise.length, `${p.slug} repeats a category`);
    assert.ok(isExpertiseId(primaryCategory(p)));
  }
});

test("every category has at least one project", () => {
  for (const c of expertise) assert.ok(projectsInCategory(c.id).length >= 1, `${c.id} is empty`);
});

test("project slugs are unique", () => {
  const slugs = projects.map((p) => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("All Projects lists every project and counts are derived from the catalog", () => {
  const counts = categoryCounts();
  assert.equal(counts[ALL_CATEGORY], projects.length);
  for (const c of expertise) assert.equal(counts[c.id], projects.filter((p) => (p.expertise as readonly string[]).includes(c.id)).length);
  // every project appears in at least one non-All category
  const union = new Set(expertise.flatMap((c) => projectsInCategory(c.id).map((p) => p.slug)));
  assert.equal(union.size, projects.length);
});

test("category metadata is complete and copy has no em dashes", () => {
  for (const c of categoryOptions) {
    for (const k of ["label", "heading", "description"] as const) {
      assert.ok(c[k].trim().length > 0, `${c.id}.${k} is empty`);
      assert.ok(!c[k].includes("\u2014"), `${c.id}.${k} has an em dash`);
    }
  }
});

test("routing helpers fall back to All Projects for unknown values", () => {
  assert.equal(resolveCategory("nope"), ALL_CATEGORY);
  assert.equal(resolveCategory(undefined), ALL_CATEGORY);
  assert.equal(resolveCategory("ai-genai"), "ai-genai");
  assert.equal(categoryHref(ALL_CATEGORY), "/work/");
  assert.equal(categoryHref("bi-analytics"), "/work/category/bi-analytics/");
});

test("MedBridge AI is in AI & GenAI", () => {
  assert.ok(projectsInCategory("ai-genai").some((p) => p.slug === "medbridge-ai"));
});

test("a project appears at most once in each category", () => {
  for (const o of categoryOptions) {
    const slugs = projectsInCategory(o.id).map((p) => p.slug);
    assert.equal(new Set(slugs).size, slugs.length, `${o.id} lists a project twice`);
  }
});

test("tags the owner chose are present", () => {
  const tags = (slug: string) => projects.find((p) => p.slug === slug)!.expertise as readonly string[];
  const has = (slug: string, wanted: string[]) => {
    for (const w of wanted) assert.ok(tags(slug).includes(w), `${slug} should be in ${w}`);
  };
  has("salescomp360", ["data-engineering", "ai-genai", "business-analytics"]);
  assert.equal(primaryCategory(projects.find((p) => p.slug === "salescomp360")!), "business-analytics");
  has("sql-data-warehouse", ["data-engineering", "bi-analytics"]);
  has("churnguard-ai", ["ai-genai", "business-analytics", "data-engineering"]);
});

test("the tagging table in docs/CATALOG.md matches the catalog", async () => {
  const { readFileSync } = await import("node:fs");
  const doc = readFileSync(new URL("../../docs/CATALOG.md", import.meta.url), "utf8");
  for (const p of projects) {
    const row = doc.split("\n").find((l) => l.startsWith(`| \`${p.slug}\` |`));
    assert.ok(row, `docs/CATALOG.md has no row for ${p.slug}`);
    const cell = row!.split("|")[3].trim();
    assert.equal(cell, p.expertise.map((e) => `\`${e}\``).join(", "), `docs/CATALOG.md tags for ${p.slug} are out of date`);
  }
});
