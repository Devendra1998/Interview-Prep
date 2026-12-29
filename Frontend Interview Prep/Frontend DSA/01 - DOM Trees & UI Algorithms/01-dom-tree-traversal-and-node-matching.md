---
topic: DOM Tree Traversal, getElementsByTagName & Mirror Node
category: Frontend DSA / 01 - DOM Trees & UI Algorithms
type: dsa+coding
priority: high
related_code: ./01-dom-tree-traversal-and-node-matching.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# DOM Tree Traversal, `getElementsByTagName` & Mirror Node

## Classic Frontend Tree Problems
1. **Corresponding Node in Two Identical DOM Trees** (asked at Meta/Google!): Record child-index path from `nodeA` up to `rootA`, then replay indexes top-down from `rootB` (or iterative dual BFS/DFS!) -> $O(H)$ space without modifying nodes!
2. **`getElementsByTagName` / `getElementsByClassName` Polyfill**: DFS pre-order traversal matching tags/classes cleanly.
3. **Flatten DOM / Level-Order (BFS)**: Queue traversal grouped by `levelSize` (used for rendering nested menus/org charts).
