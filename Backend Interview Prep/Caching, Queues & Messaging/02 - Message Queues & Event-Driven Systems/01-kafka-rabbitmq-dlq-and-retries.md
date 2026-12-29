---
topic: Kafka vs RabbitMQ, Retries & Dead-Letter Queues
category: Backend / Caching, Queues & Messaging / 02 - Message Queues & Event-Driven Systems
type: architecture+coding
priority: high
related_code: ./01-kafka-rabbitmq-dlq-and-retries.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Kafka vs RabbitMQ, Retries & Dead-Letter Queues

## Key Concepts
- **RabbitMQ (Smart Broker, Push)**: Deletes message once ACKed; flexible routing (`direct`/`topic` exchanges) & per-message TTL.
- **Kafka (Append-Only Log, Pull)**: Retains messages by time/size; multiple consumer groups replay independently at their own **offset**; **partition key (`orderId`) guarantees ordering per key**!
- **Delivery Semantics**: **At-least-once + Idempotent Consumers** is the practical industry standard ("Exactly-once" inside distributed apps still needs idempotent DB keys!).
- **Poison Pill Protection**: Send messages failing > `maxRetries` to a **Dead-Letter Queue (DLQ)** so they don't block the main queue forever!
