import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("guest header has Log in and Post a job, not Sign up", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav.getByRole("link", { name: "Log in" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Post a job" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Sign up", exact: true })).toHaveCount(
    0,
  );
});

test("homepage has one main and a hidden skip link", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main#main-content")).toHaveCount(1);
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toHaveCount(1);
  // Visually hidden by clipping to 1px, which Playwright still counts as visible.
  expect((await skip.boundingBox())?.width).toBeLessThanOrEqual(1);
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  expect((await skip.boundingBox())?.width).toBeGreaterThan(1);
});

test("homepage search submits to /jobs", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Search jobs").fill("operator");
  await page.getByRole("button", { name: "Search jobs", exact: true }).click();
  await expect(page).toHaveURL(/\/jobs\?q=operator/);
  await expect(page.getByRole("searchbox", { name: "Search jobs", exact: true })).toHaveValue("operator");
});

test("job cards do not nest Save inside the title link", async ({ page }) => {
  await page.goto("/jobs");
  const card = page.locator(".jb-row").first();
  await expect(card).toBeVisible();
  await expect(card.getByRole("button", { name: /save job/i })).toBeVisible();
  await expect(card.locator("a button")).toHaveCount(0);
});

test("job detail exposes Apply and Save", async ({ page }) => {
  await page.goto("/jobs");
  await page.locator(".jb-row a.crew-job").first().click();
  await expect(page).toHaveURL(/\/job\//);
  await expect(
    page.getByRole("link", { name: /apply/i }).first(),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: /save job/i })).toBeVisible();
});

test("fleet map skip link reaches the reactor list", async ({ page }) => {
  await page.goto("/outages");
  await page.getByRole("link", { name: "Skip map, view reactor list" }).click();
  await expect(page.locator("#all-reactors")).toBeInViewport();
});

for (const path of [
  "/",
  "/jobs",
  "/login",
  "/signup",
  "/signup/employer",
  "/signup/job-seeker",
  "/alerts",
  "/about",
  "/outages",
] as const) {
  test(`axe serious+ on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const blocking = results.violations.filter(
      (violation) =>
        violation.impact === "critical" || violation.impact === "serious",
    );
    expect(blocking).toEqual([]);
  });
}

test("homepage keyboard focus clears the unanswered analytics notice", async ({ page }) => {
  await page.setViewportSize({ width: 720, height: 406 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const notice = page.getByRole("dialog", { name: "Analytics" });
  await expect(notice).toBeVisible();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const field = page.getByRole("combobox", { name: "Field of work" });
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    await expect(focused).toBeInViewport();
    expect(await focused.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return element.contains(document.elementFromPoint(
        rect.left + rect.width / 2, rect.top + rect.height / 2,
      ));
    })).toBe(true);
    if (await field.evaluate((element) => element === document.activeElement)) break;
  }
  await expect(field).toBeFocused();
  await expect(notice).toBeAttached();
});

test("homepage alerts expose validation, a server error and retry status", async ({ page }) => {
  let requests = 0;
  await page.route("**/api/alerts", (route) => {
    requests++;
    return route.fulfill(requests === 1
      ? { status: 400, json: { error: "Check this address." } }
      : { status: 200, json: {} });
  });
  await page.goto("/");
  const email = page.getByRole("textbox", { name: "Email address" });
  await email.fill("invalid");
  await email.press("Enter");
  expect(await email.evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBe(true);
  expect(requests).toBe(0);
  await email.fill("reader@example.invalid");
  await email.press("Enter");
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(email).toHaveAccessibleDescription("Check this address.");
  await expect(page.getByRole("alert").filter({ hasText: "Check this address." })).toBeVisible();
  await email.fill("retry@example.invalid");
  await email.press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "Monday list" })).toBeVisible();
  expect(requests).toBe(2);
});
