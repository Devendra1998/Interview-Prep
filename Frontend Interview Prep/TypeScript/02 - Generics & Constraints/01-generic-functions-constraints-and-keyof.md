---
topic: Generic Functions, extends & keyof
category: TypeScript / 02 - Generics & Constraints
type: coding
priority: critical
related_code: ./01-generic-functions-constraints-and-keyof.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Generic Functions, `extends` & `keyof`

## Key Concepts
- **Constraints (`T extends { id: string }`)**: Preserves exact caller type `T` while guaranteeing `.id` exists!
- **`K extends keyof T`**: Guarantees a property name exists on `T` and types the return value as indexed access **`T[K]`**!
- **`NoInfer<T>` (TS 5.4+)**: Stops TypeScript from widening a generic parameter from a fallback argument (e.g., `select(items: T[], fallback: NoInfer<T>)`).
