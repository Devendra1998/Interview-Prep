---
topic: API Gateway, Correlation IDs & Structured Logs
category: Backend / Backend System Design & Observability / 02 - Docker, Microservices & Observability
type: production+coding
priority: high
related_code: ./01-microservices-api-gateway-and-logging.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# API Gateway, Correlation IDs & Structured Logs

## 3 Pillars of Observability
1. **Structured JSON Logs**: Always include `timestamp`, `level`, **`requestId` / `traceId`** (`AsyncLocalStorage` in Node so you never pass `req` through 10 layers just to log!), NEVER log passwords/tokens/PII!
2. **Metrics (Prometheus/RED)**: **R**ate, **E**rrors, **D**uration (**p95 / p99 histograms**, not just averages!).
3. **Distributed Tracing (OpenTelemetry)**: Propagate `traceparent` header across HTTP/Kafka calls to pinpoint which microservice added 700ms latency!
