---
topic: Classic Designs - URL Shortener & Rate Limiter
category: Backend / Backend System Design & Observability / 01 - Scalability, Load Balancing & Resilience
type: system-design+coding
priority: critical
related_code: ./02-url-shortener-and-rate-limiter-design.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Classic Designs: URL Shortener & Rate Limiter

## URL Shortener Architecture Talking Points
- **Capacity Math**: Base62 (`[0-9a-zA-Z]`) length 7 = $62^7 \approx 3.5\text{ trillion}$ unique codes!
- **ID Generation**: Pre-generated KGS (Key Generation Service) / Snowflake / Atomic DB range blocks (avoids collision checks & keeps DB sequential!) — never expose predictable auto-increment IDs blindly without hashing/permuting if enumeration matters!
- **Redirects (`301` vs `302`)**: `301` caches permanently in browser (less server load, **loses analytics**!); `302`/`307` hits server each click (**tracks analytics**!).
- **Read-Heavy (100:1)**: Cache hot codes in Redis (`LRU` eviction) ahead of Postgres/DynamoDB.
