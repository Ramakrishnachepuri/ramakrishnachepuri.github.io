/**
 * Category filtering and navigation across the site.
 * Expected values are read from the catalog itself (content/projects.ts and content/categories.ts),
 * so the test checks the page against the single source of truth.
 */
import { expect, test, type Page } from "@playwright/test";
import { categoryHref, categoryInfo, categoryOptions, type CategorySlug } from "../../content/categories";
import { projects, projectsInCategory } from "../../content/projects";

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  return errors;
}

async function noHorizontalScroll(page: Page) {
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  expect(sw, "page should not scroll sideways").toBeLessThanOrEqual(iw);
}

const countText = (slug: CategorySlug) => {
  const n = projectsInCategory(slug).length;
  return `${n} ${n === 1 ? "project" : "projects"}${slug === "all" ? "" : ` in ${categoryInfo(slug).label}`}`;
};

async function expectCategoryView(page: Page, slug: CategorySlug) {
  const info = categoryInfo(slug);
  await expect(page.getByTestId("category-heading")).toHaveText(info.heading);
  await expect(page.getByTestId("category-description")).toHaveText(info.description);
  const crumbs = page.getByTestId("breadcrumb").locator("li");
  await expect(crumbs.last()).toHaveText(new RegExp(`${slug === "all" ? "Selected work" : info.label.replace(/[&]/g, "\\&")}$`));
  await expect(crumbs.first()).toContainText("Home");
  await expect(page.getByTestId("project-count")).toHaveText(countText(slug));
  const active = page.getByTestId("category-filter").locator('a[aria-current="page"]');
  await expect(active).toHaveCount(1);
  await expect(active.getByTestId("category-label")).toHaveText(info.label);
  // the selected option is on screen, also on phones where the filter scrolls sideways
  await expect
    .poll(async () => {
      const box = await active.boundingBox();
      const vw = page.viewportSize()!.width;
      return Boolean(box && box.x >= 0 && box.x + box.width <= vw);
    })
    .toBe(true);
  const slugs = await page.getByTestId("project-item").evaluateAll((els) => els.map((e) => e.getAttribute("data-slug")));
  expect(slugs).toEqual(projectsInCategory(slug).map((p) => p.slug));
  // the counts in every filter option match the catalog
  for (const o of categoryOptions) {
    await expect(page.locator(`[data-testid="category-filter"] a[data-category="${o.id}"] [data-testid="category-count"]`)).toHaveText(String(projectsInCategory(o.id).length));
  }
  await expect(page).toHaveTitle(new RegExp(slug === "all" ? "Selected Work" : info.heading.replace(/[&]/g, "\\&")));
}

for (const o of categoryOptions) {
  test(`category view: ${o.label} (direct URL, refresh, links)`, async ({ page }) => {
    const errors = watchErrors(page);
    const res = await page.goto(categoryHref(o.id));
    expect(res?.status()).toBe(200);
    await expectCategoryView(page, o.id);
    await noHorizontalScroll(page);
    await page.reload();
    await expectCategoryView(page, o.id);
    await noHorizontalScroll(page);
    // every card links straight to a working case study
    const hrefs = await page.getByTestId("project-item").locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs).toEqual(projectsInCategory(o.id).map((p) => `/work/${p.slug}/`));
    for (const href of hrefs) {
      const r = await page.request.get(href!);
      expect(r.status(), href!).toBe(200);
    }
    // and clicking the first card opens it
    const first = projectsInCategory(o.id)[0];
    await page.getByTestId("project-item").first().locator("a").click();
    await expect(page).toHaveURL(new RegExp(`/work/${first.slug}/$`));
    await expect(page.locator("h1")).toHaveText(first.title);
    expect(errors).toEqual([]);
  });
}

