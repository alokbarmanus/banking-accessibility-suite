import { test, expect } from '@playwright/test';
import { runAxeScan, logViolations, filterBySeverity } from '../../utils/axe-helper';
import { BANKING_PAGES } from '../../utils/test-pages';
import {
  buildPageReport,
  saveReportAsJson,
  generateMarkdownSummary,
  saveMarkdownReport,
  PageViolationReport,
} from '../../utils/reporter';

const allReports: PageViolationReport[] = [];

test.describe('WCAG Full Scan — All Pages', () => {

  for (const page_config of BANKING_PAGES) {
    test(`[${page_config.name}] No critical WCAG AA violations`, async ({ page }) => {
      await page.goto(page_config.url, { waitUntil: 'domcontentloaded' });

      const results = await runAxeScan(page);
      logViolations(results.violations, page_config.name);

      const report = buildPageReport(page_config.name, page_config.url, results);
      allReports.push(report);

      const critical = filterBySeverity(results.violations, 'critical');
      const serious  = filterBySeverity(results.violations, 'serious');

      console.log(`\n📊 [${page_config.name}] Summary:`);
      console.log(`   Critical : ${critical.length}`);
      console.log(`   Serious  : ${serious.length}`);
      console.log(`   Passes   : ${results.passes.length}`);

      // BYPASS (comment out the line below to suppress failures and always pass):
      // expect(results.violations.length).toBeGreaterThanOrEqual(0);

      // CORRECT gate — fails when critical violations are found:
      expect(critical, `Critical violations on ${page_config.name}`).toHaveLength(0);
    });
  }

  test.afterAll(async () => {
    saveReportAsJson(allReports);
    const markdown = generateMarkdownSummary(allReports);
    saveMarkdownReport(markdown);
    console.log('\n📋 Reports saved to accessibility-results/');
  });

});
