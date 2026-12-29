---
topic: State, Server-Cache & UI Library Selection
category: Architecture and Tech Decisions / 01 - Frontend Stack & Library Selection
type: architecture+decision
priority: high
related_code: ./02-state-fetching-and-ui-libraries.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# State, Server-Cache & UI Library Selection

## 1. Split State by Ownership (Never Put Server Data in Redux Blindly!)
- **URL State** (filters, pagination, active tab, search query) -> **URL `searchParams`** (shareable, survives refresh!).
- **Server Cache State** (API lists/profiles, caching, retries, background refetch) -> **TanStack Query** (React Query) or **SWR** (eliminates ~70% of Redux boilerplate!).
- **Simple Global Client State** (theme, modal open, sidebar collapse, auth user) -> **Zustand** or **React Context** (split state/dispatch!).
- **Complex Auditable Client Workflows** (multi-step canvas, undo/redo history, middleware logging) -> **Redux Toolkit (`RTK`)**.

## 2. Styling & Component Libraries
- Need **rapid custom brand + WCAG keyboard accessibility**? -> **Tailwind CSS + Radix UI / React Aria** (headless accessible primitives!).
- Need **enterprise internal admin fast** without custom brand design? -> **MUI / Ant Design / shadcn-style Radix**.
