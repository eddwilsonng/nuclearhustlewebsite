import { expect, test } from "@playwright/test";

test("state directory keeps local discovery and search connected", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/jobs/illinois");
  await expect(page.locator("h1")).toHaveText("Nuclear jobs in Illinois");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href", "https://www.nuclearhustle.com/jobs/illinois",
  );
  await expect(page.getByLabel("City or state")).toHaveValue("Illinois");
  await page.locator(".state-roles summary").press("Enter");
  await expect(page.locator('.state-roles a[href="/jobs/illinois/engineering"]')).toBeVisible();
  const search = page.getByRole("searchbox", { name: "Search jobs" });
  await search.fill("engineer");
  await search.press("Enter");
  await expect(page).toHaveURL(/\/jobs\?q=engineer&location=Illinois$/);
});

test("appending state jobs preserves the numbered return destination", async ({ page }) => {
  await page.goto("/jobs/illinois");
  const rows = page.locator(".jb-row");
  await expect(rows).toHaveCount(20);
  await page.locator(".jb-more").click();
  await expect(page).toHaveURL(/\/jobs\/illinois\?page=2$/);
  await expect(rows).toHaveCount(40);
  await expect(rows.nth(20).getByRole("button", { name: "Save job" })).toBeVisible();
  await rows.nth(20).locator("a.crew-job").click();
  const back = page.getByRole("link", { name: "Back to results" });
  await expect(back).toHaveAttribute("href", "/jobs/illinois?page=2");
  await back.click();
  await expect(rows).toHaveCount(40);
});
