---
topic: Hoisting & Temporal Dead Zone (TDZ)
category: 01 - Fundamentals
type: theory
priority: critical
related_code: ./02-hoisting-and-tdz.js
status: studied
confidence: 3
last_modified_by: Modified by Laptop
last_practiced: 2026-12-18
---

# Hoisting & Temporal Dead Zone (TDZ)

## Core Concept

**Hoisting** is JavaScript's behavior of registering variable and function declarations in memory during the **Creation Phase** of an Execution Context, before code execution begins. Declarations are hoisted, **not initializations**.

## Declaration Behavior Matrix

| Declaration | Hoisted? | Initial Value in Creation Phase | Accessible Before Declaration Line? |
| --- | --- | --- | --- |
| `function foo() {}` | Yes | Full function body | Yes (can be called before declaration) |
| `var x = 10` | Yes | `undefined` | Yes (evaluates to `undefined`) |
| `let y = 10` | Yes | `<uninitialized>` (TDZ) | No (`ReferenceError`) |
| `const z = 10` | Yes | `<uninitialized>` (TDZ) | No (`ReferenceError`) |
| `var fn = function() {}` | Variable only (`var fn`) | `undefined` | Calling `fn()` throws `TypeError: fn is not a function` |
| `const fn = () => {}` | Variable only (`const fn`) | `<uninitialized>` (TDZ) | No (`ReferenceError`) |
| `class MyClass {}` | Yes | `<uninitialized>` (TDZ) | No (`ReferenceError`) |

## Temporal Dead Zone (TDZ)

- The **TDZ** is the period between entering a scope (when `let`, `const`, or `class` bindings are created) and reaching the line where the binding is initialized.
- Accessing the variable inside its TDZ throws `ReferenceError: Cannot access '...' before initialization`.
- Note: Even `typeof x` throws a `ReferenceError` if `x` is in the TDZ (unlike an undeclared variable, where `typeof undeclared` safely returns `"undefined"`).

## Key Rules & Gotchas

1. **Function Declarations vs Expressions**: Only function *declarations* are hoisted with their body.
2. **Duplicate Declarations**:
   - `var` allows redeclaration in the same scope (ignored if no assignment, overwrites if assigned).
   - `let`/`const` throw `SyntaxError` on redeclaration in the same scope.
3. **Precedence**: Function declarations take initial precedence over `var` declarations of the same name during creation; later assignments during execution overwrite the binding.

## Common Interview Questions

1. **Are `let` and `const` hoisted?**
   - Yes, they are hoisted into the Lexical Environment during the Creation Phase, but remain uninitialized in the TDZ until execution reaches their declaration.
2. **Why does `var fn = () => {}` throw `TypeError` instead of `ReferenceError` when called early?**
   - `fn` is hoisted as `var` with initial value `undefined`, and invoking `undefined()` is a `TypeError`.

## Practice Notes (`2026-12-18` — Mock Round)

- **TDZ Shadowing Proof**: Inside `{ console.log(x); let x = 20; }`, even if an outer `let x = 10` exists, `ReferenceError` is thrown because the inner `let x` is hoisted into the block's TDZ and shadows the outer binding.
- **Parameter Default TDZ**: Default parameters evaluate left-to-right; referencing a later parameter (`function(a = b, b = 2)`) throws `ReferenceError`.
- **Unreachable `if (false)` `var`**: `var` inside `if (false)` is still hoisted as `undefined` during Creation Phase because conditions are not evaluated until Execution Phase.
