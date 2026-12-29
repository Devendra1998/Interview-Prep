---
topic: SPA Routing, SSR/CSR & Microfrontends
category: 06 - Architecture & Internals
type: architecture
priority: high
related_code: ./04-routing-spa-ssr-and-microfrontends.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# SPA Routing, SSR/CSR & Microfrontends

## 1. Client-Side Routing Internals
- **History API (`pushState` / `replaceState`)**: Clean URLs (`/users/42`), requires server fallback (`/* -> index.html`) on hard refresh!
  - **Gotcha**: Calling `history.pushState(...)` does **NOT** trigger `window.onpopstate` — `popstate` only fires on browser Back/Forward or `history.back()`, so the router wrapper must manually notify subscribers on `pushState`.
- **Hash Routing (`/#/users/42`)**: Never hits server on refresh, simpler static hosting, worse SEO.

## 2. Rendering Strategies Comparison
| Mode | Where HTML Builds | Pros | Cons / Gotchas |
| --- | --- | --- | --- |
| **CSR** | Browser JS | Cheap static CDN hosting, snappy SPA transitions | Slow FCP/LCP on weak devices, empty `<div id="root">` until JS runs |
| **SSR** | Server per request | Fast FCP, dynamic per-user SEO | Higher TTFB/server load; **Hydration Mismatch** if server & client output differ (e.g. `Date.now()`, `window`) |
| **SSG / ISR** | Build time (+ background revalidation) | Fastest CDN TTFB | Stale content between revalidations |
| **Streaming SSR** | Chunked HTML + `<Suspense>` | Progressive flush, selective hydration | Complex error boundaries / header status timing |

## 3. Bundling, Tree Shaking & Microfrontends
- **Tree Shaking**: Requires static **`ESM` (`import`/`export`)** syntax + `"sideEffects": false` in `package.json` (`CommonJS` `require()` is dynamic and hard to tree-shake).
- **Microfrontends (e.g. Module Federation)**: Independent team deployments; beware shared-dependency duplication (mark React as singleton!), CSS leakage, and distributed runtime failures.
