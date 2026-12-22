import { test, expect } from "@playwright/test";
import {
  FEATURED_DURATION_DAYS,
  featuredPriceLabel,
} from "../src/lib/jobs/featuredOffer";
import { JOB_DURATION_DAYS } from "../src/lib/jobs/expiry";
import { POST_JOB_HREF } from "../src/components/site-nav";

for (const javaScriptEnabled of [true, false]) {
  test(
    "pricing comparison and signup handoff, scripts " + javaScriptEnabled,
    async ({ browser, baseURL }) => {
      const page = await browser.newPage({
        javaScriptEnabled,
        baseURL,
        viewport: { width: 390, height: 844 },
      });
      try {
        await page.goto("/pricing");
        const main = page.getByRole("main");
        await expect(main.locator("h1")).toHaveText(
          "Post a nuclear job for free.",
        );
        await expect(main.locator(".intro")).toContainText(
          JOB_DURATION_DAYS + " days",
        );
        await expect(main.locator("#featured")).toContainText(
          FEATURED_DURATION_DAYS + " days",
        );
        await expect(main.locator(".cta")).toHaveAttribute(
          "href",
          POST_JOB_HREF,
        );
        await expect(
          main.getByRole("link", { name: "Log in" }),
        ).toHaveAttribute("href", "/login");
        const paid = main.getByRole("radio", {
          name: "Featured · " + featuredPriceLabel(),
        });
        await expect(paid).toBeChecked();
        await paid.press("ArrowLeft");
        await expect(
          main.getByRole("radio", { name: /Standard/ }),
        ).toBeChecked();
        await expect(main.locator(".yours strong")).toBeHidden();
        await expect(main.locator(".yours")).toHaveCSS(
          "background-color",
          "rgba(0, 0, 0, 0)",
        );
        await main.getByRole("radio", { name: /Standard/ }).press("ArrowRight");
        await expect(main.locator(".yours strong")).toBeVisible();
        await main.locator("summary").first().press("Enter");
        await expect(main.locator("details p").first()).toBeVisible();
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
          "href",
          "https://www.nuclearhustle.com/pricing",
        );
        await main.locator(".pitch").click();
        await expect(page).toHaveURL(/pricing#featured$/);
        await expect(main.locator("#featured h2")).toBeInViewport();
      } finally {
        await page.close();
      }
    },
  );
}
