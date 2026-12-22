---
topic: Array Polyfills (map, filter, reduce, flat)
category: 03 - Coding & Polyfills
type: coding
priority: critical
related_code: ./02-array-polyfills.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Array Polyfills (`map`, `filter`, `reduce`, `flat`)

## Core Ideas & Edge Cases

### 1. `Array.prototype.myMap(cb, thisArg)` & `myFilter(cb, thisArg)`
- **Sparse array handling**: Real `map`/`filter` **skip empty slots** (`if (!(i in this)) continue;` or `Object.hasOwn(this, i)`), while `myMap` still preserves the resulting array's `.length`!
- Pass `(element, index, array)` to `cb.call(thisArg, this[i], i, this)`.
- Validate `typeof cb === "function"` (throw `TypeError` otherwise).

### 2. `Array.prototype.myReduce(cb, initialValue)`
- **Most tested edge cases**:
  1. Check `arguments.length >= 2` (NOT `initialValue !== undefined`, because `undefined` is a valid explicit initialValue!).
  2. If no `initialValue`: pick the **first existing element** (skipping leading sparse holes), and if the array has zero existing elements, throw `TypeError: Reduce of empty array with no initial value`.
  3. Subsequent iterations pass `(acc, current, index, array)`.

### 3. `Array.prototype.myFlat(depth = 1)`
- Recursively flatten nested arrays while `depth > 0`; use `depth = Infinity` to flatten arbitrarily deep arrays.
- Can be implemented cleanly with `reduce` or an explicit stack for iterative flattening.
