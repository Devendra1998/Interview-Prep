---
topic: Data Types, Memory Model & Type Coercion
category: 01 - Fundamentals
type: theory
priority: high
related_code: ./04-coercion-and-equality.js
status: studied
confidence: 3
last_modified_by: Modified by Laptop
last_practiced: 2026-12-18
---

# Data Types, Memory Model & Type Coercion

## JavaScript Data Types

### 7 Primitive Types (Immutable, Passed by Value)
1. `string`
2. `number` (IEEE 754 64-bit float; includes `NaN`, `Infinity`, `-0`)
3. `bigint` (arbitrary-precision integers, e.g., `10n`)
4. `boolean`
5. `undefined`
6. `null` (`typeof null === "object"` — historical JS bug)
7. `symbol` (unique identifiers)

### Reference Type (Mutable, Passed by Copy of Reference)
- `object` (plain objects, arrays, functions, dates, maps, sets, regex)

> Note: JS is always **pass-by-value**. For objects, the value passed is the **reference (pointer)** to the heap object. Mutating properties affects the shared object; reassigning the parameter does not affect the caller's variable.

## Equality Comparisons

| Operator / Method | Coercion? | `NaN === NaN` | `+0` vs `-0` |
| --- | --- | --- | --- |
| `==` (Loose Equality) | Yes (Abstract Equality) | `false` | `true` |
| `===` (Strict Equality) | No | `false` | `true` |
| `Object.is(a, b)` | No | `true` | `false` |

## Falsy Values (Only 8 in JS)

`false`, `0`, `-0`, `0n`, `""` (empty string), `null`, `undefined`, `NaN`.
Everything else (including `[]`, `{}`, `"0"`, `"false"`, `new Boolean(false)`) is **truthy**.

## Type Coercion Rules (Quick Reference)

- **`+` operator**: If either operand is a string (or converts to a string via `ToPrimitive`), performs string concatenation; otherwise numeric addition.
- **`-`, `*`, `/`, `%`, `<`, `>`**: Always coerce operands to numbers (`Number(x)`).
- **`==` rules**:
  - `null == undefined` is `true` (and neither equals anything else under `==`).
  - String vs Number -> converts String to Number.
  - Boolean vs anything -> converts Boolean to Number FIRST (`true -> 1`, `false -> 0`).
  - Object vs Primitive -> calls `ToPrimitive` (`[Symbol.toPrimitive]`, `valueOf()`, `toString()`).

## Common Interview Questions

1. **Why is `typeof null === "object"`?**
   - Legacy design bug from the first JS engine where objects had type tag `0` and `null` was represented as the null pointer (`0x00`).
2. **Difference between `undefined` and `null`?**
   - `undefined` means a variable is declared/missing a value (system default); `null` is an intentional assignment representing "no value".
3. **Why is `0.1 + 0.2 !== 0.3`?**
   - IEEE 754 binary floating-point representation cannot represent `0.1` and `0.2` exactly (`0.30000000000000004`). Compare using `Number.EPSILON`.

## Practice Notes (`2026-12-18` — Mock Round)

- **Boolean & Array `==` Traps**: `"0" == false`, `[] == false`, and `[] == ""` are all `true` (`false -> 0`, `[] -> "" -> 0`).
- **Plain Object Type Check**: `typeof [] === "object"` and `typeof null === "object"`; check non-array objects with `typeof val === "object" && val !== null && !Array.isArray(val)` (there is no `Object.prototype.isObject`).
- **`isNaN` vs `Number.isNaN`**: Global `isNaN("hello")` coerces to `Number("hello")` (`NaN`) and returns `true`, whereas `Number.isNaN("hello")` performs no coercion and safely returns `false`.
