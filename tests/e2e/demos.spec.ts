/**
 * The in-browser demos keep working: MedBridge AI, the Enterprise Data Intelligence Agent,
 * the playground tools and the Tableau previews.
 */
import { expect, test, type Page } from "@playwright/test";
import { projects } from "../../content/projects";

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
  expect(sw).toBeLessThanOrEqual(iw);
}

test("MedBridge AI case study and its embedded demo", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/work/medbridge-ai/");
  await expect(page.locator("h1")).toHaveText("MedBridge AI");
  await expect(page.getByTestId("open-full-app")).toHaveAttribute("href", "https://ramakrishnachepuri.github.io/medbridge-ai/");
  await page.locator("#demo").scrollIntoViewIfNeeded();
  const tabs = page.getByRole("tablist", { name: "MedBridge sections" });
  await expect(tabs).toBeVisible({ timeout: 20_000 });
  for (const id of ["report", "medicines", "timeline", "family", "doctor", "assistant"]) {
    await page.getByTestId(`tab-${id}`).click();
    await expect(page.getByTestId(`tab-${id}`)).toHaveAttribute("aria-selected", "true");
    await expect(page.locator(`#mb-panel-${id}`)).toBeVisible();
  }
  // a recorded answer with a cited source
  await page.getByTestId("suggestion").first().click();
  await expect(page.getByTestId("answer").first()).toBeVisible({ timeout: 20_000 });
  await expect(page.getByTestId("answer-text").first()).not.toBeEmpty();
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test("Enterprise Data Intelligence Agent demo answers on its case study and the playground", async ({ page }) => {
  const errors = watchErrors(page);
  for (const path of ["/work/enterprise-data-intelligence-agent/", "/playground/"]) {
    await page.goto(path);
    // the demo mounts when its placeholder scrolls near the screen
    await page.locator("#demo, #exp-agent").first().scrollIntoViewIfNeeded();
    const demo = page.getByTestId("eaa-demo").first();
    await expect(demo).toBeVisible({ timeout: 20_000 });
    await demo.scrollIntoViewIfNeeded();
    await demo.getByText("Suggested questions").locator("xpath=..").getByRole("button").first().click();
    await expect(demo.getByTestId("eaa-answer").first()).toBeVisible({ timeout: 20_000 });
    await noHorizontalScroll(page);
  }
  expect(errors).toEqual([]);
});

test("playground tools respond to input", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/playground/");
  const rank = page.getByRole("group", { name: "Rank accounts by" });
  await rank.scrollIntoViewIfNeeded();
  const buttons = rank.getByRole("button");
  const n = await buttons.count();
  expect(n).toBeGreaterThan(1);
  await buttons.nth(1).click();
  await expect(buttons.nth(1)).toHaveAttribute("aria-pressed", "true");
  const curve = page.getByRole("img", { name: /Payout curve/ });
  await curve.scrollIntoViewIfNeeded();
  const before = await curve.getAttribute("aria-label");
  const slider = page.getByLabel(/Attainment/);
  await slider.focus();
  for (let i = 0; i < 10; i++) await slider.press("ArrowRight");
  await expect(curve).not.toHaveAttribute("aria-label", before!);
  await noHorizontalScroll(page);
  expect(errors).toEqual([]);
});

test("Tableau projects show their dashboard preview with a load button", async ({ page }) => {
  const errors = watchErrors(page);
  for (const p of projects.filter((x) => x.tableau && x.image)) {
    await page.goto(`/work/${p.slug}/`);
    const btn = page.getByRole("button", { name: `Load interactive ${p.title} dashboard` }).first();
    await btn.scrollIntoViewIfNeeded();
    await expect(btn).toBeVisible();
    await expect(btn.locator("img")).toHaveJSProperty("complete", true);
    await noHorizontalScroll(page);
  }
  expect(errors).toEqual([]);
});
