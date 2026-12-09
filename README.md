# Banking Accessibility Test Suite

**WCAG 2.1 AA automated accessibility testing for banking applications using Playwright + axe-core**

A production-ready test automation framework that validates digital accessibility compliance across banking web interfaces. Built to reflect real-world ADA/accessibility QA engineering practices used in enterprise financial services environments.

---

## What This Suite Tests

| Coverage Area | Details |
|---|---|
| **WCAG 2.1 A / AA** | Full rule set via axe-core: `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` |
| **Violation severity** | Critical, Serious, Moderate, Minor — with hard CI gate on Critical |
| **Keyboard navigation** | Tab-order traversal, focus trap detection, skip navigation links |
| **Pages covered** | Login, Registration (high-risk form), About / static content |
| **Reporting** | HTML report (Playwright), JSON results, Markdown summary auto-posted to PRs |

---

## Tech Stack

- **TypeScript** — strictly typed test code
- **Playwright** — cross-browser automation and page interaction
- **@axe-core/playwright** `^4.14.1` — industry-standard accessibility engine
- **GitHub Actions** — CI/CD pipeline with PR comment reporting

---

## Project Structure

```
banking-accessibility-suite/
├── tests/
│   └── accessibility/
│       ├── wcag-full-scan.spec.ts       # Full WCAG AA scan across all pages
│       ├── pages/
│       │   ├── login.spec.ts            # Login page accessibility
│       │   ├── register.spec.ts         # Registration form accessibility
│       │   └── about.spec.ts            # Static content accessibility
│       └── components/
│           └── keyboard-nav.spec.ts     # Keyboard navigation + focus trap detection
├── utils/
│   ├── axe-helper.ts                    # axe-core wrapper: scan, log, filter by severity
│   ├── reporter.ts                      # JSON + Markdown report generation
│   └── test-pages.ts                    # Centralized page URL config
├── .github/
│   └── workflows/
│       └── accessibility-ci.yml         # GitHub Actions CI pipeline
├── playwright.config.ts
└── package.json
```

---

## How It Works

### 1. WCAG Full Scan
Runs axe-core against every configured banking page and checks for WCAG 2.1 A/AA violations. The CI pipeline **hard-fails on Critical violations** — matching enterprise quality gate standards.

```typescript
// axe-helper.ts — tags align with WCAG 2.1 AA standard
export async function runAxeScan(page: Page, tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']) {
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  return results;
}
```

Violations are filtered by severity:
- **Critical** → CI fails (zero tolerance)
- **Serious / Moderate / Minor** → logged, reported, tracked as Jira-ready findings

### 2. Keyboard Navigation Tests
Simulates real keyboard-only user journeys:
- **Tab traversal** — 15-step focus trail recorded per page
- **Focus trap detection** — flags if the same element receives focus 3+ consecutive times
- **Skip navigation** — checks for `<a href="#main">` skip links (WCAG 2.4.1)

### 3. CI/CD Quality Gate
Every push and pull request triggers the full suite on GitHub Actions:
- Tests run headless on `ubuntu-latest`
- Markdown summary auto-posted as a sticky PR comment
- HTML report and JSON results uploaded as artifacts (30-day retention)
- Pipeline **exits 1** if Critical violations are found

---

## Quick Start

```bash
# Install dependencies
npm install

# Install Playwright browser
npx playwright install chromium

# Run full suite
npm test

# Run individual page tests
npm run test:login
npm run test:register
npm run test:about

# Run keyboard navigation tests only
npm run test:keyboard

# Run full WCAG scan only
npm run test:scan

# Open HTML report
npm run report
```

---

## CI Pipeline

The GitHub Actions workflow (`.github/workflows/accessibility-ci.yml`) runs on every push and PR to `main` / `develop`:

```
Push / PR → Install → Run Tests → Post PR Comment → Upload Reports → Fail if Critical
```

PR comments include the auto-generated Markdown summary showing violation counts per page by severity.

---

## Accessibility Rules Covered (Sample)

| Rule ID | Description | WCAG Criterion |
|---|---|---|
| `color-contrast` | Text/background contrast ratio | 1.4.3 (AA) |
| `image-alt` | Images must have alt text | 1.1.1 (A) |
| `label` | Form inputs must have labels | 1.3.1 (A) |
| `keyboard` | All functionality keyboard accessible | 2.1.1 (A) |
| `focus-trap` | Custom — no focus trap allowed | 2.1.2 (A) |
| `skip-link` | Skip navigation link present | 2.4.1 (A) |
| `aria-*` | Valid ARIA roles and attributes | 4.1.2 (AA) |

---

## Relevance to Enterprise Banking

This suite is designed to mirror accessibility QA practices in regulated financial services:

- **ADA compliance** — Section 508 and WCAG 2.1 AA are legal requirements for US banking apps
- **Shift-left approach** — accessibility checks run on every PR before code merges
- **Severity-based gating** — Critical violations block releases; lower severity generates tracked findings
- **Keyboard-first testing** — validates screen reader and keyboard-only user journeys
- **Automated reporting** — produces Jira-ready defect evidence (element selectors, impact, help URLs)

---

## Author

**Alok Kumar Barman** — Senior QA Automation Engineer | SDET  
[LinkedIn](https://linkedin.com/in/alok-barman-qa-us) · [GitHub](https://github.com/alokbarmanus)
