---
topic: Web Workers, Messaging & Timers
category: 04 - Browser APIs & DOM
type: concept+coding
priority: high
related_code: ./05-web-workers-messaging-and-timers.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Web Workers, Messaging & Timers

## 1. Browser Worker Types
| Type | Lifetime & Scope | Key Use Case |
| --- | --- | --- |
| **Dedicated Worker** | Tied to one tab/page (`new Worker(...)`) | Heavy CPU work (parsing, image filters, crypto) off main thread |
| **Shared Worker** | Shared across tabs/iframes of same origin | Single WebSocket / shared state across tabs |
| **Service Worker** | Background proxy independent of open tabs | Offline caching (`Cache API`), push notifications, background sync |

- Workers have **NO** access to `window`, `document`, or DOM — communication happens via `postMessage()`.

## 2. `postMessage`, `structuredClone` & Transferables
- Normal `postMessage(obj)` deep-clones data using the **Structured Clone Algorithm** (copies bytes; can't clone functions/DOM nodes).
- **Transferable Objects (`ArrayBuffer`, `MessagePort`, `ImageBitmap`)**: Passing `[buffer]` as the 2nd argument transfers **ownership in $O(1)$ zero-copy**! After transfer, `buffer.byteLength` on the sender becomes **`0` (detached)**!
- **`window.postMessage` Security Trap**: Always verify **`event.origin`** before trusting data, and pass a specific **`targetOrigin`** (never `"*"`) for sensitive messages!

## 3. Browser Timers & Page Lifecycle
- **`requestAnimationFrame(cb)`**: Runs right before browser paint (~60Hz / 16.6ms; pauses automatically in hidden background tabs!).
- **`requestIdleCallback(cb)`**: Runs low-priority work during idle frame budget (`deadline.timeRemaining()`).
- **Background Tab Throttling**: `setTimeout` / `setInterval` are throttled (often >= 1000ms) in inactive tabs; nested timeouts are clamped to `>= 4ms`.
- **`navigator.sendBeacon(url, data)` + `visibilitychange` / `pagehide`**: Preferred over `unload` + sync XHR/fetch for analytics, because modern browsers use **BFCache** (Back/Forward Cache) and kill `fetch` on tab close.
