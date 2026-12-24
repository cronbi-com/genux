import { expect, test, type Page } from '@playwright/test';

async function example(page: Page, id: string, profile = 'small') {
  const response = await page.goto('/preview/' + id + '/' + profile + '/');
  expect(response?.status()).toBe(200);
  const view = page.locator('[data-preview-hydrated=true] [data-preview-content]');
  await expect(view).toBeVisible();
  return view;
}
test('Shipment history changes order without moving the underlying timestamps', async ({
  page,
}) => {
  const view = await example(page, 'timeline-shipment');
  const times = view.locator('time');
  await expect(times.first()).toHaveAttribute('datetime', '2026-12-16T09:10:00+03:00');
  await view.getByRole('button', { name: 'Newest first' }).click();
  await expect(times.first()).toHaveAttribute('datetime', '2026-12-18T11:40:00+03:00');
  await expect(times).toHaveCount(3);
});
test('Calendar keeps browsing separate from selection across leap day and year view', async ({
  page,
}) => {
  const view = await example(page, 'calendar-month');
  const selected = view.locator('output');
  const day = view.locator('[data-date="2028-02-28"]');
  await day.focus();
  await page.keyboard.press('ArrowRight');
  await expect(view.locator('[data-date="2028-02-29"]')).toBeFocused();
  await expect(selected).toHaveAttribute('data-value', '2028-02-28');
  await page.keyboard.press('Enter');
  await expect(selected).toHaveAttribute('data-value', '2028-02-29');
  await page.keyboard.press('ArrowRight');
  await expect(view.locator('[data-date="2028-03-01"]')).toBeFocused();
  await view.getByRole('button', { name: 'Year view' }).click();
  await view.getByRole('button', { name: 'April 2028' }).click();
  await expect(view.locator('[data-date="2028-04-01"]')).toBeFocused();
  await expect(selected).toHaveAttribute('data-value', '2028-02-29');
});
test('Masonry packs cards without overlap and preserves DOM order after resizing', async ({
  page,
}) => {
  const view = await example(page, 'masonry-board', 'large');
  const grid = view.locator('.genux-masonry');
  const labels = grid.locator('article strong');
  await expect(labels).toHaveCount(6);
  const before = await labels.allTextContents();
  for (const [width, cols] of [
    [920, 3],
    [520, 2],
    [288, 1],
  ] as const) {
    await grid.evaluate((node, px) => {
      node.style.width = px + 'px';
    }, width);
    await expect(grid).toHaveAttribute('data-columns', String(cols));
    await expect
      .poll(() =>
        grid.evaluate(node => {
          const cards = [...node.querySelectorAll('article')].map(el => el.getBoundingClientRect());
          return (
            new Set(cards.map(a => a.left)).size === Number(node.dataset.columns) &&
            cards.every(
              (a, i) =>
                a.height > 0 &&
                cards
                  .slice(i + 1)
                  .every(
                    b =>
                      a.right <= b.left ||
                      b.right <= a.left ||
                      a.bottom <= b.top ||
                      b.bottom <= a.top,
                  ),
            ) &&
            node.scrollWidth <= node.clientWidth + 1
          );
        }),
      )
      .toBe(true);
    await expect(labels).toHaveText(before);
  }
});
test('QR status removes stale codes, supports refresh and announces completion', async ({
  page,
}) => {
  const view = await example(page, 'qr-code-status');
  const qr = view.locator('.ant-qrcode svg');
  await expect(qr).toHaveCount(0);
  await view.getByRole('button', { name: 'Refresh code' }).click();
  await expect(qr).toBeVisible();
  await view.getByRole('button', { name: 'Simulate scan' }).click();
  await expect(qr).toHaveCount(0);
  await expect(view.getByRole('status')).toHaveText('Code scanned');
});
