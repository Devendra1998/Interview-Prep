---
topic: Context API & Re-render Pitfalls
category: React / 03 - State Management & Context
type: architecture+coding
priority: critical
related_code: ./01-context-api-and-render-pitfalls.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Context API & Re-render Pitfalls

## 1. The Context Re-render Problem
- Whenever a `<Ctx.Provider value={...}>` gets a **new object reference**, **EVERY consumer** calling `useContext(Ctx)` re-renders — even if it only uses `dispatch` or an unchanged slice!
- **Note**: `React.memo` on a child blocks *parent-triggered* re-renders, NOT updates from a context the child itself consumes!

## 2. 3 Proven Optimizations
1. **Split State Context & Dispatch Context** (action-only buttons subscribe to `DispatchCtx`, which never changes!).
2. **Memoize Provider `value`** with `useMemo(() => ({ user, login }), [user, login])`.
3. **Pass `children` as props** (Composition): `<Layout>{children}</Layout>` keeps `children` elements memoized from above when `Layout` state updates!
