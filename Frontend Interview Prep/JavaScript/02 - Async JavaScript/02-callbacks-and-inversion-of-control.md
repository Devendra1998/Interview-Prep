---
topic: Callbacks & Inversion of Control
category: 02 - Async JavaScript
type: theory
priority: high
related_code: ./02-callbacks-pattern.js
status: studied
confidence: 4
last_modified_by: Modified by Laptop
last_practiced: 2026-12-21
---

# Callbacks & Inversion of Control

## Core Concept

A **callback** is a function passed as an argument to another function to be executed later (either synchronously, like `arr.map(cb)`, or asynchronously, like `setTimeout(cb, 100)`).

## Two Major Problems with Async Callbacks

1. **Callback Hell (Pyramid of Doom)**:
   - Deeply nested dependent async calls (`login -> getProfile -> getOrders -> sendReceipt`) become hard to read, debug, and handle errors uniformly.
2. **Inversion of Control (IoC)**:
   - Passing your callback to a third-party utility means **you lose control** over *when*, *how many times*, or *whether* your callback is invoked (it might be called 0 times, 5 times, synchronously instead of asynchronously, or swallow errors).
   - **Promises solve IoC**: A Promise settles **at most once**, caches its result, and always delivers `.then`/`.catch` asynchronously via microtasks.

## Error-First Callback Convention (Node.js Style)

```js
readData(input, (err, data) => {
  if (err) {
    // Always handle `err` first and return early
    return handleError(err);
  }
  useData(data);
});
```

## Converting Callbacks to Promises (`promisify`)

- Wrap the callback-based function inside `new Promise((resolve, reject) => ...)`: call `reject(err)` when `err` is truthy, otherwise `resolve(result)`.

## Common Interview Questions

1. **What is Inversion of Control in callbacks, and how do Promises fix it?**
   - Giving a third party control to invoke your callback risks duplicate calls or missed calls; Promises invert control back to the caller because a Promise settles only once and guarantees microtask notification.
2. **Are all callbacks asynchronous?**
   - No! Callbacks passed to `Array.prototype.map`, `filter`, `sort`, and `new Promise(executor)` run **synchronously**.

## Practice Notes (`2026-12-21` — Mock Round: 3.5/5)

- **IoC & Single Settlement**: A Promise resolves/rejects **at most once**, preventing third-party utilities from accidentally charging or triggering logic multiple times.
- **Zalgo / Mixed Sync-Async Trap**: A callback function should always be consistently sync or consistently async; mixing both breaks caller initialization order assumptions.
- **`promisify` `this` Context**: Invoke the wrapped function with `fn.call(this, ...args, cb)` inside `promisify` so object methods preserve `this`.
- **Async Callback `throw`**: An outer `try/catch` cannot catch `throw err` inside an async callback because the `try` block has already popped off the Call Stack.
