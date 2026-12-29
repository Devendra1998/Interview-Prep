---
topic: State Batching, Keys & Reconciliation
category: React / 01 - Fundamentals & Rendering
type: concept+coding
priority: critical
related_code: ./02-state-batching-and-reconciliation.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# State Batching, Keys & Reconciliation

## 1. Automatic Batching (React 18+) & Functional Updaters
- In React 18+, **ALL** state updates inside `setTimeout`, Promises, and native event listeners are **automatically batched** into a single re-render (unless wrapped in `flushSync`).
- **Trap**: Calling `setCount(count + 1)` 3 times reads the same render snapshot -> increments by **1**! Use functional updater **`setCount((c) => c + 1)`** -> increments by **3**.

## 2. Keys & Component Identity
- Changing a component's **`key`** forces React to **unmount the old instance and mount a fresh one** (great trick to reset a form/timer cleanly when `userId` changes without `useEffect`!).
- Changing component position/type (`<div>` -> `<span>`) destroys state; keeping same type & `key` preserves state.
