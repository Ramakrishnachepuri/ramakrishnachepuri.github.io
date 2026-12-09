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
