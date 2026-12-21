import { expect, test } from '@playwright/test';

test('outage page keeps the report, source and plant navigation usable without scripts', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    const response = await page.goto('/outages');
    expect(response?.ok()).toBe(true);
    await expect(page.locator('h1')).toContainText('Nuclear Outage Schedule');
    await expect(page.locator('#all-reactors a[href^="/plants/"]').first()).toBeVisible();
    await expect(page.locator('#methodology')).toBeVisible();
    await expect(page.locator('#faq h3').first()).toBeVisible();
    const board = page.locator('.outage-board');
    if (!(await board.locator('.units').count())) {
      await expect(board).toContainText('temporarily unavailable');
      await expect(board).not.toContainText('0 in outage');
      return;
    }
    const total = Number(await board.locator('.totals b').first().textContent());
    expect(total).toBeGreaterThan(0);
    await expect(board.locator('.units')).toHaveCount(total);
    await expect(board.locator('.units[hidden]')).toHaveCount(0);
    await expect(board.locator('.units a[href$="#outages"]')).toHaveCount(total);
  } finally {
    await page.close();
  }
});

test('filter and share the schedule, expand more units and compare the selected reactor', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('nh_analytics', 'denied'));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/outages');
  await expect(page.locator('.outage-board.enhanced')).toBeVisible();
  test.skip(!(await page.locator('#rows details').count()), 'No forecast records in this environment');
  const rows = page.locator('#rows details:visible');
  const first = rows.first();
  const name = await first.locator('summary strong').innerText();
  await first.locator('summary').press('Enter');
  await first.locator('.compare').click();
  await expect(page.locator('#siblings article strong').first()).toHaveText(name);
  await page.keyboard.press('Escape');
  await expect(first.locator('.compare')).toBeFocused();
  const more = page.getByRole('button', { name: /Show \d+ more/ });
  if (await more.isVisible()) {
    const before = await rows.count();
    await more.click();
    await expect(first).toHaveAttribute('open', '');
    await expect(rows.nth(before).locator('summary')).toBeFocused();
  }
  const plant = name.split(' · ')[0];
  await page.locator('#q').fill(plant);
  await page.locator('#filterToggle').click();
  await page.locator('#season').selectOption('spring');
  await page.locator('#filterToggle').click();
  await page.locator('#timeline').click();
  await page.reload();
  await expect(page.locator('#q')).toHaveValue(plant);
  await expect(page.locator('#season')).toHaveValue('spring');
  await expect(page.locator('#timeline')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#reset').click();
  await expect(page.locator('#q')).toHaveValue('');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
