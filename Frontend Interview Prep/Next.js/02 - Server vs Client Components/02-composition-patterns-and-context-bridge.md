---
topic: Server-Client Composition & Context Bridge
category: Next.js / 02 - Server vs Client Components
type: architecture+coding
priority: critical
related_code: ./02-composition-patterns-and-context-bridge.tsx
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Server-Client Composition & Context Bridge

## The Golden Pattern (`children` Slot)
- You **CANNOT** `import ServerComp` directly inside a `"use client"` file (it pulls `ServerComp` into the client bundle or errors!).
- You **CAN** pass `<ServerComp />` as **`children`** (or a prop like `sidebar={...}`) from a parent Server Component into a Client Wrapper (`<ThemeProvider><ServerPage /></ThemeProvider>` or `<ClientModal>{serverContent}</ClientModal>`)!
- Why it works: React renders `<ServerPage />` into RSC payload on the server first, and the Client Provider simply slots that pre-rendered opaque output without knowing or bundling its code!
