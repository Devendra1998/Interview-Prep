---
topic: Rate Limiting (Token Bucket) & Middleware
category: Backend / APIs, REST & Real-Time / 01 - REST, Validation & Rate Limiting
type: coding
priority: critical
related_code: ./02-rate-limiting-token-bucket-and-middleware.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Rate Limiting (`Token Bucket`) & Middleware

## Rate Limiting Algorithms Compared
- **Fixed Window**: Simple (`INCR` + `EXPIRE`), boundary-burst bug (2x traffic right across `:59` and `:01`!).
- **Sliding Window Log / Counter**: Smooth limits, no boundary spike.
- **Token Bucket (Stripe/AWS favorite!)**: Refills tokens smoothly over time up to `capacity` — **allows controlled bursts** while enforcing long-term average rate!
- Return **`429 Too Many Requests`** + **`Retry-After`** / `X-RateLimit-Remaining` headers. Use Redis Lua scripts for atomic multi-instance checks!
