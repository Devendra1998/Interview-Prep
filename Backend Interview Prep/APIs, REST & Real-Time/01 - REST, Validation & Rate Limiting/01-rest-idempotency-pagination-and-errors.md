---
topic: REST Idempotency, Cursor Pagination & Errors
category: Backend / APIs, REST & Real-Time / 01 - REST, Validation & Rate Limiting
type: api+coding
priority: critical
related_code: ./01-rest-idempotency-pagination-and-errors.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# REST Idempotency, Cursor Pagination & Errors

## Key Interview Points
- **Idempotency**: `GET`, `PUT`, `DELETE` are naturally idempotent; **`POST` is NOT**!
  - Fix for Payments/Orders: Require an **`Idempotency-Key: <uuid>`** header -> cache `(key + userId + bodyHash) -> response` in Redis/DB so network retries never double-charge!
- **Pagination**: Offset (`LIMIT/OFFSET`) gets slow at deep pages (`OFFSET 100000` scans & discards rows!) and duplicates items on inserts -> prefer **Keyset / Cursor Pagination** (`WHERE (created_at, id) < ($1, $2) LIMIT 20`).
- **Standard Errors**: Use **RFC 9457 Problem Details** (`{ type, title, status, detail, instance }`) + proper HTTP codes (`400` validation, `401` unauthenticated, `403` forbidden, `409` conflict, `422` semantic error, `429` rate-limited).
