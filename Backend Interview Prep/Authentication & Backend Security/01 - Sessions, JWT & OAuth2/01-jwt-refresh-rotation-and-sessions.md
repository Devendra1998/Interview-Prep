---
topic: JWT Signing, Refresh Rotation & Reuse Detection
category: Backend / Authentication & Backend Security / 01 - Sessions, JWT & OAuth2
type: security+coding
priority: critical
related_code: ./01-jwt-refresh-rotation-and-sessions.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# JWT Signing, Refresh Rotation & Reuse Detection

## Key Security Interview Questions
1. **Stateful Sessions (Redis) vs Stateless JWTs**: JWTs can't be revoked before `exp` without a blocklist! Solution: **Short-lived Access JWT (5–15m)** + **Rotating Refresh Token (`HttpOnly`, `Secure`, `SameSite` cookie)** stored in DB/Redis.
2. **Refresh Token Rotation + Reuse Detection**: Each `/refresh` issues a brand-new refresh token and marks the old one used. If an **already-used** refresh token arrives again -> token theft detected -> **revoke the entire token family**!
3. **Classic JWT Traps**: Never accept `"alg": "none"` (explicitly whitelist `["HS256"]` / `["RS256"]` in verify!), never put PII/secrets inside Base64 payload (it's encoded, NOT encrypted!).
