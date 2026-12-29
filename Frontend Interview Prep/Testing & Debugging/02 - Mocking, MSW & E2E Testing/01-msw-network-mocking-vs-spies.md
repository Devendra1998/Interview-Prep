---
topic: MSW Network Mocking vs Function Spies
category: Testing & Debugging / 02 - Mocking, MSW & E2E Testing
type: testing+coding
priority: high
related_code: ./01-msw-network-mocking-vs-spies.test.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# MSW Network Mocking vs Function Spies

## Why MSW Beats `jest.spyOn(global, "fetch")`
- Mocking `fetch` directly skips serialization, headers, status checks (`res.ok`), and couples tests to whichever HTTP client (`fetch` vs `axios`) you picked.
- **MSW (Mock Service Worker)** intercepts at the **network boundary**, letting your real `fetch` / React Query / retry logic run end-to-end against declarative handlers (`http.get("/api/user", ...)`), and supports per-test error overrides (`server.use(...)` + `server.resetHandlers()` in `afterEach`).
