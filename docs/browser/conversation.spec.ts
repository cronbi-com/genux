import { expect, test, type Page } from '@playwright/test';

async function sample(page: Page, id: string) {
  const response = await page.goto('/preview/' + id + '/small/');
  expect(response?.status()).toBe(200);
  const view = page.locator('[data-preview-hydrated=true] [data-preview-content]');
  await expect(view).toBeVisible();
  return view;
}
test('A recorded reply can pause and finish. Reduced motion shows it immediately', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const view = await sample(page, 'bubble-stream');
  await page.clock.install();
  await view.getByRole('button', { name: 'Start reply' }).click();
  await page.clock.fastForward(500);
  await view.getByRole('button', { name: 'Pause reply' }).click();
  const message = view.locator('.genux-message-text');
  const part = await message.innerText();
  expect(part.length).toBeGreaterThan(0);
  await page.clock.fastForward(6000);
  await expect(message).toHaveText(part);
  await view.getByRole('button', { name: 'Resume reply' }).click();
  await page.clock.runFor(6000);
  await expect(message).toContainText('before 18:00.');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await view.getByRole('button', { name: 'Replay reply' }).click();
  await expect(message).toContainText('before 18:00.');
  await expect(view.getByRole('status')).toHaveText('Reply complete');
});
test('Sources and check details can open independently in one reply', async ({ page }) => {
  const view = await sample(page, 'bubble-review');
  const sources = view.getByRole('button', { name: /Order records/ });
  const step = view.getByRole('button', { name: /Check pickup point/ });
  await expect(sources).toHaveAttribute('aria-expanded', 'false');
  await sources.focus();
  await page.keyboard.press('Enter');
  await expect(view.getByText('Branch register')).toBeVisible();
  await step.focus();
  await page.keyboard.press('Space');
  await expect(view.getByText('Moda branch · Counter 2')).toBeVisible();
  await expect(sources).toHaveAttribute('aria-expanded', 'true');
  await sources.click();
  await expect(view.getByText('Branch register')).toBeHidden();
  await expect(step).toHaveAttribute('aria-expanded', 'true');
  await expect(view.getByText('Moda branch · Counter 2')).toBeVisible();
});
test('References keep working links distinct from local records and an empty list', async ({
  page,
}) => {
  let view = await sample(page, 'sources-references');
  await expect(view.getByRole('link')).toHaveCount(2);
  await expect(view.getByRole('link').first()).toHaveAttribute(
    'href',
    'https://x.ant.design/components/bubble/',
  );
  view = await sample(page, 'sources-records');
  await expect(view.getByRole('link')).toHaveCount(0);
  await expect(view.getByText('Branch register')).toBeVisible();
  view = await sample(page, 'sources-empty');
  await expect(view.getByText('No references available')).toBeVisible();
  await view.getByRole('button', { name: 'Load records' }).click();
  await expect(view.getByText('Branch register')).toBeVisible();
});
test('Retry and cancellation update visible states without losing expanded details', async ({
  page,
}) => {
  let view = await sample(page, 'thought-chain-retry');
  const step = view.getByRole('button', { name: /Check stock/ });
  await step.click();
  await expect(view.getByText('Inventory record unavailable.')).toBeVisible();
  await view.getByRole('button', { name: 'Retry check' }).click();
  await expect(step).toHaveAttribute('aria-expanded', 'true');
  await expect(view.getByText('Two units reserved.')).toBeVisible();
  view = await sample(page, 'thought-chain-cancel');
  await view.getByRole('button', { name: 'Stop check' }).click();
  await expect(view.getByText('Check stopped')).toBeVisible();
  await view.getByRole('button', { name: 'Restart check' }).click();
  await expect(view.getByText('Checking')).toBeVisible();
});
