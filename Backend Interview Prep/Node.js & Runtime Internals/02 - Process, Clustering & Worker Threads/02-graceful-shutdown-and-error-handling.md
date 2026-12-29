---
topic: Graceful Shutdown & Unhandled Error Strategy
category: Backend / Node.js & Runtime Internals / 02 - Process, Clustering & Worker Threads
type: production+coding
priority: critical
related_code: ./02-graceful-shutdown-and-error-handling.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Graceful Shutdown & Unhandled Error Strategy

## Production Zero-Downtime Shutdown Steps (`SIGTERM` / `SIGINT`)
1. Flip readiness flag (`/readyz` returns `503`) so Load Balancer stops sending new traffic.
2. Call `server.close()` (stop accepting new connections; let **in-flight HTTP requests finish**!).
3. Close DB pools, Redis clients, and Kafka consumers cleanly.
4. Set a hard force-exit timeout (`setTimeout(..., 10_000).unref()`) so hung sockets don't stall Kubernetes pod termination forever!
5. **`uncaughtException` / `unhandledRejection`**: Log, alert, gracefully shut down, and let supervisor restart — **never** keep serving after corrupted memory state!
