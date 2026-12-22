// Run from the repository root with node docs/crew-call/salary/verify.mjs.
// Set CHROMIUM_PATH when using an installed browser outside Playwright.
import { chromium } from "playwright";
import assert from "node:assert/strict";

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
});
try {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route("**/*", (route) => {
    const name = new URL(route.request().url()).pathname;
    if (name === "/")
      return route.fulfill({
        path: "docs/crew-call/salary/reference.html",
        contentType: "text/html",
      });
    return route.abort();
  });
  await page.goto("http://localhost/");
  assert.equal(await page.locator("h1").count(), 1);
  const result = await page.evaluate(() => {
    const clean = (node) => node.textContent.trim().replace(/\s+/g, " ");
    return {
      missing: [...document.querySelectorAll('a[href^="#"]')]
        .filter((a) => !document.getElementById(a.hash.slice(1)))
        .map((a) => a.hash),
      faq: [...document.querySelectorAll("details")].map((d) => [
        clean(d.querySelector("summary")),
        clean(d.querySelector(".inside")),
      ]),
      schema: JSON.parse(
        document.querySelector('script[type="application/ld+json"]')
          .textContent,
      ).mainEntity.map((q) => [q.name, q.acceptedAnswer.text]),
      tables: [...document.querySelectorAll("table")].map((t) => ({
        id: t.parentElement.id,
        title: clean(t.caption),
        headers: [...t.tHead.rows[0].cells].map((c) => c.scope),
        rows: [...t.tBodies[0].rows].map((tr) => [...tr.cells].map(clean)),
        rowHeaders: [...t.tBodies[0].rows].every(
          (tr) => tr.cells[0].scope === "row",
        ),
        csv: t.parentElement.querySelector("a[download]").href.split(",")[1],
        source: t.parentElement.querySelector(".credits a").href,
      })),
    };
  });
  assert.deepEqual(result.missing, []);
  assert.equal(result.faq.length, 7);
  assert.deepEqual(result.faq, result.schema);
  assert.deepEqual(
    result.tables.map((t) => t.rows.length),
    [5, 21, 5, 7],
  );
  for (const t of result.tables) {
    assert(t.title.includes("USD") && t.source && t.rowHeaders);
    assert(t.headers.every((h) => h === "col"));
    // Prototype exports use unquoted fields with no internal commas.
    const data = Buffer.from(t.csv, "base64")
      .toString()
      .trim()
      .split(/\r?\n/)
      .slice(1)
      .map((s) => s.split(","));
    for (const [i, r] of t.rows.entries()) {
      const nums = r
        .slice(1)
        .map((v) =>
          v.replace(/[$,]/g, "").replace("−", "-").replace(/k$/, "000"),
        );
      switch (t.id) {
        case "percentiles":
          assert.deepEqual(
            nums,
            data.map((v) => v[i + 4]),
          );
          break;
        case "state-wages": {
          const v = data[i];
          assert.equal(r[0], v[0]);
          assert.equal(nums[0], v[3] === "*" ? "Unavailable" : v[3]);
          if (v[3] !== "*") {
            assert.equal(Number(nums[1]), Number(v[3]) - Number(v[5]));
            assert.equal(Number(nums[1]), Number(v[4]));
          }
          break;
        }
        case "annual":
          assert.deepEqual([r[0], ...nums], data[i]);
          break;
        case "listing-ranges":
          assert.deepEqual([r[0], ...nums], data[i].slice(1));
          break;
        default:
          assert.fail(t.id);
      }
    }
  }
  console.log(
    "Static HTML verified: four tables, CSV parity, fragment links and seven FAQ answers.",
  );
} finally {
  await browser.close();
}
