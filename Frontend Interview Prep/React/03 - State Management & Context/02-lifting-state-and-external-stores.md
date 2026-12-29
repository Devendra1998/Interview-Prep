---
topic: Lifting State & useSyncExternalStore
category: React / 03 - State Management & Context
type: architecture+coding
priority: high
related_code: ./02-lifting-state-and-external-stores.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Lifting State & `useSyncExternalStore`

## 1. Colocating vs Lifting State
- Keep state as **close as possible** to where it's used; lift ONLY to the Lowest Common Ancestor that needs to coordinate siblings (or push state *down* into leaf components to isolate re-renders).

## 2. `useSyncExternalStore` (React 18+)
- Standard hook for subscribing React to **non-React external stores** (browser APIs like `navigator.onLine`, `matchMedia`, Redux/Zustand).
- Prevents **Tearing** during Concurrent Rendering (guarantees every component in one render pass sees the exact same store snapshot!).
- Requires `getSnapshot()` to return a **cached/referentially stable** value if nothing changed (returning a fresh `{}` every call triggers an infinite render loop!).
