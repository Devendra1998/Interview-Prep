---
topic: Playwright E2E & Flaky Test Elimination
category: Testing & Debugging / 02 - Mocking, MSW & E2E Testing
type: testing+coding
priority: medium
related_code: ./02-playwright-e2e-and-flaky-fixes.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Playwright E2E & Flaky Test Elimination

## Top Causes & Fixes for Flaky E2E Tests
1. **Arbitrary `waitForTimeout(2000)`**: Always use **web-first auto-retrying assertions** (`await expect(locator).toBeVisible()`) instead of hardcoded sleeps!
2. **Brittle CSS/XPath Selectors**: Locate by role/label (`page.getByRole("button", { name: "Submit" })`).
3. **Shared Test State**: Isolate auth/DB seeds per worker (`storageState`), intercept slow 3rd-party analytics via `page.route()`.
4. **Traces on Retry**: Enable `trace: "on-first-retry"` in CI to inspect DOM snapshots, console errors, and network timeline cleanly!
