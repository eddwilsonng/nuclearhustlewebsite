import { test, expect } from "@playwright/test";
for (const javaScriptEnabled of [false, true]) {
  test(
    "Salary reference, scripts " + javaScriptEnabled,
    async ({ browser, baseURL }) => {
      const page = await browser.newPage({
        baseURL,
        javaScriptEnabled,
        viewport: { width: 390, height: 844 },
      });
      try {
        await page.goto("/salary");
        await expect(page).toHaveURL(/\/nuclear-salary$/);
        await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
          "href",
          "https://www.nuclearhustle.com/nuclear-salary",
        );
        const guide = page.locator(".salary-report");
        await expect(guide.locator("h1")).toHaveText("Nuclear salary guide");
        await expect(guide.locator("#state-illinois")).toContainText(
          "$134,510",
        );
        await expect(guide.locator("#state-tennessee")).toContainText(
          "Unavailable",
        );
        await expect(guide.locator("#annual tbody tr")).toHaveCount(5);
        await expect(
          guide.locator("#percentiles tbody tr").nth(2),
        ).toContainText("$133,970");
        await expect(guide.locator("#state-wages tbody tr")).toHaveCount(21);
        const faq = await guide
          .locator("#faq details")
          .evaluateAll((rows) =>
            rows.map((r) => [
              r.querySelector("summary")?.textContent,
              r.querySelector(".inside")?.textContent,
            ]),
          );
        const schemas = await page
          .locator('script[type="application/ld+json"]')
          .evaluateAll((nodes) => nodes.map((n) => JSON.parse(n.textContent!)));
        expect(
          schemas
            .find((s) => s["@type"] === "FAQPage")
            .mainEntity.map(
              (q: { name: string; acceptedAnswer: { text: string } }) => [
                q.name,
                q.acceptedAnswer.text,
              ],
            ),
        ).toEqual(faq);
        for (const box of await guide.locator(".tablebox").all()) {
          const url = await box.locator("a[download]").getAttribute("href");
          expect(decodeURIComponent(url!.split(",")[1])).toContain("USD");
          await expect(box.locator("caption")).toBeVisible();
        }
        if (javaScriptEnabled) {
          await guide.locator("#state-wages thead button").last().click();
          await expect(
            guide.locator("#state-wages tbody tr").first(),
          ).toContainText("District of Columbia");
          await guide.getByRole("button", { name: "Technician" }).click();
          await expect(guide.locator("figure")).toContainText("$110,240");
        }
      } finally {
        await page.close();
      }
    },
  );
}
