---
topic: Prototypes & Inheritance
category: 01 - Fundamentals
type: theory
priority: high
related_code: ./06-prototypes-inheritance.js
status: studied
confidence: 2
last_modified_by: Modified by Laptop
last_practiced: 2026-12-19
---

# Prototypes & Inheritance

## Core Concept

JavaScript uses **prototypal inheritance** (delegation). Every object has an internal `[[Prototype]]` link pointing to another object (or `null`). When reading a property not found on the object itself, JS walks up the **prototype chain** until found or reaching `null`.

## `.prototype` vs `[[Prototype]]` (`__proto__`)

| Property | Lives On | Purpose |
| --- | --- | --- |
| `Fn.prototype` | Constructor functions (and classes) | The object that becomes the `[[Prototype]]` of instances created via `new Fn()` |
| `obj.__proto__` / `Object.getPrototypeOf(obj)` | Every object instance | Points to the object's actual `[[Prototype]]` (use `Object.getPrototypeOf` / `Object.setPrototypeOf` in modern code) |

## What `new Fn()` Does Internally

1. Creates a plain empty object `{}`.
2. Sets its `[[Prototype]]` to `Fn.prototype`.
3. Calls `Fn` with `this` bound to the new object.
4. Returns the new object (unless `Fn` explicitly returns a non-null object).

## ES6 `class` vs Constructor Functions

- ES6 `class` is primarily **syntactic sugar** over constructor functions + prototype delegation, with extra guardrails:
  - Class body runs in `'use strict'` automatically.
  - Classes cannot be invoked without `new` (throws `TypeError`).
  - Class declarations are in the **TDZ** (not callable before declaration).
  - Class methods are non-enumerable by default.
  - `extends` sets up both instance prototype chain (`Child.prototype -> Parent.prototype`) and static prototype chain (`Child -> Parent`).

## Useful Prototype Methods

- `Object.create(proto)`: Creates a new object with `[[Prototype]]` set directly to `proto` (`Object.create(null)` creates a dictionary with no prototype).
- `Object.hasOwn(obj, prop)` (modern replacement for `obj.hasOwnProperty(prop)`): Checks own properties only, ignoring the prototype chain (safe even on `Object.create(null)`).
- `a instanceof B`: Checks if `B.prototype` appears anywhere in `a`'s prototype chain.

## Common Interview Questions

1. **Why put methods on `Fn.prototype` instead of inside the constructor (`this.method = ...`)?**
   - Putting methods inside the constructor creates a new function copy in memory for every instance; placing them on `Fn.prototype` shares one function across all instances.
2. **How does `for...in` differ from `Object.keys()`?**
   - `for...in` iterates over all enumerable properties including inherited prototype properties; `Object.keys()` returns only own enumerable string keys.

## Practice Notes (`2026-12-19` — Mock Round: 1.5/5 — Needs Revision)

- **`.prototype` vs `getPrototypeOf`**: Instances do NOT have `.prototype` (`dog.prototype === undefined`); only constructors/classes have `.prototype`. Use `Object.getPrototypeOf(inst)` to inspect `[[Prototype]]`.
- **Why `Object.create(Parent.prototype)`**: `Child.prototype = Parent.prototype` would mutate `Parent.prototype` when adding child methods; `Child.prototype = new Parent()` invokes `Parent` unnecessarily with missing args. Resetting `Child.prototype.constructor = Child` keeps `.constructor` accurate.
- **Shadowing vs Mutation**: `c1.wheels = 6` creates an own property on `c1` without changing `Car.prototype.wheels`; `delete c1.wheels` reveals the prototype value again.
- **`Object.create(null)` Safety**: Calling `dict.hasOwnProperty(...)` throws `TypeError` because `Object.prototype` is not in its chain; always prefer `Object.hasOwn(dict, key)`.
