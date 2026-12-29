---
topic: Infinite Scroll & Virtual List
category: 05 - Machine Coding
type: machine-coding
priority: critical
related_code: ./02-infinite-scroll-and-virtual-list.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Infinite Scroll & Virtual List

## 1. Infinite Scroll Architecture
- Place a **sentinel `<div>`** near the bottom and watch it with `IntersectionObserver` (`rootMargin: "200px"` to prefetch smoothly before the user hits the bottom!).
- **Locks**: Guard with `isFetching` + `hasMore` so fast scrolling never double-requests page `N`.
- **Cursor vs Offset Pagination**: Prefer **cursor pagination** (`afterId=...`) for live feeds so newly inserted posts at the top don't shift offsets and cause duplicate items!

## 2. Virtualization (Windowing) for 10,000+ Rows
- Keeping 10,000 DOM nodes causes massive layout/memory overhead. Render **only visible rows + overscan buffer**:
  - `startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan)`
  - `endIndex = Math.min(totalCount - 1, Math.ceil((scrollTop + viewportHeight) / itemHeight) + overscan)`
  - Outer container has `height: totalCount * itemHeight` (scrollable track).
  - Inner slice wrapper uses **`transform: translateY(${startIndex * itemHeight}px)`** (GPU compositor, no layout thrash!).
- **Dynamic Heights**: Estimate initial heights (`ResizeObserver` updates measured heights into a prefix-sum array + binary search for `startIndex`).
