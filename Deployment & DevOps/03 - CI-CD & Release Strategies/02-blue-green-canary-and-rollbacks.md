---
topic: Blue-Green, Canary Rollouts & Auto-Rollback
category: Deployment & DevOps / 03 - CI-CD & Release Strategies
type: architecture+coding
priority: critical
related_code: ./02-canary-traffic-router.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Blue-Green, Canary Rollouts & Auto-Rollback

## Release Strategies Compared
| Strategy | How It Works | Pros | Cons |
| --- | --- | --- | --- |
| **Rolling Update** | Replaces pods gradually (`maxUnavailable: 0, maxSurge: 1`) | No extra double infra cost | Two versions coexist briefly |
| **Blue-Green** | Full duplicate Green env -> flip LB router -> keep Blue warm | **Instant rollback** (`1s` switch back!) | 2x infra cost during switch; DB migrations must be backward-compatible |
| **Canary** | Route 1% -> 5% -> 25% -> 100% traffic while watching 5xx/latency | Limits blast radius cleanly | Needs strong telemetry + error-budget triggers |
