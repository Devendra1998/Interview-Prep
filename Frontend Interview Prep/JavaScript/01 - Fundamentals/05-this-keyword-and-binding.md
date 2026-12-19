---
topic: this Keyword & Binding Rules
category: 01 - Fundamentals
type: theory
priority: critical
related_code: ./05-this-binding.js
status: studied
confidence: 4
last_modified_by: Modified by Laptop
last_practiced: 2026-12-19
---

# `this` Keyword & Binding Rules

## Core Concept

For regular functions, `this` is determined **at call time** (how the function is invoked), NOT where it is defined.
For **arrow functions**, `this` is **lexically bound** from the nearest enclosing non-arrow scope at definition time.

## The 4 Binding Rules (In Priority Order: Highest to Lowest)

| Priority | Rule | How Called | `this` Value |
| --- | --- | --- | --- |
| 1 (Highest) | **`new` Binding** | `new Fn()` | Newly created object linked to `Fn.prototype` |
| 2 | **Explicit Binding** | `fn.call(obj, a, b)`, `fn.apply(obj, [a, b])`, `fn.bind(obj)` | `obj` (first argument) |
| 3 | **Implicit Binding** | `obj.fn()` | `obj` (the object left of the dot) |
| 4 (Lowest) | **Default Binding** | `fn()` (standalone call) | `undefined` in `'use strict'`, global object (`window`/`global`) in sloppy mode |

## `call` vs `apply` vs `bind`

- `fn.call(ctx, arg1, arg2)`: Invokes immediately with comma-separated arguments.
- `fn.apply(ctx, [arg1, arg2])`: Invokes immediately with an array/array-like of arguments.
- `fn.bind(ctx, arg1)`: Returns a **new permanently bound function** (does not invoke immediately). `bind` cannot be overridden by another `call`/`apply`/`bind`, though `new` still takes precedence over `bind`.

## Arrow Functions & `this`

- Arrow functions do **not** have their own `this`, `arguments`, or `[[Construct]]` (cannot be called with `new`).
- `call`, `apply`, and `bind` **cannot change** an arrow function's `this`.
- Great for callbacks inside methods (`setTimeout`, `.map()`, event listeners) where preserving outer `this` is desired; bad as object methods when `this` should refer to the object.

## Common Gotchas

1. **Lost `this` on Method Extraction**: `const fn = obj.method; fn();` falls back to Default Binding!
2. **Callbacks**: Passing `obj.method` directly to `setTimeout(obj.method, 100)` detaches `obj`. Fix with `obj.method.bind(obj)` or `() => obj.method()`.
3. **DOM Event Listeners**: In regular function listeners (`el.addEventListener('click', function() {})`), `this` is `el` (`event.currentTarget`); in arrow functions, `this` is the enclosing lexical `this`.

## Practice Notes (`2026-12-19` — Mock Round: 4/5)

- **Nested Regular vs Arrow Inside Method**: Calling a plain `inner()` inside `obj.outer()` still falls back to Default Binding (`undefined` in strict mode), whereas `innerArrow()` lexically inherits `outer()`'s `this` (`obj`).
- **Double `bind`**: `fn.bind(a).bind(b)` or `fn.bind(a).call(b)` stays permanently bound to `a` (only `new` overrides `bind`).
- **Constructor `return` Rule**: Returning a non-null object from a constructor overrides `this` with that object; returning a primitive or `null` is ignored (`new` returns the newly created `this`).
