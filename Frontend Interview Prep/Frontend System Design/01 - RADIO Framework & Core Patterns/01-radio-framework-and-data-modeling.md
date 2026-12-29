---
topic: RADIO Framework & Normalized Client Store
category: Frontend System Design / 01 - RADIO Framework & Core Patterns
type: system-design+coding
priority: critical
related_code: ./01-radio-framework-and-data-modeling.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# RADIO Framework & Normalized Client Store

## 1. The RADIO 5-Step Interview Structure
1. **R — Requirements**: Functional (MVP vs out-of-scope) + Non-functional (offline, a11y, mobile latency, SEO).
2. **A — Architecture**: Rendering (SSR/CSR), client store vs server cache, module boundaries.
3. **D — Data Model**: **Normalized Entities** (`usersById`, `postsById`, `feedIds`) so editing an author updates every post without duplicating objects!
4. **I — Interface (API & Component Contracts)**: REST/GraphQL/WebSocket payloads, cursor pagination (`nextCursor`), component props.
5. **O — Optimizations**: Virtualization, image sizing, optimistic UI + rollback, prefetching, code splitting.
