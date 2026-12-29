---
topic: Architecture & Internals Index
category: 06 - Architecture & Internals
priority: high
last_modified_by: Modified by Laptop
---

# 06 - Architecture & Internals

Structured index of JS Engine internals, Frontend Architecture patterns, State Management, Virtual DOM/Fiber, and Rendering/Bundling trade-offs.

## Topic Map

| Order | Topic | Guide (`.md`) | Simulation (`.js`) | Priority |
| --- | --- | --- | --- | --- |
| 01 | V8 Engine, JIT & Hidden Classes | [01-v8-engine-jit-and-hidden-classes.md](./01-v8-engine-jit-and-hidden-classes.md) | [01-v8-engine-jit-and-hidden-classes.js](./01-v8-engine-jit-and-hidden-classes.js) | High |
| 02 | State Management, Redux & Signals | [02-state-management-redux-and-signals.md](./02-state-management-redux-and-signals.md) | [02-state-management-redux-and-signals.js](./02-state-management-redux-and-signals.js) | Critical |
| 03 | Virtual DOM, Reconciliation & Fiber | [03-virtual-dom-reconciliation-and-fiber.md](./03-virtual-dom-reconciliation-and-fiber.md) | [03-virtual-dom-reconciliation-and-fiber.js](./03-virtual-dom-reconciliation-and-fiber.js) | Critical |
| 04 | SPA Routing, SSR/CSR & Microfrontends | [04-routing-spa-ssr-and-microfrontends.md](./04-routing-spa-ssr-and-microfrontends.md) | [04-routing-spa-ssr-and-microfrontends.js](./04-routing-spa-ssr-and-microfrontends.js) | High |

## Running All Implementations

```powershell
Get-ChildItem -Filter "*.js" | Sort-Object Name | ForEach-Object { node $_.Name }
```
