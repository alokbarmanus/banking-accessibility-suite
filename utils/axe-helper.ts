import { Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export interface ViolationSummary {
  id: string;
  impact: string | undefined;
  description: string;
  helpUrl: string;
  affectedElements: string[];
}

export async function runAxeScan(page: Page, tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']) {
  const results = await new AxeBuilder({ page })
    .withTags(tags)
    .analyze();
  return results;
}

export function logViolations(violations: any[], pageName: string) {
  if (violations.length === 0) {
    console.log(`\n✅ [${pageName}] No violations found`);
    return;
  }
  console.log(`\n❌ [${pageName}] ${violations.length} violation(s) found:`);
  violations.forEach((v, i) => {
    console.log(`\n  [${i + 1}] Rule: ${v.id}`);
    console.log(`       Impact: ${v.impact}`);
    console.log(`       Issue: ${v.description}`);
    console.log(`       Help: ${v.helpUrl}`);
    v.nodes.slice(0, 2).forEach((n: any) => {
      console.log(`       Element: ${String(n.target).substring(0, 80)}`);
    });
  });
}

export function filterBySeverity(violations: any[], severity: string) {
  return violations.filter(v => v.impact === severity);
}