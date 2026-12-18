---
topic: JavaScript Fundamentals Index
category: 01 - Fundamentals
priority: high
last_modified_by: Modified by Laptop
---

# 01 - JavaScript Fundamentals

Structured index of core JavaScript fundamentals for frontend interviews. Theory topics are stored as structured `.md` files, and hands-on/output questions are paired as runnable `.js` files.

## Topic Map

| Order | Topic | Theory (`.md`) | Coding (`.js`) | Priority |
| --- | --- | --- | --- | --- |
| 01 | Execution Context & Call Stack | [01-execution-context-and-call-stack.md](./01-execution-context-and-call-stack.md) | [01-execution-context-and-stack.js](./01-execution-context-and-stack.js) | Critical |
| 02 | Hoisting & Temporal Dead Zone (TDZ) | [02-hoisting-and-tdz.md](./02-hoisting-and-tdz.md) | [02-hoisting-and-tdz.js](./02-hoisting-and-tdz.js) | Critical |
| 03 | Scope, Lexical Environment & Closures | [03-scope-closures-and-lexical-env.md](./03-scope-closures-and-lexical-env.md) | [03-closures-and-scope.js](./03-closures-and-scope.js) | Critical |
| 04 | Data Types, Memory Model & Coercion | [04-data-types-and-type-coercion.md](./04-data-types-and-type-coercion.md) | [04-coercion-and-equality.js](./04-coercion-and-equality.js) | High |
| 05 | `this` Keyword & Binding Rules | [05-this-keyword-and-binding.md](./05-this-keyword-and-binding.md) | [05-this-binding.js](./05-this-binding.js) | Critical |
| 06 | Prototypes & Inheritance | [06-prototypes-and-inheritance.md](./06-prototypes-and-inheritance.md) | [06-prototypes-inheritance.js](./06-prototypes-inheritance.js) | High |
| 07 | ES6+ Modern Features | [07-es6-plus-features.md](./07-es6-plus-features.md) | [07-es6-plus-features.js](./07-es6-plus-features.js) | High |
| 08 | Memory Management & Garbage Collection | [08-memory-management-and-gc.md](./08-memory-management-and-gc.md) | — | Medium |
| 09 | Functions, Currying, IIFE & Strict Mode | [09-functions-currying-iife-and-strict-mode.md](./09-functions-currying-iife-and-strict-mode.md) | [09-functions-currying-and-iife.js](./09-functions-currying-and-iife.js) | Critical |
| 10 | Objects, Copying, Descriptors & Immutability | [10-objects-copying-descriptors-and-immutability.md](./10-objects-copying-descriptors-and-immutability.md) | [10-objects-copy-and-descriptors.js](./10-objects-copy-and-descriptors.js) | High |
| 11 | Error Handling, Operators & Gotchas | [11-error-handling-operators-and-gotchas.md](./11-error-handling-operators-and-gotchas.md) | [11-error-handling-and-loops.js](./11-error-handling-and-loops.js) | High |

## Running All Coding Files

```powershell
Get-ChildItem -Filter "*.js" | Sort-Object Name | ForEach-Object { node $_.Name }
```
