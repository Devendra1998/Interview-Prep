---
topic: Streams, Backpressure & pipeline()
category: Backend / Node.js & Runtime Internals / 01 - Event Loop, Streams & Buffers
type: coding
priority: high
related_code: ./02-streams-backpressure-and-buffers.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Streams, Backpressure & `pipeline()`

## Key Interview Concepts
- **Why Streams?** Process a 10 GB CSV/video using ~64 KB `highWaterMark` RAM instead of buffering the entire file via `fs.readFile` (OOM crash!).
- **Backpressure**: When slow `Writable.write(chunk)` returns **`false`** (buffer full), the `Readable` MUST pause until `'drain'` fires!
- **`stream/promises` `pipeline(src, transform, dest)`**: Beats `.pipe()` because `.pipe()` leaks streams and skips error forwarding if any middle stage fails!
