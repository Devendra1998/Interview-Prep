---
topic: Promises & Combinators
category: 02 - Async JavaScript
type: theory
priority: critical
related_code: ./03-promises-and-combinators.js
status: studied
confidence: 4
last_modified_by: Modified by Laptop
last_practiced: 2026-12-21
---

# Promises & Combinators

## Promise Lifecycle & States

A `Promise` represents the eventual completion or failure of an asynchronous operation. It has **3 states**:
1. **`pending`**: Initial state (neither fulfilled nor rejected).
2. **`fulfilled`**: Operation succeeded (`value` available).
3. **`rejected`**: Operation failed (`reason` / error available).

> Once **settled** (`fulfilled` or `rejected`), a Promise is **immutable** — calling `resolve` or `reject` again is silently ignored.

## Chaining Rules (`.then` / `.catch` / `.finally`)

- Every `.then()`, `.catch()`, and `.finally()` returns a **brand-new Promise**.
- Returning a plain value `v` fulfills the next Promise with `v`; returning a Promise `p` adopts `p`'s state; throwing an error rejects the next Promise.
- **`.catch()` Recovery**: Returning a normal value inside `.catch()` **recovers** the chain (the subsequent `.then()` runs!).
- **`.finally(fn)`**: Receives **no arguments** (`fn()`), passes through the upstream fulfillment value or rejection reason unchanged (unless `finally` itself throws or returns a rejected Promise).

## Promise Combinators Comparison

| Combinator | Resolves When | Rejects When | Output Shape |
| --- | --- | --- | --- |
| `Promise.all(iter)` | **All** promises fulfill | **First** promise rejects (fail-fast) | Array of values in input order |
| `Promise.allSettled(iter)` | **All** promises settle (never rejects) | Never | Array of `{ status: "fulfilled", value }` or `{ status: "rejected", reason }` |
| `Promise.race(iter)` | **First** promise settles (if fulfilled) | **First** promise settles (if rejected) | Single value or error |
| `Promise.any(iter)` | **First** promise **fulfills** | **All** promises reject | Single value (or `AggregateError` if all reject) |

## Common Interview Questions

1. **Difference between `Promise.race` and `Promise.any`?**
   - `race` settles on the first settled promise (even if rejected); `any` ignores rejections and waits for the first **fulfilled** promise (rejecting with `AggregateError` only if every promise rejects).
2. **What happens if you pass an empty array `[]` to `Promise.all([])` vs `Promise.race([])` vs `Promise.any([])`?**
   - `Promise.all([])` -> resolves immediately with `[]`.
   - `Promise.allSettled([])` -> resolves immediately with `[]`.
   - `Promise.race([])` -> stays **`pending` forever**!
   - `Promise.any([])` -> rejects immediately with `AggregateError`.
3. **Does `Promise.all` cancel the remaining promises if one fails?**
   - No! It stops waiting and rejects immediately, while already-started async work continues unless explicitly cancelled via `AbortController`.

## Practice Notes (`2026-12-21` — Mock Round: 4/5)

- **`.finally()` Return vs `throw`**: Returning a plain value inside `.finally()` is ignored (upstream value passes through unchanged), whereas throwing inside `.finally()` rejects the chain.
- **`.then(fn, errFn)` vs `.then(fn).catch(errFn)`**: The `errFn` second argument in `.then(fn, errFn)` handles only upstream rejections, NOT errors thrown inside `fn` itself — always prefer `.then(fn).catch(errFn)`.
- **`Promise.all` Input Order**: Output array always preserves the **input** order (`["A", "B"]`), even if the second promise finishes earlier.
- **`AggregateError.errors`**: When all promises in `Promise.any` reject (or `[]` is passed), `err` is an `AggregateError` and individual reasons live on `err.errors`.
