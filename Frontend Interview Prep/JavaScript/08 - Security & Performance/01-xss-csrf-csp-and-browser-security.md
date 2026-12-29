---
topic: XSS, CSRF, CSP & Prototype Pollution
category: 08 - Security & Performance
type: security+coding
priority: critical
related_code: ./01-xss-csrf-csp-and-browser-security.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# XSS, CSRF, CSP & Prototype Pollution

## 1. XSS (Cross-Site Scripting)
- Attacker executes untrusted JS in victim's browser (**Stored**, **Reflected**, **DOM-based**).
- **Defenses**:
  - Prefer `textContent` over `innerHTML` / `dangerouslySetInnerHTML`.
  - Sanitize rich HTML with **DOMPurify** (`Trusted Types` where supported).
  - **URL Injection Trap**: Validate `<a href>` / redirects allow ONLY `https:` / `http:` — block `javascript:alert(1)` and `data:`!
  - Store session tokens in **`HttpOnly` cookies** so XSS cannot exfiltrate them via `document.cookie`.

## 2. CSP (Content Security Policy)
- HTTP response header (`Content-Security-Policy`) acting as a whitelist for scripts/styles/connect origins.
- Strong policy uses **`script-src 'strict-dynamic' 'nonce-RANDOM'`**, avoiding `'unsafe-inline'` and `'unsafe-eval'`.
- Clickjacking defense: `frame-ancestors 'none'` (replaces legacy `X-Frame-Options: DENY`).

## 3. CSRF (Cross-Site Request Forgery) & Prototype Pollution
- **CSRF**: Malicious site triggers state-changing request carrying user's ambient cookies. **Note**: Simple `<form method="POST">` doesn't trigger CORS preflight!
  - Defenses: **`SameSite=Lax/Strict`** cookies + **CSRF token** in custom header (`X-CSRF-Token`) / body verified by server.
- **Prototype Pollution**: Untrusted JSON containing `"__proto__"`, `"constructor"`, or `"prototype"` merged recursively mutates `Object.prototype` for all objects! Guard forbidden keys and use `Object.hasOwn`.
