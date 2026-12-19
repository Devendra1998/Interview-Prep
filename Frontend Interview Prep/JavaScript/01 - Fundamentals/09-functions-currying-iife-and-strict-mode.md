---
topic: Functions, Currying, IIFE & Strict Mode
category: 01 - Fundamentals
type: theory
priority: critical
related_code: ./09-functions-currying-and-iife.js
status: studied
confidence: 4
last_modified_by: Modified by Laptop
last_practiced: 2026-12-19
---

# Functions, Currying, IIFE & Strict Mode

## First-Class & Higher-Order Functions

- **First-Class Functions**: Functions in JS are values — they can be assigned to variables, passed as arguments, returned from functions, and have properties.
- **Higher-Order Function (HOF)**: A function that takes one or more functions as arguments (`map`, `filter`, `reduce`) OR returns a function (`bind`, `once`, `memoize`, `curry`).
- **Pure Function**: Same input always produces same output, with zero side effects (no mutating external state, no I/O).

## Regular Function vs Arrow Function

| Feature | Regular `function` | Arrow `() => {}` |
| --- | --- | --- |
| `this` binding | Dynamic (call-site) | Lexical (enclosing scope) |
| `arguments` object | Available (array-like) | Not available (inherits outer or use `...rest`) |
| `new` (Constructor) | Can be called with `new` | Throws `TypeError` (no `[[Construct]]`) |
| `.prototype` property | Exists | `undefined` |
| Hoisting | Declaration is hoisted fully | Variable-bound (`const`/`let` in TDZ) |
| Duplicate param names | Allowed in sloppy mode | Always `SyntaxError` |

## IIFE (Immediately Invoked Function Expression)

```js
(function () {
  const secret = "isolated";
})();
```

- Executes immediately upon creation and creates a private function scope without polluting the global namespace (widely used pre-ES6 before block scope `let`/`const` and ES Modules).

## Currying & Partial Application

- **Currying**: Transforming `f(a, b, c)` into `f(a)(b)(c)` — a sequence of unary functions.
- **Partial Application**: Fixing a few arguments now and returning a function expecting the remaining arguments (`f(a, b, c)` -> `g(b, c)`).
- **Use Cases**: Reusable configured utilities (loggers, validators, event handlers), function composition.

## `arguments` Object vs Rest Parameters (`...args`)

- `arguments` is **array-like** (has `.length`, indexed access, iterable, but NO `.map`/`.filter`). In non-strict mode without default/rest/destructured params, `arguments` aliases named parameters!
- `...args` (Rest parameter) is a **real `Array`**, works in arrow functions, and must be the last parameter.

## Strict Mode (`'use strict'`) & `globalThis`

Key effects of `'use strict'` (enabled automatically inside ES Modules and `class` bodies):
1. Assigning to an undeclared variable throws `ReferenceError` (prevents accidental globals).
2. Standalone function `this` is `undefined` instead of the global object.
3. Silent failures (writing to read-only properties, deleting non-configurable props) throw `TypeError`.
4. Duplicate parameter names (`function(a, a)`) throw `SyntaxError`.
5. `with` statement and legacy octal literals (`0123`) are disallowed.

- **`globalThis`**: Standardized cross-environment reference to the global object (`window` in browsers, `global` in Node, `self` in Web Workers).

## Common Interview Questions

1. **Difference between Function Statement/Declaration and Function Expression?**
   - Declarations are hoisted with their body (`function a() {}`); expressions (`const a = function() {}`) are not hoisted as callable functions and can be anonymous/IIFE.
2. **What is the difference between parameters and arguments?**
   - Parameters are variables listed in the function definition; arguments are the actual values passed at call time.
3. **Why can't arrow functions be used as constructors?**
   - They lack internal `[[Construct]]` and have no `.prototype` property; their `this` is lexically fixed and cannot bind to a newly created instance.

## Practice Notes (`2026-12-19` — Mock Round: 4/5)

- **`fn.length` Rule**: Only counts parameters **before** the first default parameter (`b = 10`) or rest parameter (`...rest`).
- **Multi-Arg Infinite Currying**: Collect `...args` per call and reduce (`sumMulti(1)(2, 3)(4)()` -> `10`) instead of accepting only a single parameter `b`.
- **`arguments` Aliasing**: Modifying `arguments[0]` updates parameter `a` in sloppy mode (without default/rest/destructured params), but stays unlinked in `'use strict'`.
- **Strict Mode Silent-Failure Prevention**: Assigning to a `writable: false` property is silently ignored in sloppy mode (value stays `10`) but throws `TypeError` in `'use strict'`.
