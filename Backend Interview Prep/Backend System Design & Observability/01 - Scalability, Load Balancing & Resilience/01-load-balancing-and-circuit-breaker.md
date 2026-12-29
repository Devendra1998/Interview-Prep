---
topic: Load Balancing, Health & Circuit Breaker
category: Backend / Backend System Design & Observability / 01 - Scalability, Load Balancing & Resilience
type: system-design+coding
priority: critical
related_code: ./01-load-balancing-and-circuit-breaker.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Load Balancing, Health & Circuit Breaker

## Key Concepts
- **L4 vs L7 Load Balancer**: L4 routes TCP/UDP fast without inspecting HTTP; L7 terminates TLS, inspects URL paths/headers/cookies, and enables smart routing/rate limiting.
- **Algorithms**: Round Robin, Least Connections (great when request latencies vary!), Consistent Hashing (sticky cache locality).
- **Circuit Breaker (`CLOSED -> OPEN -> HALF_OPEN`)**: Stops cascading failures when a downstream service is dying — fail fast locally instead of exhausting connection pools waiting for 30s timeouts!
