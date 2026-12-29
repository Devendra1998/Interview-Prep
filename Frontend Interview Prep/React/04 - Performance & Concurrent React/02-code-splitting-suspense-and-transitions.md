---
topic: Code Splitting, Suspense & useTransition
category: React / 04 - Performance & Concurrent React
type: performance+coding
priority: high
related_code: ./02-code-splitting-suspense-and-transitions.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Code Splitting, `Suspense` & `useTransition`

## 1. `React.lazy` + `Suspense`
- Dynamically imports heavy routes/modals (`const Chart = lazy(() => import("./Chart"))`) so initial JS bundle stays small.
- **Important**: Always wrap `<Suspense fallback={...}>` in an **Error Boundary** too (network chunk load failure rejects the lazy promise!).

## 2. `useTransition` vs `useDeferredValue` vs Debounce
- **`useTransition`**: Marks a **state update** (`startTransition(() => setFilter(val))`) as **non-urgent/interruptible** — typing in the `<input>` stays 60fps while heavy list filtering yields cleanly to new keystrokes (`isPending` shows subtle spinner).
- **`useDeferredValue(val)`**: Useful when you don't own the `setState` (e.g., receiving `query` via props!).
- **Vs Debounce**: Debounce *delays* work by a fixed timer (`300ms`) even on fast machines; Transitions start **immediately** and interrupt only if user input arrives!
