---
topic: CDN Edge Caching, Cache-Busting & Serverless vs Containers
category: Deployment & DevOps / 04 - Cloud, CDN & Kubernetes Basics
type: cloud+coding
priority: high
related_code: ./01-cdn-cache-invalidation-model.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# CDN Edge Caching, Cache-Busting & Serverless vs Containers

## 1. Frontend & API CDN Caching Rule
- **Hashed JS/CSS (`app.8f2c1.js`)**: `Cache-Control: public, max-age=31536000, immutable` (never invalidate — filename changes on rebuild!).
- **`index.html`**: `Cache-Control: no-cache` (or `max-age=0, must-revalidate`) so browsers ALWAYS fetch latest HTML pointing to new asset hashes!
- **`s-maxage` vs `max-age`**: `Cache-Control: max-age=0, s-maxage=60, stale-while-revalidate=300` caches on **CDN Edge for 60s** while letting browser always ask CDN (instant CDN purge works!).
- **Auth Cookie Trap**: Never set `public` or cache personalized `Set-Cookie` responses at shared CDN edge!

## 2. Serverless (Lambda/Vercel Functions) vs Containers (ECS/K8s)
- **Serverless**: Zero ops, scales to zero, pay-per-request — watch out for **Cold Starts** & DB connection pool exhaustion (use RDS Proxy / HTTP pooling!).
- **Containers**: Predictable p99 latency, persistent WebSockets, zero cold starts, cheaper at steady high load!
