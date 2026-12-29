---
topic: Backend Runtime, Architecture & API Protocol Selection
category: Architecture and Tech Decisions / 02 - Backend, API & Database Selection
type: architecture+decision
priority: critical
related_code: ./01-backend-runtime-and-api-protocol.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Backend Runtime, Architecture & API Protocol Selection

## 1. Monolith vs Modular Monolith vs Microservices
- **Start with Modular Monolith** for 90% of apps (team < 25 devs): zero network hops, ACID transactions, easy refactoring, fast local dev!
- **Split to Microservices ONLY when**: Independent scaling bottleneck (e.g. video transcoder vs auth API), strict team autonomy (> 30–50 engineers), or distinct runtime needs (Python ML + Node BFF).

## 2. Backend Runtime & API Style
- **Node.js (Fastify/NestJS)** -> High-concurrency I/O, BFFs, real-time sockets, full-stack TS code sharing.
- **Go** -> CPU/network proxies, high-throughput low-tail-latency infra.
- **Python (FastAPI)** -> ML/AI inference, data pipelines.
- **API Style**:
  - **REST + OpenAPI**: Public APIs, HTTP CDN caching, simple CRUD.
  - **tRPC**: Full-stack TypeScript monorepo (zero schema codegen!).
  - **GraphQL**: Multiple clients (web + mobile) needing flexible nested graphs from many backends (remember DataLoader!).
  - **gRPC**: Internal microservice-to-microservice low-latency binary RPC.
  - **SSE / WebSockets**: Server push / bidirectional real-time.
