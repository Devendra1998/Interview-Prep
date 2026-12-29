---
topic: Password Hashing (scrypt/Argon2) & Timing Safety
category: Backend / Authentication & Backend Security / 02 - Hashing, Injection & API Hardening
type: security+coding
priority: critical
related_code: ./01-password-hashing-and-timing-attacks.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Password Hashing (`scrypt`/`Argon2`) & Timing Safety

## Key Security Rules
- **NEVER use SHA-256 / MD5 for passwords!** Fast hashes allow billions of GPU guesses/sec.
- Use memory-hard slow KDFs: **Argon2id** (best), **`scrypt`** (built into Node `crypto`!), or `bcrypt` — always with a unique **random per-user salt (`16+` bytes)**!
- Compare hashes/API keys with **`crypto.timingSafeEqual`** to prevent byte-by-byte timing attacks.
