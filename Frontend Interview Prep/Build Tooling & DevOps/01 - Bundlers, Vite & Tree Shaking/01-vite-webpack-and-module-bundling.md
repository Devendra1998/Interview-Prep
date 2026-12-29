---
topic: Vite vs Webpack & Module Dependency Graph
category: Build Tooling & DevOps / 01 - Bundlers, Vite & Tree Shaking
type: tooling+coding
priority: high
related_code: ./01-vite-webpack-and-module-bundling.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Vite vs Webpack & Module Dependency Graph

## Why Vite Dev Server Is Instant vs Webpack
- **Webpack (Bundle-based dev)**: Crawls entire dependency graph and builds chunks in JS before serving page 1 (gets slower linearly with app size!).
- **Vite (Native ESM dev)**:
  1. Pre-bundles `node_modules` dependencies once with **esbuild (Go — 10–100x faster)**.
  2. Serves your source files directly over **native browser ESM (`<script type="module">`)**, transforming files **on-demand** only when requested!
  3. Production build still bundles via **Rollup / Rolldown** for HTTP waterfall elimination + tree shaking!
