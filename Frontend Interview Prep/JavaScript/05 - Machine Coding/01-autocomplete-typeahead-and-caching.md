---
topic: Autocomplete / Typeahead & Caching
category: 05 - Machine Coding
type: machine-coding
priority: critical
related_code: ./01-autocomplete-typeahead-and-caching.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Autocomplete / Typeahead & Caching

## 1. Functional & UX Requirements
- Debounce keystrokes (`200–300ms`) so fast typing doesn't spam the backend.
- Minimum query length (e.g., `>= 2` chars) + empty input clears results immediately.
- **Response Cache** (`Map` / LRU with max entries & TTL) so backspacing (`"reac"` -> `"rea"`) renders instantaneously without a network round trip.
- **Race-Condition Safety**: Older slow responses MUST NEVER overwrite newer query results -> pair `AbortController` with a monotonic `latestRequestId` check!

## 2. Keyboard Navigation & Accessibility (A11y)
- Input uses `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded`, and `aria-controls="listbox-id"`.
- Suggestions list uses `role="listbox"` and items use `role="option"` + `aria-selected`.
- Track `activeIndex` (`ArrowDown`, `ArrowUp`, `Enter` to select, `Escape` to close) and update `aria-activedescendant`.
- **XSS Safety**: Never inject user queries inside `innerHTML` to highlight matches — split text and use `textContent` / safe DOM nodes!
