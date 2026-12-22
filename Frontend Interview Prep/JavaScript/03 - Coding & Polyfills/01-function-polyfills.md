---
topic: Function Polyfills (call, apply, bind, memoize)
category: 03 - Coding & Polyfills
type: coding
priority: critical
related_code: ./01-function-polyfills.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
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
