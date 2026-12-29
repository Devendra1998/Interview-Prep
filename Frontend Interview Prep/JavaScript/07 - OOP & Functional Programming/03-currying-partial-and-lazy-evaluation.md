---
topic: Currying, Partial Application & Lazy Evaluation
category: 07 - OOP & Functional Programming
type: concept+coding
priority: high
related_code: ./03-currying-partial-and-lazy-evaluation.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Currying, Partial Application & Lazy Evaluation

## 1. Currying vs Partial Application
- **Currying**: Transforms `fn(a, b, c)` into chained calls `fn(a)(b)(c)` (supports multi-arg chunks too in practical JS `curry`: `c(1, 2)(3)` using `fn.length` arity).
  - **Gotcha**: `fn.length` ignores **default parameters** and **rest parameters (`...args`)**!
- **Partial Application**: Fixes `k` arguments upfront and returns a function taking the remaining `n - k` arguments (`bind` or `partial(fn, ...preset)`).

## 2. Eager Chains vs Lazy Evaluation (Generators)
- `[1..1_000_000].map(...).filter(...).slice(0, 3)` allocates **three intermediate million-item arrays** even though we only needed 3 items!
- **Lazy Sequence (Generator)**: Pulls **one item at a time** down the pipeline and **short-circuits** immediately once `take(3)` completes — $O(k)$ work instead of $O(N)$!
