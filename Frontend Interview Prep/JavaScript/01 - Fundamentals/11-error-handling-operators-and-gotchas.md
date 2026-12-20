---
topic: Error Handling, Operators & Control Flow Gotchas
category: 01 - Fundamentals
type: theory
priority: high
related_code: ./11-error-handling-and-loops.js
status: studied
confidence: 4
last_modified_by: Modified by Laptop
last_practiced: 2026-12-20
---

# Error Handling, Operators & Control Flow Gotchas

## `try / catch / finally` Rules

- `finally` **always runs**, whether an exception was thrown or not, and **even if `try` or `catch` executes a `return`**.
- **Return Override Trap**: If `finally` also has a `return` (or throws), it **overrides** any `return` value or thrown error from `try`/`catch`.
- Note: `try/catch` only catches **synchronous** runtime errors inside its block (not syntax/parse errors, and not errors thrown later inside `setTimeout` callbacks unless caught inside the callback or via `async/await` with `try/catch`).

## Built-in JavaScript Error Types

| Error Type | When Thrown |
| --- | --- |
| `SyntaxError` | Invalid JS syntax at parse time (or `JSON.parse` on invalid JSON) |
| `ReferenceError` | Accessing an undeclared variable or a `let`/`const` inside its TDZ |
| `TypeError` | Operating on an incompatible type (calling non-function, reading property of `null`/`undefined`, reassigning `const`) |
| `RangeError` | Number/length out of range (`new Array(-1)`, `(1).toFixed(200)`, Call Stack overflow) |
| `URIError` | Invalid arguments to `decodeURI()` / `encodeURI()` |

- **Custom Errors**: Extend `Error` (`class ValidationError extends Error`) and set `this.name = this.constructor.name`.

## Loop & Iteration Differences

| Construct | Iterates Over | Supports `break`/`continue`? | Works with `async/await` sequentially? |
| --- | --- | --- | --- |
| `for` / `while` | Index / condition | Yes | Yes |
| `for...of` | Iterable **values** (Array, String, Map, Set) | Yes | Yes |
| `for...in` | Enumerable **string keys** (including prototype chain!) | Yes | Yes |
| `Array.prototype.forEach` | Array elements (skips sparse holes) | **No** (`return` only skips current callback) | **No** (fires callbacks without awaiting) |

> Never use `for...in` for arrays — it iterates keys as strings (`"0"`, `"1"`), includes extra custom properties on the array/prototype, and order isn't guaranteed for non-standard keys.

## Operators & Short-Circuiting Gotchas

- **Logical Short-Circuiting**:
  - `a && b`: Returns `a` if falsy, else `b`.
  - `a || b`: Returns `a` if truthy, else `b`.
  - `a ?? b`: Returns `b` only if `a` is `null` or `undefined` (cannot mix directly with `&&`/`||` without parentheses -> `SyntaxError`).
- **`delete` Operator**:
  - Removes a property from an object (`delete obj.prop` returns `true` unless non-configurable).
  - Cannot delete `var`/`let`/`const` declarations (returns `false` in sloppy mode, `SyntaxError` in strict mode).
  - Using `delete arr[i]` leaves an `<empty>` **sparse hole** without updating `arr.length` (use `splice` instead).
- **Comma Operator `(a, b)`**: Evaluates all expressions left-to-right and returns the **last** one.

## Common Interview Questions

1. **What happens if both `try` and `finally` have `return` statements?**
   - `finally` executes after `try`'s return expression is evaluated, and `finally`'s `return` overrides `try`'s `return`.
2. **Why shouldn't you use `async/await` inside `Array.prototype.forEach`?**
   - `forEach` does not await the Promise returned by an `async` callback; use `for...of` for sequential awaits or `Promise.all(arr.map(...))` for concurrent awaits.
3. **Why is `typeof null` an `"object"`, and how do you reliably check for an Array or plain object?**
   - Check arrays with `Array.isArray(val)` and `null` explicitly with `val === null`.

## Practice Notes (`2026-12-20` — Mock Round: 3.5/5)

- **`try / finally` Snapshot**: `try { return count; } finally { count++; }` returns the pre-increment snapshot (`0`) unless `finally` itself has a `return`.
- **Error Suppression Warning**: A `return` inside `finally` suppresses/overrides any `throw` from `try` or `catch`.
- **`??` Mixing Rule**: Mixing `??` with `||` or `&&` without parentheses throws a parse-time `SyntaxError`.
- **Sparse Arrays**: `forEach` skips empty slots (`[10, , 30]` -> `10, 30`), whereas `for...of` yields `undefined` for empty slots (`10, undefined, 30`).
