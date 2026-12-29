---
topic: End-to-End Full-Stack Reference Blueprints
category: Architecture and Tech Decisions / 03 - ADR Templates & Full-Stack Blueprints
type: architecture+decision
priority: critical
related_code: ./02-stack-blueprint-recommender.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# End-to-End Full-Stack Reference Blueprints

## 1. B2B SaaS Dashboard (Auth-Heavy, Complex Data Tables)
- **Frontend**: React + Vite SPA + TypeScript + TanStack Query + Zustand + Tailwind/Radix
- **Backend**: Modular Monolith (Node.js Fastify/NestJS or Next.js API + BullMQ workers)
- **DB & Infra**: PostgreSQL (primary + row-level multi-tenancy), Redis (sessions/rate limits), S3 (exports)

## 2. Content / E-Commerce Marketplace (SEO + Fast LCP + High Read)
- **Frontend**: Next.js App Router (RSC + ISR + Streaming SSR + `next/image`)
- **Backend**: REST / GraphQL BFF + Stripe Webhooks (`Idempotency-Key`)
- **DB & Infra**: PostgreSQL (orders/inventory ACID + `FOR UPDATE`), Redis (cart/cache), Meilisearch/Elasticsearch (product search), CDN Edge

## 3. Real-Time Chat / Collaborative Tool
- **Frontend**: React / Next.js + Optimistic UI + IndexedDB offline outbox
- **Backend**: WebSocket Gateway + Redis Pub/Sub backplane + Kafka/Queue async fan-out
- **DB & Infra**: Postgres (users/rooms) + Cassandra/DynamoDB/Scylla (high-write chat messages partitioned by `(roomId, bucket)`)
