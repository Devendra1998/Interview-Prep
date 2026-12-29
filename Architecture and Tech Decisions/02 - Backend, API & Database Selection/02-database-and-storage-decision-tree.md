---
topic: Database & Storage Selection Decision Tree
category: Architecture and Tech Decisions / 02 - Backend, API & Database Selection
type: architecture+decision
priority: critical
related_code: ./02-database-and-storage-decision-tree.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Database & Storage Selection Decision Tree

## Default Rule: **"PostgreSQL Until Proven Otherwise!"**
Modern PostgreSQL covers relational ACID tables, semi-structured documents (**`JSONB`** + GIN index), full-text search, job queues (`SKIP LOCKED`), and AI embeddings (**`pgvector`**) — avoiding premature multi-DB sprawl!

## When to Add a Specialized Store
| Workload | Best Choice | Why Postgres Alone Struggles |
| --- | --- | --- |
| **Sub-ms cache, sessions, rate-limit, leaderboard** | **Redis** | In-memory structures (`Sorted Set`, Lua atomic `INCR`, TTL) |
| **Massive global key-value write scale (>50k writes/s)** | **DynamoDB / Cassandra** | Leaderless/partitioned horizontal write scaling without single-master bottleneck |
| **Typo-tolerant faceted search / log analytics** | **Elasticsearch / OpenSearch / Meilisearch** | Inverted index scoring & relevance ranking |
| **Billion-row OLAP dashboards / event logs** | **ClickHouse / BigQuery** | Columnar compression & vectorized aggregation |
| **Images, videos, PDFs, static exports** | **Object Storage (S3 / R2) + CDN** | Cheap durable blob storage; NEVER store files inside SQL blobs! |
