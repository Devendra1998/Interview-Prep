---
topic: async / await & Error Handling
category: 02 - Async JavaScript
type: theory
priority: critical
related_code: ./04-async-await-patterns.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# `async` / `await` & Error Handling

## Core Mechanics

- **`async` function**: Always returns a **Promise** (any returned value `x` is wrapped via `Promise.resolve(x)`; any thrown error rejects the returned Promise).
- **`await expr`**: Suspends **only the current `async` function** (never blocks the Call Stack!). Everything after `await` is scheduled as a **microtask** once `expr` resolves.
- `await` works on non-Promises too (`await 42` wraps `42` in `Promise.resolve(42)` and yields one microtask tick).

## Sequential vs Concurrent Execution (Performance Trap)

- **Sequential (Slow when independent)**:
  ```js
  const a = await fetchA(); // waits for A
  const b = await fetchB(); // starts B only after A finishes!
  ```
- **Concurrent (Fast for independent tasks)**:
  ```js
  const [a, b] = await Promise.all([fetchA(), fetchB()]);
  ```

## `return await` vs `return` inside `try / catch`

- Outside `try/catch`: `return promise;` and `return await promise;` behave identically (except `return await` adds one microtask tick in older engines).
- **Inside `try/catch`**: **`return promise;` will NOT be caught by the local `catch` if `promise` rejects!** You **MUST** write `return await promise;` if you want the local `catch` (or `finally` timing) to handle a rejection before returning.

## `for await...of` (Async Iteration)

- Iterates over async iterables (`[Symbol.asyncIterator]`) or arrays of Promises sequentially, awaiting each item before moving to the next.

## Common Interview Questions

1. **Does `await` block JavaScript's single thread?**
   - No. It pauses only the enclosing `async` function and pops its frame off the Call Stack so other synchronous code and events continue running.
2. **Why does `async` inside `Array.prototype.forEach` fail to run sequentially?**
   - `forEach` ignores the Promise returned by each callback and does not `await` it; use `for...of` for sequential execution or `Promise.all(items.map(...))` for parallel execution.
