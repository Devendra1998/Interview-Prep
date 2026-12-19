---
topic: ES6+ Modern Features
category: 01 - Fundamentals
type: theory
priority: high
related_code: ./07-es6-plus-features.js
status: studied
confidence: 3
last_modified_by: Modified by Laptop
last_practiced: 2026-12-19
---

# ES6+ Modern JavaScript Features

## Core Features Tested in Interviews

### 1. Destructuring, Rest & Spread
- **Destructuring**: Extract values from arrays/objects with defaults and renaming (`const { name: userName = 'Guest' } = user`).
- **Spread (`...`)**: Shallow-copies arrays/objects or expands iterables into arguments (`{ ...a, ...b }`). Watch out: nested objects are still copied by reference!
- **Rest (`...`)**: Collects remaining elements/arguments into an array (`function sum(...nums) {}`). Must be the last parameter.

### 2. Optional Chaining (`?.`) & Nullish Coalescing (`??`)
- `obj?.user?.name`: Short-circuits to `undefined` if `obj` or `obj.user` is `null` or `undefined`.
- `a ?? b`: Returns `b` **only** if `a` is `null` or `undefined` (unlike `a || b`, which falls back on any falsy value like `0`, `""`, `false`).

### 3. `Map` & `Set` vs Plain `Object` & `Array`

| Feature | `Map` | Plain `Object` |
| --- | --- | --- |
| Key types | Any value (objects, functions, primitives) | Strings and Symbols only |
| Key order | Guaranteed insertion order | Mostly insertion order (integer-like keys sorted first) |
| Size lookup | `map.size` ($O(1)$) | `Object.keys(obj).length` ($O(n)$) |
| Prototype collisions | None | Inherits `Object.prototype` keys unless `Object.create(null)` |

- **`Set`**: Stores unique values (uses SameValueZero equality: `NaN` equals `NaN`, `+0` equals `-0`).

### 4. `WeakMap` & `WeakSet`
- Keys in `WeakMap` (and values in `WeakSet`) must be **objects** (or non-registered Symbols) and are held **weakly**.
- If no other references to the key object exist, it can be **garbage collected** automatically.
- Not iterable (no `.size`, `.keys()`, `.forEach()`), preventing non-deterministic GC observation.
- **Use case**: Associating private metadata/caches with DOM nodes or objects without causing memory leaks.

### 5. `Symbol` & Iterators / Generators
- `Symbol('desc')`: Creates a guaranteed unique, non-string property key (skipped by `for...in`, `Object.keys()`, `JSON.stringify`).
- **Well-known symbols**: `Symbol.iterator`, `Symbol.toPrimitive`, `Symbol.toStringTag`.
- **Iterables**: Objects implementing `[Symbol.iterator]()` returning `{ next() -> { value, done } }` work with `for...of`, spread, and destructuring.
- **Generators (`function*`)**: Pause/resume execution via `yield`, useful for lazy sequences and custom iterables.

### 6. ES Modules (ESM) vs CommonJS (CJS)
- **ESM (`import`/`export`)**: Static structure (enables tree-shaking), live read-only bindings, async loading, strict mode by default.
- **CJS (`require`/`module.exports`)**: Dynamic/runtime loading, exports value copies (for primitives), synchronous.

## Practice Notes (`2026-12-19` — Mock Round)

- **Destructuring Default Trigger**: Defaults only activate on `undefined`, NOT `null` (`const { b = 2 } = { b: null }` yields `b === null`).
- **`Map` Object-Key Identity**: `map.set({ id: 1 }, val)` followed by `map.get({ id: 1 })` returns `undefined` because two object literals have distinct references; keep the same object reference for lookup.
- **`Symbol` Visibility**: `Object.keys()` and `JSON.stringify()` skip `Symbol` keys; inspect them with `Object.getOwnPropertySymbols()` or `Reflect.ownKeys()`.
- **Generator Execution**: Calling `gen()` only creates the suspended generator object; body code executes lazily up to the next `yield` on each `.next()` call, returning `{ value, done }`.
- **ESM Live Bindings**: Imported ESM bindings reflect updated values mutated inside the exporting module (unlike CommonJS primitive copies), though importers cannot reassign them directly.