test("filter clicks update the URL and back/forward restore each view", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/work/");
  await expectCategoryView(page, "all");
  const order = categoryOptions.map((o) => o.id).filter((id) => id !== "all");
  for (const id of order) {
    await page.locator(`[data-testid="category-filter"] a[data-category="${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`${categoryHref(id)}$`));
    await expectCategoryView(page, id);
  }
  await page.locator('[data-testid="category-filter"] a[data-category="all"]').click();
  await expect(page).toHaveURL(/\/work\/$/);
  await expectCategoryView(page, "all");
  // back through every step
  for (const id of [...order].reverse()) {
    await page.goBack();
    await expect(page).toHaveURL(new RegExp(`${categoryHref(id)}$`));
    await expectCategoryView(page, id);
  }
  await page.goBack();
  await expectCategoryView(page, "all");
  // and forward again
  for (const id of order) {
    await page.goForward();
    await expect(page).toHaveURL(new RegExp(`${categoryHref(id)}$`));
    await expectCategoryView(page, id);
  }
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test("older addresses and filter links keep working", async ({ page }) => {
  const errors = watchErrors(page);
  for (const [path, slug] of [
    ["/work/ai/", "ai-genai"],
    ["/work/analytics/", "bi-analytics"],
    ["/work/data-engineering/", "data-engineering"],
  ] as const) {
    const r = await page.goto(path);
    expect(r?.status()).toBe(200);
    await expectCategoryView(page, slug);
    await noHorizontalScroll(page);
  }
  // product concepts page
  const r = await page.goto("/work/product/");
  expect(r?.status()).toBe(200);
  const concepts = projects.filter((p) => p.category === "product").map((p) => p.slug);
  expect(await page.getByTestId("project-item").evaluateAll((els) => els.map((e) => e.getAttribute("data-slug")))).toEqual(concepts);
  await expect(page.getByTestId("project-count")).toHaveText(`${concepts.length} product concepts`);
  await expect(page.getByTestId("category-filter").locator('a[aria-current="page"]')).toHaveCount(0);
  await noHorizontalScroll(page);

  // query links from earlier versions of the site
  for (const [path, slug] of [
    ["/work/?area=ai-genai", "ai-genai"],
    ["/work/?area=business-analytics", "business-analytics"],
    ["/work/?category=analytics-engineering", "analytics-engineering"],
    ["/work/?category=analytics", "bi-analytics"],
    ["/?area=data-engineering", "data-engineering"],
  ] as const) {
    await page.goto(path);
    await expect(page).toHaveURL(new RegExp(`${categoryHref(slug)}$`));
    await expectCategoryView(page, slug);
  }
  // unknown values fall back to All Projects
  await page.goto("/work/?area=not-a-category");
  await expect(page).toHaveURL(/\/work\/$/);
  await expectCategoryView(page, "all");
  expect(errors).toEqual([]);
});

test("unknown category address falls back to All Projects", async ({ page }) => {
  // GitHub Pages answers this with 404.html, which sends the visitor to /work/
  await page.goto("/work/category/not-a-category/");
  await expect(page).toHaveURL(/\/work\/$/);
  await expectCategoryView(page, "all");
});

test("home page preview uses the same filter and counts", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/");
  const explorer = page.getByTestId("work-explorer");
  await expect(explorer.getByTestId("project-count")).toHaveText(`Showing 6 of ${projects.length} projects`);
  expect(await explorer.getByTestId("project-item").evaluateAll((els) => els.map((e) => e.getAttribute("data-slug")))).toEqual(projects.slice(0, 6).map((p) => p.slug));
  await noHorizontalScroll(page);
  await explorer.locator('a[data-category="ai-genai"]').click();
  await expect(page).toHaveURL(/\/work\/category\/ai-genai\/$/);
  await expectCategoryView(page, "ai-genai");
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByTestId("work-explorer").getByTestId("project-count")).toHaveText(`Showing 6 of ${projects.length} projects`);
  expect(errors).toEqual([]);
});

test("every case study page opens directly and links back to its category", async ({ page }) => {
  const errors = watchErrors(page);
  for (const p of projects) {
    const r = await page.goto(`/work/${p.slug}/`);
    expect(r?.status(), p.slug).toBe(200);
    await expect(page.locator("h1")).toHaveText(p.title);
    const back = page.getByTestId("case-study-back");
    const href = await back.getAttribute("href");
    expect(href).toBe(p.status === "Proposed concept" ? "/work/product/" : categoryHref(p.expertise[0]));
    await noHorizontalScroll(page);
  }
  expect(errors).toEqual([]);
});
