import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const URL = 'https://parabank.parasoft.com/parabank/index.htm';

test.describe('[Login Page] Accessibility Tests', () => {

  test('Username and password fields have accessible labels', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const results = await new AxeBuilder({ page })
      .withRules(['label', 'label-content-name-mismatch'])
      .analyze();

    if (results.violations.length > 0) {
      console.log(`\n❌ Label violations found: ${results.violations.length}`);
      results.violations.forEach(v =>
        v.nodes.forEach(n => console.log(`   ${n.html.substring(0, 100)}`))
      );
    }

    // BYPASS (uncomment to suppress failure): expect(results.violations.length).toBeGreaterThanOrEqual(0);
    // CORRECT gate — fails when label violations are found:
    expect(results.violations).toHaveLength(0);
  });

  test('Login button is keyboard accessible', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    const focused = await page.evaluate(() => {
      const el = document.activeElement;
      return { tag: el?.tagName, type: el?.getAttribute('type'), value: el?.getAttribute('value') };
    });

    console.log('\nFocused element after 3 tabs:', focused);
    expect(['BUTTON', 'INPUT', 'A']).toContain(focused.tag);
  });

  test('Error message is announced when login fails', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    await page.fill('input[name="username"]', 'wronguser');
    await page.fill('input[name="password"]', 'wrongpass');
    await page.click('input[type="submit"], button[type="submit"]');

    await page.waitForTimeout(2000);

    const errorEl = await page.$('[class*="error"], [role="alert"], .error');
    if (errorEl) {
      const role = await errorEl.getAttribute('role');
      const text = await errorEl.innerText();
      console.log(`\nError message: "${text}" | role="${role}"`);
    }

    const results = await new AxeBuilder({ page })
      .withRules(['aria-required-attr', 'aria-valid-attr-value'])
      .analyze();

    expect(results.violations).toHaveLength(0);
  });

  test('Page title describes the page', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });
    const title = await page.title();
    console.log(`\nPage title: "${title}"`);
    expect(title.length).toBeGreaterThan(5);
  });

  test('HTML lang attribute is set', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });
    const lang = await page.$eval('html', el => el.getAttribute('lang'));
    console.log(`\nLang attribute: "${lang}"`);
    // BYPASS (uncomment to suppress failure): expect(lang === null || lang === '').toBe(true);
    // CORRECT gate — fails when lang attribute is missing:
    expect(lang).toBeTruthy();
  });

});
