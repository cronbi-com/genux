import { expect, test, type Page } from '@playwright/test';

async function sample(page: Page, id: string, profile = 'small') {
  const response = await page.goto('/preview/' + id + '/' + profile + '/');
  expect(response?.status()).toBe(200);
  const view = page.locator('[data-preview-hydrated="true"] [data-preview-content]');
  await expect(view).toBeVisible();
  return view;
}

test('Descriptions use the container width and leave a long value readable', async ({ page }) => {
  const view = await sample(page, 'descriptions-order', 'large');
  const root = view.locator('.genux-descriptions');
  for (const [width, count] of [
    [980, 3],
    [710, 2],
    [288, 1],
  ] as const) {
    await root.evaluate((el, px) => {
      el.style.width = px + 'px';
    }, width);
    await expect(root).toHaveAttribute('data-columns', String(count));
    expect(await root.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
  }
  await expect(root).toHaveAttribute('data-layout', 'vertical');
  await expect(root).toContainText('Moda, Kadıköy');
});
test('Record options preserve a real zero, replace missing data and switch borders', async ({
  page,
}) => {
  const view = await sample(page, 'descriptions-delivery');
  await expect(view.getByText('0', { exact: true })).toBeVisible();
  await expect(view.getByText('Not provided')).toBeVisible();
  await view.getByRole('button', { name: 'Add sample note' }).click();
  await expect(view.getByText('Please leave the parcel at reception.')).toBeVisible();
  await view.getByRole('button', { name: 'Remove note' }).click();
  await expect(view.getByText('Not provided')).toBeVisible();
  const specs = await sample(page, 'descriptions-product');
  await expect(specs.locator('.ant-descriptions-bordered')).toBeVisible();
  await specs.getByRole('button', { name: 'Hide borders' }).click();
  await expect(specs.locator('.ant-descriptions-bordered')).toHaveCount(0);
});
test('Statistics respect the active language, preserve zero and separate loading from missing data', async ({
  page,
}) => {
  const view = await sample(page, 'statistic-states');
  await expect(view.getByText('0', { exact: true })).toBeVisible();
  await expect(view.getByText('No value available')).toBeVisible();
  await view.getByRole('button', { name: 'Show loading state' }).click();
  await expect(view.locator('.ant-skeleton')).toHaveCount(3);
  await view.getByRole('button', { name: 'Show values' }).click();
  await expect(view.locator('.ant-skeleton')).toHaveCount(0);
  await page.evaluate(() => localStorage.setItem('genux-locale', 'tr'));
  const numbers = await sample(page, 'statistic-overview');
  await expect(numbers).toContainText('Net satışlar');
  await expect(numbers).toContainText('48.260,50');
  await expect(numbers).toContainText('1.248');
  await expect(numbers).toContainText('2,4');
});
test('Countdown stops at zero and elapsed time resets independently', async ({ page }) => {
  await page.clock.install();
  const view = await sample(page, 'statistic-timers');
  await view.getByRole('button', { name: 'Start countdown' }).click();
  await view.getByRole('button', { name: 'Start stopwatch' }).click();
  await page.clock.fastForward(11500);
  await expect(view.getByRole('status')).toHaveText('Time is up.');
  await expect(view.getByRole('timer', { name: 'Time remaining' })).toContainText('00:00:00');
  await expect(view.getByRole('timer', { name: 'Elapsed time' })).toContainText(/00:00:1[1-9]/);
  await view.getByRole('button', { name: 'Reset stopwatch' }).click();
  await expect(view.getByRole('timer')).toHaveCount(1);
  await view.getByRole('button', { name: 'Restart countdown' }).click();
  await expect(view.locator('[role="status"]')).toBeEmpty();
  await expect(view.getByRole('timer', { name: 'Time remaining' })).not.toContainText('00:00:00');
});
