---
topic: Concurrency, Cancellation & Retry Patterns
category: 02 - Async JavaScript
type: theory
priority: high
related_code: ./05-concurrency-and-retry.js
status: studied
confidence: 4
last_modified_by: Modified by Laptop
last_practiced: 2026-12-22
---

# Concurrency, Cancellation & Retry Patterns

## 1. Request Cancellation (`AbortController`)

- `const controller = new AbortController();` creates `{ signal, abort(reason) }`.
- Pass `{ signal: controller.signal }` to `fetch(url, { signal })` or `addEventListener(evt, fn, { signal })`.
- Calling `controller.abort()` rejects the pending `fetch` with `DOMException` (`name: "AbortError"`).
- **`AbortSignal.timeout(ms)`**: Built-in signal that automatically aborts after `ms` milliseconds.

## 2. Handling UI Race Conditions (Stale Requests)

- In search/typeahead inputs, Request #1 (`"re"`) might return *after* Request #2 (`"react"`), overwriting newer UI with stale data.
- **Fixes**:
  1. Cancel the previous `AbortController` before firing a new request.
  2. Or track a monotonic `requestId` / `latestId` and ignore responses from older IDs.

## 3. Retry with Exponential Backoff

- Retrying transient network errors immediately can overload servers; **exponential backoff** waits $base \times 2^{attempt}$ ms (plus optional random **jitter**) between retries.
- Only retry idempotent/transient failures (e.g., 5xx / network timeout), NOT 4xx client errors (like `400` or `401`).

## 4. Concurrency Limiter (Worker Pool)

- When processing 100 URLs, `Promise.all` fires all 100 at once (exhausting browser sockets/rate limits), while a `for...of` loop runs 1 at a time.
- A **concurrency pool** keeps at most `limit` (e.g., `3`–`5`) promises running concurrently, starting the next task as soon as any worker finishes.

## 5. `setTimeout` Recursive Scheduling vs `setInterval`

- `setInterval(fn, 100)` fires every 100ms regardless of how long `fn` takes — risking overlapping/queued runs if `fn` takes >100ms.
- Recursive `setTimeout` schedules the next run **after** the current task finishes, guaranteeing consistent spacing.

## Common Interview Questions

1. **How do you implement a timeout for `fetch`?**
   - Pass `signal: AbortSignal.timeout(5000)` (or pair `AbortController` with `setTimeout(() => controller.abort(), 5000)` and clear the timer in `finally`).
2. **When would you use Web Workers instead of Promises/`async`?**
   - Promises/`async` help with **I/O concurrency** on the main thread; **Web Workers** run **CPU-heavy work** (image processing, large parsing) on a separate OS thread so the UI doesn't freeze.

## Practice Notes (`2026-12-22` — Mock Round: 3.75/5)

- **Lazy Tasks in Concurrency Pool**: Pass thunk functions `() => fetch(u)` instead of eager `[fetch(u)]` Promises so tasks do not start before a worker picks them up.
- **Single-Thread `nextIdx++` Safety**: Inside `runWithConcurrency`, `worker()` is an `async` coroutine on the **single JS main thread** (not a separate OS thread); because `const idx = nextIdx++;` has no `await`, two workers never read the same index.
- **`AbortSignal.timeout(ms)` & `finally` Cleanup**: Manual `AbortController` + `setTimeout` must call `clearTimeout` in `finally` so successful fast requests don't leave timers hanging; `AbortSignal.timeout(ms)` handles this natively.
- **4xx Non-Retryable Errors**: Never retry client errors like `400` or `401` — only retry transient network/timeout or `5xx`/`429` failures.
