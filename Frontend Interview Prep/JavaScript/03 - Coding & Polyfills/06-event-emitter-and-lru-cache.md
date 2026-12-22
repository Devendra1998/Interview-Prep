---
topic: Classic JS Systems (EventEmitter & LRU Cache)
category: 03 - Coding & Polyfills
type: coding
priority: high
related_code: ./06-event-emitter-and-lru-cache.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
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
