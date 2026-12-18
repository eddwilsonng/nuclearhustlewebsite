import { expect, test } from "@playwright/test";

test("engineering keeps filters through pagination and job details", async ({ page }) => {
  await page.goto("/jobs/role/engineering");
  await expect(page.locator("h1")).toHaveText("Nuclear Engineering jobs");
  await page.getByLabel("State", { exact: true }).selectOption("illinois");
  await expect(page).toHaveURL(/engineering\?location=illinois$/);
  await page.getByLabel("Sort jobs").selectOption("alphabetical");
  await expect(page).toHaveURL(/location=illinois&sort=alphabetical$/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await page.locator(".jb-more").click();
  await expect(page.locator(".jb-row")).toHaveCount(40);
  const url = new URL(page.url());
  expect(url.searchParams.get("page")).toBe("2");
  await page.locator(".jb-row a.crew-job").nth(20).click();
  const back = page.getByRole("link", { name: "Back to results" });
  await expect(back).toHaveAttribute("href", url.pathname + url.search);
  await back.click();
  await expect(page.getByLabel("Sort jobs")).toHaveValue("alphabetical");
  await expect(page.getByLabel("State", { exact: true })).toHaveValue("illinois");
});

test("mobile discipline search can recover from zero matches", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  const path = "/jobs/role/engineering/mechanical-engineering";
  await page.goto(path);
  await page.locator(".state-roles summary").press("Enter");
  await expect(page.locator('.state-roles a[href$="/electrical-engineering"]')).toBeVisible();
  const field = page.getByRole("searchbox");
  await field.fill("no-match-xxxxxx");
  await field.press("Enter");
  await expect(page.getByText("No matching jobs")).toBeVisible();
  await page.getByRole("link", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(path);
  await expect(page.locator(".jb-row").first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("state and role links stay scoped to the chosen state or role", async ({ page }) => {
  await page.goto("/jobs/illinois/engineering");
  await expect(page.locator("h1")).toHaveText("Nuclear Engineering jobs in Illinois");
  await expect(page.locator(".state-index a[href='/jobs/illinois/operations']")).toBeVisible();
  await expect(page.locator(".state-related a[href='/jobs/role/engineering']")).toBeVisible();
  await expect(page.locator("#state-filter")).toHaveCount(0);
});
