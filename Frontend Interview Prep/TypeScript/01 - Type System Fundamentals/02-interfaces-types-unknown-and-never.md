---
topic: interface vs type, unknown vs any & never
category: TypeScript / 01 - Type System Fundamentals
type: concept+coding
priority: critical
related_code: ./02-interfaces-types-unknown-and-never.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# `interface` vs `type`, `unknown` vs `any` & `never`

## 1. `interface` vs `type`
- **`interface`**: Supports **declaration merging** (library augmentation like `Window`), `extends`, ideal for object contracts/OOP.
- **`type`**: Supports **unions (`A | B`), tuples, primitives, mapped & conditional types** — more expressive overall!

## 2. `any` vs `unknown` vs `never`
- **`any`**: Disables type checking completely (infectious!).
- **`unknown`**: Type-safe top type — **MUST narrow** (`typeof`, `in`, schema parser) before reading properties or calling methods!
- **`never`**: Empty bottom type — impossible values, throwing functions, or exhaustive `switch` checks!
