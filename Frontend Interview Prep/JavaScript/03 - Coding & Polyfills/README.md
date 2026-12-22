---
topic: Coding & Polyfills Index
category: 03 - Coding & Polyfills
priority: critical
last_modified_by: Modified by Laptop
---

# 03 - Coding & Polyfills

Structured index of the most frequently asked JavaScript coding problems and polyfills in frontend interviews. Each topic pairs a structured `.md` guide (edge cases, complexity, interview follow-ups) with a runnable `.js` implementation.

## Topic Map

| Order | Topic | Guide (`.md`) | Implementation (`.js`) | Priority |
| --- | --- | --- | --- | --- |
| 01 | Function Polyfills (`call`, `apply`, `bind`, `memoize`) | [01-function-polyfills.md](./01-function-polyfills.md) | [01-function-polyfills.js](./01-function-polyfills.js) | Critical |
| 02 | Array Polyfills (`map`, `filter`, `reduce`, `flat`) | [02-array-polyfills.md](./02-array-polyfills.md) | [02-array-polyfills.js](./02-array-polyfills.js) | Critical |
| 03 | Promise Combinator Polyfills (`all`, `allSettled`, `race`, `any`) | [03-promise-combinator-polyfills.md](./03-promise-combinator-polyfills.md) | [03-promise-combinator-polyfills.js](./03-promise-combinator-polyfills.js) | Critical |
| 04 | Rate Limiting (`debounce` & `throttle`) | [04-debounce-and-throttle.md](./04-debounce-and-throttle.md) | [04-debounce-and-throttle.js](./04-debounce-and-throttle.js) | Critical |
| 05 | Deep Utilities (`deepClone`, `deepEqual`, `flattenObject`) | [05-deep-clone-equal-flatten.md](./05-deep-clone-equal-flatten.md) | [05-deep-clone-equal-flatten.js](./05-deep-clone-equal-flatten.js) | High |
| 06 | Classic JS Systems (`EventEmitter` & `LRU Cache`) | [06-event-emitter-and-lru-cache.md](./06-event-emitter-and-lru-cache.md) | [06-event-emitter-and-lru-cache.js](./06-event-emitter-and-lru-cache.js) | High |

## Running All Implementations

```powershell
Get-ChildItem -Filter "*.js" | Sort-Object Name | ForEach-Object { node $_.Name }
```
