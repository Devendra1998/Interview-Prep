---
topic: Specificity, @layer & Box Model
category: HTML & CSS / 03 - Cascade, Specificity & Modern CSS
type: concept+code
priority: high
related_code: ./01-specificity-cascade-layers-and-box-model.css
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Specificity, `@layer` & Box Model

## Key Concepts
- **Specificity Weight `(A, B, C)`**: ID (`#id`) > Class/Pseudo-class/Attribute (`.btn`, `:hover`, `[type]`) > Type/Pseudo-element (`div`, `::before`). `*` and `:where(...)` have **zero specificity (`0, 0, 0`)**!
- **`@layer` (Cascade Layers)**: Later declared layers win over earlier layers **regardless of selector specificity** — unlayered CSS beats all `@layer` rules!
- **`box-sizing: border-box`**: Includes `padding` + `border` inside declared `width`/`height` (preventing horizontal overflow).
- **Margin Collapse**: Vertical margins between adjacent block siblings/parent-child collapse (`max(m1, m2)`), **NOT** in Flex or Grid containers!
