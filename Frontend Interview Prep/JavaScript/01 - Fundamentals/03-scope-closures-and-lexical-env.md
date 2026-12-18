---
topic: Scope, Lexical Environment & Closures
category: 01 - Fundamentals
type: theory
priority: critical
related_code: ./03-closures-and-scope.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Scope, Lexical Environment & Closures

## Core Concepts

- **Scope**: Defines where a variable or function is accessible.
- **Lexical Scoping**: Scope is determined by **where code is written** (author time), not where it is called (runtime).
- **Scope Chain**: When a variable is not found in the current Lexical Environment, JS walks up the `outer` reference chain until Global Scope (or throws `ReferenceError`).
- **Closure**: A function bundled together with references to its surrounding **Lexical Environment**, allowing it to remember and access outer variables even after the outer function has finished executing.

## Types of Scope

| Scope Type | Created By | Variables Scoped |
| --- | --- | --- |
| **Global** | Top-level script/module | Variables declared outside functions/blocks |
| **Function** | `function` / arrow function body | `var`, `let`, `const`, parameters |
| **Block** | `{ ... }`, `if`, `for`, `while` | `let`, `const` (NOT `var`!) |
| **Module** | ES Modules (`import`/`export`) | Top-level bindings are module-private unless exported |

## Closures: Key Mechanics & Uses

- Closures capture **live bindings (references)**, not static snapshots of values.
- **Common Use Cases**:
  1. Data encapsulation / private state (module pattern, counters).
  2. Function factories (`createMultiplier(factor)`).
  3. Memoization & caching.
  4. Debounce / throttle / `once` utilities.
  5. Event handlers and React hooks state retention.
- **Watch Out (Memory)**: Closures keep referenced outer variables alive in memory; large unused objects captured in long-lived closures can cause memory leaks.

## Variable Shadowing

- Declaring an inner variable with the same name as an outer variable **shadows** the outer one inside the inner scope.
- **Illegal Shadowing**: Attempting to shadow a `let`/`const` with `var` inside the same or inner block throws a `SyntaxError` because `var` leaks out of block scope to the enclosing function/global scope.

## Common Interview Questions

1. **Why does a `for (var i = 0; i < 3; i++)` loop with `setTimeout` print `3, 3, 3`?**
   - `var` is function-scoped, so all 3 callbacks close over the **same** `i` binding, which equals `3` when the timers run. Using `let` creates a fresh block-scoped `i` per iteration.
2. **Do closures store values or references?**
   - References to the lexical environment bindings.
