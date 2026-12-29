---
topic: Custom Hooks & useReducer Patterns
category: React / 02 - Hooks & Effects
type: coding
priority: high
related_code: ./03-custom-hooks-and-reducer.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Custom Hooks & `useReducer` Patterns

## 1. Custom Hooks Rules & Value
- Extract reusable **stateful logic** (`useDebouncedValue`, `usePrevious`, `useLocalStorage`) — remember each component calling a custom hook gets its **own isolated state**, NOT shared state!
- Always return stable callback references (`useCallback`) or clean tuples/objects so consumers can safely list them in dependency arrays.

## 2. When `useReducer` Beats `useState`
- Complex state transitions where multiple fields change atomically (`status` + `data` + `error` — prevents impossible states like `loading: true` AND `error: "fail"` simultaneously!).
- `dispatch` identity is **guaranteed stable** across renders — pass it down without extra `useCallback` wrappers!
