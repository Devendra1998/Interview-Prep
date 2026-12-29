---
topic: Machine Coding Index
category: 05 - Machine Coding
priority: critical
last_modified_by: Modified by Laptop
---

# 05 - Machine Coding

Structured index of classic Frontend Machine Coding rounds. Each topic pairs an architectural/accessibility `.md` guide with a Node-runnable `.js` core state/logic engine that can plug directly into Vanilla JS or React UIs.

## Topic Map

| Order | Topic | Guide (`.md`) | Simulation / Engine (`.js`) | Priority |
| --- | --- | --- | --- | --- |
| 01 | Autocomplete / Typeahead & Caching | [01-autocomplete-typeahead-and-caching.md](./01-autocomplete-typeahead-and-caching.md) | [01-autocomplete-typeahead-and-caching.js](./01-autocomplete-typeahead-and-caching.js) | Critical |
| 02 | Infinite Scroll & Virtual List | [02-infinite-scroll-and-virtual-list.md](./02-infinite-scroll-and-virtual-list.md) | [02-infinite-scroll-and-virtual-list.js](./02-infinite-scroll-and-virtual-list.js) | Critical |
| 03 | Toast Queue, Modal & Tabs Widgets | [03-toast-modal-and-tabs-widgets.md](./03-toast-modal-and-tabs-widgets.md) | [03-toast-modal-and-tabs-widgets.js](./03-toast-modal-and-tabs-widgets.js) | High |
| 04 | Nested Comments & Undo/Redo State | [04-nested-comments-and-undo-redo-state.md](./04-nested-comments-and-undo-redo-state.md) | [04-nested-comments-and-undo-redo-state.js](./04-nested-comments-and-undo-redo-state.js) | High |

## Running All Implementations

```powershell
Get-ChildItem -Filter "*.js" | Sort-Object Name | ForEach-Object { node $_.Name }
```
