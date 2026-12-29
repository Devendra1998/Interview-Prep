---
topic: Debounced Search & Paginated Table
category: React / 06 - Machine Coding in React
type: machine-coding
priority: critical
related_code: ./01-debounced-search-and-pagination.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Debounced Search & Paginated Table

## Key Interview Checklist
1. **Reset page to `1`** whenever the search filter changes (otherwise staying on page 5 with 2 matching rows renders empty UI!).
2. **Debounce + AbortController**: Prevent rapid typing from firing redundant queries and prevent slow earlier requests from clobbering newer results.
3. **Empty / Loading / Error states**: Always handle all 3 cleanly (`aria-live="polite"` on result counts).
