import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Al-Matn support and policy are linked and readable without scripts', async ({ browser, request }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 720 } });
  const page = await context.newPage();
  await page.goto('/');
  await page.locator('footer').getByRole('link', { name: 'Al-Matn Hub' }).click();
  await expect(page).toHaveURL(/\/al-matn-hub\/$/);
  await page.getByRole('link', { name: 'Al-Matn Hub privacy and data use policy' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Al-Matn Hub privacy policy');
  await expect(page.getByText('Backups and deletion', { exact: true })).toBeVisible();
  await expect(page.locator('article a[href^="mailto:"]')).toHaveText('hello@pengopal.com');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://pengopal.com/al-matn-hub/privacy/');
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(sitemap).toContain('https://pengopal.com/al-matn-hub/privacy/');
  await context.close();
});

test('Al-Matn pages fit a phone and pass accessibility checks', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const path of ['/al-matn-hub/', '/al-matn-hub/privacy/']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const results = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    expect(results.violations).toEqual([]);
  }
});
