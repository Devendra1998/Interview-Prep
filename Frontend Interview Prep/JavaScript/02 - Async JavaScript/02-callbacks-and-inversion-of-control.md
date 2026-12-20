---
topic: Callbacks & Inversion of Control
category: 02 - Async JavaScript
type: theory
priority: high
related_code: ./02-callbacks-pattern.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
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
