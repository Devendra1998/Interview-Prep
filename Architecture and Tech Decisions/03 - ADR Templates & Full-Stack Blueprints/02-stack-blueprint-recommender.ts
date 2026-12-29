/**
 * Topic: End-to-End Full-Stack Architecture Blueprint Selector
 * Run: node 02-stack-blueprint-recommender.ts
 */
type ProductArchetype = "b2b-saas" | "ecommerce-seo" | "realtime-chat";

interface StackBlueprint {
  frontend: string;
  stateAndData: string;
  backend: string;
  database: string;
  cachingAndAsync: string;
}

const BLUEPRINTS: Record<ProductArchetype, StackBlueprint> = {
  "b2b-saas": {
    frontend: "React + Vite SPA + TypeScript + Radix/Tailwind",
    stateAndData: "TanStack Query + URL params + Zustand",
    backend: "Node.js (Fastify/NestJS) Modular Monolith + REST/tRPC",
    database: "PostgreSQL (ACID + JSONB)",
    cachingAndAsync: "Redis (rate limit/sessions) + BullMQ background jobs",
  },
  "ecommerce-seo": {
    frontend: "Next.js App Router (RSC + ISR + Streaming SSR)",
    stateAndData: "Server Components + optimistic cart mutations",
    backend: "Next.js BFF + Payment service with Idempotency-Key",
    database: "PostgreSQL (orders) + Meilisearch/Elasticsearch (catalog)",
    cachingAndAsync: "CDN Edge (s-maxage) + Redis + Kafka/SQS order events",
  },
  "realtime-chat": {
    frontend: "React + Virtualized Message List + IndexedDB Outbox",
    stateAndData: "Normalized client store + WebSocket client",
    backend: "WebSocket Gateway + Stateless REST API",
    database: "PostgreSQL (rooms/users) + DynamoDB/Cassandra (messages)",
    cachingAndAsync: "Redis Pub/Sub (ws fanout) + Kafka (offline push/indexing)",
  },
};

console.log("B2B SaaS blueprint:", BLUEPRINTS["b2b-saas"]);
console.log("Real-time Chat blueprint:", BLUEPRINTS["realtime-chat"]);
