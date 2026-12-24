---
topic: Fetch, CORS & HTTP Caching
category: 04 - Browser APIs & DOM
type: concept+coding
priority: critical
related_code: ./04-fetch-cors-and-http-caching.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Fetch, CORS & HTTP Caching

## 1. `fetch()` Gotchas Every Interviewer Asks
1. **HTTP `404`/`500` does NOT reject!** `fetch()` only rejects on **network failure** or **`AbortError`**. Always check `if (!res.ok) throw new Error(...)`.
2. **Cookies / Credentials**: Default `credentials` is `'same-origin'` (cross-origin cookies NOT sent unless `'include'`).
3. **Single-use Body Stream**: Calling `res.json()` twice throws `TypeError: Body has already been read` — use `res.clone()` if you need to read twice.
4. **Cancellation**: Pass `signal: controller.signal` (or `AbortSignal.timeout(ms)`).

## 2. CORS (Cross-Origin Resource Sharing)
- **Origin** = `scheme + host + port` (e.g. `https://app.com:443`). Enforced by the **browser** (not server-to-server!).
- **Simple Request (No Preflight `OPTIONS`)**:
  - Method is `GET`, `HEAD`, or `POST`
  - Only CORS-safelisted headers (`Accept`, `Accept-Language`, `Content-Language`, `Content-Type` limited to `application/x-www-form-urlencoded`, `multipart/form-data`, or `text/plain` — **NOTE: `application/json` or `Authorization` triggers preflight!**)
- **Preflighted Request**: Browser first sends `OPTIONS` with `Origin`, `Access-Control-Request-Method`, and `Access-Control-Request-Headers`.
- **Credentialed CORS Trap**: If `credentials: 'include'`, server **CANNOT** respond with `Access-Control-Allow-Origin: *` — it must echo the exact `Origin` and send `Access-Control-Allow-Credentials: true`.

## 3. HTTP Caching (`Cache-Control` & `ETag`)
- `Cache-Control: no-store` -> Never store anywhere (banking/secrets).
- `Cache-Control: no-cache` -> **Can** store in cache, **MUST revalidate** with server (`If-None-Match: <ETag>`) before reusing (`304 Not Modified` if unchanged!).
- `Cache-Control: public, max-age=31536000, immutable` -> Cache for 1 year, skip revalidation (great for content-hashed JS/CSS bundles!).
- `stale-while-revalidate=60` -> Serve stale cache instantly while refreshing silently in background.
