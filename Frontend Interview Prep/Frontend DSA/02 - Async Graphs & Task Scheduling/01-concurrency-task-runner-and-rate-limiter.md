---
topic: Concurrency Task Runner & Sliding-Window Rate Limiter
category: Frontend DSA / 02 - Async Graphs & Task Scheduling
type: dsa+coding
priority: critical
related_code: ./01-concurrency-task-runner-and-rate-limiter.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Concurrency Task Runner & Sliding-Window Rate Limiter

## Classic Frontend Coding Questions
1. **`TaskRunner(concurrency)`**: Execute queued async jobs with at most `concurrency` running in parallel; when one settles, immediately pull the next from FIFO queue!
2. **Sliding-Window Rate Limiter**: Track request timestamps in a circular/FIFO queue, evict timestamps older than `now - windowMs`, allow only if `timestamps.length < maxRequests`.
