---
topic: GraphQL N+1 Problem & DataLoader Batching
category: Backend / APIs, REST & Real-Time / 02 - GraphQL, gRPC & WebSockets
type: api+coding
priority: high
related_code: ./01-graphql-n-plus-one-and-dataloader.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# GraphQL `N+1` Problem & `DataLoader` Batching

## Key Concepts
- **The `N+1` Trap**: Querying 50 posts runs 1 SQL query, then resolving `post.author` runs 50 separate `SELECT * FROM users WHERE id = ?` queries!
- **`DataLoader`**: Collects all `.load(id)` calls dispatched within a single **microtask tick (`queueMicrotask`)**, coalesces them into ONE `batchLoadFn([id1, id2, ...])` (`WHERE id IN (...)`), and caches per request!
- Also remember: GraphQL needs **query depth/complexity limits** & **persisted queries** to guard against nested DoS attacks!
