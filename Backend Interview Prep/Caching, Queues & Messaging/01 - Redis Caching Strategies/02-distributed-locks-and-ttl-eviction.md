---
topic: Distributed Locks (SET NX PX) & Fencing Tokens
category: Backend / Caching, Queues & Messaging / 01 - Redis Caching Strategies
type: architecture+coding
priority: high
related_code: ./02-distributed-locks-and-ttl-eviction.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Distributed Locks (`SET NX PX`) & Fencing Tokens

## Key Concepts
- Acquire atomically: `SET lock:key <ownerUuid> NX PX 10000`.
- **Safe Unlock**: Verify `ownerUuid` matches before `DEL` via a **Lua script** so an expired worker never deletes someone else's lock!
- **GC Pause Trap -> Fencing Token**: If Worker A freezes past TTL, Worker B grabs lock; when A wakes up and writes to DB, DB rejects stale `fencingToken < currentMaxToken`!
