---
topic: Function Polyfills (call, apply, bind, memoize)
category: 03 - Coding & Polyfills
type: coding
priority: critical
related_code: ./01-function-polyfills.js
status: studied
confidence: 4
last_modified_by: Modified by Laptop
last_practiced: 2026-12-23
---

# Function Polyfills (`call`, `apply`, `bind`, `memoize`)

## Core Ideas & Edge Cases

### 1. `Function.prototype.myCall(ctx, ...args)` & `myApply(ctx, argsArray)`
- **Key trick**: Temporarily attach the function (`this`) onto `ctx` using a unique **`Symbol()`** key (never a string key like `ctx.fn`, which could overwrite an existing property!), invoke `ctx[sym](...args)`, then `delete ctx[sym]`.
- **Edge cases**:
  - `ctx === null || ctx === undefined`: In non-strict mode falls back to `globalThis`; `Object(ctx)` boxes primitives like `42` or `"hi"`.
  - `myApply` must throw `TypeError` if `argsArray` is provided and not array-like (`!Array.isArray(args)`).

### 2. `Function.prototype.myBind(ctx, ...presetArgs)`
- Returns a wrapper function combining `presetArgs` and `callArgs`.
- **Senior edge case (`new` precedence)**: If the bound function is invoked with `new boundFn(...)`, `new` **must override** `ctx` (`this instanceof boundFn` is `true`), and `boundFn.prototype` should inherit from `fn.prototype`!

### 3. `memoize(fn)`
- Cache results in a `Map` keyed by serialized arguments (`JSON.stringify(args)` for primitives, or nested `Map` / `WeakMap` trie for object args).
- Preserve `this` context using `fn.apply(this, args)` so object methods work cleanly.

## Practice Notes (`2026-12-23` — Mock Round: 4/5)

- **Callable Guard**: Always validate `if (typeof this !== "function") throw new TypeError(...)` at the top of `myCall`, `myApply`, and `myBind`.
- **`myApply` `null` Args**: Default parameter `args = []` does not trigger on `null`, so `...(args ?? [])` prevents `TypeError: null is not iterable` while non-iterable primitives (`123`) throw `TypeError`.
- **`myBind` Prototype Guard**: Arrow functions have `fn.prototype === undefined`; `Object.create(undefined)` throws `TypeError`, so guard with `if (fn.prototype)` before setting `bound.prototype = Object.create(fn.prototype)`.
- **`memoize` Traps**: `JSON.stringify` maps `undefined`, `null`, and functions inside arrays all to `"null"`, treats `{a:1,b:2}` differently from `{b:2,a:1}`, and ignores `this` across different object instances unless `this` is keyed via `WeakMap`.
