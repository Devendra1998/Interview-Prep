---
topic: useState, useRef & Stale Closures
category: React / 02 - Hooks & Effects
type: concept+coding
priority: critical
related_code: ./01-usestate-useref-and-stale-closures.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# `useState`, `useRef` & Stale Closures

## 1. Rules of Hooks (Why Order Matters)
- React stores hooks in a **linked list per Fiber** indexed by call order. Conditional `if (x) useState(...)` shifts subsequent hook slots and corrupts state!

## 2. Lazy Initialization & `useRef`
- **Lazy initializer**: `useState(() => JSON.parse(localStorage.getItem("cfg")))` runs ONLY on mount, whereas `useState(expensiveCall())` re-runs `expensiveCall()` on every render!
- **`useRef`**: Mutable `{ current }` box that **persists across renders without triggering re-renders** (DOM refs, timer IDs, latest callback ref). Never read/write `ref.current` during render!

## 3. Stale Closure Trap
- A `setInterval(() => setCount(count + 1), 1000)` registered with `[]` captures initial `count = 0` forever (`0 -> 1 -> 1...`).
- **Fixes**: Use functional updater `setCount((c) => c + 1)`, or sync latest value into a `ref` inside an effect!
