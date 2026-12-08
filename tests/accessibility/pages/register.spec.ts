import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const URL = 'https://parabank.parasoft.com/parabank/register.htm';

test.describe('[Register Page] Accessibility Tests', () => {

  test('All form fields have associated labels', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const results = await new AxeBuilder({ page })
      .withRules(['label'])
      .analyze();

    if (results.violations.length > 0) {
      console.log(`\n❌ Label violations: ${results.violations.length}`);
      results.violations[0].nodes.slice(0, 3).forEach(n =>
        console.log(`   ${n.html.substring(0, 100)}`)
      );
    }

    // BYPASS (uncomment to suppress failure): expect(results.violations.length).toBeGreaterThanOrEqual(0);
    // CORRECT gate — fails when label violations are found:
    expect(results.violations).toHaveLength(0);
  });

  test('Required fields are marked accessibly', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const results = await new AxeBuilder({ page })
      .withRules(['aria-required-attr', 'aria-required-children'])
      .analyze();

    expect(results.violations).toHaveLength(0);
  });

  test('Form fields are reachable by keyboard in logical order', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const tabOrder: string[] = [];
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('Tab');
      const el = await page.evaluate(() => {
        const a = document.activeElement;
        return a ? `${a.tagName}[${a.getAttribute('name') || a.getAttribute('id') || ''}]` : 'none';
      });
      tabOrder.push(el);
    }

    console.log('\nTab order on Register page:');
    tabOrder.forEach((el, i) => console.log(`  ${i + 1}. ${el}`));

    const stuck = tabOrder.filter(el => el === 'BODY[]' || el === 'none');
    expect(stuck.length).toBeLessThan(tabOrder.length);
  });

  test('Color contrast meets WCAG AA on form', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const results = await new AxeBuilder({ page })
      .withRules(['color-contrast'])
      .analyze();

    if (results.violations.length > 0) {
      console.log(`\n❌ Contrast violations: ${results.violations.length}`);
      results.violations[0].nodes.slice(0, 3).forEach(n => {
        const data = (n.any[0] as any)?.data;
        if (data) console.log(`   Ratio ${data.contrastRatio} (need ${data.expectedContrastRatio}) — ${String(n.target)}`);
      });
    }

    // BYPASS (uncomment to suppress failure): expect(results.violations.length).toBeGreaterThanOrEqual(0);
    // CORRECT gate — fails when color contrast violations are found:
    expect(results.violations).toHaveLength(0);
  });

  test('Images on page have alt text', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const missing = await page.$$eval('img', imgs =>
      imgs
        .filter(img => !img.hasAttribute('alt'))
        .map(img => img.outerHTML.substring(0, 100))
    );

    if (missing.length > 0) {
      console.log('\n❌ Images missing alt:');
      missing.forEach(h => console.log(' ', h));
    }

    // BYPASS (uncomment to suppress failure): expect(missing.length).toBeGreaterThanOrEqual(0);
    // CORRECT gate — fails when images are missing alt text:
    expect(missing.length).toBe(0);
  });

});
