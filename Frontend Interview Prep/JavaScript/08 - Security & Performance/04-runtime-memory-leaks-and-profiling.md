---
topic: Runtime Memory Leaks & Profiling
category: 08 - Security & Performance
type: performance+debugging
priority: high
related_code: ./04-runtime-memory-leaks-and-profiling.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Runtime Memory Leaks & Profiling

## 1. The 5 Most Common Browser Memory Leaks
1. **Forgotten Timers / Intervals**: `setInterval` closure captures component state/DOM forever unless `clearInterval` runs on unmount.
2. **Orphan Event Listeners**: `window.addEventListener("resize", fn)` never removed (`removeEventListener` or `{ signal: controller.signal }`).
3. **Detached DOM Nodes**: Element removed from `document`, but a JS closure/array/Map still holds a reference to it!
4. **Unbounded Caches / Logs**: Global arrays or `Map` caches without max size/LRU eviction or `WeakMap`.
5. **`Map` vs `WeakMap` for Object Metadata**: Using a strong `Map` keyed by DOM nodes prevents GC even after nodes unmount; `WeakMap` drops entries automatically!

## 2. Chrome DevTools Profiling Playbook
- **Three-Snapshot Heap Technique** (find leaks cleanly):
  1. Take Heap Snapshot #1 (baseline).
  2. Perform open -> close action in UI -> click GC icon -> Snapshot #2.
  3. Repeat action -> Snapshot #3 -> filter **"Objects allocated between Snapshot 1 and 2"** and search **`Detached`**.
- **Performance Tab**: Look for red-flagged **Long Tasks (`> 50ms`)**, Forced Reflow triangles (purple Layout bars inside JS), and sawtooth vs continuously climbing JS Heap graph.
