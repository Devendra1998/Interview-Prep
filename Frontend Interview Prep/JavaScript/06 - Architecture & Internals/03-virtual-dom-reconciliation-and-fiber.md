---
topic: Virtual DOM, Reconciliation & Fiber
category: 06 - Architecture & Internals
type: architecture+coding
priority: critical
related_code: ./03-virtual-dom-reconciliation-and-fiber.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Virtual DOM, Reconciliation & Fiber

## 1. React / VDOM $O(n)$ Diffing Assumptions
General tree edit distance is $O(n^3)$. VDOM achieves **$O(n)$** via two heuristics:
1. **Different Element Types** (`<div>` -> `<section>` or `<A>` -> `<B>`): Tear down old subtree completely (unmounts state!) and build new tree.
2. **`key` Prop on Siblings**: Matches items across reorders/insertions.
   - **Why `index` as `key` breaks**: Prepending an item at index `0` shifts all indexes (`0->1, 1->2`), causing React to match old item `0`'s internal state/input value with the new item! Always use stable domain IDs.

## 2. React Fiber Architecture
- Old Stack Reconciler walked trees recursively synchronously -> blocking main thread for >50ms dropped animation frames.
- **Fiber** turns each VDOM node into a **linked-list unit of work** (`child`, `sibling`, `return` parent):
  1. **Render / Reconciliation Phase (Async, Interruptible)**: Builds `workInProgress` tree, can pause/yield to high-priority events (typing/clicks) via Scheduler lanes, and has **no visible DOM side effects**.
  2. **Commit Phase (Synchronous, Uninterruptible)**: Flushes all collected DOM mutations cleanly (`BeforeMutation -> Mutation -> Layout`), so users never see half-updated UI!
