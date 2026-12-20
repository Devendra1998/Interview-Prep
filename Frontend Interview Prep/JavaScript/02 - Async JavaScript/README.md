---
topic: Async JavaScript Index
category: 02 - Async JavaScript
priority: critical
last_modified_by: Modified by Laptop
---

# 02 - Async JavaScript

Structured index of Asynchronous JavaScript topics for frontend interviews. Theory topics are stored as structured `.md` files, and hands-on/output questions are paired as runnable `.js` files.

## Topic Map

| Order | Topic | Theory (`.md`) | Coding (`.js`) | Priority |
| --- | --- | --- | --- | --- |
| 01 | Event Loop, Microtasks & Macrotasks | [01-event-loop-microtasks-macrotasks.md](./01-event-loop-microtasks-macrotasks.md) | [01-event-loop-order.js](./01-event-loop-order.js) | Critical |
| 02 | Callbacks & Inversion of Control | [02-callbacks-and-inversion-of-control.md](./02-callbacks-and-inversion-of-control.md) | [02-callbacks-pattern.js](./02-callbacks-pattern.js) | High |
| 03 | Promises & Combinators | [03-promises-and-combinators.md](./03-promises-and-combinators.md) | [03-promises-and-combinators.js](./03-promises-and-combinators.js) | Critical |
| 04 | `async` / `await` & Error Handling | [04-async-await-and-error-handling.md](./04-async-await-and-error-handling.md) | [04-async-await-patterns.js](./04-async-await-patterns.js) | Critical |
| 05 | Concurrency, Cancellation & Retry | [05-concurrency-cancellation-and-retry.md](./05-concurrency-cancellation-and-retry.md) | [05-concurrency-and-retry.js](./05-concurrency-and-retry.js) | High |

## Running All Coding Files

```powershell
Get-ChildItem -Filter "*.js" | Sort-Object Name | ForEach-Object { node $_.Name }
```
