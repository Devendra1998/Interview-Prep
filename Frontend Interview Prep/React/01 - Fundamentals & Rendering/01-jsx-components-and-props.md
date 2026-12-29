---
topic: JSX, Components & Props Immutability
category: React / 01 - Fundamentals & Rendering
type: concept+coding
priority: critical
related_code: ./01-jsx-components-and-props.jsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# JSX, Components & Props Immutability

## 1. How JSX Works Under the Hood
- JSX compiles via `@babel/plugin-transform-react-jsx` (`react/jsx-runtime`) to **`jsx(type, props, key)`** (returning plain VDOM descriptor objects `{ $$typeof: Symbol(react.transitional.element), type, props, key }`).
- **Component Names Must Be Capitalized**: `<card />` compiles to `jsx("card", ...)` (HTML tag), whereas `<Card />` compiles to `jsx(Card, ...)` (component reference).
- **`$$typeof` Security**: Uses a `Symbol` so raw JSON coming from a compromised API (`{ type: "script", ... }`) cannot spoof a React element during SSR/CSR!

## 2. Props Are Read-Only & Purity
- Never mutate `props` inside render (`props.items.push(...)` breaks pure render & StrictMode double-render detection!).
- **Falsy Conditional Rendering Trap**: `{count && <Badge />}` renders literal **`0`** in the DOM when `count === 0`! Use `{count > 0 && <Badge />}` or ternary `{count ? <Badge /> : null}`.
