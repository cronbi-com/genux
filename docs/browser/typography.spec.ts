import { expect, test, type Page } from '@playwright/test';

async function openExample(page: Page, name: string) {
  const response = await page.goto('/preview/typography-' + name + '/small/');
  expect(response?.status()).toBe(200);
  const sample = page.locator('[data-preview-content]');
  await expect(sample).toBeVisible();
  await page.waitForFunction(() => document.querySelector('astro-island:not([ssr])') !== null);
  return sample;
}

test('Typography keeps a readable scale and code in a narrow preview', async ({ page }) => {
  const headings = await openExample(page, 'headings');
  const sizes = await headings
    .getByRole('heading')
    .evaluateAll(nodes => nodes.map(n => parseFloat(getComputedStyle(n).fontSize)));
  expect(sizes).toHaveLength(5);
  expect(sizes).toEqual([...sizes].sort((a, b) => b - a));
  const text = await openExample(page, 'text');
  for (const tag of ['code', 'kbd']) {
    const size = await text.locator(tag).evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(14);
  }
  await expect(text.locator('strong')).toHaveText('Delivery window');
  expect(await text.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
});

test('Disabled links stay inert and new tabs are isolated', async ({ page }) => {
  const sample = await openExample(page, 'links');
  const disabled = sample.getByRole('link', { name: 'Tracking unavailable' });
  await expect(disabled).not.toHaveAttribute('href', /.+/);
  await expect(disabled).toHaveAttribute('aria-disabled', 'true');
  await expect(disabled).toHaveAttribute('tabindex', '-1');
  const before = page.url();
  await disabled.focus();
  await page.keyboard.press('Enter');
  expect(page.url()).toBe(before);
  await expect(sample.locator('a[target="_blank"]')).toHaveAttribute('rel', /noopener/);
});

test('Long text expands and collapses with the keyboard and preserves the file extension', async ({
  page,
}) => {
  const sample = await openExample(page, 'overflow');
  const button = sample.getByRole('button', { name: 'Show more' }).last();
  await expect(button).toBeVisible();
  await expect(sample.locator('.genux-typography-file span').last()).toHaveText('.pdf');
  const p = sample.locator('p').last();
  const height = await p.evaluate(node => node.clientHeight);
  await button.press('Enter');
  const collapse = sample.getByRole('button', { name: 'Show less' });
  await expect(collapse).toHaveAttribute('aria-expanded', 'true');
  await expect(collapse).toHaveAttribute('aria-controls', (await p.getAttribute('id')) ?? '');
  expect(await p.evaluate(node => node.clientHeight)).toBeGreaterThan(height);
  await collapse.press('Space');
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  expect(await p.evaluate(node => node.clientHeight)).toBe(height);
});

test('Copy reports rejection and only announces success for a complete write', async ({ page }) => {
  await page.addInitScript(() => {
    let blocked = true;
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          if (blocked) {
            blocked = false;
            throw new Error('Denied');
          }
          document.documentElement.dataset.copied = text;
        },
      },
    });
  });
  const sample = await openExample(page, 'copy');
  const button = sample.getByRole('button', { name: 'Copy' });
  await button.click();
  await expect(sample.getByRole('status')).toContainText('Could not copy');
  await button.click();
  await expect(sample.getByRole('status')).toHaveText('Copied');
  await expect(page.locator('html')).toHaveAttribute('data-copied', 'GX-2026-00482');
});

test('Editable label restores focus, cancels, trims and commits on leaving', async ({ page }) => {
  const sample = await openExample(page, 'edit');
  const edit = sample.getByRole('button', { name: 'Edit' });
  const input = sample.getByRole('textbox', { name: 'Address label' });
  await edit.click();
  await expect(input).toBeFocused();
  await input.fill('Temporary');
  await input.press('Escape');
  await expect(edit).toBeFocused();
  await expect(sample.getByText('Home address', { exact: true })).toBeVisible();
  await edit.click();
  await input.fill('  İstanbul  ');
  await input.press('Enter');
  await expect(edit).toBeFocused();
  await expect(sample.getByText('İstanbul', { exact: true })).toBeVisible();
  await edit.click();
  await input.fill('Office');
  await input.evaluate(field => field.blur());
  await expect(sample.getByText('Office', { exact: true })).toBeVisible();
});

test('Catalog preserves its own heading and the embedded scale follows the body size', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('genux-locale', 'tr'));
  await page.goto('/components/typography/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
  await expect(page.locator('h1')).toHaveCount(1);
  const samples = page.locator('[data-heading-sample]');
  await expect(samples).toHaveCount(5);
  await expect(samples.first()).toHaveText('Siparişleriniz');
  const sizes = await samples.evaluateAll(nodes => {
    const host = nodes[0]!.closest<HTMLElement>('.genux-demo')!;
    host.style.setProperty('--font-size-body', '22px');
    host.style.setProperty('--text-title', '30px');
    host.style.setProperty('--text-section', '24px');
    return nodes.map(node => parseFloat(getComputedStyle(node).fontSize));
  });
  expect(sizes).toEqual([30, 24, 22, 22, 22]);
  await expect(page.locator('[data-doc-tab]')).toHaveCount(4);
  await expect(page.locator('.genux-typography-stack')).toHaveCount(6);
});

test('A narrow container retains full-size Turkish content in a dark preview', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('genux-locale', 'tr'));
  await page.goto('/preview/typography-overflow/small/?theme=dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const sample = page.locator('[data-preview-content]');
  await sample.evaluate(el => {
    el.style.maxWidth = '288px';
    el.style.setProperty('--font-size-body', '28px');
  });
  const more = sample.getByRole('button', { name: 'Devamını göster' });
  await expect(more).toHaveCount(2);
  await more.first().click();
  await expect(sample.getByRole('button', { name: 'Daha az göster' })).toBeVisible();
  await expect(sample.locator('p').first()).toHaveCSS('font-size', '28px');
  expect(await sample.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
});
