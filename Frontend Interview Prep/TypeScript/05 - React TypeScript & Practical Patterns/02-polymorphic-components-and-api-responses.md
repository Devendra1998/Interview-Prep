---
topic: Polymorphic Components & Generic Lists
category: TypeScript / 05 - React TypeScript & Practical Patterns
type: coding
priority: high
related_code: ./02-polymorphic-components-and-api-responses.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Polymorphic Components & Generic Lists

## 1. Generic List Components
- `<SelectList<User> items={users} getKey={(u) => u.id} renderItem={(u) => u.name} />` preserves full type inference of `u` inside `renderItem` without `any`!

## 2. Polymorphic `as` Prop Pattern
- Allows `<Text as="a" href="/docs">` or `<Text as="h1">` while auto-completing valid props for the chosen HTML element/component and rejecting invalid attributes (`href` on a `<span>`!).
- Merge custom props with `Omit<React.ComponentPropsWithoutRef<E>, keyof OwnProps<E>>`.
