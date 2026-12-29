---
topic: Design System, Tokens & Multi-Theme Architecture
category: Frontend System Design / 01 - RADIO Framework & Core Patterns
type: system-design+coding
priority: high
related_code: ./02-design-system-and-theming-architecture.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Design System, Tokens & Multi-Theme Architecture

## Key Design Decisions
- **3-Tier Design Tokens**:
  1. **Primitive tokens** (`--blue-500: #2563eb`).
  2. **Semantic tokens** (`--bg-surface`, `--text-primary`, `--accent-action`) -> map per theme (`light`/`dark`/brand).
  3. **Component tokens** (`--btn-primary-bg: var(--accent-action)`).
- **Avoid SSR Theme Flash (FOUC)**: Run a tiny blocking inline `<script>` in `<head>` reading `localStorage` / `prefers-color-scheme` and setting `data-theme` on `<html>` **before** first paint!
- **Versioning & Breaking Changes**: Publish tree-shakeable ESM packages with semantic versioning + visual regression snapshots (Chromatic/Playwright).
