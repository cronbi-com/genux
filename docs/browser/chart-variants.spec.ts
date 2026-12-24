import { expect, test, type Page } from '@playwright/test';

async function example(page: Page, id: string) {
  await page.setViewportSize({ width: 320, height: 840 });
  const response = await page.goto('/preview/' + id + '/small/');
  expect(response?.status()).toBe(200);
  const view = page.locator('[data-preview-hydrated=true] [data-preview-content]');
  await expect(view).toBeVisible();
  const figure = view.getByRole('figure');
  expect(await figure.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  return view;
}

test('Area breaks the fill and the stroke at an unmeasured day', async ({ page }) => {
  const view = await example(page, 'area-gaps');
  await expect(view.locator('.genux-area-fill')).toHaveCount(2);
  await expect(view.locator('.genux-line-series line')).toHaveCount(2);
  await view.getByRole('radio').nth(2).check();
  await expect(view.locator('output')).toContainText('Not recorded');
  await view.getByRole('button', { name: 'Restore missing value' }).click();
  await expect(view.locator('.genux-area-fill')).toHaveCount(1);
  await expect(view.locator('output')).toContainText('45');
  await expect(view.getByRole('cell').nth(2)).toHaveText('45');
});

test('Bar uses the same scale for positive and negative values and preserves actual zero', async ({
  page,
}) => {
  const view = await example(page, 'bar-balance');
  const bars = view.locator('.genux-bar-value');
  await expect(bars).toHaveCount(3);
  const [gain, loss, zero] = await bars.evaluateAll(nodes =>
    nodes.map(n => {
      const r = n.getBoundingClientRect();
      return { left: r.left, right: r.right, width: r.width };
    }),
  );
  expect(gain!.left).toBeCloseTo(loss!.right, 0);
  expect(gain!.width).toBeCloseTo(2 * loss!.width, 0);
  expect(zero!.width).toBe(0);
  await expect(view.getByRole('cell')).toHaveText(['24', '-12', '0', 'Not recorded']);
});

test('Bar sorting moves category names, values and table rows together', async ({ page }) => {
  const view = await example(page, 'bar-categories');
  const first = view.getByRole('rowheader').first();
  await expect(first).toHaveText('Home');
  await view.getByRole('button', { name: 'Sort by orders' }).click();
  await expect(first).toHaveText('Electronics');
  await expect(view.getByRole('cell').first()).toHaveText('260');
  await expect(view.locator('.genux-bar-row').first()).toContainText('Electronics');
});

test('DualAxes has separate units and scales and one keyboard selection for both series', async ({
  page,
}) => {
  const view = await example(page, 'dual-axes-conversion');
  const axes = view.locator('.genux-line-axis');
  await expect(axes).toHaveCount(2);
  await expect(axes.last()).toBeInViewport({ ratio: 0.98, timeout: 1500 });
  await expect(view.locator('.genux-dual-column')).toHaveCount(5);
  await expect(view.getByRole('columnheader')).toHaveText(['Day', 'Orders', 'Conversion (%)']);
  const days = view.getByRole('radio');
  await days.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(days.nth(1)).toBeChecked();
  await expect(view.locator('output')).toContainText('180');
  await expect(view.locator('output')).toContainText('2.5');
  await expect(view.locator('.genux-line-axis').first()).toContainText('200');
  await expect(axes.last()).not.toContainText('200');
  await days.last().check();
  await expect(axes.first()).toBeInViewport({ ratio: 0.98 });
});

test('DualAxes retains independent observations on a partially missing day', async ({ page }) => {
  const view = await example(page, 'dual-axes-returns');
  await expect(view.locator('.genux-dual-column')).toHaveCount(4);
  await expect(view.locator('.genux-line-point')).toHaveCount(4);
  await view.getByRole('radio').nth(2).check();
  await expect(view.locator('output')).toContainText('Not recorded');
  await expect(view.locator('output')).toContainText('12');
});

test('Tiny exposes the exact values on demand and labels a missing last period', async ({
  page,
}) => {
  const view = await example(page, 'tiny-line');
  await expect(view.getByRole('table')).toHaveCount(0);
  await expect(view.locator('.genux-tiny-latest')).toContainText('Not recorded');
  const summary = view.locator('summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(view.getByRole('rowheader')).toHaveCount(5);
  await expect(view.getByRole('cell').last()).toHaveText('Not recorded');
  await page.keyboard.press('Space');
  await expect(view.getByRole('table')).toHaveCount(0);
});

test('Tiny progress can distinguish missing data from a measured zero', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('genux-locale', 'tr'));
  const view = await example(page, 'tiny-progress');
  await expect(view.locator('.genux-tiny-latest')).toContainText('%76', { timeout: 1500 });
  await expect(view.getByRole('progressbar')).toHaveAttribute('value', '76');
  await view.getByRole('button', { name: 'İlerlemeyi sıfırla' }).click();
  await expect(view.getByRole('progressbar')).toHaveAttribute('value', '0');
  await view.getByRole('button', { name: 'Değerleri temizle' }).click();
  await expect(view.getByRole('progressbar')).toHaveCount(0);
  await expect(view.getByRole('status')).toContainText('Henüz ölçüm yok');
});
