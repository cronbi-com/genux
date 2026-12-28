import { expect, test, type Locator, type Page } from '@playwright/test';

// Geometry, scrolling and pointer behavior of the commerce, messaging and operations
// compositions. State logic is covered by docs/tests/commerce-additions.test.mjs.
async function example(page: Page, id: string) {
  const response = await page.goto(`/preview/${id}/small/`);
  // A second visit may be answered from the browser cache with 304.
  expect([200, 304]).toContain(response?.status());
  const view = page.locator('[data-preview-hydrated=true] [data-preview-content]');
  await expect(view).toBeVisible();
  return view;
}
// The preview document keeps the width of its device, so the example itself is made narrow.
const overflow = (view: Locator) =>
  view.evaluate(node => {
    node.style.width = '288px';
    const edge = node.getBoundingClientRect().right;
    // A tree scrolls inside its own box, so its rows may be wider than the box.
    return Math.max(
      ...[...node.querySelectorAll('*')]
        .filter(item => !item.parentElement?.closest('.ant-tree'))
        .map(item => item.getBoundingClientRect().right - edge),
    );
  });

test('Dense compositions fit a 320 pixel phone', async ({ page }) => {
  for (const id of [
    'cart-group-basic',
    'bottom-bar-basic',
    'filter-panel-basic',
    'reviews-basic',
  ]) {
    expect(await overflow(await example(page, id)), id).toBeLessThanOrEqual(1);
  }
  const view = await example(page, 'bottom-bar-basic');
  await overflow(view);
  for (const item of await view.locator('.genux-bottom-bar-item').all()) {
    const box = (await item.boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  }
});

test('An agreement opens its button only at the end of the text', async ({ page }) => {
  const view = await example(page, 'read-consent-agreement');
  await view.getByRole('checkbox').click();
  const dialog = page.getByRole('dialog');
  const accept = dialog.getByRole('button', { name: 'I have read and accept' });
  await expect(accept).toBeDisabled();
  await dialog.getByRole('region').focus();
  await page.keyboard.press('End');
  await expect(accept).toBeEnabled();
  await accept.click();
  await expect(view.getByRole('checkbox')).toBeChecked();
});

test('The mega menu keeps its panel open on the way there and closes with Escape', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.clock.install();
  const view = await example(page, 'mega-menu-basic');
  const trigger = view.getByRole('button', { name: 'All categories' });
  // Resting on the button opens the panel; the press that follows must not close it.
  await trigger.hover();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  const link = page.getByRole('link', { name: 'Garden', exact: true });
  await expect(link).toBeVisible();
  // The panel grows while it opens; its place counts once it rests.
  await (await link.elementHandle())!.waitForElementState('stable');
  const box = (await link.boundingBox())!;
  // The clock stands still on the way, so a slow machine does not look like a resting pointer.
  await page.clock.pauseAt(await page.evaluate(() => Date.now() + 500));
  await page.mouse.move(box.x + 4, box.y + 4, { steps: 12 });
  await expect.poll(() => link.evaluate(node => node.matches(':hover'))).toBe(true);
  await page.clock.runFor(400);
  await expect(link).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();

  // Focus inside the panel wins over a mouse that crosses the next title or leaves.
  await page.clock.resume();
  await page.mouse.move(900, 700);
  await page.keyboard.press('Enter');
  await expect(link).toBeVisible();
  // The focus may also arrive while the menu is already waiting to close.
  await link.hover();
  await link.evaluate(node =>
    node
      .closest('.genux-mega-menu > ul > li')!
      .addEventListener('pointerleave', () => setTimeout(() => node.focus(), 20), { once: true }),
  );
  await page.mouse.move(900, 700);
  await page.waitForTimeout(600);
  await expect(link).toBeFocused();
  await view.getByRole('button', { name: 'Services' }).hover();
  await page.waitForTimeout(600);
  await expect(link).toBeFocused();
  await page.mouse.move(900, 700);
  await page.waitForTimeout(600);
  await expect(link).toBeFocused();
});

test('Command search keeps the focus in its field and returns it afterwards', async ({ page }) => {
  const view = await example(page, 'command-search-basic');
  const opener = view.getByRole('button', { name: 'Open search' });
  // Safari gives a clicked button no focus, so the keyboard opens the window here.
  await opener.focus();
  await page.keyboard.press('Enter');
  const field = page.getByRole('combobox', { name: 'Search everywhere' });
  await expect(field).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(field).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(view.getByRole('status')).toHaveText('Opened: Shipping settings');
  await expect(opener).toBeFocused();
});
