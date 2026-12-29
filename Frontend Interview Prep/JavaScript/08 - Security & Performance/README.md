---
topic: Security & Performance Index
category: 08 - Security & Performance
priority: critical
last_modified_by: Modified by Laptop
---

# 08 - Security & Performance

Structured index of Frontend Security (XSS, CSRF, CSP, Prototype Pollution) and Web Performance (Core Web Vitals: LCP/INP/CLS, Asset Loading, Caching, Memory Leak Profiling).

## Topic Map

| Order | Topic | Guide (`.md`) | Simulation / Guard (`.js`) | Priority |
| --- | --- | --- | --- | --- |
| 01 | XSS, CSRF, CSP & Prototype Pollution | [01-xss-csrf-csp-and-browser-security.md](./01-xss-csrf-csp-and-browser-security.md) | [01-xss-csrf-csp-and-browser-security.js](./01-xss-csrf-csp-and-browser-security.js) | Critical |
| 02 | Core Web Vitals (`LCP`, `INP`, `CLS`) | [02-core-web-vitals-lcp-inp-cls.md](./02-core-web-vitals-lcp-inp-cls.md) | [02-core-web-vitals-lcp-inp-cls.js](./02-core-web-vitals-lcp-inp-cls.js) | Critical |
| 03 | Asset Loading, Script Defer & Caching | [03-asset-loading-bundling-and-caching.md](./03-asset-loading-bundling-and-caching.md) | [03-asset-loading-bundling-and-caching.js](./03-asset-loading-bundling-and-caching.js) | High |
| 04 | Runtime Memory Leaks & Profiling | [04-runtime-memory-leaks-and-profiling.md](./04-runtime-memory-leaks-and-profiling.md) | [04-runtime-memory-leaks-and-profiling.js](./04-runtime-memory-leaks-and-profiling.js) | High |

## Running All Implementations

```powershell
Get-ChildItem -Filter "*.js" | Sort-Object Name | ForEach-Object { node $_.Name }
```
