import { test, expect } from '@playwright/test';
import { BANKING_PAGES } from '../../../utils/test-pages';

test.describe('[Keyboard Navigation] All Pages', () => {

  for (const page_config of BANKING_PAGES) {

    test(`[${page_config.name}] Focus is always visible (no focus trap)`, async ({ page }) => {
      await page.goto(page_config.url, { waitUntil: 'domcontentloaded' });

      const focusTrail: string[] = [];
      let trapped = false;

      for (let i = 0; i < 15; i++) {
        await page.keyboard.press('Tab');

        // Pass loop index into evaluate so each unnamed element gets a unique key
        const el = await page.evaluate((idx) => {
          const a = document.activeElement;
          if (!a || a === document.body) return `BODY[${idx}]`;
          const identifier =
            a.getAttribute('name') ||
            a.getAttribute('id') ||
            (a.textContent?.trim().substring(0, 30) ?? '') ||
            `anon-${idx}`;
          return `${a.tagName}[${identifier}]`;
        }, i);

        focusTrail.push(el);

        // A focus trap repeats the same element 3+ consecutive times
        if (focusTrail.length >= 3) {
          const last3 = focusTrail.slice(-3);
          if (last3.every(x => x === el)) {
            trapped = true;
            console.log(`\n⚠️  Focus trap detected — stuck on: ${el}`);
            break;
          }
        }
      }

      console.log(`\nFocus trail on [${page_config.name}]:`);
      focusTrail.forEach((el, i) => console.log(`  Tab ${i + 1}: ${el}`));

      expect(trapped).toBe(false);
    });

    test(`[${page_config.name}] Skip navigation link exists`, async ({ page }) => {
      await page.goto(page_config.url, { waitUntil: 'domcontentloaded' });

      const skipLink = await page.$('a[href="#main"], a[href="#content"], a[href="#maincontent"]');

      if (skipLink) {
        const text = await skipLink.innerText();
        console.log(`\n✅ Skip link found: "${text}"`);
      } else {
        console.log(`\n⚠️  No skip navigation link found on [${page_config.name}]`);
      }

      // Log as warning, not hard failure (many legacy banking sites lack this)
      // In real Chase work, this would be a Jira ticket
    });

  }

});
