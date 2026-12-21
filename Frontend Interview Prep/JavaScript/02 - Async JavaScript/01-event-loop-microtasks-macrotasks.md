---
topic: Event Loop, Microtasks & Macrotasks
category: 02 - Async JavaScript
type: theory
priority: critical
related_code: ./01-event-loop-order.js
status: studied
confidence: 3
last_modified_by: Modified by Laptop
last_practiced: 2026-12-21
---

# Event Loop, Microtasks & Macrotasks

## Core Architecture

JavaScript runs single-threaded on one **Call Stack**. Asynchronous work is delegated to the **Host Environment** (Browser Web APIs or Node.js `libuv`), and callbacks are scheduled back via two priority queues managed by the **Event Loop**:

1. **Microtask Queue (High Priority)**:
   - `Promise.then` / `.catch` / `.finally` reactions
   - Code after `await` inside `async` functions
   - `queueMicrotask(fn)`
   - `MutationObserver` (Browser) / `process.nextTick` (Node — runs even before Promise microtasks)
2. **Macrotask / Task Queue (Lower Priority)**:
   - `setTimeout` / `setInterval`
   - DOM Events (`click`, `scroll`)
   - Network / I/O callbacks
   - `setImmediate` (Node)

## Execution Order Rule (Per Event Loop Tick)

1. Execute all **synchronous** code until the **Call Stack is completely empty**.
2. Drain **ALL** tasks in the **Microtask Queue** (including new microtasks queued while draining!).
3. *(Browser only, ~60fps)* Run **`requestAnimationFrame`** callbacks & render/paint if a frame is due.
4. Pick **ONE** oldest task from the **Macrotask Queue**, run it to completion, then go back to Step 2 (drain microtasks again!).

## Key Traps & Gotchas

- **Microtask Starvation**: Because the Event Loop drains the *entire* Microtask Queue before taking the next Macrotask or painting UI, recursively queuing microtasks (`function loop() { Promise.resolve().then(loop); }`) freezes the browser and starves `setTimeout` forever.
- **`setTimeout(fn, 0)`**: Never means "instant"; it runs after current synchronous code, all microtasks, and minimum browser timer clamping (often ~4ms for nested timers).
- **Promise Executor Is Synchronous**: `new Promise((resolve) => { console.log("sync!"); resolve(1); })` runs its executor callback **immediately and synchronously**; only `.then(...)` is asynchronous (microtask).

## Common Interview Questions

1. **Why do Promises execute before `setTimeout(..., 0)`?**
   - Promise `.then` handlers enter the Microtask Queue, which is drained completely after the Call Stack clears before any Macrotask (`setTimeout`) is picked.
2. **Where does `requestAnimationFrame` run?**
   - Right before the browser's layout/paint step in a rendering frame (after microtasks, typically aligned with display refresh rate ~16.6ms at 60Hz).

## Practice Notes (`2026-12-21` — Mock Round: 2.5/5)

- **`new Promise` Executor**: Everything inside `new Promise((resolve) => { ... })` runs **synchronously**; only `.then`/`.catch`/`.finally` handlers are queued as microtasks.
- **`async` Function Before `await`**: Code inside an `async` function executes **synchronously** until the first `await`; everything after `await` resumes as a microtask.
- **Browser `requestAnimationFrame`**: Runs **after** the Microtask Queue is completely drained and right before layout/paint (not before microtasks).
- **Node Priority**: `process.nextTick` drains before Promise microtasks (`Promise.then` / `await`).
