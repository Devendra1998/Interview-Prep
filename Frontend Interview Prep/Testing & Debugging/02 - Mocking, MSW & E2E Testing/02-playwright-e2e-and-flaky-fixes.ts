/**
 * Topic: Auto-Retrying Polling Assertion Helper (How Web-First Assertions Eliminate Flakiness)
 * Run: node 02-playwright-e2e-and-flaky-fixes.ts
 */
async function expectEventually(
  readCondition: () => Promise<boolean> | boolean,
  { timeoutMs = 200, intervalMs = 15 } = {}
): Promise<void> {
  const start = Date.now();
  while (true) {
    if (await readCondition()) return;
    if (Date.now() - start >= timeoutMs) {
      throw new Error(`Condition not met within ${timeoutMs}ms`);
    }
    await new Promise((r) => setTimeout(r, intervalMs));
  }
}

(async () => {
  let domVisible = false;
  setTimeout(() => {
    domVisible = true;
  }, 45);

  await expectEventually(() => domVisible);
  console.log("Web-first auto-retry succeeded when element became visible:", domVisible);
})();
