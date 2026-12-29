---
topic: Discriminated Unions & Exhaustive never
category: TypeScript / 04 - Conditional Types & Type Inference
type: coding
priority: critical
related_code: ./02-discriminated-unions-and-exhaustiveness.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Discriminated Unions & Exhaustive `never`

## Why Discriminated Unions Beat Optional-Property Bags
- **Bad**: `{ loading: boolean; data?: T; error?: string }` allows impossible combinations (`loading: true` + `error: "fail"`).
- **Good**: `{ status: "loading" } | { status: "success"; data: T } | { status: "error"; error: string }`.
- Pair with `assertNever(x: never): never` in `switch` `default:` so adding a 4th state immediately flags every unhandled `switch` at compile time!
