---
topic: Health Probes (/healthz vs /readyz) & Testing
category: Backend / Backend System Design & Observability / 02 - Docker, Microservices & Observability
type: production+testing
priority: high
related_code: ./02-healthchecks-metrics-and-testing.test.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Health Probes (`/healthz` vs `/readyz`) & Testing

## Critical Production Distinction (Kubernetes / Load Balancers)
- **Liveness (`/healthz`)**: Checks *"Is the Node process wedged/deadlocked?"* — must be lightweight (`200 OK`) and **MUST NOT** depend on Postgres/Redis! (If Redis restarts and `/healthz` fails, Kubernetes restarts ALL API pods at once creating a restart loop!)
- **Readiness (`/readyz`)**: Checks *"Can this pod serve traffic right now?"* — verifies DB/Redis pool health & shutdown flag (`503` removes pod from LB cleanly without killing it!).
