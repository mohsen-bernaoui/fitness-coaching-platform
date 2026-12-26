import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function demoSignIn(page: Page, role: 'Trainer' | 'Client' | 'Administrator') {
  await page.goto('/Login');
  await page.getByRole('button', { name: role, exact: true }).click();
  await expect(page).not.toHaveURL(/Login/);
}

async function expectNoSeriousViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    // The toast library adds invisible focus guards on purpose, to keep Tab order around a toast.
    .disableRules(['aria-hidden-focus'])
    .analyze();
  expect(violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')).toEqual([]);
}

test('a trainer sees their own clients and nobody else’s', async ({ page }) => {
  await demoSignIn(page, 'Trainer');
  await page.goto('/Trainer/Clients');
  await expect(page.getByText('Sami Trabelsi')).toBeVisible();
  // Amira belongs to the other trainer.
  await expect(page.getByText('Amira Jebali')).toHaveCount(0);
  await expectNoSeriousViolations(page);

  const mine = await page.request.get('/api/trainer/clients/clients');
  const theirs = (await (await page.request.get('/api/trainer/clients/unassigned')).json()).Clients;
  expect((await mine.json()).Clients.length).toBeGreaterThan(0);
  expect(JSON.stringify(theirs)).not.toContain('PhoneNumber');
});

test('a client logs only their weight', async ({ page }) => {
  await demoSignIn(page, 'Client');
  await page.goto('/Client/Progress');
  await page.getByRole('tab', { name: 'Log Body Metrics' }).click();
  await page.getByLabel('Weight (kg)').fill('80.2');
  const saved = page.waitForResponse((r) => r.url().includes('/progress/body-metrics'));
  await page.getByRole('button', { name: /save|log|record|submit/i }).last().click();
  expect((await saved).status()).toBe(201);
  await expectNoSeriousViolations(page);
});

test('a client cannot open the trainer area', async ({ page }) => {
  await demoSignIn(page, 'Client');
  await page.goto('/Trainer/Clients');
  await expect(page).toHaveURL(/Login/);
  expect((await page.request.get('/api/trainer/clients/clients')).status()).toBe(403);
});

test('an administrator sees the platform', async ({ page }) => {
  await demoSignIn(page, 'Administrator');
  await page.goto('/Admin/Dashboard');
  await expect(page.getByText('Total Users')).toBeVisible();
  await page.goto('/Admin/Clients');
  await expect(page.getByRole('cell', { name: 'Amira Jebali' })).toBeVisible();
  await expectNoSeriousViolations(page);
});
