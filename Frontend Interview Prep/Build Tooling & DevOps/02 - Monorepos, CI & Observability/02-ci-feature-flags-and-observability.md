---
topic: Feature Flags, Source Maps & Observability
category: Build Tooling & DevOps / 02 - Monorepos, CI & Observability
type: devops+coding
priority: medium
related_code: ./02-ci-feature-flags-and-observability.js
status: todo
confidence: 0
last_modified_by: Modified by Laptop
last_practiced: null
---

# Feature Flags, Source Maps & Observability

## Key Concepts
- **Feature Flags**: Separate deploy from release (`hash(userId + flagKey) % 100 < rolloutPct` for deterministic gradual rollout -> 1% -> 10% -> 100% + instant kill-switch without redeploy!).
- **Hidden Source Maps (`hidden-source-map`)**: Upload `.map` artifacts privately to Sentry/Datadog in CI, delete `.map` files from public CDN so attackers don't see original source while teams get exact line/column stack traces!
- **RUM (Real User Monitoring)**: Measure `web-vitals` (`LCP`, `INP`, `CLS` p75) across real slow phones/networks — Lighthouse lab scores alone miss real-world tail latency!
