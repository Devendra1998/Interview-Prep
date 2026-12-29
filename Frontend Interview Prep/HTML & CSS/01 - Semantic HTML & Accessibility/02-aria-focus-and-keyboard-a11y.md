---
topic: WAI-ARIA, Live Regions & Keyboard A11y
category: HTML & CSS / 01 - Semantic HTML & Accessibility
type: concept+code
priority: critical
related_code: ./02-aria-focus-and-keyboard-a11y.html
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# WAI-ARIA, Live Regions & Keyboard A11y

## Key Interview Points
- **`tabindex="0"`**: Adds element to natural Tab order.
- **`tabindex="-1"`**: Focusable via `.focus()` JS only (not Tab key — used for modals, skip-links, roving tabindex!).
- **NEVER use `tabindex > 0`**: Breaks natural visual tab flow.
- **`aria-live="polite"` vs `"assertive"`**: Announces dynamic updates (`Saved!`, toast errors) without stealing keyboard focus. Note: mount the live-region container **before** injecting text into it!
- **`:focus-visible` vs `:focus`**: Shows crisp focus outline for keyboard Tab navigation without ugly boxes on mouse clicks.
