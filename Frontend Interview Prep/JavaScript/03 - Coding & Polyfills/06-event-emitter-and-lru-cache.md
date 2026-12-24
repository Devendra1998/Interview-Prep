---
topic: Classic JS Systems (EventEmitter & LRU Cache)
category: 03 - Coding & Polyfills
type: coding
priority: high
related_code: ./06-event-emitter-and-lru-cache.js
status: studied
confidence: 3
last_modified_by: Modified by Laptop
last_practiced: 2026-12-24
---

# Classic JS Systems (`EventEmitter` & `LRU Cache`)

## 1. `EventEmitter` (Pub-Sub Pattern)
- Core API:
  - `on(event, fn)`: Register listener (return an `unsubscribe()` function for clean ergonomics!).
  - `off(event, fn)`: Remove specific listener.
  - `once(event, fn)`: Wrap `fn` so it removes itself via `off(event, wrapper)` when fired — attach `wrapper.original = fn` so `off(event, fn)` can cancel an unfired `once` listener too!
  - `emit(event, ...args)`: Iterate over a **shallow copy** (`[...listeners]`) so `once` removing itself during `emit` does not skip the next listener!

## 2. `LRUCache(capacity)` — $O(1)$ `get` & `put`
- JavaScript's **`Map`** preserves **insertion order**!
- **Trick**: Treat the start (`map.keys().next().value`) as **Least Recently Used (LRU)** and the end (most recently inserted) as **Most Recently Used (MRU)**:
  - **`get(key)`**: If missing -> `-1`. Otherwise `val = map.get(key); map.delete(key); map.set(key, val);` (moves to MRU end in $O(1)$) and return `val`.
  - **`put(key, val)`**: If `map.has(key)`, `map.delete(key)` first. `map.set(key, val)`. If `map.size > capacity`, evict oldest key `map.delete(map.keys().next().value)`.

## Practice Notes (2026-12-24)
- **`emit` snapshot (`[...list]`)**: Iterating a shallow copy ensures `once` self-removal (`off`) during `emit` never shifts indexes or skips subsequent listeners.
- **`once` cancellation**: Saving `wrapper.original = fn` and matching `l.original !== fn` inside `off` lets callers unsubscribe a `once` listener before it ever fires.
- **`Map.set` in-place order trap**: Without `map.delete(key)` before `map.set(key, val)` in `put`, updating an existing key updates its value **in-place** without moving it to the MRU end (so that key remains oldest and gets evicted prematurely).
- **$O(1)$ eviction**: Use `this.cache.keys().next().value` ($O(1)$) instead of `[...this.cache.keys()][0]` ($O(n)$ copy).
- **Edge cases**: `LRUCache(0)` immediately evicts inserted entries (`size > 0` -> `-1`); forgetting to call `unsubscribe()` on `EventEmitter` retains closures in `this.events` causing stale callbacks and memory leaks.
