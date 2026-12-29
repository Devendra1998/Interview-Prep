---
topic: Functional Error Handling (`Result` & `Option`)
category: 07 - OOP & Functional Programming
type: coding
priority: medium
related_code: ./04-either-maybe-and-fp-error-handling.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Functional Error Handling (`Result` & `Option`)

## 1. Why Avoid `throw` Inside Pure Pipelines?
- Throwing an exception acts like an invisible `GOTO`, breaking TypeScript/JS return types and interrupting `pipe`/`map` chains.
- **`Result` (`Either`)**: Explicitly returns `{ ok: true, value }` or `{ ok: false, error }`!
- **`Option` (`Maybe`)**: Wraps nullable values (`Some(val)` vs `None`) so `.map()` / `.flatMap()` skip `null`/`undefined` safely without nested `if (!x) return null` checks.

## 2. Railway-Oriented Programming
- Once a `Result` enters the **`Err` track**, subsequent `.map()` and `.flatMap()` steps are **skipped cleanly** until the final `.match({ ok, err })` or `.unwrapOr(fallback)` handles both tracks explicitly!
