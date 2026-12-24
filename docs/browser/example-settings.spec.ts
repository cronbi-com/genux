import { test, expect, type Page } from '@playwright/test';

async function article(page: Page, slug: string) {
  const response = await page.goto('/components/' + slug + '/?tab=examples');
  expect(response?.status()).toBe(200);
  await page.locator('[data-preview-hydrated="true"]').first().waitFor({ state: 'attached' });
  const opener = page.locator('[data-tweaker-page-trigger] button:visible').first();
  await opener.click();
  const settings = page.locator('.genux-tweaker-panel [data-tweaker-settings]');
  await expect(settings).toHaveCount(1);
  return { opener, settings };
}
async function change(page: Page, label: string) {
  const option = page.getByRole('combobox', { name: label, exact: true });
  await option.focus();
  await option.press('Enter');
  await expect(option).toHaveAttribute('aria-expanded', 'true');
  await option.press('ArrowDown');
  await option.press('Enter');
  await expect(option).toHaveAttribute('aria-expanded', 'false');
}

test('Typography keeps the chosen level and edited action state after Escape', async ({ page }) => {
  const { opener, settings } = await article(page, 'typography');
  const headings = page.locator('[data-heading-sample]');
  await expect(headings).toHaveCount(5);
  await change(page, 'Heading level');
  await change(page, 'Copy and edit');
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
  await expect(headings).toHaveCount(1);
  await expect(headings).toHaveAttribute('data-heading-sample', '1');
  await expect(
    page.locator('[data-example-preview="typography-copy"] .genux-typography-stack button').first(),
  ).toBeDisabled();
  await opener.click();
  await expect(settings).toContainText('Disabled');
});
test('Calendar prevents weekend selection without interrupting keyboard browsing', async ({
  page,
}) => {
  await article(page, 'calendar');
  await change(page, 'Day selection');
  await page.keyboard.press('Escape');
  const view = page.locator('[data-example-preview="calendar-month"]');
  const sat = view.locator('[data-date="2028-02-26"]');
  await expect(sat).toHaveAttribute('aria-disabled', 'true');
  await sat.focus();
  await sat.press('Enter');
  await expect(view.locator('output')).toHaveAttribute('data-value', '2028-02-28');
  await sat.press('ArrowLeft');
  await page.keyboard.press('Enter');
  await expect(view.locator('output')).toHaveAttribute('data-value', '2028-02-25');
});
test('Bubble changes the assistant style without hiding the follow-up', async ({ page }) => {
  await article(page, 'bubble');
  await change(page, 'Assistant bubble');
  await page.keyboard.press('Escape');
  const view = page.locator('[data-example-preview="bubble-conversation"]');
  await expect(view.locator('.ant-bubble-content-filled')).toHaveCount(2);
  await view.getByRole('button', { name: 'Show follow-up' }).click();
  await expect(view.locator('.ant-bubble-content-filled')).toHaveCount(4);
});
test('Bar comparison keeps both weeks aligned after sorting', async ({ page }) => {
  await article(page, 'bar');
  await change(page, 'Order periods');
  await page.keyboard.press('Escape');
  const view = page.locator('[data-example-preview="bar-categories"]');
  await view.getByRole('button', { name: 'Sort by orders' }).click();
  await expect(view.locator('tbody tr').first().locator('td')).toHaveText(['260', '240']);
  await expect(view.locator('.genux-bar-value')).toHaveCount(8);
});
test('A step area never fills a gap and keeps its value table intact', async ({ page }) => {
  await article(page, 'area');
  const view = page.locator('[data-example-preview="area-gaps"]');
  const table = await view.locator('table').innerText();
  const fills = view.locator('.genux-area-fill');
  const path = await fills.first().getAttribute('d');
  await change(page, 'Line interpolation');
  await expect(fills).toHaveCount(2);
  await expect(fills.first()).not.toHaveAttribute('d', path!);
  expect(await view.locator('table').innerText()).toBe(table);
});
test('Image rotates inside its viewer and resets on the next image', async ({ page }) => {
  await page.goto('/preview/image-gallery/large/');
  const view = page.locator('[data-preview-hydrated=true] [data-preview-content]');
  await view.locator('.genux-image-open').first().click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Zoom in' }).click();
  await dialog.getByRole('button', { name: 'Rotate 90°' }).click();
  await expect(dialog.getByRole('status')).toContainText('100% · 90°');
  await dialog.getByRole('button', { name: 'Next image' }).click();
  await expect(dialog.getByRole('status')).toContainText('100% · 2 / 3');
});
test('A pickup QR download contains an SVG with a scannable path', async ({ page }) => {
  await page.goto('/preview/qr-code-pickup/small/');
  const download = page.waitForEvent('download');
  await page
    .locator('[data-preview-hydrated=true]')
    .getByRole('button', { name: 'Download QR code' })
    .click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('qr-code.svg');
  const stream = await file.createReadStream();
  let svg = '';
  for await (const chunk of stream) svg += chunk.toString();
  expect(svg).toContain('<svg');
  expect(svg).toContain('<path');
});

test('QR level applies exactly to the example and leaves its pickup number unchanged', async ({
  page,
}) => {
  await article(page, 'qr-code');
  const view = page.locator('[data-example-preview="qr-code-pickup"] .genux-qr-code');
  const pixels = view.locator('svg path').last();
  const before = await pixels.getAttribute('d');
  await change(page, 'Error correction');
  await expect(pixels).not.toHaveAttribute('d', before!);
  await expect(view).toContainText('GX-284');
});

test('Reduced motion does not leave a closed list over the next field', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const { settings } = await article(page, 'typography');
  await change(page, 'Heading level');
  await expect(page.locator('.genux-tweaker-panel .ant-select-dropdown:visible')).toHaveCount(0);
  await settings.locator('.ant-select').nth(1).click();
  await expect(settings.getByRole('combobox', { name: 'Delivery window style' })).toHaveAttribute(
    'aria-expanded',
    'true',
  );
});
