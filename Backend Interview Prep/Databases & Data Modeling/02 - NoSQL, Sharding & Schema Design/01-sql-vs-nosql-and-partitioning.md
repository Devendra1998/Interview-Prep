---
topic: SQL vs NoSQL, Sharding & Consistent Hashing
category: Backend / Databases & Data Modeling / 02 - NoSQL, Sharding & Schema Design
type: architecture+coding
priority: high
related_code: ./01-sql-vs-nosql-and-partitioning.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# SQL vs NoSQL, Sharding & Consistent Hashing

## Key Concepts
- **SQL (Postgres/MySQL)**: ACID, joins, strong schema, financial ledgers, complex ad-hoc queries.
- **NoSQL (DynamoDB/MongoDB/Cassandra)**: High write throughput, horizontal sharding, flexible/access-pattern-driven schema (`DynamoDB` single-table design).
- **Consistent Hashing**: Instead of `hash(key) % N` (which reshuffles ~90% of keys when adding 1 node!), place nodes & keys on a `0..2^32` **hash ring** with **Virtual Nodes (`vnodes`)** -> adding/removing 1 shard moves only ~$1/N$ keys!
- **Hot Partition Trap**: Sharding solely by `celebrityUserId` or today's `date` overloads 1 shard -> add write-sharding suffix (`celebrityId#0..9`).
