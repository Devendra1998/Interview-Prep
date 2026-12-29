# ADR-001: Modular Monolith + PostgreSQL Before Microservices

- **Status**: Accepted
- **Date**: 2026-12-29

## 1. Context & Constraints
Building a new B2B SaaS product with 6 engineers, strict financial billing integrity, tight 8-week launch window, and moderate initial load (< 500 RPS).

## 2. Options Considered
- **Option A (Microservices from Day 1)**: Separate Auth, Billing, Notifications, and Core APIs behind Kafka + k8s.
  - *Pros*: Independent scaling/deploys. *Cons*: Network latency, distributed transactions, massive DevOps overhead for 6 devs.
- **Option B (Modular Monolith on Node.js/TS + PostgreSQL + Redis)**: Single deployable unit with strict internal module boundaries (`modules/billing`, `modules/auth`) and one shared ACID Postgres DB.
  - *Pros*: Local ACID transactions, shared types, fast deploys, trivial debugging. *Cons*: Single scaling unit initially.

## 3. Decision
Choose **Option B (Modular Monolith + PostgreSQL + Redis)**. Clean module boundaries let us extract a hot service later (e.g. heavy webhook/PDF worker) without paying distributed systems tax upfront.

## 4. Trade-offs & Revisit Trigger
Revisit splitting specific modules into separate workers/services when CPU/memory profiles diverge sharply or team size exceeds ~25 engineers causing merge/deploy bottlenecks.
