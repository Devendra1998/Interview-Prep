---
topic: Typing Hooks, Events, Refs & Children
category: TypeScript / 05 - React TypeScript & Practical Patterns
type: coding
priority: critical
related_code: ./01-typing-hooks-events-and-children.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Typing Hooks, Events, Refs & Children

## Top React + TS Questions
1. **`useRef<HTMLInputElement>(null)` vs `useRef<number | null>(null)`**: Passing `null` creates a **read-only DOM ref** (`RefObject`) in older `@types/react` vs mutable timer ref when typed `<number | null>`. (React 19 unified `RefObject` and supports passing `ref` directly as a regular prop without `forwardRef`!)
2. **Events**: `React.ChangeEvent<HTMLInputElement>`, `React.FormEvent<HTMLFormElement>`, `React.MouseEvent<HTMLButtonElement>`.
3. **`React.ReactNode` vs `React.ReactElement`**: Always prefer `React.ReactNode` for `children` (accepts strings, numbers, JSX, `null`, fragments).
4. **Extending Native Props**: `React.ComponentPropsWithoutRef<"button">` inherits all `<button>` attributes (`disabled`, `type`, `aria-*`) cleanly!
