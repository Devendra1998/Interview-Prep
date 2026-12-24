---
topic: Web Storage, Cookies & IndexedDB
category: 04 - Browser APIs & DOM
type: concept+coding
priority: high
related_code: ./03-web-storage-cookies-and-indexeddb.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Web Storage, Cookies & IndexedDB

## 1. Quick Comparison Matrix
| Feature | `localStorage` | `sessionStorage` | Cookies | `IndexedDB` |
| --- | --- | --- | --- | --- |
| **Capacity** | ~5–10 MB | ~5 MB | ~4 KB per cookie | Hundreds of MBs / quota-based |
| **Lifetime** | Until cleared | Tab/window close (survives refresh!) | `Expires` / `Max-Age` or session | Until cleared |
| **Sent on HTTP Requests?** | No | No | **Yes (every matching request!)** | No |
| **API Style** | Sync (strings only) | Sync (strings only) | Sync `document.cookie` | **Async** (supports objects, Blobs, indexes) |
| **Scope** | Same Origin | Same Origin + **same tab** | Domain + Path | Same Origin |

## 2. Cookies & Security Attributes
- **`HttpOnly`**: Blocks `document.cookie` JS access -> protects session tokens from **XSS**!
- **`Secure`**: Only sent over HTTPS.
- **`SameSite`**: Mitigates **CSRF**:
  - `Strict`: Never sent on cross-site requests.
  - `Lax` (default in modern browsers): Sent on top-level safe GET navigation (clicking a link), blocked on cross-site POST/subrequests.
  - `None`: Sent everywhere (requires `Secure`).

## 3. Common Interview Gotchas
1. **`storage` event**: `window.addEventListener("storage", e)` fires ONLY on **other open tabs** of the same origin when `localStorage` changes — never on the tab that made the change!
2. **`JSON.stringify` traps & TTL**: `localStorage` only stores strings; wrapping values with `{ value, expiresAt }` allows clean TTL expiration, and `try/catch` guards `QuotaExceededError` or disabled storage (private mode / iframe sandbox).
3. **Auth Tokens**: Putting JWTs in `localStorage` exposes them to any XSS script on the page; `HttpOnly` + `Secure` + `SameSite` cookies are safer against XSS token theft.
