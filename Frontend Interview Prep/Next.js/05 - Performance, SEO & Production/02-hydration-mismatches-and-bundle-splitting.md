---
topic: Hydration Mismatches & Dynamic Imports
category: Next.js / 05 - Performance, SEO & Production
type: debugging+coding
priority: high
related_code: ./02-hydration-mismatches-and-bundle-splitting.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Hydration Mismatches & Dynamic Imports

## 1. Common Causes of Hydration Errors
1. Reading `window`, `localStorage`, or `matchMedia` during initial render (server renders fallback, client renders live value!).
2. Non-deterministic values during render (`Date.now()`, `Math.random()`, browser locale time formatting!).
3. Invalid HTML nesting (`<p><div>...</div></p>` or `<button><button>...</button></button>` — browser auto-repairs HTML differently from VDOM!).

## 2. Clean Fixes
- Move client-only checks into **`useEffect`** (render placeholder initially), use **`suppressHydrationWarning`** for localized `<time>`, or lazy-load browser-only libraries (maps/charts) using `next/dynamic(..., { ssr: false })` inside a Client Component!
