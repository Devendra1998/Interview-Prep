---
topic: Real-Time Chat & Collaborative Sync
category: Frontend System Design / 02 - Real-World Case Studies
type: system-design+coding
priority: high
related_code: ./02-realtime-chat-and-collaborative-editor.ts
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Real-Time Chat & Collaborative Sync

## Key Design Decisions
- **Transport**: **WebSockets** for bidirectional chat (`ws` + heartbeat ping/pong + exponential backoff with jitter on reconnect); **SSE** for unidirectional AI token streaming / live scores.
- **Idempotency (`clientMsgId`)**: Attach client UUID on every sent message so retry after temporary disconnect deduplicates cleanly without duplicate chat bubbles!
- **Offline Outbox Queue**: Persist unsent messages (`status: "sending" | "sent" | "failed"`) in IndexedDB/state; flush FIFO once socket reconnects.
- **Collaborative Editing**: Mention **CRDTs** (Yjs / Automerge — conflict-free P2P/offline merges) vs **OT** (Operational Transformation — requires central server ordering like Google Docs).
