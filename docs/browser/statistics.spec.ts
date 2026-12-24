import { expect, test, type Page } from '@playwright/test';

async function sample(page: Page, id: string) {
  await page.setViewportSize({ width: 320, height: 840 });
  const response = await page.goto('/preview/' + id + '/small/');
  expect(response?.status()).toBe(200);
  const view = page.locator('[data-preview-hydrated=true] [data-preview-content]');
  await expect(view).toBeVisible();
  expect(
    await view.getByRole('figure').evaluate(n => n.scrollWidth - n.clientWidth),
  ).toBeLessThanOrEqual(1);
  return view;
}

test('Scatter uses numeric spacing and exposes both coordinates through the keyboard', async ({
  page,
}) => {
  const view = await sample(page, 'scatter-stores');
  const ticks = view.locator('.genux-stat-x span');
  await expect(ticks).toHaveText(['100', '150', '200']);
  const aligned = await ticks.evaluateAll(nodes =>
    nodes.every(
      n => n.getBoundingClientRect().height <= parseFloat(getComputedStyle(n).lineHeight) + 1,
    ),
  );
  expect(aligned).toBe(true);
  const points = view.locator('.genux-scatter-point');
  await expect(points).toHaveCount(4);
  const [a, b, c] = await points.evaluateAll(nodes =>
    nodes.map(n => n.getBoundingClientRect().left),
  );
  expect((c! - b!) / (b! - a!)).toBeCloseTo(3, 1);
  await view.getByRole('radio').first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(view.locator('output')).toContainText('120');
  await expect(view.locator('output')).toContainText('15');
  await expect(view.getByRole('columnheader')).toHaveText(['Store', 'Visits', 'Orders']);
});

test('Histogram counts both ends once, retains empty intervals and updates the table', async ({
  page,
}) => {
  const view = await sample(page, 'histogram-delivery');
  await expect(view.getByRole('cell')).toHaveText(['2', '3', '0', '2']);
  await expect(view.getByRole('rowheader').last()).toHaveText('[30, 40]');
  await view.getByRole('radio').nth(2).check();
  await expect(view.locator('output')).toContainText('Count 0');
  await view.getByRole('button', { name: 'Use two intervals' }).click();
  await expect(view.getByRole('cell')).toHaveText(['5', '2']);
  await expect(view.locator('.genux-histogram-bin')).toHaveCount(2);
  await expect(view.getByRole('radio').last()).toBeChecked();
});

test('Stock distinguishes increases, decreases and unchanged closing prices without relying on color', async ({
  page,
}) => {
  const view = await sample(page, 'stock-week');
  await expect(view.locator('[data-candle]')).toHaveCount(4);
  for (const direction of ['up', 'down', 'flat'])
    await expect(view.locator('[data-candle=' + direction + ']').first()).toBeAttached();
  await view.getByRole('radio').nth(1).check();
  await expect(view.locator('output')).toContainText('Opening price 108');
  await expect(view.locator('output')).toContainText('Closing price 104');
  await expect(view.getByRole('cell').nth(5)).toHaveText('112');
});

test('Stock explains inconsistent bounds and clears the error after correction', async ({
  page,
}) => {
  const view = await sample(page, 'stock-check');
  await expect(view.getByRole('alert')).toContainText('high');
  await expect(view.getByRole('table')).toHaveCount(0);
  await view.getByRole('button', { name: 'Correct the high' }).click();
  await expect(view.getByRole('alert')).toHaveCount(0);
  await expect(view.getByRole('cell')).toHaveText(['100', '109', '97', '105']);
});

test('Box shows linear quartiles, observed whiskers and separate outliers', async ({ page }) => {
  const view = await sample(page, 'box-fulfilment');
  await expect(view.locator('.genux-box-outlier')).toHaveCount(1);
  await expect(view.getByRole('row').nth(1).getByRole('cell')).toHaveText([
    '2',
    '3',
    '4',
    '5',
    '5',
    '20',
  ]);
  await view.getByRole('radio').last().check();
  await expect(view.locator('output')).toContainText('Median 5.5');
});

test('Violin mirrors densities, preserves sample sizes and compares groups', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('genux-locale', 'tr'));
  const view = await sample(page, 'violin-duration');
  const paths = view.locator('.genux-violin-density');
  await expect(paths).toHaveCount(2);
  const extent = await paths.first().evaluate(n => n.getBoundingClientRect().width);
  expect(extent).toBeGreaterThan(10);
  await view.getByRole('radio').last().check();
  await expect(view.locator('output')).toContainText('Medyan');
  await expect(view.getByRole('row').nth(2).getByRole('cell').first()).toHaveText('8');
});

test('A constant sample has one position and no invented density', async ({ page }) => {
  const view = await sample(page, 'violin-constant');
  await expect(view.locator('.genux-violin-density')).toHaveCount(0);
  await expect(view.getByRole('cell').first()).toHaveText('3');
  await expect(view.locator('output')).toContainText('Median 6');
});
