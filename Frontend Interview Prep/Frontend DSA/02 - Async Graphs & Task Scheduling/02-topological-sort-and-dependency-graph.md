---
topic: Topological Sort & Module Dependency Order
category: Frontend DSA / 02 - Async Graphs & Task Scheduling
type: dsa+coding
priority: high
related_code: ./02-topological-sort-and-dependency-graph.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Topological Sort & Module Dependency Order

## Where Frontend Uses Kahn's Algorithm (`Topological Sort`)
- Executing async form/widget initialization tasks that declare `dependencies` (build systems, Vite/Turbo task DAG, spreadsheet cell formulas!).
- **Cycle Detection**: If `ordered.length < totalNodes`, a **circular dependency** exists!
