// Run against the private preview, e.g. node check-prototype.cjs http://localhost:3000/outage/board.html
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url = process.argv[2];
async function check(browser, width) {
  const height = width < 700 ? 844 : 900;
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  const items = page.locator("#rows details:visible");
  const first = items.first();
  const verifyWidth = async () =>
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      width,
    );
  await verifyWidth();
  const full = await items.evaluateAll(
    (nodes) =>
      nodes.filter((e) => e.getBoundingClientRect().bottom <= innerHeight)
        .length,
  );
  console.log(width, full, "complete forecasts");
  assert(full >= (width === 320 ? 1 : 2));
  await first.locator("summary").press("Enter");
  await first.locator("[data-plant]").click();
  assert.equal(
    await page.locator("dialog article strong").first().textContent(),
    "Hatch · Unit 2",
  );
  await page.keyboard.press("Escape");
  assert(
    await first
      .locator("[data-plant]")
      .evaluate((e) => e === document.activeElement),
  );
  await page.click("#more");
  assert.equal(await items.count(), 20);
  assert(await first.evaluate((e) => e.open));
  assert(
    await items
      .nth(10)
      .locator("summary")
      .evaluate((e) => e === document.activeElement),
  );
  await page.fill("#q", "Byron");
  assert.equal(await items.count(), 2);
  await page.click("#timeline");
  assert.match(
    await page.locator("#empty").textContent(),
    /2 forecasts outside/,
  );
  assert.match(await page.locator("#jump").textContent(), /May – August 2027/);
  await page.click("#jump");
  await page.reload();
  assert.equal(await items.count(), 1);
  assert.match(await first.innerText(), /Byron · Unit 1/);
  await page.click("#list");
  await page.click("#reset");
  if (width <= 1000) await page.click("#filterToggle");
  await page.selectOption("#state", "Virginia");
  await page.selectOption("#operator", "Dominion Energy");
  if (width <= 1000) {
    await page.click("#filterToggle");
    assert.equal(await page.locator("#state").isVisible(), false);
    assert.match(await page.locator("#filterToggle").innerText(), /2/);
  }
  await page.fill("#q", "North Anna");
  assert.equal(await items.count(), 1);
  assert.equal(await page.locator("#active details:not([hidden])").count(), 1);
  await page.fill("#q", "No such station");
  assert.equal(await items.count(), 0);
  await page.click("#reset");
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await verifyWidth();
  await page.click("#timeline");
  await verifyWidth();
  assert.deepEqual(errors, []);
  await page.close();
}
async function run() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
  try {
    for (const width of [390, 320, 1440, 768, 1024])
      await check(browser, width);
    const page = await browser.newPage({ javaScriptEnabled: false });
    await page.goto(url);
    assert.equal(await page.locator(".units:visible").count(), 96);
    await page.locator("#rows summary").last().click();
    assert(await page.locator("#rows details").last().locator("a").isVisible());
    console.log("All checks passed, including 96 units without scripts.");
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
