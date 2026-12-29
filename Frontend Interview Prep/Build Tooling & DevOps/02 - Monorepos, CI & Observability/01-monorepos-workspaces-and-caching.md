---
topic: Monorepos, pnpm Workspaces & Build Cache
category: Build Tooling & DevOps / 02 - Monorepos, CI & Observability
type: tooling+coding
priority: medium
related_code: ./01-monorepos-workspaces-and-caching.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Monorepos, `pnpm` Workspaces & Build Cache

## Key Concepts
- **`pnpm` Content-Addressable Store**: Symlinks packages from one global store -> saves gigabytes of disk and blocks **phantom dependencies** (can't import unlisted transitive packages!).
- **Turborepo / Nx Remote Cache**: Hashes `(sourceFiles + envVars + lockfile + taskDeps)` -> skips re-building/re-testing unchanged packages across CI & laptops!
