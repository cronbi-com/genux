import { expect, test, type Page } from '@playwright/test';

async function example(page: Page, id: string) {
  const response = await page.goto('/preview/line-' + id + '/small/');
  expect(response?.status()).toBe(200);
  const view = page.locator('[data-preview-hydrated=true] [data-preview-content]');
  await expect(view).toBeVisible();
  return view;
}
test('Keyboard selection names the day and its actual value without hiding the full table', async ({
  page,
}) => {
  const view = await example(page, 'orders');
  await expect(view.getByRole('figure', { name: 'Daily orders' })).toBeVisible();
  const table = view.getByRole('table', { name: 'Daily orders values' });
  await expect(table.getByRole('rowheader')).toHaveCount(5);
  await expect(table.getByRole('columnheader')).toHaveText(['Day', 'Orders']);
  const days = view.getByRole('radio');
  await days.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(days.nth(1)).toBeChecked();
  await expect(view.locator('output')).toContainText('Tue');
  await expect(view.locator('output')).toContainText('84');
  await expect(table.getByRole('row').nth(2)).toContainText('84');
});
test('Two series have distinct styles. The narrow plot and table stay inside the example', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 840 });
  await page.addInitScript(() => localStorage.setItem('genux-locale', 'tr'));
  const view = await example(page, 'channels');
  const lines = view.locator('.genux-line-series');
  await expect(lines).toHaveCount(2);
  const styles = await lines.evaluateAll(nodes =>
    nodes.map(n => getComputedStyle(n.querySelector('line')!).strokeDasharray),
  );
  expect(styles[0]).not.toEqual(styles[1]);
  await expect(view.getByRole('table')).toContainText('1.248');
  await expect(view.locator('.genux-chart-legend-item')).toHaveCount(2);
  await view.getByRole('radio').last().check();
  await expect(view.locator('output')).toContainText('Paz');
  const figure = view.locator('figure');
  expect(await figure.evaluate(node => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
  const headings = view.getByRole('table').getByRole('rowheader');
  await expect(headings).toHaveCount(7);
  const split = await headings.evaluateAll(nodes =>
    nodes.some(node => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return range.getClientRects().length > 1;
    }),
  );
  expect(split).toBe(false);
});
test('A missing value breaks the line, a negative value stays below zero and zero is measured', async ({
  page,
}) => {
  const view = await example(page, 'gaps');
  const marks = view.locator('.genux-line-series .genux-line-point');
  await expect(marks).toHaveCount(4);
  await expect(view.locator('.genux-line-series line')).toHaveCount(2);
  const heights = await marks.evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().y));
  expect(heights[1]).toBeGreaterThan(heights[2]!);
  await expect(view.getByRole('cell')).toHaveText(['14', '-6', 'Not recorded', '0', '9']);
  await view.getByRole('radio').nth(2).check();
  await expect(view.locator('output')).toContainText('Not recorded');
  await view.getByRole('button', { name: 'Restore missing value' }).click();
  await expect(view.locator('.genux-line-series line')).toHaveCount(4);
  await expect(view.locator('output')).toContainText('5');
});
test('An empty dataset and a flat series of real zeroes have different presentations', async ({
  page,
}) => {
  const view = await example(page, 'empty');
  await expect(view.getByText('No observations yet')).toBeVisible();
  await expect(view.getByRole('table')).toHaveCount(0);
  await view.getByRole('button', { name: 'Load zero values' }).click();
  await expect(view.getByRole('cell')).toHaveText(['0', '0', '0']);
  await expect(view.locator('.genux-line-series line')).toHaveCount(2);
  await view.getByRole('button', { name: 'Clear values' }).click();
  await expect(view.getByText('No observations yet')).toBeVisible();
});
