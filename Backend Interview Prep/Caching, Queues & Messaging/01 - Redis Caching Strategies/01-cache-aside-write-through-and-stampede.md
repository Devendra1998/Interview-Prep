---
topic: Cache-Aside, Write-Through & Stampede Guard
category: Backend / Caching, Queues & Messaging / 01 - Redis Caching Strategies
type: architecture+coding
priority: critical
related_code: ./01-cache-aside-write-through-and-stampede.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Cache-Aside, Write-Through & Stampede Guard

## Key Caching Patterns & Failure Modes
1. **Cache-Aside (Lazy Loading)**: Read cache -> on miss, query DB -> store in cache with TTL -> return. (Update/invalidate cache on DB write.)
2. **Cache Stampede ("Thundering Herd")**: Hot key expires and 5,000 concurrent requests slam the DB simultaneously!
   - **Fixes**: **Singleflight / In-Flight Coalescing**, random TTL jitter (`ttl + random(0..30s)`), or stale-while-revalidate.
3. **Cache Penetration**: Attacker requests nonexistent IDs (`id=-999`) bypassing cache every time -> cache `null` sentinel with short TTL OR use a **Bloom Filter**!
