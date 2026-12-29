---
topic: Built-in Utility Types (Pick, Omit, Partial, Record)
category: TypeScript / 03 - Utility & Mapped Types
type: coding
priority: critical
related_code: ./01-builtin-utility-types-and-pick-omit.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Built-in Utility Types (`Pick`, `Omit`, `Partial`, `Record`)

## Classic Interview Implementations
- `MyPartial<T> = { [K in keyof T]?: T[K] }`
- `MyReadonly<T> = { readonly [K in keyof T]: T[K] }`
- `MyPick<T, K extends keyof T> = { [P in K]: T[P] }`
- `MyOmit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>`
- **Union vs Object utilities**: Use **`Pick`/`Omit`** on object types; use **`Extract`/`Exclude`** on union types!
