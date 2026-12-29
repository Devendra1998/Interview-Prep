---
topic: Nginx Reverse Proxy, SSL Termination & Rate Limiting
category: Deployment & DevOps / 02 - Networking, DNS, TLS & Nginx
type: devops+config
priority: critical
related_code: ./nginx.conf
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Nginx Reverse Proxy, SSL Termination & Rate Limiting

## Why Put Nginx / Caddy / ALB in Front of Node.js?
1. **TLS Termination** at the edge (Node stays plain HTTP internally behind private subnet).
2. **Static Asset Serving & Gzip/Brotli**: Offloads static files (`Cache-Control: immutable`) so Node only handles dynamic API requests.
3. **Header Forwarding (`X-Real-IP`, `X-Forwarded-Proto`)**: Without these, Express/Fastify sees EVERY user as `127.0.0.1` (breaking IP rate limiting!) — remember `app.set("trust proxy", 1)` in Node!
4. **WebSocket Upgrade Headers**: Forward `Upgrade` and `Connection "upgrade"` with `proxy_http_version 1.1`.
