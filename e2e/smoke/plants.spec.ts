import { expect, test } from "@playwright/test";
import fleet from "../../src/data/plants.json";

test("directory links every plant and filters by state and operator", async ({
  page,
}) => {
  await page.goto("/plants");
  const links = page.locator(".plant-line");
  const paths = await links.evaluateAll((nodes) =>
    nodes.map((n) => n.getAttribute("href")),
  );
  expect(paths.sort()).toEqual(
    fleet.plants.map((p) => "/plants/" + p.id).sort(),
  );
  const search = page.getByRole("searchbox", {
    name: "Plant, city or operator",
  });
  await page.getByLabel("Filter by state").selectOption("IL");
  await search.fill("Constellation");
  await expect(links).toHaveCount(
    fleet.plants.filter(
      (p) => p.state === "IL" && p.operator === "Constellation",
    ).length,
  );
  await search.fill("no matching operator");
  await expect(page.getByText(/No plants match/)).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await search.fill("Three Mile Island");
  await expect(links).toHaveCount(1);
  await expect(links).toHaveAttribute("href", "/plants/three-mile-island");
});

test("mobile plant profile keeps jobs, output and outages within reach", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/plants/byron");
  await expect(page.locator("h1")).toHaveText("Byron");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/plants\/byron$/,
  );
  await expect(page.locator('#jobs a[href="/jobs/illinois"]')).toBeVisible();
  for (const id of ["jobs", "reactors", "outages"]) {
    await expect(
      page.locator('.plant-nav a[href="#' + id + '"]'),
    ).toBeVisible();
    await expect(page.locator("#" + id + " h2")).toBeVisible();
  }
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
