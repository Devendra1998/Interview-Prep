---
topic: B-Tree Indexes, Composite Order & EXPLAIN
category: Backend / Databases & Data Modeling / 01 - SQL, Indexing & Transactions
type: database+sql
priority: critical
related_code: ./01-btree-indexes-and-query-optimization.sql
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# B-Tree Indexes, Composite Order & `EXPLAIN`

## Key Interview Rules
- **Leftmost Prefix Rule**: `INDEX (tenant_id, status, created_at)` speeds up `(tenant_id)` and `(tenant_id, status)`, **NOT** `(status)` alone!
- **Equality Before Range (`ESR` Rule)**: Put **Equality** columns (`=`), then **Sort** (`ORDER BY`), then **Range** (`>`, `BETWEEN`)!
- **Covering Index (`INCLUDE`)**: Index-only scan without hitting heap table pages!
- **Index Killers**: Wrapping indexed column in a function (`WHERE LOWER(email) = ...` instead of functional index), leading wildcard (`LIKE '%abc'`), or low-cardinality boolean columns alone.
