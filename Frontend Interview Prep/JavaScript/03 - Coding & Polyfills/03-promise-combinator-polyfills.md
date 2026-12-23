---
topic: Promise Combinator Polyfills (all, allSettled, race, any)
category: 03 - Coding & Polyfills
type: coding
priority: critical
related_code: ./03-promise-combinator-polyfills.js
status: studied
confidence: 3
last_modified_by: Modified by Laptop
last_practiced: 2026-12-23
---

# Promise Combinator Polyfills (`all`, `allSettled`, `race`, `any`)

## Core Rules for All Polyfills

- Accept any **iterable** (`Array.from(iterable)` handles Arrays, Sets, etc.).
- Wrap every item with **`Promise.resolve(item)`** so non-Promise values (like `42` or `"ok"`) work cleanly.
- Maintain a **counter** (`completed++`) and store results by **index** (`results[i] = val`) — NEVER `results.push(val)`, which breaks input order!

## Edge Cases per Combinator

| Polyfill | Empty `[]` Behavior | Settlement Condition |
| --- | --- | --- |
| `promiseAll` | `resolve([])` immediately | Rejects on first rejection; resolves when `completed === items.length` |
| `promiseAllSettled` | `resolve([])` immediately | Never rejects; records `{ status: "fulfilled", value }` or `{ status: "rejected", reason }` |
| `promiseRace` | Stays `pending` forever | First `Promise.resolve(item)` to fulfill or reject settles the outer Promise |
| `promiseAny` | `reject(new AggregateError([], ...))` immediately | Resolves on first fulfillment; rejects with `AggregateError(errors, ...)` only when all reject |

## Practice Notes (`2026-12-23` — Mock Round: 3/5)

- **`[...iterable]` vs `Array.from`**: `Array.from(123)` silently returns `[]` instead of throwing `TypeError`; using `[...iterable]` inside `new Promise(...)` properly rejects non-iterables (`123`, `null`) while supporting `Set` and strings.
- **`results[i]` + Counter**: Never use `results.push(val)` (breaks input order) or `results.length === items.length` (sparse index assignment jumps `.length` early); always track a separate `--remaining === 0` counter.
- **`promiseAllSettled` via `Promise.all`**: Map each item with `Promise.resolve(item).then(value => ({ status: "fulfilled", value }), reason => ({ status: "rejected", reason }))` and pass the array to `Promise.all`.
- **`promiseAny` Error Order**: `err.errors` preserves **input order** (`errors[i] = err`), even when later promises reject earlier.
