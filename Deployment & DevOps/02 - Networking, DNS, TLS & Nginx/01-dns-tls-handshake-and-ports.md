---
topic: DNS Resolution, TLS Handshake & Security Headers
category: Deployment & DevOps / 02 - Networking, DNS, TLS & Nginx
type: networking+coding
priority: high
related_code: ./01-dns-tls-and-headers-check.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# DNS Resolution, TLS Handshake & Security Headers

## What Happens When You Deploy `api.example.com`?
1. **DNS Records**: `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias to CDN/ALB hostname — never on apex root `@` unless ALIAS/ANAME), `TXT` (domain verification/SPF). Low **TTL (`60s`)** before migrations!
2. **TCP + TLS 1.3 Handshake**: Asymmetric ECDHE key exchange verifies server X.509 certificate -> derives fast symmetric **AES-GCM / ChaCha20** session keys (TLS 1.3 completes in **1-RTT**!).
3. **Production Security Headers**: `Strict-Transport-Security (HSTS)`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Content-Security-Policy`.
