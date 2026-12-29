---
topic: Compound Components & Portals
category: React / 05 - Patterns, Forms & Error Boundaries
type: architecture+coding
priority: high
related_code: ./01-compound-components-and-portals.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Compound Components & Portals

## 1. Compound Components Pattern
- Components share implicit state via **Context** (`<Accordion><Accordion.Item>...</Accordion.Item></Accordion>`) instead of prop-drilling 15 configuration props (`renderHeader`, `itemClass`, etc.).
- Gives callers full markup flexibility while enforcing clean contracts (throwing clear errors if a subcomponent is used outside its parent provider).

## 2. `createPortal` Gotchas
- `createPortal(children, document.body)` mounts DOM nodes outside `overflow: hidden` / `z-index` traps (modals, tooltips, popovers).
- **Important Interview Fact**: Even though the DOM node moves to `document.body`, **React Synthetic Events STILL bubble through the React component tree** (not the DOM tree!) — watch out for unintended `onClick` handlers on wrapper `<div>`s above the Portal!
