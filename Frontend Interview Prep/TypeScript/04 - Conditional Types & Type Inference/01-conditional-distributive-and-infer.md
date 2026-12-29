---
topic: Conditional Types, Distribution & infer
category: TypeScript / 04 - Conditional Types & Type Inference
type: coding
priority: critical
related_code: ./01-conditional-distributive-and-infer.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Conditional Types, Distribution & `infer`

## 1. Distributive Conditional Types Trap
- When `T` is a **naked** type parameter (`T extends U ? X : Y`), passing a union `A | B` distributes: `(A extends U ? X : Y) | (B extends U ? X : Y)`.
- **Disable distribution** by wrapping in tuples: `[T] extends [U] ? X : Y`!

## 2. Extracting Types with `infer`
- `MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never`
- `MyAwaited<T> = T extends PromiseLike<infer U> ? MyAwaited<U> : T`
- `FirstArg<T> = T extends (first: infer A, ...rest: never[]) => unknown ? A : never`
