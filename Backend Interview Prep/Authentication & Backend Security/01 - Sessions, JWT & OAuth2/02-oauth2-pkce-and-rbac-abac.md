---
topic: OAuth 2.0 PKCE (S256) & RBAC/ABAC Policies
category: Backend / Authentication & Backend Security / 01 - Sessions, JWT & OAuth2
type: security+coding
priority: high
related_code: ./02-oauth2-pkce-and-rbac-abac.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# OAuth 2.0 PKCE (`S256`) & RBAC/ABAC Policies

## Key Concepts
- **Authorization Code Flow + PKCE (`S256`)**: Prevents intercepted `code` replay in SPAs/mobile/confidential apps! Client generates random `code_verifier`, sends `SHA256(code_verifier)` as `code_challenge` -> Token endpoint verifies `SHA256(verifier) === storedChallenge`. Also validate **`state`** against CSRF!
- **AuthN vs AuthZ**: Authentication (`401`) = Who are you? Authorization (`403`) = Are you allowed?
- **RBAC vs ABAC**: Role-based (`admin`/`editor`) vs Attribute/Ownership (`doc.ownerId === user.id || user.role === "admin"` -> stops **IDOR / BOLA**!).
