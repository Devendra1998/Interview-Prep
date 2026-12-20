/**
 * Topic: Concurrency, Cancellation & Retry Patterns
 * Run: node 05-concurrency-and-retry.js
 */

// Q1: Retry with Exponential Backoff
async function retryWithBackoff(fn, retries = 3, baseDelayMs = 20) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      if (attempt === retries) throw err;
      const waitMs = baseDelayMs * 2 ** attempt;
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }
}

// Q2: Concurrency Limiter (run at most `limit` async tasks at once)
async function runWithConcurrency(tasks, limit = 2) {
  const results = new Array(tasks.length);
  let nextIdx = 0;

  async function worker() {
    while (nextIdx < tasks.length) {
      const idx = nextIdx++;
      results[idx] = await tasks[idx]();
    }
  }

  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}

// Q3: AbortController cancellation simulation
function cancellableTask(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(new DOMException("Aborted", "AbortError"));
    const timer = setTimeout(() => resolve("Completed"), ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );
  });
}

(async () => {
  console.log("--- Q1: Retry with Exponential Backoff ---");
  let calls = 0;
  const data = await retryWithBackoff(async () => {
    calls++;
    if (calls < 3) throw new Error("Transient error");
    return `Succeeded on attempt ${calls}`;
  });
  console.log(data);

  console.log("\n--- Q2: Concurrency Limiter (limit = 2) ---");
  const tasks = [1, 2, 3, 4].map(
    (n) => () => new Promise((r) => setTimeout(() => r(n * 10), 15))
  );
  console.log("Pool results:", await runWithConcurrency(tasks, 2));

  console.log("\n--- Q3: AbortController Cancellation ---");
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 10);
  try {
    await cancellableTask(100, controller.signal);
  } catch (err) {
    console.log("Cancelled:", err.name, "-", err.message);
  }
})();
