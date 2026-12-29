---
topic: next/image, next/font & Metadata SEO
category: Next.js / 05 - Performance, SEO & Production
type: performance+coding
priority: high
related_code: ./01-image-font-metadata-optimization.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# `next/image`, `next/font` & Metadata SEO

## 1. Core Web Vitals Built-Ins
- **`<Image>` (`next/image`)**: Auto-converts to `WebP`/`AVIF`, serves responsive `srcset`, prevents **CLS** via required `width`/`height` (or `fill` inside a `relative` sized parent). Set **`priority`** (or `preload`) ONLY on above-the-fold **LCP** hero image!
- **`next/font/google`**: Self-hosts Google Fonts at build time (zero runtime requests to Google, zero FOIT/CLS via `size-adjust` fallback metrics!).
- **`Metadata` API (`generateMetadata`)**: Deduplicates `fetch` with `page.tsx` automatically via Request Memoization!
