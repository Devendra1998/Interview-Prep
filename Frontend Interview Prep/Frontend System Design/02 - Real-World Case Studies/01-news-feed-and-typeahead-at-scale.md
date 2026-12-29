---
topic: News Feed & Typeahead at Scale
category: Frontend System Design / 02 - Real-World Case Studies
type: system-design+coding
priority: critical
related_code: ./01-news-feed-and-typeahead-at-scale.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# News Feed & Typeahead at Scale

## 1. News Feed Architecture Highlights
- **Cursor Pagination** (`?cursor=abc&limit=20`) prevents duplicate/skipped posts when new items arrive.
- **Windowing + Dynamic Heights**: Virtualize DOM nodes + recycle image decoding (`loading="lazy"`, responsive `srcset`, blurhash placeholders).
- **Prefetching**: Trigger page `N+1` at 70–80% scroll (`rootMargin: "300px"`).
- **Stale-While-Revalidate Cache**: Show cached feed instantly on back-navigation; silently refresh top slice in background!

## 2. Typeahead Highlights
- Debounce `250ms` + **Prefix Cache Sharing**: if `"rea"` already returned `< maxResults` (non-truncated complete result set!), `"reac"` can filter `"rea"`'s cached results client-side with ZERO network request!
