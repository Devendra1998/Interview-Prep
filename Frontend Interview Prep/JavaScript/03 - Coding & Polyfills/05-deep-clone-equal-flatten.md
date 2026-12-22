---
topic: Deep Utilities (deepClone, deepEqual, flattenObject)
category: 03 - Coding & Polyfills
type: coding
priority: high
related_code: ./05-deep-clone-equal-flatten.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Deep Utilities (`deepClone`, `deepEqual`, `flattenObject`)

## 1. `deepClone(value, seen = new WeakMap())`
- Handle primitives (`val === null || typeof val !== "object"`).
- **Circular references**: Store `seen.set(val, clone)` **before** recursing into child properties; if `seen.has(val)` return `seen.get(val)` immediately!
- Handle special built-ins (`Date`, `RegExp`, `Array`, `Map`, `Set`) and Symbol keys (`Reflect.ownKeys(val)`).

## 2. `deepEqual(a, b, seen = new WeakMap())`
- Fast path: `Object.is(a, b)` (handles `===`, `NaN === NaN`, and `+0 !== -0`).
- Reject mismatched types, `null`, or `Array.isArray(a) !== Array.isArray(b)`.
- Handle `Date` (`a.getTime() === b.getTime()`), arrays (same length + recursive elements), and plain objects (same `Object.keys` length + `Object.hasOwn(b, k)` + recursive values).

## 3. `flattenObject(obj, prefix = "")`
- Convert nested objects/arrays into flat dot-notation keys:
  `{ a: { b: [10, 20] } }` → `{ "a.b.0": 10, "a.b.1": 20 }`.
- Beware empty objects/arrays and `null` values (treat `null` as a leaf value!).
