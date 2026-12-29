---
topic: ACID, Isolation Levels & Row Locking
category: Backend / Databases & Data Modeling / 01 - SQL, Indexing & Transactions
type: database+sql
priority: critical
related_code: ./02-acid-isolation-levels-and-locks.sql
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# ACID, Isolation Levels & Row Locking

## Isolation Levels vs Anomalies
| Isolation Level | Dirty Read | Non-Repeatable Read | Phantom Read | Notes |
| --- | --- | --- | --- | --- |
| **Read Uncommitted** | Possible | Possible | Possible | Rarely used |
| **Read Committed** (Postgres default) | Prevented | Possible | Possible | Reads fresh committed snapshots per statement |
| **Repeatable Read** (MySQL InnoDB default) | Prevented | Prevented | Prevented in Postgres MVCC / InnoDB gap locks | Watch out for serialization failures (`40001`) |
| **Serializable** | Prevented | Prevented | Prevented | Strictest, requires retry loop on conflict |

## Preventing Race Conditions (Double-Spend / Inventory Oversell)
- **Pessimistic**: `SELECT ... FOR UPDATE` (locks row until `COMMIT`; use `SKIP LOCKED` for job queues!).
- **Optimistic (OCC)**: `UPDATE items SET qty = qty - 1, version = version + 1 WHERE id = $1 AND version = $2` -> check affected rows `=== 1`!
