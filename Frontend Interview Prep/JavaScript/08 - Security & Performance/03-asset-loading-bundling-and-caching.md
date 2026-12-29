---
topic: Asset Loading, Script Defer & Caching
category: 08 - Security & Performance
type: performance
priority: high
related_code: ./03-asset-loading-bundling-and-caching.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Asset Loading, Script Defer & Caching

## 1. `<script>` vs `async` vs `defer` vs `type="module"`
| Attribute | Download | Blocks HTML Parse? | Execution Timing & Order |
| --- | --- | --- | --- |
| `<script>` (normal) | Pauses HTML | **Yes** | Runs immediately in order |
| `<script async>` | Parallel | **Pauses parse when ready** | Runs ASAP on download (**unordered** -> good for independent analytics) |
| `<script defer>` | Parallel | **No** | Runs **in document order** right before `DOMContentLoaded` (best for app JS) |
| `<script type="module">` | Parallel | **No** (`defer` by default!) | Deferred + strict mode; add `async` to run unordered ASAP |

## 2. Resource Hints & Media Optimization
- **`preload`**: High-priority fetch needed for **current** navigation (`hero.webp`, critical font — remember `crossorigin` on fonts!).
- **`prefetch`**: Low-priority idle fetch for **likely next** route.
- **`preconnect`**: Early DNS + TCP + TLS handshake to critical 3rd-party origin (CDN/API).
- **Images & Fonts**: Serve `AVIF`/`WebP`, use `srcset` + `sizes`, lazy-load **only below-the-fold** images (`loading="lazy"`), and use `Brotli` compression over HTTP/2 or HTTP/3.
