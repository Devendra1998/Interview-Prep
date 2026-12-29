---
topic: Primitives, Unions, Narrowing & satisfies
category: TypeScript / 01 - Type System Fundamentals
type: concept+coding
priority: critical
related_code: ./01-primitives-unions-and-narrowing.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Primitives, Unions, Narrowing & `satisfies`

## 1. Structural Typing ("Duck Typing")
- TypeScript checks compatibility by **shape**, not nominal class/type name! (Brand types `{ readonly __brand: unique symbol }` simulate nominal types for `UserId` vs `OrderId`.)

## 2. Narrowing Techniques
- `typeof x === "string"`, `Array.isArray(x)`, `x instanceof Error`, `"prop" in obj`, and **Type Predicates** (`val is User`).
- **Assertion functions**: `function assertDefined<T>(x: T): asserts x is NonNullable<T>`.

## 3. `as const` vs `satisfies`
- `const cfg: Config = { ... }` widens/loses literal keys & types.
- `const cfg = { ... } satisfies Record<string, string | number>` **validates** the contract **AND keeps exact inferred literal types** (`cfg.port` stays `number`, not `string | number`)!
