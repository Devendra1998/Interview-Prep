---
topic: Server Actions, Mutations & useActionState
category: Next.js / 03 - Data Fetching, Caching & Revalidation
type: architecture+coding
priority: high
related_code: ./02-server-actions-and-mutations.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Server Actions, Mutations & `useActionState`

## 1. How `"use server"` Actions Work
- Server Actions create hidden encrypted `POST` endpoints callable directly from `<form action={fn}>` or Client Event handlers!
- **Progressive Enhancement**: Form submissions still work before JS finishes hydrating when paired with `<form action={...}>`.

## 2. Security & UX Rules (Crucial!)
1. **Treat Every Argument as Untrusted**: Always validate inputs (e.g. `zod`) AND re-verify **authentication + authorization** inside EVERY Server Action (never trust hidden `<input>` IDs or client checks!).
2. **`redirect()` Try/Catch Trap**: Next.js `redirect()` works by throwing a special internal error -> call `redirect()` **outside** `try { ... } catch` blocks, or rethrow it!
3. **`useActionState` + `useOptimistic`**: Return `{ error }` objects for validation failures instead of throwing to the Error Boundary.
