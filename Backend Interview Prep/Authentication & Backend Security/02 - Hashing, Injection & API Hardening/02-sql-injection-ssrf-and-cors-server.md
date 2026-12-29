---
topic: SQL Injection, SSRF & CORS Server Hardening
category: Backend / Authentication & Backend Security / 02 - Hashing, Injection & API Hardening
type: security+coding
priority: critical
related_code: ./02-sql-injection-ssrf-and-cors-server.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# SQL Injection, SSRF & CORS Server Hardening

## Key Defenses
- **SQL Injection**: ALWAYS use **parameterized queries / prepared statements** (`$1, $2`) — never concatenate strings (`\`WHERE id = \${id}\``); for dynamic `ORDER BY` columns, map against a strict allowlist!
- **SSRF (Server-Side Request Forgery)**: Before server-fetching user-supplied webhook/avatar URLs, allow ONLY `https:`, block localhost/loopback (`127.0.0.1`), private CIDRs (`10.x`, `192.168.x`), and cloud metadata (`169.254.169.254`) — and **re-validate resolved DNS IP** + disable open redirects!
