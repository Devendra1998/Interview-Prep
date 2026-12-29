---
topic: Generic Stores, Variance & Defaults
category: TypeScript / 02 - Generics & Constraints
type: coding
priority: high
related_code: ./02-generic-classes-and-defaults.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Generic Stores, Variance & Defaults

## Key Concepts
- **Generic Defaults (`interface ApiResponse<T = unknown>`)**: Callers don't need to write `<unknown>` when they omit the parameter.
- **Event Map Typing**: Define `{ click: { x: number }; close: void }` as a generic `Events` dictionary so `.emit("click", payload)` auto-completes and type-checks payloads per event name!
