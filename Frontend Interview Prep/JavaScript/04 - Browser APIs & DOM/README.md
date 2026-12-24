---
topic: Browser APIs & DOM Index
category: 04 - Browser APIs & DOM
priority: critical
last_modified_by: Modified by Laptop
---

# 04 - Browser APIs & DOM

Structured index of essential Browser APIs, DOM internals, Networking, Storage, and Concurrency concepts tested in Frontend interviews. Each topic pairs a structured `.md` guide with a Node-runnable `.js` simulation/implementation.

## Topic Map

| Order | Topic | Guide (`.md`) | Implementation (`.js`) | Priority |
| --- | --- | --- | --- | --- |
| 01 | Events: Bubbling, Capturing & Delegation | [01-events-bubbling-capturing-delegation.md](./01-events-bubbling-capturing-delegation.md) | [01-events-bubbling-capturing-delegation.js](./01-events-bubbling-capturing-delegation.js) | Critical |
| 02 | DOM, Reflow/Repaint & Observers | [02-dom-reflow-repaint-and-observers.md](./02-dom-reflow-repaint-and-observers.md) | [02-dom-reflow-repaint-and-observers.js](./02-dom-reflow-repaint-and-observers.js) | Critical |
| 03 | Web Storage, Cookies & IndexedDB | [03-web-storage-cookies-and-indexeddb.md](./03-web-storage-cookies-and-indexeddb.md) | [03-web-storage-cookies-and-indexeddb.js](./03-web-storage-cookies-and-indexeddb.js) | High |
| 04 | Fetch, CORS & HTTP Caching | [04-fetch-cors-and-http-caching.md](./04-fetch-cors-and-http-caching.md) | [04-fetch-cors-and-http-caching.js](./04-fetch-cors-and-http-caching.js) | Critical |
| 05 | Web Workers, Messaging & Timers | [05-web-workers-messaging-and-timers.md](./05-web-workers-messaging-and-timers.md) | [05-web-workers-messaging-and-timers.js](./05-web-workers-messaging-and-timers.js) | High |

## Running All Implementations

```powershell
Get-ChildItem -Filter "*.js" | Sort-Object Name | ForEach-Object { node $_.Name }
```
