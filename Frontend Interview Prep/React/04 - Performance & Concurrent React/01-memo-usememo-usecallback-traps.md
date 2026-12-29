---
topic: React.memo, useMemo & useCallback Traps
category: React / 04 - Performance & Concurrent React
type: performance+coding
priority: critical
related_code: ./01-memo-usememo-usecallback-traps.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# `React.memo`, `useMemo` & `useCallback` Traps

## 1. When Memoization Silently Fails (Top Interview Traps!)
1. **Wrapping a child with `React.memo`, then passing inline `{}` / `[]` / `() => {}` props** without `useMemo` / `useCallback` -> `Object.is` shallow comparison returns `false` on every render!
2. **Passing `children` JSX (`<MemoCard><p>Hi</p></MemoCard>`)**: `children` is a fresh JSX object every parent render -> breaks `React.memo`!
3. **Memoizing EVERYTHING**: Adds memory + dependency-array comparison overhead for cheap primitives — optimize slow renders (`Profiler`) or referential stability (`useEffect` deps) first!
4. **React Compiler (React 19)**: Automatically memoizes values and components at build time when rules of React are followed.
