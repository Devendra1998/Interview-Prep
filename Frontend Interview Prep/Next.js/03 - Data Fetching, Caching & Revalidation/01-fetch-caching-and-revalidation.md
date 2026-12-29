---
topic: fetch Caching, revalidateTag & Next 15 Changes
category: Next.js / 03 - Data Fetching, Caching & Revalidation
type: concept+coding
priority: critical
related_code: ./01-fetch-caching-and-revalidation.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# `fetch` Caching, `revalidateTag` & Next 15 Changes

## 1. The 4 Next.js Caching Layers
1. **Request Memoization**: Deduplicates identical `GET` `fetch()` calls within **one React render pass** (using `React.cache` for non-fetch DB queries!).
2. **Data Cache**: Persistent server-side cache across requests (`cache: "force-cache"` or `{ next: { revalidate: 60, tags: ["posts"] } }`).
   - **Next.js 15 Breaking Change**: `fetch()` and `GET` Route Handlers are **uncached (`no-store`) by default** — opt INTO caching explicitly!
3. **Full Route Cache**: Static pre-rendered RSC payload + HTML at build/revalidation.
4. **Router Cache (Client)**: In-memory browser cache for visited segments (`prefetch={true}`).

## 2. On-Demand Invalidation
- **`revalidateTag("posts")`**: Purges all cached fetches tagged `"posts"` across any route.
- **`revalidatePath("/blog")`**: Purges Full Route Cache for that route.
- **`updateTag` / `revalidateTag` inside Server Actions**: Ensure post-mutation UI sees fresh data immediately!
