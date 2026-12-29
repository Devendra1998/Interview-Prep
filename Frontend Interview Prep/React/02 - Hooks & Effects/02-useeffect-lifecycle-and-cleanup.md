---
topic: useEffect Lifecycle, Cleanup & Race Guard
category: React / 02 - Hooks & Effects
type: concept+coding
priority: critical
related_code: ./02-useeffect-lifecycle-and-cleanup.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# `useEffect` Lifecycle, Cleanup & Race Guard

## 1. Execution Order (`useEffect` vs `useLayoutEffect`)
- **`useEffect`**: Runs **asynchronously after paint** -> doesn't block visual rendering; ideal for subscriptions, timers, data sync.
- **`useLayoutEffect`**: Runs **synchronously after DOM mutation, before browser paint** -> use ONLY for measuring DOM layout (`getBoundingClientRect`) to prevent visual flicker!
- **Cleanup timing**: Runs **before the next effect re-runs** AND on **unmount**.

## 2. StrictMode Double Invocation & Race Conditions
- React 18+ StrictMode runs `mount -> cleanup -> remount` in dev to expose missing cleanups (unclosed sockets, un-aborted fetches!).
- **Async Fetch Race Fix**: Always pass `AbortController.signal` AND an `ignore` boolean flag in cleanup so slow previous responses never overwrite newer state!
- **When NOT to use `useEffect`**: Derived state (`fullName = first + " " + last`), transforming props for render, or handling direct user click events.
