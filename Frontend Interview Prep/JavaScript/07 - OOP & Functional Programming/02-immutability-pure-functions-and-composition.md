---
topic: Immutability, Pure Functions & Composition
category: 07 - OOP & Functional Programming
type: concept+coding
priority: critical
related_code: ./02-immutability-pure-functions-and-composition.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Immutability, Pure Functions & Composition

## 1. Pure Functions & Referential Transparency
- **Pure Function**: Same inputs ALWAYS return same output, and **zero observable side effects** (no mutation of arguments, globals, DOM, or I/O).
- **Why Frontend Loves Immutability**: React (`React.memo`, `useEffect` deps) and Redux check changes in **$O(1)$** via **`Object.is(prev, next)`** reference equality instead of deep comparison!

## 2. Structural Sharing
- Updating one nested path creates shallow copies **only along the changed spine**, while unchanged sibling subtrees stay shared by reference (`next.unchanged === prev.unchanged`) -> $O(\text{depth})$ instead of cloning everything!

## 3. `pipe` vs `compose`
- **`pipe(f, g, h)(x)`**: Left-to-right data flow (`h(g(f(x)))`) — mirrors how humans read steps.
- **`compose(h, g, f)(x)`**: Right-to-left math notation (`h(g(f(x)))`).
- **`pipeAsync`**: Uses `fns.reduce((acc, fn) => acc.then(fn), Promise.resolve(input))` so sync + async functions compose seamlessly!
