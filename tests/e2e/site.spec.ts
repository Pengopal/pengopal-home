import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** Stands in for Cloudflare Turnstile: renders nothing and hands back a token straight away. */
async function stubTurnstile(page: Page) {
  await page.addInitScript(() => {
    (window as unknown as { turnstile: unknown }).turnstile = {
      render: (_el: Element, opts: { callback: (t: string) => void }) => {
        setTimeout(() => opts.callback('test-token'), 0);
        return 'w1';
      },
      reset: () => {},
    };
  });
  await page.route('https://challenges.cloudflare.com/**', (r) => r.abort());
}

/** Opens the contact dialog and fills in a valid enquiry. */
async function fillContactForm(page: Page) {
  await page.locator('section#contact [data-open-contact]').click();
  const form = page.locator('section#contact form');
  await form.getByLabel('Name').fill('Ada');
  await form.getByLabel('Email').fill('ada@example.com');
  await form.getByLabel('What are you building?').fill('A multi-tenant SaaS with SSO.');
  return form;
}

test('the page loads without errors and fits a phone screen', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) errors.push(m.text()); });
  await page.route('https://challenges.cloudflare.com/**', (r) => r.abort());
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Software and AI, built end to end.');
  for (const [name, url] of [
    ['PengEmployee', 'https://employee.pengopal.com'],
    ['PengOPA', 'https://opa.pengopal.com'],
    ['PengLift', 'https://lift.pengopal.com'],
    ['PengSynth', 'https://synth.pengopal.com'],
    ['Tenantry', 'https://tenantry.pengopal.com'],
  ]) {
    await page.getByRole('tab', { name }).click();
    await expect(page.locator(`section#work a[href="${url}"]`)).toBeVisible();
  }

  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.waitForLoadState('networkidle');
  await page.setViewportSize({ width: 375, height: 812 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  for (const tab of await page.getByRole('tab').all()) {
    const box = (await tab.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(375);
  }
  expect(errors).toEqual([]);
});

test('the product previews update and a case study links back to its project', async ({ page }) => {
  await page.goto('/');
  const panel = page.getByRole('tabpanel');
  await expect(page.getByRole('tab')).toHaveText(['PengEmployee', 'PengSynth', 'PengOPA', 'PengLift', 'Tenantry']);
  await page.getByRole('tab', { name: 'PengOPA' }).click();
  await page.getByLabel('Test order in dollars').fill('199');
  await page.getByRole('button', { name: 'Run' }).click();
  await expect(panel.locator('output')).toContainText('No match');
  await page.getByLabel('Test order in dollars').fill('200');
  await page.getByRole('button', { name: 'Run' }).click();
  await expect(panel.locator('output')).toContainText('15% discount');

  await page.getByRole('tab', { name: 'PengSynth' }).press('ArrowLeft');
  await page.getByRole('slider', { name: /Hours per week/ }).press('ArrowLeft');
  await expect(panel.locator('output')).toContainText('34,476');
  await page.getByRole('tab', { name: 'PengLift' }).click();
  await expect(panel.locator('output')).toHaveText('Car 3 · 1 floor away');
  await panel.getByRole('button', { name: 'Static Zoning' }).click();
  await expect(panel.locator('output')).toHaveText('Car 2 · 4 floors away');
  await page.getByRole('tab', { name: 'PengSynth' }).click();
  await expect(panel.locator('output')).toHaveText('1 row fits, so it’s hers');
  await panel.getByLabel('She was born in 1987').uncheck();
  await expect(panel.locator('output')).toHaveText('831 rows fit');
  await panel.getByLabel('She was born in 1987').check();
  await panel.getByRole('button', { name: 'Synthetic copy' }).click();
  await expect(panel.locator('output')).toHaveText('8 rows fit, and none is hers');
  await page.getByRole('tab', { name: 'Tenantry' }).click();
  await panel.getByRole('button', { name: 'Orbit' }).click();
  await expect(panel.getByText('Continue with Orbit SSO')).toBeVisible();
  await panel.getByRole('link', { name: /View case study/ }).click();
  await expect(page.locator('h1')).toHaveText('Tenantry');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://pengopal.com/work/tenantry/');
  await page.getByRole('link', { name: /Selected work/ }).click();
  await expect(page.getByRole('tab', { name: 'Tenantry' })).toHaveAttribute('aria-selected', 'true');
});

test('the contact form sends an enquiry and says thank you', async ({ page }) => {
  await stubTurnstile(page);
  let body: Record<string, string> | undefined;
  await page.route('**/api/contact', async (r) => {
    body = r.request().postDataJSON();
    await r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
  });
  await page.goto('/');
  const form = await fillContactForm(page);
  await form.getByRole('button', { name: 'Send' }).click();
  await expect(page.locator('section#contact [data-success]')).toBeVisible();
  expect(body).toMatchObject({ name: 'Ada', email: 'ada@example.com', turnstileToken: 'test-token' });
});

test('if sending fails, the visitor gets an email link with their message', async ({ page }) => {
  await stubTurnstile(page);
  await page.route('**/api/contact', (r) => r.fulfill({ status: 502, contentType: 'application/json', body: '{"ok":false}' }));
  await page.goto('/');
  const form = await fillContactForm(page);
  await form.getByRole('button', { name: 'Send' }).click();
  const alert = page.locator('section#contact [data-failed]');
  await expect(alert).toBeVisible();
  expect(decodeURIComponent((await alert.locator('a').getAttribute('href'))!)).toContain('A multi-tenant SaaS with SSO.');
});

test('no WCAG 2.1 AA violations, in light and dark', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const ctx = await browser.newContext({ colorScheme, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.route('https://challenges.cloudflare.com/**', (r) => r.abort());
    await page.goto('/');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(results.violations.map((v) => `${colorScheme} ${v.id}`)).toEqual([]);
    await ctx.close();
  }
});

test('the 404 page, robots.txt and sitemap are served', async ({ page, request }) => {
  const res = await page.goto('/does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.locator('main a[href="/"]')).toBeVisible();
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://pengopal.com/sitemap-index.xml');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Disallow: /api/');
  const index = await request.get('/sitemap-index.xml');
  expect(index.status()).toBe(200);
  for (const product of ['employee', 'opa', 'lift', 'synth', 'tenantry']) {
    expect(await index.text()).toContain(`<loc>https://${product}.pengopal.com/sitemap.xml</loc>`);
  }
});
