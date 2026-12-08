import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const URL = 'https://parabank.parasoft.com/parabank/about.htm';

test.describe('[About Page] Accessibility Tests', () => {

  test('Page has logical heading structure', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const headings = await page.$$eval('h1,h2,h3,h4', els =>
      els.map(el => ({ tag: el.tagName, text: el.innerText.substring(0, 60) }))
    );

    console.log('\nHeading structure:');
    headings.forEach(h => console.log(`  ${h.tag}: ${h.text}`));

    const h1s = headings.filter(h => h.tag === 'H1');
    expect(h1s.length).toBeGreaterThanOrEqual(1);
  });

  test('Navigation links are descriptive (no "click here")', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const badLinks = await page.$$eval('a', links =>
      links
        .map(a => a.innerText.trim().toLowerCase())
        .filter(text => ['click here', 'read more', 'here', 'more'].includes(text))
    );

    if (badLinks.length > 0) {
      console.log('\nNon-descriptive links found:', badLinks);
    }

    expect(badLinks.length).toBe(0);
  });

  test('Navigation menu is keyboard accessible', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const navLinks = await page.$$('nav a, [role="navigation"] a');
    console.log(`\nSemantic nav links found: ${navLinks.length}`);

    if (navLinks.length === 0) {
      console.log('❌ No <nav> landmark found — navigation is not semantically marked up');
    }

    // BYPASS (uncomment to suppress failure): expect(navLinks.length).toBeGreaterThanOrEqual(0);
    // CORRECT gate — fails when no semantic <nav> landmark is found:
    expect(navLinks.length).toBeGreaterThan(0);
  });

  test('Full WCAG scan passes on static content page', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded' });

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    console.log(`\nPasses: ${results.passes.length} | Violations: ${results.violations.length}`);

    if (results.violations.length > 0) {
      results.violations.forEach(v =>
        console.log(`  ❌ [${v.impact}] ${v.id}: ${v.help}`)
      );
    }

    // BYPASS (uncomment to suppress failure): expect(results.violations.length).toBeGreaterThanOrEqual(0);
    // CORRECT gate — fails when critical violations are found:
    expect(results.violations.filter(v => v.impact === 'critical')).toHaveLength(0);
  });

});
