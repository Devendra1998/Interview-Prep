---
topic: Dynamic, Parallel & Intercepting Routes
category: Next.js / 01 - App Router & File Conventions
type: architecture+coding
priority: high
related_code: ./02-dynamic-parallel-and-intercepting-routes.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Dynamic, Parallel (`@slot`) & Intercepting Routes

## 1. Dynamic & Catch-All Segments
- `[slug]` -> single segment (`params.slug`).
- `[...slug]` -> catch-all (`string[]`, requires >= 1 segment).
- `[[...slug]]` -> optional catch-all (matches root `/` as `slug: undefined` too!).
- **Next.js 15+ Note**: `params` and `searchParams` are **Promises** (`const { slug } = await params`).

## 2. Parallel (`@slot`) & Intercepting Routes (`(.)photo/[id]`)
- **Parallel Routes (`@analytics`, `@team`)**: Render independent slots simultaneously in one layout, each with its own `loading.tsx`/`error.tsx`! (Always add **`default.tsx`** inside `@slot` so soft-navigation mismatch on hard refresh doesn't 404!)
- **Intercepting Routes (`(.)`, `(..)`, `(...)`)**: Show a photo detail modal on client soft navigation while keeping shareable URL `/photos/42` — hard refresh renders the full page!
