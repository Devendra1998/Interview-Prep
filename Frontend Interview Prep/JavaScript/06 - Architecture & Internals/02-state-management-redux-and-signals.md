---
topic: State Management, Redux & Signals
category: 06 - Architecture & Internals
type: architecture+coding
priority: critical
related_code: ./02-state-management-redux-and-signals.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# State Management: Redux & Signals

## 1. Flux / Redux Architecture
- **3 Core Principles**: Single source of truth, State is read-only (only changed by dispatching `actions`), Changes made with pure **reducers** `(state, action) => nextState`.
- **Middleware Pipeline**: `store => next => action => ...` wraps `store.dispatch` for logging, analytics, async thunks, or crash reporting.
- **Performance Pitfall**: Broad context/store selectors returning fresh objects (`{ a: s.a }`) every dispatch re-render consumers unless memoized (`reselect` / shallow equality).

## 2. Fine-Grained Reactivity (Signals)
- Used by **SolidJS, Preact Signals, Vue Refs, Angular Signals**.
- A `signal(val)` tracks which **`effect()`** or **`computed()`** read it during execution (via an `activeEffect` stack).
- When `sig.set(newVal)` runs, **ONLY subscribed effects re-run** — no component tree diffing needed!
- **Trade-off**: Signals excel at surgical high-frequency updates; Redux shines for time-travel debugging, strict audit logs, and predictable global state transitions.
