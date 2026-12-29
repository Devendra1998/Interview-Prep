---
topic: Testing Trophy & Accessible Query Priority
category: Testing & Debugging / 01 - Unit & Component Testing
type: testing+coding
priority: high
related_code: ./01-testing-trophy-and-rtl-queries.test.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Testing Trophy & Accessible Query Priority

## 1. Kent C. Dodds Testing Trophy
- **Static Analysis** (TS + ESLint) -> **Unit Tests** (pure business logic) -> **Integration Tests (Sweet Spot!)** (components + store + MSW) -> **E2E** (critical checkout/login flows).
- Test **behavior users see**, NEVER internal implementation details (`state` variable names, private methods, CSS class names)!

## 2. React Testing Library Query Priority
1. **`getByRole`** (`getByRole("button", { name: /save/i })`) — simultaneously tests accessibility!
2. `getByLabelText` (forms), `getByPlaceholderText`, `getByText`.
3. `getByTestId` (**last resort only** when no accessible role/text exists).
- **`getBy*`** (throws if missing) vs **`queryBy*`** (returns `null` -> assert element is NOT in DOM!) vs **`findBy*`** (async retry until timeout!).
