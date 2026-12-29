---
topic: Container Queries, :has() & Fluid clamp()
category: HTML & CSS / 03 - Cascade, Specificity & Modern CSS
type: modern-css
priority: medium
related_code: ./02-container-queries-and-css-variables.css
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Container Queries, `:has()` & Fluid `clamp()`

## Key Features
- **`@container` Queries**: Style a reusable Card component based on its **parent container width** (sidebar vs main feed) rather than global viewport `@media`!
- **`:has()` ("Parent Selector")**: Style a `<form>` or `.card` based on child state (`.field:has(input:invalid)` without JS!).
- **Fluid Typography**: `font-size: clamp(1rem, 0.8rem + 1vw, 1.75rem)` scales smoothly without breakpoint jumps.
