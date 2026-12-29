---
topic: Libuv Event Loop, nextTick & Thread Pool
category: Backend / Node.js & Runtime Internals / 01 - Event Loop, Streams & Buffers
type: concept+coding
priority: critical
related_code: ./01-libuv-event-loop-and-timers.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Libuv Event Loop, `nextTick` & Thread Pool

## 1. Node.js 6 Event Loop Phases
`Timers (setTimeout/Interval)` -> `Pending Callbacks` -> `Idle/Prepare` -> **`Poll` (I/O)** -> **`Check` (`setImmediate`)** -> `Close Callbacks`.
- **Between EVERY phase**: Node drains **`process.nextTick` queue FIRST**, then **`Promise` Microtask queue**!
- **Trap (`setTimeout(0)` vs `setImmediate`)**: At top-level module, order is **non-deterministic** (depends on timer prep); inside an **`I/O` callback (`fs.readFile`)**, `setImmediate` ALWAYS fires before `setTimeout(0)` (Check follows Poll directly!).
- **Libuv Thread Pool (`UV_THREADPOOL_SIZE`, default 4)**: Used by `fs`, `crypto` (`scrypt`/`pbkdf2`), `zlib`, and `dns.lookup` (NOT network TCP sockets, which use OS epoll/kqueue!).
