---
topic: Controlled/Uncontrolled Inputs & Error Boundaries
category: React / 05 - Patterns, Forms & Error Boundaries
type: concept+coding
priority: critical
related_code: ./02-controlled-uncontrolled-and-error-boundaries.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Controlled/Uncontrolled Inputs & Error Boundaries

## 1. Controlled vs Uncontrolled Inputs
- **Controlled**: React state owns `value` + `onChange` (instant validation, conditional submit disable, formatting). Never switch between `undefined` and string (`value={name ?? ""}`).
- **Uncontrolled**: DOM owns state via `defaultValue` + `ref` (or `new FormData(e.currentTarget)` on submit) — great for large forms with zero per-keystroke re-renders! Note `<input type="file" />` is ALWAYS uncontrolled.

## 2. Error Boundaries (What They Catch vs Miss!)
- Implemented using class lifecycle methods **`static getDerivedStateFromError`** (render fallback UI) + **`componentDidCatch`** (log to Sentry).
- **What they DO catch**: Errors during render, lifecycle methods, constructors of child tree.
- **What they DO NOT catch**:
  1. Event handlers (`onClick` -> use `try/catch`).
  2. Async callbacks (`setTimeout`, Promises — unless thrown synchronously during render!).
  3. Server-side rendering or errors inside the Error Boundary itself!
