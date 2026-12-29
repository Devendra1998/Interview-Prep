---
topic: WebSockets, SSE & HMAC Webhook Security
category: Backend / APIs, REST & Real-Time / 02 - GraphQL, gRPC & WebSockets
type: api+security
priority: high
related_code: ./02-websockets-sse-and-webhooks.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# WebSockets, SSE & HMAC Webhook Security

## 1. WebSockets vs SSE vs Long Polling
- **SSE (`text/event-stream`)**: Server -> Client over plain HTTP/2 (auto-reconnects, `Last-Event-ID` resume, great for feeds/LLM streams).
- **WebSockets**: Full-duplex TCP upgrade (`ws://`); horizontal scaling across pods requires **Redis Pub/Sub** backplane + sticky sessions/stateless rooms!

## 2. Securing Incoming Webhooks (Stripe / GitHub Pattern)
1. Verify **`HMAC-SHA256`** signature against the **raw unparsed body** using **`crypto.timingSafeEqual`** (prevents timing side-channel leaks!).
2. Reject stale timestamps (`|now - ts| > 5min`) to stop **replay attacks**.
3. Enqueue fast (`200 OK` within 2s) and process idempotently via `event.id`.
