---
topic: Core Web Vitals (`LCP`, `INP`, `CLS`)
category: 08 - Security & Performance
type: performance
priority: critical
related_code: ./02-core-web-vitals-lcp-inp-cls.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Core Web Vitals (`LCP`, `INP`, `CLS`)

| Metric | Measures | Good Target | Top Fixes |
| --- | --- | --- | --- |
| **LCP** (Largest Contentful Paint) | Loading speed of main hero content | **<= 2.5s** | Preload hero image + `fetchpriority="high"`, **NO `loading="lazy"` on hero**, fast TTFB (SSR/CDN), defer blocking JS/CSS |
| **INP** (Interaction to Next Paint) | Visual responsiveness across ALL clicks/keys (replaced FID!) | **<= 200ms** | Break Long Tasks (`> 50ms`) via **`scheduler.yield()`** / chunking, move heavy CPU to Web Workers, trim DOM size |
| **CLS** (Cumulative Layout Shift) | Unexpected visual layout jumps | **<= 0.1** | Set explicit `width`/`height` or `aspect-ratio` on images/embeds/ads, `font-display: swap` + matched fallback metrics, animate `transform` not `top`/`height` |
