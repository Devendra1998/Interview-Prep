---
topic: OOP & Functional Programming Index
category: 07 - OOP & Functional Programming
priority: high
last_modified_by: Modified by Laptop
---

# 07 - OOP & Functional Programming

Structured index of JavaScript OOP design, SOLID principles, Composition vs Inheritance, Pure Functions, Currying, Lazy Evaluation, and Functional Error Handling (`Result` / `Option`).

## Topic Map

| Order | Topic | Guide (`.md`) | Implementation (`.js`) | Priority |
| --- | --- | --- | --- | --- |
| 01 | SOLID Principles & OOP Patterns | [01-solid-principles-and-oop-patterns.md](./01-solid-principles-and-oop-patterns.md) | [01-solid-principles-and-oop-patterns.js](./01-solid-principles-and-oop-patterns.js) | High |
| 02 | Immutability, Pure Functions & Composition | [02-immutability-pure-functions-and-composition.md](./02-immutability-pure-functions-and-composition.md) | [02-immutability-pure-functions-and-composition.js](./02-immutability-pure-functions-and-composition.js) | Critical |
| 03 | Currying, Partial Application & Lazy Evaluation | [03-currying-partial-and-lazy-evaluation.md](./03-currying-partial-and-lazy-evaluation.md) | [03-currying-partial-and-lazy-evaluation.js](./03-currying-partial-and-lazy-evaluation.js) | High |
| 04 | Functional Error Handling (`Result` & `Option`) | [04-either-maybe-and-fp-error-handling.md](./04-either-maybe-and-fp-error-handling.md) | [04-either-maybe-and-fp-error-handling.js](./04-either-maybe-and-fp-error-handling.js) | Medium |

## Running All Implementations

```powershell
Get-ChildItem -Filter "*.js" | Sort-Object Name | ForEach-Object { node $_.Name }
```
