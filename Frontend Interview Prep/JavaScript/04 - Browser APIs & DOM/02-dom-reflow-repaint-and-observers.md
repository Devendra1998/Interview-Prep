---
topic: DOM, Reflow/Repaint & Observers
category: 04 - Browser APIs & DOM
type: concept+coding
priority: critical
related_code: ./02-dom-reflow-repaint-and-observers.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# DOM, Reflow/Repaint & Observers

## 1. Critical Rendering Path (CRP)
1. **DOM** (HTML parsing) + **CSSOM** (CSS parsing) -> **Render Tree** (excludes `display: none`; keeps `visibility: hidden` & `opacity: 0`).
2. **Layout (Reflow)**: Computes exact geometry (`width`, `height`, `x`, `y`). Expensive — propagates through children/ancestors.
3. **Paint (Repaint)**: Fills pixels (colors, shadows, borders, text).
4. **Composite**: GPU combines layers. Animating **`transform`** and **`opacity`** skips Layout & Paint and runs directly on the GPU compositor!

## 2. Layout Thrashing & How to Avoid It
- Reading layout metrics (`offsetHeight`, `clientWidth`, `getBoundingClientRect()`, `getComputedStyle().width`) **after** mutating DOM forces the browser into a **Synchronous Layout (Forced Reflow)** to give an up-to-date number.
- Doing `write -> read -> write -> read` in a loop = **Layout Thrashing**!
- **Fixes**:
  1. **Batch reads before writes** (read all heights first, then apply style writes together).
  2. **`DocumentFragment`** (or build detached DOM / template) when inserting many nodes, so you pay 1 reflow on append instead of `N`.
  3. Schedule visual writes with **`requestAnimationFrame`**.

## 3. The 3 Modern DOM Observers
| Observer | Fires When | Callback Timing / Batching | Classic Use Case |
| --- | --- | --- | --- |
| **`IntersectionObserver`** | Element enters/exits viewport or root container | Async (off main-thread scroll listener!) | Lazy-loading images, infinite scroll, ad viewability |
| **`MutationObserver`** | DOM tree nodes/attributes/text change | **Microtask** (batches all sync mutations into one array!) | Rich-text editors, watching 3rd-party DOM changes |
| **`ResizeObserver`** | Element's content/border box dimensions change | Before paint (`rAF` frame step) | Responsive container components, chart resizing |
