---
topic: RSC Boundaries & Serialization Rules
category: Next.js / 02 - Server vs Client Components
type: architecture+coding
priority: critical
related_code: ./01-rsc-boundaries-and-serialization.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# RSC Boundaries & Serialization Rules

## 1. Server vs Client Components
- **Server Components (default in App Router)**: Zero client JS bundle! Can `await` DB/secrets directly; **cannot** use `useState`, `useEffect`, or browser `window`/`localStorage`.
- **Client Components (`"use client"`)**: Still **pre-rendered to HTML on the server** during SSR, then **hydrated** in the browser!
- **`"use client"` boundary rule**: Everything *imported* into a `"use client"` file becomes part of the client bundle — push `"use client"` down to the **smallest interactive leaf** (`LikeButton`), NOT the root page!

## 2. Props Across the Server -> Client Boundary
- Must be **JSON-serializable** (primitives, plain objects/arrays, Server Actions): **NO functions**, **NO class instances**, **NO `Map`/`Set`** passed from Server to Client!
- Use `import "server-only"` on DB/secret helpers so accidental import in a Client Component fails loudly at build time!
