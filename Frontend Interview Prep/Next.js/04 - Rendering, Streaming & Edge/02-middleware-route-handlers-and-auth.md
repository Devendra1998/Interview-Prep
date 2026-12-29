---
topic: Middleware, Route Handlers & Auth
category: Next.js / 04 - Rendering, Streaming & Edge
type: architecture+coding
priority: high
related_code: ./02-middleware-route-handlers-and-auth.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Middleware, Route Handlers & Auth

## 1. `middleware.ts` (`proxy.ts` in newer versions)
- Runs **before** cached routes & route handlers match (`config.matcher` skips static assets `/_next/static`, images!).
- Ideal for lightweight **redirects, A/B rewrites, geo-headers, optimistic cookie gate**.
- **Security Critical Warning**: NEVER rely **solely** on Middleware for authorization — always verify session & permissions inside Server Components, Server Actions, and Route Handlers (`DAL` / Data Access Layer)!

## 2. Route Handlers (`app/api/.../route.ts`)
- Built on Web standard **`Request` & `Response`** (`NextRequest` / `NextResponse`).
- **Gotcha**: Remember `route.ts` and `page.tsx` **CANNOT** coexist in the exact same folder segment!
