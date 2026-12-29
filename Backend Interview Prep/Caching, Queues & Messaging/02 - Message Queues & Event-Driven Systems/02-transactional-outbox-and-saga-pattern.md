---
topic: Transactional Outbox & Saga Compensations
category: Backend / Caching, Queues & Messaging / 02 - Message Queues & Event-Driven Systems
type: architecture+coding
priority: high
related_code: ./02-transactional-outbox-and-saga-pattern.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Transactional Outbox & Saga Compensations

## Key Distributed Consistency Patterns
- **Dual-Write Problem**: Updating Postgres AND publishing to Kafka isn't atomic — if Kafka fails after `COMMIT` (or pod crashes), downstream services miss the event!
  - **Fix (Transactional Outbox)**: Insert order + `outbox_events` row in the **same SQL transaction** -> relay worker/Debezium CDC publishes outbox rows to Kafka reliably!
- **Saga Pattern**: Replace distributed 2PC across microservices with local transactions + **compensating undo actions** in reverse order when a later step fails!
