---
topic: Memory Management & Garbage Collection
category: 01 - Fundamentals
type: theory
priority: medium
status: studied
confidence: 4
last_modified_by: Modified by Laptop
last_practiced: 2026-12-19
---

# Memory Management & Garbage Collection

## Memory Lifecycle

1. **Allocate**: JS automatically allocates memory when values/objects/functions are created.
2. **Use**: Read/write allocated memory.
3. **Release**: Automatically reclaimed by the **Garbage Collector (GC)** when memory is no longer reachable.

## Stack vs Heap

- **Stack**: Stores primitive values (when local/fixed-size), execution context frames, and references (pointers) to heap objects. Fast, LIFO, automatically popped on return.
- **Heap**: Unstructured memory pool storing objects, arrays, closures, and functions. Managed by the Garbage Collector.

## Garbage Collection Algorithm: Mark-and-Sweep

Modern JS engines (like V8) use **Mark-and-Sweep** (with generational optimizations: Young Generation / Scavenger and Old Generation):
1. **Roots**: Global object, currently executing call stack frames, active closures/DOM roots.
2. **Mark**: GC traverses all references starting from roots and marks reachable objects as alive.
3. **Sweep**: Unmarked (unreachable) objects are freed.

> Older **Reference Counting** failed on circular references (`a.ref = b; b.ref = a`), whereas Mark-and-Sweep handles unreachable cycles cleanly.

## Top 4 Common Memory Leaks in Frontend JS

1. **Accidental Globals**: Assigning to undeclared variables in non-strict mode (`leaked = "oops"`) attaches them to `window`.
2. **Forgotten Timers & Intervals**: `setInterval` callbacks not cleared with `clearInterval` keep referenced objects alive indefinitely.
3. **Unremoved Event Listeners**: Attaching listeners to `window`/`document` or long-lived elements without `removeEventListener` (or `{ signal: controller.signal }`).
4. **Detached DOM Nodes & Oversized Closures**: Holding JS references to DOM nodes already removed from the document, or closures capturing huge data structures longer than needed.

## Common Interview Questions

1. **If two objects reference each other (`a.b = b; b.a = a`), will they leak memory?**
   - Not under Mark-and-Sweep, as long as neither is reachable from any root.
2. **How can `WeakMap` prevent memory leaks?**
   - Keys are held weakly; once a DOM node or object is no longer referenced elsewhere, its `WeakMap` entry is automatically eligible for GC.

## Practice Notes (`2026-12-19` — Mock Round: 3.5/5)

- **Closure Captured Primitives**: Variables captured by a closure are promoted from the Stack to the **Heap** (inside the Lexical Environment object) so they survive after the outer function returns.
- **Root Reachability vs Reference Counting**: Reference Counting fails on circular references (`count > 0`), whereas Mark-and-Sweep checks reachability from **Roots** (`window`, Call Stack, active closures) and cleanly frees unreachable cycles.
- **Detached DOM Nodes**: Removing an element from the DOM (`el.remove()`) does NOT free its memory (or its subtree) if a JS variable/array/closure still holds a reference to it.
- **Listener Cleanup**: Global listeners (`window`/`document`) attach closures to Roots; clean up with `removeEventListener` or `{ signal: controller.signal }` + `controller.abort()`.
