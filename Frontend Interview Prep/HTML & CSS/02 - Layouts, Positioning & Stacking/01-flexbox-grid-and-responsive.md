---
topic: Flexbox, CSS Grid & Responsive Layouts
category: HTML & CSS / 02 - Layouts, Positioning & Stacking
type: concept+code
priority: critical
related_code: ./01-flexbox-grid-and-responsive.css
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Flexbox, CSS Grid & Responsive Layouts

## 1. Flexbox vs Grid
- **Flexbox (`display: flex`)**: 1-dimensional (row OR column), content-driven sizing (`flex: 1 1 0` vs `flex: 1 1 auto`!).
  - **Min-width Overflow Trap**: Flex items default to `min-width: auto` -> long `<pre>`/URLs blow past containers! Fix with **`min-width: 0`**.
- **CSS Grid (`display: grid`)**: 2-dimensional (rows AND columns simultaneously), layout-first (`auto-fit` + `minmax(250px, 1fr)` builds responsive cards with ZERO media queries!).
