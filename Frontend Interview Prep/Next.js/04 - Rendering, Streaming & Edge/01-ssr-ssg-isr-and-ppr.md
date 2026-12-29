---
topic: Static, Dynamic, Streaming SSR & PPR
category: Next.js / 04 - Rendering, Streaming & Edge
type: architecture+coding
priority: critical
related_code: ./01-ssr-ssg-isr-and-ppr.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Static, Dynamic, Streaming SSR & PPR

## 1. What Switches a Route from Static -> Dynamic?
Using **Dynamic APIs** anywhere in the route triggers dynamic per-request rendering:
- `await cookies()`, `await headers()`, `searchParams` (in `page.tsx`), `connection()`, or `cache: "no-store"`.
- Or `export const dynamic = "force-dynamic"`.

## 2. Streaming SSR (`<Suspense>`) & PPR
- **Problem without `<Suspense>`**: One slow 800ms DB query blocks the ENTIRE HTML response (slow TTFB!).
- **Solution**: Wrap only the slow subtree in `<Suspense fallback={<Skeleton />}>` so static shell + fast sections stream immediately, and the slow hole fills in as its chunk arrives!
- **Partial Prerendering (PPR)**: Pre-renders the static shell at build time on CDN edge, while dynamic `<Suspense>` holes stream per request in the same HTTP response!
