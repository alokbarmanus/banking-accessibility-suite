# Accessibility Defect Log — ParaBank Demo

> Format mirrors Chase/JPMC Jira defect documentation standard.
> Severity: Critical → blocks release | Major → must fix before release | Minor → backlog

---

## ADA-001 | Missing lang attribute on HTML element

| Field | Detail |
|---|---|
| **Page** | Login (index.htm) |
| **Severity** | Critical |
| **WCAG Criterion** | 3.1.1 Language of Page (Level A) |
| **Tool** | axe-core |
| **Screen Reader** | NVDA + Chrome |
| **Impact** | Screen reader cannot determine language — mispronounces all content for non-English users |
| **Element** | `<html>` |
| **Fix** | Add `lang="en"` to the `<html>` element |
| **Status** | Open |

---

## ADA-002 | Form input missing accessible label

| Field | Detail |
|---|---|
| **Page** | Register (register.htm) |
| **Severity** | Critical |
| **WCAG Criterion** | 1.3.1 Info and Relationships (Level A) / 4.1.2 Name, Role, Value |
| **Tool** | axe-core + Manual |
| **Screen Reader** | NVDA |
| **Impact** | Screen reader announces field as "edit blank" — user has no context for what to enter |
| **Element** | `<input type="text" name="customer.firstName">` |
| **Fix** | Add `<label for="firstName">First Name</label>` or `aria-label` attribute |
| **Status** | Open |

---

## ADA-003 | Insufficient color contrast on navigation links

| Field | Detail |
|---|---|
| **Page** | All pages (global nav) |
| **Severity** | Major |
| **WCAG Criterion** | 1.4.3 Contrast Minimum (Level AA) — requires 4.5:1 ratio |
| **Tool** | axe-core / Colour Contrast Analyser |
| **Actual Ratio** | 3.2:1 |
| **Required Ratio** | 4.5:1 |
| **Impact** | Low-vision users cannot distinguish navigation links from background |
| **Element** | `.nav a` |
| **Fix** | Darken link color from `#767676` to `#595959` or darker |
| **Status** | Open |

---

## ADA-004 | Keyboard focus not visible on submit button

| Field | Detail |
|---|---|
| **Page** | Login (index.htm) |
| **Severity** | Major |
| **WCAG Criterion** | 2.4.7 Focus Visible (Level AA) |
| **Tool** | Manual keyboard testing |
| **Screen Reader** | N/A — visual test |
| **Impact** | Keyboard-only users cannot see which element is focused — cannot operate the form |
| **Element** | `input[type="submit"]` |
| **Fix** | Add CSS: `input[type="submit"]:focus { outline: 3px solid #0056b3; outline-offset: 2px; }` |
| **Status** | Open |