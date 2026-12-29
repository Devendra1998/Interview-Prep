---
topic: Tree Shaking, Code Splitting & Vendor Chunks
category: Build Tooling & DevOps / 01 - Bundlers, Vite & Tree Shaking
type: tooling+coding
priority: high
related_code: ./02-tree-shaking-splitting-and-chunking.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Tree Shaking, Code Splitting & Vendor Chunks

## Key Concepts
- **Tree Shaking**: Dead-code elimination of unused exports. Requires:
  1. Static **ESM** (`import { add } from "math"` — NOT `require()` or `export default { ... }`).
  2. `"sideEffects": false` (or `["*.css"]`) in `package.json` so bundlers safely drop untouched files!
- **Vendor Long-Term Caching**: Separate slow-changing `node_modules` (`vendor.[hash].js`) from fast-changing app code (`app.[hash].js`) so small app edits don't invalidate React's browser cache!
