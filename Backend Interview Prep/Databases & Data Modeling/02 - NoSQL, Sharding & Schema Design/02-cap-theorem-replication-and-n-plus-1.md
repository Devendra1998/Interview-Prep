---
topic: CAP Theorem, Replication & Quorum Reads
category: Backend / Databases & Data Modeling / 02 - NoSQL, Sharding & Schema Design
type: architecture+coding
priority: high
related_code: ./02-cap-theorem-replication-and-n-plus-1.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# CAP Theorem, Replication & Quorum Reads

## Key Concepts
- **CAP (During a Network Partition `P`)**: Choose **CP** (Consistency — refuse stale writes/reads, e.g. banking) OR **AP** (Availability — serve potentially stale replicas + eventual consistency, e.g. social feeds/DNS).
- **Leader-Follower Replication Lag**: User updates profile on Leader -> immediately refreshes and hits stale Read Replica!
  - **Fix (Read-Your-Writes)**: Route user's reads to Leader for ~2–5s after their own write (or pass write LSN/timestamp watermark!).
- **Dynamo Quorum Formula**: **`W + R > N`** ensures at least one overlapping replica holds the newest write!
