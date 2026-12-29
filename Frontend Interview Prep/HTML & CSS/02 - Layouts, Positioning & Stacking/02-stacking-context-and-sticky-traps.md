---
topic: Stacking Context (z-index) & sticky Traps
category: HTML & CSS / 02 - Layouts, Positioning & Stacking
type: debugging+code
priority: critical
related_code: ./02-stacking-context-and-sticky-traps.css
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Stacking Context (`z-index`) & `sticky` Traps

## 1. Why `z-index: 99999` Fails!
- `z-index` ONLY competes **within the same Stacking Context** (NOT globally!).
- What creates a new Stacking Context (even without `z-index`)?
  1. `position: relative/absolute` + non-`auto` `z-index`.
  2. `opacity < 1`, `transform` (any value other than `none`!), `filter`, `backdrop-filter`, `isolation: isolate`.
- **`position: fixed` + `transform` Trap**: Putting `transform: translateZ(0)` on an ancestor makes `position: fixed` children position relative to THAT ancestor instead of the viewport!

## 2. Why `position: sticky` Fails!
- Needs a threshold (`top: 0`).
- **Breaks** if ANY ancestor between the sticky element and scroll container has **`overflow: hidden` / `auto` / `scroll`**! Fix with **`overflow: clip`**.
- **CSS Fix**: Use `isolation: isolate` on cards/modals so inner `z-index` layers stay cleanly encapsulated!
