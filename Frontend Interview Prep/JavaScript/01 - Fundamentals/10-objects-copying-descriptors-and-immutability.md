---
topic: Objects, Copying, Property Descriptors & Immutability
category: 01 - Fundamentals
type: theory
priority: high
related_code: ./10-objects-copy-and-descriptors.js
status: studied
confidence: 3
last_modified_by: Modified by Laptop
last_practiced: 2026-12-20
---

# Objects, Copying, Property Descriptors & Immutability

## Shallow Copy vs Deep Copy

- **Shallow Copy** (`{ ...obj }`, `Object.assign({}, obj)`, `[...arr]`, `arr.slice()`):
  - Copies top-level properties only. Nested objects/arrays still share the **same heap reference**.
- **Deep Copy**:
  1. **`structuredClone(obj)`** (Modern standard): Handles nested objects, arrays, `Date`, `Map`, `Set`, `RegExp`, `ArrayBuffer`, and **circular references**. Throws `DataCloneError` on functions, DOM nodes, and Symbols.
  2. **`JSON.parse(JSON.stringify(obj))`** (Limited workaround):
     - Drops `undefined`, functions, and `Symbol` keys.
     - Converts `Date` to ISO strings, `NaN`/`Infinity` to `null`.
     - Fails with `TypeError` on circular references and `BigInt`.
  3. **Custom recursive clone**: Required when cloning functions or preserving prototypes/custom handling.

## Object Immutability Methods

| Method | Add New Props? | Delete Props? | Modify Existing Values? | Reconfigure Descriptors? | Deep? |
| --- | --- | --- | --- | --- | --- |
| `Object.preventExtensions(obj)` | No | Yes | Yes | Yes | No (Shallow) |
| `Object.seal(obj)` | No | No | Yes (if `writable`) | No | No (Shallow) |
| `Object.freeze(obj)` | No | No | No | No | No (Shallow) |

> `const obj = {}` prevents **reassignment of the variable binding**, NOT mutation of `obj`'s properties. Use `Object.freeze` (recursively for deep freeze) to prevent property mutation.

## Property Descriptors (`Object.defineProperty`)

Every object property has a descriptor with either **data** attributes or **accessor** attributes:
- **Data Descriptor**: `value`, `writable` (can reassign?), `enumerable` (shows up in `for...in` / `Object.keys`?), `configurable` (can delete or change descriptor?).
- **Accessor Descriptor**: `get()`, `set(val)`, `enumerable`, `configurable` (cannot coexist with `value`/`writable`).
- Default via object literal (`{ a: 1 }`): `writable: true`, `enumerable: true`, `configurable: true`.
- Default via `Object.defineProperty`: all three flags default to **`false`**!

## Object Key Inspection Methods Comparison

| Method | Own Keys? | Inherited Keys? | Non-Enumerable? | Symbols? |
| --- | --- | --- | --- | --- |
| `for...in` | Yes | **Yes** | No | No |
| `Object.keys()` / `values()` / `entries()` | Yes | No | No | No |
| `Object.getOwnPropertyNames()` | Yes | No | **Yes** | No |
| `Object.getOwnPropertySymbols()` | Yes | No | **Yes** | **Yes** |
| `Reflect.ownKeys()` | Yes | No | **Yes** | **Yes** |

## Common Interview Questions

1. **Does `Object.freeze()` freeze nested objects?**
   - No, it is shallow. Nested objects remain mutable unless frozen recursively.
2. **How are `class` methods different from plain object methods regarding descriptors?**
   - `class` prototype methods have `enumerable: false` by default, so `Object.keys(ClassName.prototype)` does not list them.
3. **Why does `JSON.stringify` drop certain fields?**
   - JSON format only supports strings, numbers, booleans, `null`, arrays, and plain objects — not `undefined`, functions, `Symbol`, or `BigInt`.

## Practice Notes (`2026-12-20` — Mock Round: 3/5)

- **`structuredClone` Edge Cases**: Throws `DataCloneError` on functions, DOM nodes, or `Symbol` *values*, whereas `Symbol` *keys* on an object are silently skipped.
- **`Object.seal` vs `Object.freeze`**: `seal` prevents adding/deleting properties but **allows modifying existing `writable` values**; `freeze` blocks modifying values too.
- **`Object.defineProperty` Defaults**: Missing flags default to `false` (`enumerable: false`, `writable: false`, `configurable: false`). If `writable: false` and `configurable: true`, direct assignment fails (`TypeError` in strict) while `Object.defineProperty` or `delete` still succeeds.
- **Descriptor Conflict & `deepFreeze`**: Mixing `value`/`writable` with `get`/`set` throws `TypeError`. Implement `deepFreeze` by recursing over `Reflect.ownKeys(obj)` before calling `Object.freeze(obj)`.
