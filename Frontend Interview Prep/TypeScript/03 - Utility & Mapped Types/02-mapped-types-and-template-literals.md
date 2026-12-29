---
topic: Mapped Types, Modifiers & Template Literals
category: TypeScript / 03 - Utility & Mapped Types
type: coding
priority: high
related_code: ./02-mapped-types-and-template-literals.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Mapped Types, Modifiers & Template Literals

## Key Concepts
- **Mapping Modifiers**: Add or strip `readonly` / `?` using `+readonly`, `-readonly`, `+?`, `-?` (`Mutable<T> = { -readonly [K in keyof T]: T[K] }`).
- **Key Remapping (`as`)**: `{ [K in keyof T as \`on\${Capitalize<string & K>}\`]: ... }` turns `{ click: MouseEvent }` into `{ onClick: (e: MouseEvent) => void }`!
- **DeepReadonly**: Recursively marks nested objects `readonly` (while keeping functions untouched via `T extends (...args: never[]) => unknown`).
