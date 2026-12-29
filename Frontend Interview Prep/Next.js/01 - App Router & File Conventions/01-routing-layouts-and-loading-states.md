---
topic: Routing, layout.tsx vs template.tsx & loading.tsx
category: Next.js / 01 - App Router & File Conventions
type: architecture+coding
priority: critical
related_code: ./01-routing-layouts-and-loading-states.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Routing, `layout.tsx` vs `template.tsx` & `loading.tsx`

## 1. Special File Hierarchy
`layout.tsx` -> `template.tsx` -> `error.tsx` (ErrorBoundary) -> `loading.tsx` (Suspense) -> `not-found.tsx` -> `page.tsx`.
- **Important**: `error.tsx` MUST be a **`"use client"`** component and catches errors in sibling/child `page.tsx`, **NOT** errors thrown inside its **same-level** `layout.tsx` (put `error.tsx` in parent or use `global-error.tsx` for root layout errors!).

## 2. `layout.tsx` vs `template.tsx`
- **`layout.tsx`**: **Persists** across route navigations (keeps state, avoids re-running mount effects).
- **`template.tsx`**: Creates a **new instance** on every navigation (resets state, re-runs `useEffect`, ideal for per-page analytics or enter animations).
