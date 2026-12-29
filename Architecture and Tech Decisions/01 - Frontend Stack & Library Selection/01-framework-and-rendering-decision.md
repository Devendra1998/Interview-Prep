---
topic: Framework & Rendering Mode Decision
category: Architecture and Tech Decisions / 01 - Frontend Stack & Library Selection
type: architecture+decision
priority: critical
related_code: ./01-framework-and-rendering-decision.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Framework & Rendering Mode Decision

## When to Pick What (Interview & Real-World Justification)

| Requirement Profile | Recommended Stack | Why (Defend in Interview) |
| --- | --- | --- |
| **Marketing / Docs / Blog** (mostly static, max SEO & zero JS bloat) | **Astro** or **Next.js SSG/ISR** | Ships near-zero client JS, fast Edge TTFB, high Lighthouse SEO/LCP |
| **Public E-Commerce / Marketplace / SaaS Landing + App** | **Next.js (App Router + RSC + Streaming SSR)** | Dynamic SEO metadata, fast first paint, keeps DB/secrets off client bundle |
| **Private Auth-Gated Dashboard / Admin Tool** (no public SEO needed) | **React + Vite SPA** | Simpler static CDN deploy, zero SSR hydration bugs or Node server cost |
| **Tightly Coupled Internal Full-Stack TS App** | **Next.js / Remix** or **Vite + tRPC** | Shared end-to-end TypeScript types from DB/API straight to React UI |
